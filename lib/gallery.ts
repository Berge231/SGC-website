import 'server-only';
import { randomUUID } from 'node:crypto';
import { db } from './store.mjs';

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

export function gallery(publishedOnly = false): Tile[] {
    const rows = db().prepare(`SELECT id,mime,thumbnail IS NOT NULL AS thumbnail,
        caption,link,published,
        (SELECT batch_id FROM gallery_batch_media WHERE media_id=gallery_media.id) batch_id,
        (SELECT title FROM gallery_batches WHERE id=(SELECT batch_id FROM gallery_batch_media WHERE media_id=gallery_media.id)) batch_title,
        (SELECT created_at FROM gallery_batches WHERE id=(SELECT batch_id FROM gallery_batch_media WHERE media_id=gallery_media.id)) batch_created
        FROM gallery_media
        ${publishedOnly ? 'WHERE published IS NOT NULL' : ''} ORDER BY created_at DESC,id`).all() as Record<string, unknown>[];
    return rows.map((row): Tile => ({
        id: String(row.id), mime: String(row.mime), thumbnail: Boolean(row.thumbnail),
        caption: String(row.caption), link: String(row.link), size: 'medium' as const,
        position: -1, ...(row.published ? JSON.parse(String(row.published)) : {}),
        batchId: String(row.batch_id || 'previous'),
        batchTitle: String(row.batch_title || 'Previous activities'),
        batchCreated: Number(row.batch_created || 0),
    })).sort((a, b) => (a.position < 0 ? Infinity : a.position) - (b.position < 0 ? Infinity : b.position));
}

export function savedDraft(library: Tile[]): Tile[] {
    const row = db().prepare('SELECT layout FROM gallery_draft WHERE id=1').get();
    if (!row) return library.filter(item => item.position >= 0);
    const layout = JSON.parse(String(row.layout)) as Pick<Tile, 'id' | 'size' | 'caption' | 'link' | 'position'>[];
    const byId = new Map(library.map(item => [item.id, item]));
    return layout.flatMap(item => {
        const media = byId.get(item.id);
        return media ? [{...media, ...item}] : [];
    });
}

export function instagramLink(value: unknown) {
    if (!value) return '';
    const url = new URL(String(value));
    if (url.protocol !== 'https:' || !['instagram.com', 'www.instagram.com'].includes(url.host)
        || !/^\/(p|reel|tv)\/[\w-]+\/?$/.test(url.pathname)) {
        throw new Error('Enter an Instagram post or Reel link.');
    }
    return `https://www.instagram.com${url.pathname}`;
}

export function mediaType(data: Buffer) {
    if (data.length > mediaLimit) throw new Error('Media must be 32 MB or smaller.');
    if (data.subarray(0, 3).equals(Buffer.from([255, 216, 255]))) return 'image/jpeg';
    if (data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return 'image/png';
    if (data.toString('ascii', 0, 4) === 'RIFF' && data.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
    if (data.toString('ascii', 4, 8) === 'ftyp' && /^(isom|iso[2-9]|mp4[12]|avc1|dash|M4V )$/.test(data.toString('ascii', 8, 12))) return 'video/mp4';
    throw new Error('Choose a JPEG, PNG, WebP, or MP4 file.');
}

export function addMedia(body: Buffer, caption = '', link = '', source: string | null = null, thumbnail: Buffer | null = null) {
    const id = randomUUID();
    const mime = mediaType(body);
    if (thumbnail && mediaType(thumbnail) !== 'image/jpeg') thumbnail = null;
    db().prepare('INSERT OR IGNORE INTO gallery_media(id,source,mime,body,thumbnail,caption,link) VALUES(?,?,?,?,?,?,?)')
        .run(id, source, mime, body, thumbnail, caption.slice(0, 2200), instagramLink(link));
    return id;
}
