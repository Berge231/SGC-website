import { db, passwordHash, text } from '../lib/store.mjs';
const email = process.env.RECOVERY_EMAIL?.trim().toLowerCase();
const password = process.env.RECOVERY_PASSWORD;
if (!email || !password)
    throw new Error('After independently verifying identity, set RECOVERY_EMAIL and RECOVERY_PASSWORD for this local database-owner command.');
text(password, 'Password', 12, 128);
const user = db().prepare('SELECT id FROM users WHERE email=?').get(email);
if (!user)
    throw new Error('Account not found.');
db().exec('BEGIN IMMEDIATE');
try {
    db().prepare('UPDATE users SET password_hash=? WHERE id=?').run(passwordHash(password), user.id);
    db().prepare('DELETE FROM sessions WHERE user_id=?').run(user.id);
    db().exec('COMMIT');
}
catch (error) {
    db().exec('ROLLBACK');
    throw error;
}
console.log('Password updated and all sessions revoked.');
