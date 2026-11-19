import { db, passwordHash, text } from '../lib/store.mjs';
import { randomUUID } from 'node:crypto';
const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD;
if (!email || !password) {
    console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD (12–128 characters) for this command. No default password is provided.');
    process.exit(1);
}
text(password, 'Password', 12, 128);
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    throw new Error('Invalid admin email.');
const existing = (await db().prepare('SELECT id FROM users WHERE email=?').get(email));
if (existing) {
    console.error('Account already exists. Use the recovery command to change its password; role changes require an explicit database-owner operation.');
    process.exit(1);
}
(await db().prepare("INSERT INTO users(id,name,email,phone,password_hash,role) VALUES(?,?,?,?,?,'admin')").run(randomUUID(), process.env.ADMIN_NAME || 'SGC Administrator', email, process.env.ADMIN_PHONE || '+250789754718', passwordHash(password)));
console.log('Administrator created. Sign in through /login.');
