import 'server-only';
import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto';
import { db } from './store.mjs';
import { addMedia, mediaLimit } from './gallery';
export function instagramConfig() {
    const { INSTAGRAM_APP_ID: id, INSTAGRAM_APP_SECRET: secret, INSTAGRAM_REDIRECT_URI: redirect, INSTAGRAM_USERNAME: username, INSTAGRAM_TOKEN_KEY: key, INSTAGRAM_API_VERSION: version } = process.env;
    if (!id || !secret || !redirect || !username || !key || !/^[0-9a-f]{64}$/i.test(key) || !/^v\d+\.\d+$/.test(version || ''))
        return null;
    return { id, secret, redirect, username, key: Buffer.from(key, 'hex'), version };
}
async function meta<T>(url: URL | string, options?: RequestInit): Promise<T> {
    const result = await fetch(url, { ...options, cache: 'no-store', signal: AbortSignal.timeout(12000) });
    if (!result.ok)
        throw new Error('Instagram could not complete the request. Reconnect if access has expired or been revoked.');
    return result.json();
}
export async function connectInstagram(code: string) {
    const config = instagramConfig();
    if (!config)
        throw new Error('Set up Instagram in the server environment first.');
    const form = new FormData();
    for (const [name, value] of Object.entries({ client_id: config.id, client_secret: config.secret,
        grant_type: 'authorization_code', redirect_uri: config.redirect, code }))
        form.set(name, value);
    const short = await meta < { access_token: string, data: { access_token: string }[] } > ('https://api.instagram.com/oauth/access_token', { method: 'POST', body: form });
    const shortToken = short.data?.[0]?.access_token || short.access_token;
    if (!shortToken)
        throw new Error('Instagram did not return an access token.');
    const exchange = new URL('https://graph.instagram.com/access_token');
    exchange.search = new URLSearchParams({ grant_type: 'ig_exchange_token',
        client_secret: config.secret, access_token: shortToken }).toString();
    const token = await meta < { access_token: string, expires_in: number } > (exchange);
    const profile = await graph < { username: string } > ('me', { fields: 'username' }, token.access_token);
    if (profile.username.toLowerCase() !== config.username.toLowerCase())
        throw new Error('Sign in with the configured official account.');
    const iv = randomBytes(12);
    const cipher = createCipheriv('aes-256-gcm', config.key, iv);
    cipher.setAAD(Buffer.from(`${config.id}:${config.username.toLowerCase()}`));
    const encrypted = Buffer.concat([cipher.update(token.access_token, 'utf8'), cipher.final()]);
    (await db().prepare('INSERT OR REPLACE INTO gallery_instagram VALUES(1,?,?)')
        .run(Buffer.concat([iv, cipher.getAuthTag(), encrypted]).toString('base64'), Date.now() + token.expires_in * 1000));
}
async function accessToken() {
    const config = instagramConfig();
    const row = (await db().prepare('SELECT token,expires FROM gallery_instagram WHERE id=1').get());
    if (!config || !row || Number(row.expires) <= Date.now())
        throw new Error('Connect or reconnect Instagram to browse posts.');
    const bytes = Buffer.from(String(row.token), 'base64');
    const decipher = createDecipheriv('aes-256-gcm', config.key, bytes.subarray(0, 12));
    decipher.setAAD(Buffer.from(`${config.id}:${config.username.toLowerCase()}`));
    decipher.setAuthTag(bytes.subarray(12, 28));
    return Buffer.concat([decipher.update(bytes.subarray(28)), decipher.final()]).toString('utf8');
}
async function graph<T>(path: string, fields: Record<string, string>, token?: string) {
    token ||= await accessToken();
    const url = new URL(`https://graph.instagram.com/${instagramConfig()?.version}/${path}`);
    url.search = new URLSearchParams(fields).toString();
    return meta < T > (url, { headers: { Authorization: `Bearer ${token}` } });
}
type Post = {
    id: string;
    media_type: string;
    media_product_type?: string;
    media_url?: string;
    thumbnail_url?: string;
    caption?: string;
    permalink: string;
    children?: {
        data: Post[];
    };
};
const fields = 'id,media_type,media_product_type,media_url,thumbnail_url,caption,permalink,children{id,media_type,media_url,thumbnail_url}';
export async function instagramPosts(after: string) {
    const result = await graph < { data: Post[], paging: { next: string, cursors: { after: string } } } > ('me/media',
        { fields, limit: '20', ...(after ? { after } : {}) });
    return {
        posts: (await Promise.all(result.data.map(async (post) => ({
            id: post.id, caption: post.caption, link: post.permalink,
            type: post.media_product_type === 'REELS' ? 'Reel' : post.media_type,
            preview: preview(post.children?.data[0] || post),
            imported: Boolean((await db().prepare('SELECT id FROM gallery_media WHERE source=?').get(post.id))),
        })))),
        after: result.paging?.next ? result.paging.cursors?.after : null,
    };
}
function mediaUrl(value?: string) {
    if (!value)
        return null;
    const url = new URL(value);
    return url.protocol === 'https:' && !url.port && !url.username && !url.password
        && /\.(cdninstagram\.com|fbcdn\.net)$/.test(url.hostname) ? url : null;
}
function preview(post: Post) {
    return mediaUrl(post.media_type === 'VIDEO' ? post.thumbnail_url : post.media_url)?.href;
}
async function download(value?: string) {
    const url = mediaUrl(value);
    if (!url)
        throw new Error('Instagram media is unavailable.');
    const response = await fetch(url, { redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(30000) });
    if (!response.ok || !response.body)
        throw new Error('Instagram media is unavailable.');
    const reader = response.body.getReader();
    const chunks: Uint8Array[] = [];
    let length = 0;
    for (;;) {
        const chunk = await reader.read();
        if (chunk.done)
            break;
        length += chunk.value.length;
        if (length > mediaLimit) {
            await reader.cancel();
            throw new Error('Instagram media exceeds 32 MB.');
        }
        chunks.push(chunk.value);
    }
    return Buffer.concat(chunks, length);
}
export async function importPost(id: string) {
    if (!/^\d{1,40}$/.test(id))
        throw new Error('Invalid Instagram post.');
    const token = (await accessToken());
    const profile = await graph < { user_id: string } > ('me', { fields: 'user_id' }, token);
    const post = await graph < Post & { owner: { id: string } } > (id, { fields: fields + ',owner' }, token);
    if (String(post.owner?.id) !== String(profile.user_id) || !profile.user_id)
        throw new Error('This post does not belong to the connected account.');
    const media = post.children?.data[0] || post;
    const body = await download(media.media_url);
    const thumbnail = media.thumbnail_url ? await download(media.thumbnail_url).catch(() => null) : null;
    (await addMedia(body, post.caption, post.permalink, post.id, thumbnail));
}
