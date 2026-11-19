import { currentUser } from '@/lib/auth';
import { randomUUID } from 'node:crypto';
import { db, transaction } from '@/lib/store.mjs';
import { addMedia, deleteMedia, replaceMedia, gallery, instagramLink, mediaLimit, savedDraft, sizes } from '@/lib/gallery';
import {downloadMedia} from '@/lib/media-storage.mjs';
type Context = {
    params: Promise<{
        action: string;
    }>;
};
const privateHeaders = { 'Cache-Control': 'private, no-store' };
export async function GET(request: Request, { params }: Context) {
    const { action } = await params;
    const user = await currentUser();
    const admin = user?.role === 'admin';
    const url = new URL(request.url);
    if (action === 'media') {
        const column = url.searchParams.has('thumbnail') ? 'thumbnail' : 'body';
        const id = url.searchParams.get('id');
        const filter = admin ? '' : 'AND published IS NOT NULL';
        const object = await db().prepare(`SELECT path,thumbnail_path FROM gallery_objects o JOIN gallery_media m ON m.id=o.media_id WHERE m.id=? ${filter}`).get(id);
        if (object) {
            const path = column === 'thumbnail' ? object.thumbnail_path : object.path;
            if (!path) return new Response(null, {status:404, headers:privateHeaders});
            try {
                const response = await downloadMedia(String(path), request.headers.get('range'));
                const headers = new Headers(privateHeaders);
                for (const name of ['Content-Type','Content-Length','Content-Range','Accept-Ranges']) {
                    const value = response.headers.get(name);
                    if (value) headers.set(name, value);
                }
                if (![200,206,416].includes(response.status)) {
                    await response.body?.cancel();
                    return new Response(null, {status:404, headers:privateHeaders});
                }
                return new Response(response.body, {status:response.status, headers});
            } catch { return new Response(null, {status:503, headers:privateHeaders}); }
        }
        const row = (await db().prepare(`SELECT mime,length(${column}) AS size FROM gallery_media WHERE id=? ${filter}`).get(id));
        if (!row?.size)
            return new Response(null, { status: 404, headers: privateHeaders });
        const size = Number(row.size);
        const headers = new Headers({ ...privateHeaders, 'Accept-Ranges': 'bytes',
            'Content-Type': column === 'thumbnail' ? 'image/jpeg' : String(row.mime) });
        const range = request.headers.get('range');
        const match = range?.match(/^bytes=(\d*)-(\d*)$/);
        let start = 0, end = size - 1;
        if (range) {
            if (match?.[1]) {
                start = Number(match[1]);
                if (match[2])
                    end = Math.min(end, Number(match[2]));
            }
            else if (match?.[2])
                start = Math.max(0, size - Number(match[2]));
            if (!match || (!match[1] && !match[2]) || start > end) {
                headers.set('Content-Range', `bytes */${size}`);
                return new Response(null, { status: 416, headers });
            }
            headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
        }
        const length = end - start + 1;
        const bytes = (await db().prepare(`SELECT substr(${column},?,?) AS bytes FROM gallery_media WHERE id=? ${filter}`).get(start + 1, length, id))?.bytes;
        if (!(bytes instanceof Uint8Array))
            return new Response(null, { status: 404, headers });
        headers.set('Content-Length', String(bytes.length));
        return new Response(new Uint8Array(bytes), { status: range ? 206 : 200, headers });
    }
    if (!admin)
        return new Response(null, { status: 403, headers: privateHeaders });
    return new Response(null, { status: 404 });
}
export async function POST(request: Request, { params }: Context) {
    const user = await currentUser();
    if (user?.role !== 'admin' || request.headers.get('origin') !== new URL(request.url).origin)
        return new Response(null, { status: 403 });
    const { action } = await params;
    try {
        if (action === 'upload' || action === 'replace') {
            const length = Number(request.headers.get('content-length'));
            if (!length || length > mediaLimit + 16384)
                throw new Error('Upload one file of up to 32 MB per request.');
            const form = await request.formData();
            const file = form.get('media');
            if (!(file instanceof File) || file.size > mediaLimit)
                throw new Error('Choose a file of up to 32 MB.');
            const bytes = Buffer.from(await file.arrayBuffer());
            if (action === 'upload') {
                const batchId = form.get('batchId');
                if (batchId && !(await db().prepare('SELECT id FROM gallery_batches WHERE id=?').get(String(batchId))))
                    throw new Error('Activity no longer exists. Start a new upload.');
                await addMedia(bytes, '', '', null, null, batchId ? String(batchId) : null);
            }
            else await replaceMedia(String(form.get('id')), bytes);
            return Response.json({ items: (await gallery()) });
        }
        const payload = await request.json();
        if (action === 'batch') {
            if (typeof payload.title !== 'string' || !payload.title.trim() || payload.title.trim().length > 120)
                throw new Error('Enter an activity title of up to 120 characters.');
            const id = randomUUID();
            (await db().prepare('INSERT INTO gallery_batches VALUES(?,?,?)').run(id, payload.title.trim(), Date.now()));
            return Response.json({ batchId: id });
        }
        else if (action === 'delete') {
            await deleteMedia(String(payload.id));
        }
        else if (action === 'unpublish') {
            (await db().prepare('UPDATE gallery_media SET published=NULL WHERE id=?').run(String(payload.id)));
        }
        else if (action === 'publish' || action === 'draft') {
            if (!Array.isArray(payload.items) || payload.items.length > 100)
                throw new Error('The gallery supports up to 100 tiles.');
            if (action === 'publish' && payload.permission !== true)
                throw new Error('Confirm permission to display the selected media.');
            const items = payload.items.map((item: Record<string, unknown>, position: number) => {
                if (typeof item.id !== 'string' || !sizes.some(size => size === item.size)
                    || typeof item.caption !== 'string' || item.caption.length > 2200)
                    throw new Error('Check the size and caption of each tile.');
                return { id: item.id, size: item.size, caption: item.caption, link: instagramLink(item.link), position };
            });
            if (new Set(items.map((item: {
                id: string;
            }) => item.id)).size !== items.length)
                throw new Error('Duplicate gallery item.');
            (await transaction(async () => {
                if (action === 'draft') {
                    (await db().prepare('INSERT OR REPLACE INTO gallery_draft VALUES(1,?)').run(JSON.stringify(items)));
                    return;
                }
                (await db().prepare('UPDATE gallery_media SET published=NULL WHERE published IS NOT NULL').run());
                const update = db().prepare('UPDATE gallery_media SET caption=?,link=?,published=? WHERE id=?');
                for (const { id, ...item } of items) {
                    if (!(await update.run(item.caption, item.link, JSON.stringify(item), id)).changes)
                        throw new Error('The media library changed. Reload and try again.');
                }
                (await db().prepare('DELETE FROM gallery_draft WHERE id=1').run());
            }));
        }
        else
            return new Response(null, { status: 404 });
        const items = (await gallery());
        return Response.json({ items, draft: (await savedDraft(items)) }, { headers: privateHeaders });
    }
    catch (error) {
        return failure(error);
    }
}
function failure(error: unknown) {
    const message = error instanceof Error && !('code' in error) ? error.message : 'The gallery request failed.';
    return Response.json({ error: message }, { status: 400, headers: privateHeaders });
}
