import { db } from '../lib/store.mjs';
console.log('Schema ready. Products:', db().prepare('SELECT COUNT(*) AS n FROM products').get().n);
