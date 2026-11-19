import { currentUser } from '@/lib/auth';
import { randomUUID } from 'node:crypto';
import { db, transaction } from '@/lib/store.mjs';
import { addMedia, gallery, instagramLink, mediaLimit, mediaType, savedDraft, sizes } from '@/lib/gallery';

type Context = { params: Promise<{action: string}> };
const privateHeaders = { 'Cache-Control': 'private, no-store' };

export async function GET(request: Request, {params}: Context) {
    const { action } = await params;
    const user = await currentUser();
    const admin = user?.role === 'admin';
    const url = new URL(request.url);
    if (action === 'media') {
        const column = url.searchParams.has('thumbnail') ? 'thumbnail' : 'body';
        const id = url.searchParams.get('id');
        const filter = admin ? '' : 'AND published IS NOT NULL';
        const row = db().prepare(`SELECT mime,length(${column}) AS size FROM gallery_media WHERE id=? ${filter}`).get(id);
        if (!row?.size) return new Response(null, { status: 404, headers: privateHeaders });
        const size = Number(row.size);
        const headers = new Headers({ ...privateHeaders, 'Accept-Ranges': 'bytes',
            'Content-Type': column === 'thumbnail' ? 'image/jpeg' : String(row.mime) });
        const range = request.headers.get('range');
        const match = range?.match(/^bytes=(\d*)-(\d*)$/);
        let start = 0, end = size - 1;
        if (range) {
            if (match?.[1]) {
                start = Number(match[1]);
                if (match[2]) end = Math.min(end, Number(match[2]));
            } else if (match?.[2]) start = Math.max(0, size - Number(match[2]));
            if (!match || (!match[1] && !match[2]) || start > end) {
                headers.set('Content-Range', `bytes */${size}`);
                return new Response(null, {status: 416, headers});
            }
            headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
        }
        const length = end - start + 1;
        const bytes = db().prepare(`SELECT substr(${column},?,?) AS bytes FROM gallery_media WHERE id=? ${filter}`).get(start + 1, length, id)?.bytes;
        if (!(bytes instanceof Uint8Array)) return new Response(null, {status: 404, headers});
        headers.set('Content-Length', String(bytes.length));
        return new Response(new Uint8Array(bytes), {status: range ? 206 : 200, headers});
    }
    if (!admin) return new Response(null, {status: 403, headers: privateHeaders});
    return new Response(null, {status: 404});
}

export async function POST(request: Request, {params}: Context) {
    const user = await currentUser();
    if (user?.role !== 'admin' || request.headers.get('origin') !== new URL(request.url).origin)
        return new Response(null, {status: 403});
    const { action } = await params;
    try {
        if (action === 'upload' || action === 'replace') {
            const length = Number(request.headers.get('content-length'));
            if (!length || length > mediaLimit + 16384) throw new Error('Upload one file of up to 32 MB per request.');
            const form = await request.formData();
            const file = form.get('media');
            if (!(file instanceof File) || file.size > mediaLimit) throw new Error('Choose a file of up to 32 MB.');
            const bytes = Buffer.from(await file.arrayBuffer());
            if (action === 'upload') {
                const batchId = form.get('batchId');
                if (batchId && !db().prepare('SELECT id FROM gallery_batches WHERE id=?').get(String(batchId)))
                    throw new Error('Activity no longer exists. Start a new upload.');
                transaction(() => {
                    const id = addMedia(bytes);
                    if (batchId) db().prepare('INSERT INTO gallery_batch_media VALUES(?,?)').run(id, String(batchId));
                });
            }
            else if (!db().prepare('UPDATE gallery_media SET mime=?,body=?,thumbnail=NULL,source=NULL WHERE id=? AND published IS NULL')
                .run(mediaType(bytes), bytes, String(form.get('id'))).changes)
                throw new Error('Unpublish this item before replacing its file.');
            return Response.json({items: gallery()});
        }
        const payload = await request.json();
        if (action === 'batch') {
            if (typeof payload.title !== 'string' || !payload.title.trim() || payload.title.trim().length > 120)
                throw new Error('Enter an activity title of up to 120 characters.');
            const id = randomUUID();
            db().prepare('INSERT INTO gallery_batches VALUES(?,?,?)').run(id, payload.title.trim(), Date.now());
            return Response.json({batchId: id});
        } else if (action === 'delete') {
            if (!db().prepare('DELETE FROM gallery_media WHERE id=? AND published IS NULL').run(String(payload.id)).changes)
                throw new Error('Unpublish this item before deleting it.');
        } else if (action === 'unpublish') {
            db().prepare('UPDATE gallery_media SET published=NULL WHERE id=?').run(String(payload.id));
        } else if (action === 'publish' || action === 'draft') {
            if (!Array.isArray(payload.items) || payload.items.length > 100)
                throw new Error('The gallery supports up to 100 tiles.');
            if (action === 'publish' && payload.permission !== true)
                throw new Error('Confirm permission to display the selected media.');
            const items = payload.items.map((item: Record<string, unknown>, position: number) => {
                if (typeof item.id !== 'string' || !sizes.some(size => size === item.size)
                    || typeof item.caption !== 'string' || item.caption.length > 2200)
                    throw new Error('Check the size and caption of each tile.');
                return {id: item.id, size: item.size, caption: item.caption, link: instagramLink(item.link), position};
            });
            if (new Set(items.map((item: {id: string}) => item.id)).size !== items.length) throw new Error('Duplicate gallery item.');
            transaction(() => {
                if (action === 'draft') {
                    db().prepare('INSERT OR REPLACE INTO gallery_draft VALUES(1,?)').run(JSON.stringify(items));
                    return;
                }
                db().prepare('UPDATE gallery_media SET published=NULL WHERE published IS NOT NULL').run();
                const update = db().prepare('UPDATE gallery_media SET caption=?,link=?,published=? WHERE id=?');
                for (const {id, ...item} of items) {
                    if (!update.run(item.caption, item.link, JSON.stringify(item), id).changes)
                        throw new Error('The media library changed. Reload and try again.');
                }
                db().prepare('DELETE FROM gallery_draft WHERE id=1').run();
            });
        } else return new Response(null, {status: 404});
        const items = gallery();
        return Response.json({items, draft: savedDraft(items)}, {headers: privateHeaders});
    } catch (error) {
        return failure(error);
    }
}

function failure(error: unknown) {
    const message = error instanceof Error && !('code' in error) ? error.message : 'The gallery request failed.';
    return Response.json({error: message}, {status: 400, headers: privateHeaders});
}
