import {randomUUID} from 'node:crypto';

export function storageConfig() {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) throw new Error('Configure SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY for media storage.');
    const origin = new URL(url);
    if (origin.protocol !== 'https:') throw new Error('Supabase Storage requires HTTPS.');
    return {url: origin.origin, key, bucket: process.env.SUPABASE_STORAGE_BUCKET || 'sgc-gallery'};
}

async function storage(path, options = {}) {
    const config = storageConfig();
    return fetch(config.url + '/storage/v1/' + path, {
        ...options, cache: 'no-store', signal: AbortSignal.timeout(60000),
        headers: {apikey: config.key, Authorization: 'Bearer ' + config.key, ...options.headers},
    });
}

function objectPath(path) {
    const {bucket} = storageConfig();
    return encodeURIComponent(bucket) + '/' + path.split('/').map(encodeURIComponent).join('/');
}

export async function uploadMedia(bytes, mime, path = 'media/' + randomUUID()) {
    const result = await storage('object/' + objectPath(path), {
        method: 'POST', headers: {'Content-Type': mime, 'x-upsert': 'false'}, body: bytes,
    });
    if (!result.ok) throw new Error('Media upload failed. Check the private storage bucket and available capacity.');
    return path;
}

export async function removeMedia(path) {
    if (!path) return;
    const result = await storage('object/' + encodeURIComponent(storageConfig().bucket), {
        method:'DELETE', headers:{'Content-Type':'application/json'}, body:JSON.stringify({prefixes:[path]}),
    });
    if (!result.ok) throw new Error('Could not remove the stored media file.');
}

export async function downloadMedia(path, range) {
    return storage('object/authenticated/' + objectPath(path), {headers: range ? {Range:range} : {}});
}

export async function initializeStorage() {
    const {bucket} = storageConfig();
    const current = await storage('bucket/' + encodeURIComponent(bucket));
    if (current.ok) {
        const info = await current.json();
        if (info.public) throw new Error('Gallery bucket must be private. Change its visibility in Supabase Storage.');
        return;
    }
    if (current.status !== 404 && current.status !== 400) throw new Error('Could not inspect Supabase Storage.');
    const response = await storage('bucket', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({id:bucket,name:bucket,public:false,file_size_limit:33554432,
            allowed_mime_types:['image/jpeg','image/png','image/webp','video/mp4']}),
    });
    if (!response.ok) throw new Error('Could not create the private gallery bucket.');
}
