import test, {mock} from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync, mkdtempSync, rmSync, rmdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {PGlite} from '@electric-sql/pglite';

test('SQLite migration preserves catalog edits, accounts, gallery groups and published state', async () => {
    const directory = mkdtempSync(join(tmpdir(),'sgc-migration-'));
    const file = join(directory,'source.sqlite');
    const source = new DatabaseSync(file);
    source.exec(readFileSync('database/schema.sql','utf8'));
    source.prepare("INSERT INTO users(id,name,email,phone,password_hash,role) VALUES('admin','Staff','staff@example.test','+250780000000','original-hash','admin')").run();
    source.prepare("INSERT INTO products(id,name,kind,category,category_label,price,metadata) VALUES(9100,'Edited cake','bakery','wedding','Wedding Cakes',12345,?)")
        .run(JSON.stringify({inclusions:[{name:'Candles',quantity:1}]}));
    source.prepare("INSERT INTO gallery_media(id,mime,body,caption,link,published) VALUES('image','image/png',?,'Activity photo','',?)")
        .run(Buffer.from([1,2,3]),JSON.stringify({size:'large',position:0,caption:'Activity photo',link:''}));
    source.exec("INSERT INTO gallery_batches VALUES('batch','Family day',123456); INSERT INTO gallery_batch_media VALUES('image','batch');");
    source.close();
    const postgres = new PGlite();
    mock.module('pg', {defaultExport:{Pool:class {
        async query(sql,values) {
            if (sql === 'SELECT pg_advisory_xact_lock(830171)') return {rows:[],rowCount:1};
            if (!values && sql.includes('CREATE TABLE')) {await postgres.exec(sql); return {rows:[],rowCount:0};}
            const result = await postgres.query(sql,values);
            return {rows:result.rows,rowCount:result.affectedRows || result.rows.length};
        }
        async connect() {return this;}
        release() {}
        async end() {}
    }}});
    process.env.DATABASE_URL='postgresql://test:test@localhost/test';
    process.env.SQLITE_SOURCE=file;
    process.env.SUPABASE_URL='https://example.supabase.co';
    process.env.SUPABASE_SERVICE_ROLE_KEY='test-key';
    const originalFetch = globalThis.fetch;
    const uploads = [];
    globalThis.fetch = async (url,options) => {
        if (String(url).includes('/bucket/') && !options.method) return Response.json({public:false});
        if (options.method === 'POST' && String(url).includes('/object/')) uploads.push(options.body);
        return Response.json({ok:true});
    };
    try {
        await import('../scripts/migrate-supabase.mjs');
        const users = (await postgres.query('SELECT * FROM users')).rows;
        assert.equal(users[0].password_hash,'original-hash');
        assert.equal(users[0].role,'admin');
        const products = (await postgres.query('SELECT * FROM products WHERE id=9100')).rows;
        assert.equal(Number(products[0].price),12345);
        assert.match(products[0].metadata,/Candles/);
        const media = (await postgres.query('SELECT * FROM gallery_media')).rows[0];
        assert.equal(media.body.length,0);
        assert.equal(JSON.parse(media.published).size,'large');
        assert.equal((await postgres.query('SELECT * FROM gallery_objects')).rows.length,1);
        assert.equal((await postgres.query('SELECT title FROM gallery_batches')).rows[0].title,'Family day');
        assert.deepEqual(Buffer.from(uploads[0]),Buffer.from([1,2,3]));
        assert.equal((await postgres.query('SELECT * FROM sessions')).rows.length,0);
    } finally {
        globalThis.fetch=originalFetch;
        await postgres.close();
        rmSync(file);
        rmdirSync(directory);
    }
});
