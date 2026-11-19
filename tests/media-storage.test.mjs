import test from 'node:test';
import assert from 'node:assert/strict';
import {initializeStorage, uploadMedia, downloadMedia, removeMedia} from '../lib/media-storage.mjs';

test('private storage initialization, upload and video range access', async () => {
    process.env.SUPABASE_URL = 'https://example.supabase.co';
    process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-server-key';
    const original = globalThis.fetch;
    const requests = [];
    globalThis.fetch = async (url, options) => {
        requests.push({url,options});
        if (String(url).endsWith('/bucket/sgc-gallery')) return Response.json({public:false});
        if (String(url).includes('/object/authenticated/'))
            return new Response(new Uint8Array([1,2]), {status:206,headers:{'Content-Range':'bytes 0-1/3'}});
        return Response.json({ok:true});
    };
    try {
        await initializeStorage();
        const path = await uploadMedia(Buffer.from([1,2,3]), 'video/mp4');
        assert.match(path,/^media\//);
        const response = await downloadMedia(path,'bytes=0-1');
        assert.equal(response.status,206);
        assert.equal((await response.arrayBuffer()).byteLength,2);
        assert.equal(requests.at(-1).options.headers.Range,'bytes=0-1');
        assert.equal(requests.at(-1).options.headers.Authorization,'Bearer test-server-key');
        await removeMedia(path);
        assert.deepEqual(JSON.parse(requests.at(-1).options.body).prefixes,[path]);
        globalThis.fetch = async () => Response.json({public:true});
        await assert.rejects(initializeStorage(),/private/);
    } finally {globalThis.fetch = original;}
});
