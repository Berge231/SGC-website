import { DatabaseSync } from 'node:sqlite';
import { readFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { AsyncLocalStorage } from 'node:async_hooks';
import pg from 'pg';

const context = new AsyncLocalStorage();
let ready;
let sqlite;
let pool;
let queue = Promise.resolve();
export const cloudDatabase = Boolean(process.env.DATABASE_URL);

export function postgresSql(sql) {
    let index = 0;
    sql = sql.replaceAll('?', () => '$' + (++index))
        .replace(/BEGIN IMMEDIATE/g, 'BEGIN')
        .replace(/length\((body|thumbnail)\)/g, 'octet_length($1)');
    if (/INSERT OR IGNORE INTO/i.test(sql)) {
        sql = sql.replace(/INSERT OR IGNORE INTO/i, 'INSERT INTO') + ' ON CONFLICT DO NOTHING';
    }
    if (/INSERT OR REPLACE INTO gallery_draft/i.test(sql)) {
        sql = sql.replace(/INSERT OR REPLACE INTO/i, 'INSERT INTO')
            + ' ON CONFLICT(id) DO UPDATE SET layout=excluded.layout';
    }
    if (/INSERT OR REPLACE INTO gallery_instagram/i.test(sql)) {
        sql = sql.replace(/INSERT OR REPLACE INTO/i, 'INSERT INTO')
            + ' ON CONFLICT(id) DO UPDATE SET token=excluded.token,expires=excluded.expires';
    }
    if (/INSERT INTO (products|order_items|activity_log)\(/i.test(sql) && !/RETURNING|ON CONFLICT/i.test(sql)) {
        sql += ' RETURNING id';
    }
    return sql;
}

async function initialize() {
    const schema = cloudDatabase ? 'database/postgres.sql' : 'database/schema.sql';
    if (cloudDatabase) {
        const url = new URL(process.env.DATABASE_URL);
        for (const key of ['sslmode', 'sslrootcert', 'sslcert', 'sslkey']) url.searchParams.delete(key);
        pool = new pg.Pool({
            connectionString: url.href, max: 5, connectionTimeoutMillis: 15000,
            idleTimeoutMillis: 10000, allowExitOnIdle: true,
            ssl: { rejectUnauthorized: true, ...(process.env.DATABASE_CA_CERT ? {ca: process.env.DATABASE_CA_CERT.replaceAll('\\n', '\n')} : {}) },
        });
        await pool.query(readFileSync(resolve(schema), 'utf8'));
    } else {
        const file = process.env.DATABASE_PATH || resolve('storage/sgc.sqlite');
        if (file !== ':memory:') mkdirSync(dirname(file), {recursive: true});
        sqlite = new DatabaseSync(file);
        sqlite.exec('PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;');
        sqlite.exec(readFileSync(resolve(schema), 'utf8'));
    }
    const items = JSON.parse(readFileSync(resolve('database/catalog.json'), 'utf8'));
    if (cloudDatabase) {
        const values = items.flatMap(item => [item.id,item.name,item.kind,item.category,item.categoryLabel,
            item.price,item.desc || '',item.img || '',JSON.stringify(item)]);
        await execute('INSERT OR IGNORE INTO products(id,name,kind,category,category_label,price,description,image,metadata) VALUES'
            + items.map(() => '(?,?,?,?,?,?,?,?,?)').join(','), values, 'run');
    } else {
        for (const item of items) {
            await execute('INSERT OR IGNORE INTO products(id,name,kind,category,category_label,price,description,image,metadata) VALUES(?,?,?,?,?,?,?,?,?)',
                [item.id,item.name,item.kind,item.category,item.categoryLabel,item.price,item.desc || '',item.img || '',JSON.stringify(item)], 'run');
        }
    }
    // Existing catalogs retain their saved paths when the seed data changes.
    for (const item of items.filter(item => item.kind === 'bakery' && item.img?.startsWith('/sgc-bakery/Images/') && item.img.endsWith('.png'))) {
        const previousImage = item.img.replace('/Images/', '/Images/cakes/').replace(/\.png$/, '.webp');
        await execute("UPDATE products SET image=? WHERE kind='bakery' AND image=?", [item.img, previousImage], 'run');
    }
}

async function execute(sql, values, mode) {
    if (cloudDatabase) {
        const result = await (context.getStore()?.client || pool).query(postgresSql(sql), values);
        if (mode === 'all') return result.rows;
        if (mode === 'get') return result.rows[0];
        return {changes: result.rowCount, lastInsertRowid: result.rows?.[0]?.id};
    }
    if (mode === 'exec') return sqlite.exec(sql);
    return sqlite.prepare(sql)[mode](...values);
}

async function query(sql, values, mode) {
    await initializeDatabase();
    if (context.getStore()) return execute(sql, values, mode);
    if (cloudDatabase) return execute(sql, values, mode);
    // Keep queries outside a SQLite transaction from joining another request's transaction.
    const previous = queue;
    let release;
    queue = new Promise(resolve => { release = resolve; });
    await previous;
    try { return await execute(sql, values, mode); }
    finally { release(); }
}

export function db() {
    return {
        prepare(sql) {
            return {
                get: (...values) => query(sql, values, 'get'),
                all: (...values) => query(sql, values, 'all'),
                run: (...values) => query(sql, values, 'run'),
            };
        },
        exec: sql => query(sql, [], 'exec'),
    };
}

export async function transaction(work) {
    await initializeDatabase();
    if (context.getStore()) return work();
    let release;
    let client;
    if (cloudDatabase) client = await pool.connect();
    else {
        const previous = queue;
        queue = new Promise(resolve => { release = resolve; });
        await previous;
    }
    const run = sql => cloudDatabase ? client.query(sql) : sqlite.exec(sql);
    try {
        await run(cloudDatabase ? 'BEGIN' : 'BEGIN IMMEDIATE');
        if (cloudDatabase) await client.query('SELECT pg_advisory_xact_lock(830171)');
        const result = await context.run({client}, work);
        await run('COMMIT');
        return result;
    } catch (error) {
        await run('ROLLBACK');
        throw error;
    } finally {
        client?.release();
        release?.();
    }
}

export async function closeDatabase() {
    await ready;
    if (pool) await pool.end();
    if (sqlite) sqlite.close();
}

export async function backupSqlite(file) {
    if (cloudDatabase) throw new Error('Use Supabase database export or pg_dump for the hosted database.');
    await initializeDatabase();
    const {backup} = await import('node:sqlite');
    return backup(sqlite, file);
}

async function initializeDatabase() {
    ready ||= initialize().catch(async error => {
        if (pool) await pool.end().catch(() => {});
        if (sqlite) sqlite.close();
        pool = undefined;
        sqlite = undefined;
        ready = undefined;
        throw error;
    });
    await ready;
}
