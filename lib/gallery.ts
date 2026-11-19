import 'server-only';
import { randomUUID } from 'node:crypto';
import { db } from './store.mjs';
import {transaction, cloudDatabase} from './database.mjs';
import {uploadMedia, removeMedia} from './media-storage.mjs';
export const sizes = ['small', 'medium', 'large', 'featured'] as const;
export const mediaLimit = 32 * 1024 * 1024;
export type Tile = {
    id: string;
    mime: string;
    thumbnail: boolean;
    caption: string;
    link: string;
    size: (typeof sizes)[number];
    position: number;
    batchId?: string;
    batchTitle?: string;
    batchCreated?: number;
};
export async function gallery(publishedOnly = false): Promise<Tile[]> {
    const rows = (await db().prepare(`SELECT id,mime,(thumbnail IS NOT NULL OR EXISTS(SELECT 1 FROM gallery_objects WHERE media_id=gallery_media.id AND thumbnail_path IS NOT NULL)) AS thumbnail,
        caption,link,published,
        (SELECT batch_id FROM gallery_batch_media WHERE media_id=gallery_media.id) batch_id,
        (SELECT title FROM gallery_batches WHERE id=(SELECT batch_id FROM gallery_batch_media WHERE media_id=gallery_media.id)) batch_title,
        (SELECT created_at FROM gallery_batches WHERE id=(SELECT batch_id FROM gallery_batch_media WHERE media_id=gallery_media.id)) batch_created
        FROM gallery_media
        ${publishedOnly ? 'WHERE published IS NOT NULL' : ''} ORDER BY created_at DESC,id`).all()) as Record<string, unknown>[];
    return rows.map((row): Tile => ({
        id: String(row.id), mime: String(row.mime), thumbnail: Boolean(row.thumbnail),
        caption: String(row.caption), link: String(row.link), size: 'medium' as const,
        position: -1, ...(row.published ? JSON.parse(String(row.published)) : {}),
        batchId: String(row.batch_id || 'previous'),
        batchTitle: String(row.batch_title || 'Previous activities'),
        batchCreated: Number(row.batch_created || 0),
    })).sort((a, b) => (a.position < 0 ? Infinity : a.position) - (b.position < 0 ? Infinity : b.position));
}
export async function savedDraft(library: Tile[]): Promise<Tile[]> {
    const row = (await db().prepare('SELECT layout FROM gallery_draft WHERE id=1').get());
    if (!row)
        return library.filter(item => item.position >= 0);
    const layout = JSON.parse(String(row.layout)) as Pick<Tile, 'id' | 'size' | 'caption' | 'link' | 'position'>[];
    const byId = new Map(library.map(item => [item.id, item]));
    return layout.flatMap(item => {
        const media = byId.get(item.id);
        return media ? [{ ...media, ...item }] : [];
    });
}
export function instagramLink(value: unknown) {
    if (!value)
        return '';
    const url = new URL(String(value));
    if (url.protocol !== 'https:' || !['instagram.com', 'www.instagram.com'].includes(url.host)
        || !/^\/(p|reel|tv)\/[\w-]+\/?$/.test(url.pathname)) {
        throw new Error('Enter an Instagram post or Reel link.');
    }
    return `https://www.instagram.com${url.pathname}`;
}
export function mediaType(data: Buffer) {
    if (data.length > mediaLimit)
        throw new Error('Media must be 32 MB or smaller.');
    if (data.subarray(0, 3).equals(Buffer.from([255, 216, 255])))
        return 'image/jpeg';
    if (data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])))
        return 'image/png';
    if (data.toString('ascii', 0, 4) === 'RIFF' && data.toString('ascii', 8, 12) === 'WEBP')
        return 'image/webp';
    if (data.toString('ascii', 4, 8) === 'ftyp' && /^(isom|iso[2-9]|mp4[12]|avc1|dash|M4V )$/.test(data.toString('ascii', 8, 12)))
        return 'video/mp4';
    throw new Error('Choose a JPEG, PNG, WebP, or MP4 file.');
}
export async function addMedia(body: Buffer, caption = '', link = '', source: string | null = null, thumbnail: Buffer | null = null, batchId: string | null = null) {
    const id = randomUUID();
    const mime = mediaType(body);
    if (thumbnail && mediaType(thumbnail) !== 'image/jpeg')
        thumbnail = null;
    const linkValue = instagramLink(link);
    let path: string | undefined;
    let thumbnailPath: string | undefined;
    try {
        if (cloudDatabase) {
            path = await uploadMedia(body, mime);
            if (thumbnail) thumbnailPath = await uploadMedia(thumbnail, 'image/jpeg');
        }
        await transaction(async () => {
            await db().prepare('INSERT INTO gallery_media(id,source,mime,body,thumbnail,caption,link) VALUES(?,?,?,?,?,?,?)')
                .run(id, source, mime, cloudDatabase ? Buffer.alloc(0) : body,
                    cloudDatabase ? null : thumbnail, caption.slice(0, 2200), linkValue);
            if (path) await db().prepare('INSERT INTO gallery_objects VALUES(?,?,?)').run(id, path, thumbnailPath || null);
            if (batchId) await db().prepare('INSERT INTO gallery_batch_media VALUES(?,?)').run(id, batchId);
        });
    } catch (error) {
        if (path) await removeMedia(path).catch(() => {});
        if (thumbnailPath) await removeMedia(thumbnailPath).catch(() => {});
        throw error;
    }
    return id;
}

export async function replaceMedia(id: string, bytes: Buffer) {
    const mime = mediaType(bytes);
    let path: string | undefined;
    let previous: {path: string; thumbnail_path?: string} | undefined;
    try {
        if (cloudDatabase) path = await uploadMedia(bytes, mime);
        await transaction(async () => {
            previous = await db().prepare('SELECT path,thumbnail_path FROM gallery_objects WHERE media_id=?').get(id);
            const result = await db().prepare('UPDATE gallery_media SET mime=?,body=?,thumbnail=NULL,source=NULL WHERE id=? AND published IS NULL')
                .run(mime, cloudDatabase ? Buffer.alloc(0) : bytes, id);
            if (!result.changes) throw new Error('Unpublish this item before replacing its file.');
            if (path) await db().prepare('INSERT INTO gallery_objects VALUES(?,?,NULL) ON CONFLICT(media_id) DO UPDATE SET path=excluded.path,thumbnail_path=NULL').run(id, path);
        });
    } catch (error) {
        if (path) await removeMedia(path).catch(() => {});
        throw error;
    }
    if (previous) {
        await removeMedia(previous.path).catch(() => console.error('Old gallery object cleanup failed.'));
        if (previous.thumbnail_path) await removeMedia(previous.thumbnail_path).catch(() => console.error('Old thumbnail cleanup failed.'));
    }
}

export async function deleteMedia(id: string) {
    let previous: {path: string; thumbnail_path?: string} | undefined;
    await transaction(async () => {
        previous = await db().prepare('SELECT path,thumbnail_path FROM gallery_objects WHERE media_id=?').get(id);
        if (!(await db().prepare('DELETE FROM gallery_media WHERE id=? AND published IS NULL').run(id)).changes)
            throw new Error('Unpublish this item before deleting it.');
    });
    if (previous) {
        await removeMedia(previous.path).catch(() => console.error('Deleted gallery object cleanup failed.'));
        if (previous.thumbnail_path) await removeMedia(previous.thumbnail_path).catch(() => console.error('Deleted thumbnail cleanup failed.'));
    }
}
