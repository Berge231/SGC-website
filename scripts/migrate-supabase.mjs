import {DatabaseSync, backup} from 'node:sqlite';
import {mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {db, transaction} from '../lib/store.mjs';
import {closeDatabase} from '../lib/database.mjs';
import {initializeStorage, uploadMedia, removeMedia} from '../lib/media-storage.mjs';

if (!process.env.DATABASE_URL) throw new Error('Set DATABASE_URL to the Supabase session pooler connection string.');
const sourcePath = resolve(process.env.SQLITE_SOURCE || 'storage/sgc.sqlite');
const source = new DatabaseSync(sourcePath, {readOnly:true});
mkdirSync('storage/backups', {recursive:true});
const backupPath = resolve('storage/backups/before-supabase-' + Date.now() + '.sqlite');
await backup(source, backupPath);
source.close();
const snapshot = new DatabaseSync(backupPath, {readOnly:true});
const uploaded = [];
const tables = ['users','products','orders','order_items','bookings','activity_log',
    'gallery_media','gallery_draft','gallery_batches','gallery_batch_media','home_events'];
const objects = [];
let committed = false;
try {
    await db().prepare('SELECT 1 AS ready').get();
    for (const table of ['users','orders','bookings','gallery_media','home_events']) {
        const count = await db().prepare(`SELECT count(*) AS n FROM ${table}`).get();
        if (Number(count.n)) throw new Error('Migration requires an unused target database. Existing records found in ' + table);
    }
    await initializeStorage();
    const sourceTables = new Set(snapshot.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map(row=>row.name));
    if (sourceTables.has('gallery_media')) {
        const media = snapshot.prepare('SELECT id,mime FROM gallery_media').all();
        for (const item of media) {
            const row = snapshot.prepare('SELECT body,thumbnail FROM gallery_media WHERE id=?').get(item.id);
            if (!row.body?.length) throw new Error('Source gallery file is unavailable. Migration stopped.');
            const path = await uploadMedia(Buffer.from(row.body), item.mime);
            uploaded.push(path);
            let thumbnailPath = null;
            if (row.thumbnail?.length) {
                thumbnailPath = await uploadMedia(Buffer.from(row.thumbnail), 'image/jpeg');
                uploaded.push(thumbnailPath);
            }
            objects.push({id:item.id,path,thumbnailPath});
        }
    }
    await transaction(async () => {
        for (const table of tables) {
            if (!sourceTables.has(table)) continue;
            const columns = snapshot.prepare(`PRAGMA table_info("${table}")`).all().map(row=>row.name);
            const select = table === 'gallery_media'
                ? columns.map(column=>column === 'body' ? "X'' AS body" : column === 'thumbnail' ? 'NULL AS thumbnail' : `"${column}"`).join(',')
                : '*';
            const rows = snapshot.prepare(`SELECT ${select} FROM "${table}"`).all();
            const names = columns.map(column=>`"${column}"`).join(',');
            const updates = columns.filter(column=>column!=='id').map(column=>`"${column}"=excluded."${column}"`).join(',');
            const conflict = table === 'products' ? ` ON CONFLICT(id) DO UPDATE SET ${updates}` : '';
            for (const row of rows) await db().prepare(`INSERT INTO "${table}"(${names}) VALUES(${columns.map(()=>'?').join(',')})${conflict}`)
                .run(...columns.map(column=>row[column] instanceof Uint8Array ? Buffer.from(row[column]) : row[column]));
            console.log('Transferred', table, rows.length, 'records');
        }
        for (const object of objects) await db().prepare('INSERT INTO gallery_objects VALUES(?,?,?)')
            .run(object.id, object.path, object.thumbnailPath);
        // Imported explicit IDs must not collide with newly created records.
        for (const table of ['products','order_items','activity_log']) {
            await db().exec(`SELECT setval(pg_get_serial_sequence('${table}','id'), GREATEST(COALESCE((SELECT MAX(id) FROM ${table}),0)+1,1000000),false)`);
        }
    });
    committed = true;
    console.log('Migration completed. Existing passwords are preserved. Sign in again to create a new session.');
    console.log('Local backup:', backupPath);
} finally {
    if (!committed) {
        for (const path of uploaded) await removeMedia(path).catch(()=>console.error('Storage cleanup failed for',path));
    }
    snapshot.close();
    await closeDatabase();
}
