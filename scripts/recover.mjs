import { transaction, db, passwordHash, text } from '../lib/store.mjs';
const email = process.env.RECOVERY_EMAIL?.trim().toLowerCase();
const password = process.env.RECOVERY_PASSWORD;
if (!email || !password)
    throw new Error('After independently verifying identity, set RECOVERY_EMAIL and RECOVERY_PASSWORD for this local database-owner command.');
text(password, 'Password', 12, 128);
const user = (await db().prepare('SELECT id FROM users WHERE email=?').get(email));
if (!user)
    throw new Error('Account not found.');
await transaction(async () => {
    (await db().prepare('UPDATE users SET password_hash=? WHERE id=?').run(passwordHash(password), user.id));
    (await db().prepare('DELETE FROM sessions WHERE user_id=?').run(user.id));
});
console.log('Password updated and all sessions revoked.');
