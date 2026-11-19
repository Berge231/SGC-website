import { db, passwordHash } from '../lib/store.mjs';
import { randomBytes, randomUUID } from 'node:crypto';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
const file = 'storage/LOCAL_ACCESS.txt';
if (existsSync(file)) {
    console.log('Local access file already exists at storage/LOCAL_ACCESS.txt. Existing passwords were not changed.');
    process.exit(0);
}
const accounts = [{ name: 'Local Administrator', email: 'admin@sgc.example.test', role: 'admin' }, { name: 'Local Demo Customer', email: 'customer@sgc.example.test', role: 'customer' }];
if (accounts.some(a => db().prepare('SELECT id FROM users WHERE email=?').get(a.email)))
    throw new Error('A demo account already exists. Use the documented recovery workflow rather than overwriting credentials.');
const credentials = [];
db().exec('BEGIN IMMEDIATE');
try {
    for (const account of accounts) {
        const password = randomBytes(18).toString('base64url');
        db().prepare('INSERT INTO users(id,name,email,phone,password_hash,role) VALUES(?,?,?,?,?,?)').run(randomUUID(), account.name, account.email, '+250780000000', passwordHash(password), account.role);
        credentials.push(`${account.role.toUpperCase()}\nEmail: ${account.email}\nPassword: ${password}`);
    }
    db().exec('COMMIT');
}
catch (error) {
    db().exec('ROLLBACK');
    throw error;
}
mkdirSync('storage', { recursive: true });
writeFileSync(file, `LOCAL DEMONSTRATION ACCESS — do not publish or include in source submission.\nSign in at /login.\n\n${credentials.join('\n\n')}\n`);
console.log('Two local demonstration accounts created. Read storage/LOCAL_ACCESS.txt privately.');
