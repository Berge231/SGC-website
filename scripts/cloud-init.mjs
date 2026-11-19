import {db} from '../lib/store.mjs';
import {closeDatabase} from '../lib/database.mjs';
import {initializeStorage} from '../lib/media-storage.mjs';
if (!process.env.DATABASE_URL) throw new Error('Set DATABASE_URL for Supabase.');
try {
    await db().prepare('SELECT 1 AS ready').get();
    await initializeStorage();
    console.log('Supabase schema, catalog seed and private gallery bucket are ready.');
} finally { await closeDatabase(); }
