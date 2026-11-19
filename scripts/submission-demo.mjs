import {closeDatabase} from '../lib/database.mjs';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { randomUUID, randomBytes } from 'node:crypto';
import assert from 'node:assert/strict';
if (process.env.DATABASE_URL) throw new Error('Clear DATABASE_URL before creating a local demonstration package.');
const directory = resolve('demo');
const file = resolve(directory, 'sgc.sqlite');
const access = resolve(directory, 'DEMO_ACCESS.txt');
if (existsSync(file) || existsSync(access)) {
    if (!existsSync(file) || !existsSync(access))
        throw new Error('Incomplete demonstration package. Preserve existing files and resolve the missing file before proceeding.');
    console.log('Existing packaged demonstration preserved. Login details: demo/DEMO_ACCESS.txt');
    process.exit(0);
}
mkdirSync(directory, { recursive: true });
process.env.DATABASE_PATH = file;
const { db, createCustomer, passwordHash, createBooking, createOrder, records, changeStatus, passwordMatches, services, today } = await import('../lib/store.mjs');
const accounts = [
    { name: 'Demonstration Administrator', email: 'admin@sgc.example.test', role: 'admin' },
    { name: 'Customer One', email: 'customer.one@example.test', role: 'customer' },
    { name: 'Customer Two', email: 'customer.two@example.test', role: 'customer' },
].map(account => ({ ...account, password: randomBytes(15).toString('base64url'), id: randomUUID() }));
const [admin, one, two] = accounts;
(await db().prepare("INSERT INTO users(id,name,email,phone,password_hash,role) VALUES(?,?,?,?,?,'admin')").run(admin.id, admin.name, admin.email, '+250780000000', passwordHash(admin.password)));
for (const customer of [one, two])
    customer.id = (await createCustomer({ ...customer, phone: '+250780000001' }));
const start = new Date(`${today()}T00:00:00Z`);
start.setUTCDate(start.getUTCDate() + 14);
const end = new Date(start);
end.setUTCDate(end.getUTCDate() + 2);
const dates = { startDate: start.toISOString().slice(0, 10), endDate: end.toISOString().slice(0, 10) };
const oneBooking = (await createBooking(one.id, { kind: 'event', service: services.event[0], ...dates, guests: 10, notes: 'Fictional demonstration: Customer One celebration.', requestKey: randomUUID() }));
const twoBooking = (await createBooking(two.id, { kind: 'apartment', service: services.apartment[0], ...dates, guests: 2, notes: 'Fictional demonstration: Customer Two stay.', requestKey: randomUUID() }));
const oneOrder = (await createOrder(one.id, { items: [{ id: 9100, quantity: 1 }], notes: 'Fictional demonstration: wedding cake request.', requestKey: randomUUID() }));
const twoOrder = (await createOrder(two.id, { items: [{ id: 101, portion: 'Half', quantity: 2 }], notes: 'Fictional demonstration: food order.', requestKey: randomUUID() }));
(await changeStatus(admin, 'booking', oneBooking, 'confirmed'));
(await changeStatus(admin, 'order', twoOrder, 'confirmed'));
// Validate the actual packaged database, including both directions of isolation.
const first = (await records(one)), second = (await records(two)), staff = (await records(admin));
assert.deepEqual(first.orders.map(row => row.id), [oneOrder]);
assert.deepEqual(first.bookings.map(row => row.id), [oneBooking]);
assert.deepEqual(second.orders.map(row => row.id), [twoOrder]);
assert.deepEqual(second.bookings.map(row => row.id), [twoBooking]);
assert.equal(staff.orders.length, 2);
assert.equal(staff.bookings.length, 2);
(await assert.rejects(async () => (await changeStatus(one, 'order', twoOrder, 'preparing'))));
for (const account of accounts) {
    const row = (await db().prepare('SELECT password_hash FROM users WHERE id=?').get(account.id));
    assert.ok(passwordMatches(account.password, String(row.password_hash)));
    assert.notEqual(row.password_hash, account.password);
}
(await db().exec('PRAGMA wal_checkpoint(TRUNCATE)'));
await closeDatabase();
writeFileSync(access, `SGC LOCAL DEMONSTRATION ACCOUNTS\nFictional data only. Shared with the submission for evaluation.\nRun npm ci, then npm run demo:run. Open the printed Local URL and sign in at /login.\n\n${accounts.map(a => `${a.role.toUpperCase()} — ${a.name}\nEmail: ${a.email}\nPassword: ${a.password}`).join('\n\n')}\n\nCustomer One and Customer Two each have their own booking and order.\nCustomers cannot view each other's records. The administrator can manage both.\nThese supplied credentials are for the local demonstration, not public deployment.\n`);
writeFileSync(resolve(directory, 'README.md'), `# Packaged local demonstration\n\nIncludes a SQLite runtime database with one administrator, two customers, two orders and two bookings. All data is fictional. Database passwords are salted hashes; evaluator login passwords are intentionally supplied in DEMO_ACCESS.txt.\n\nFrom the extracted project root run npm ci and npm run demo:run. No manual import is required. This command selects demo/sgc.sqlite without replacing storage/sgc.sqlite.\n\nCustomer One sees only their own booking and order. Customer Two sees only theirs. The administrator sees both customers' requests in /admin and can update permitted statuses or manage the catalog. Access control is enforced in the application, not by including passwords in the archive. Anyone who receives the database file can inspect its fictional records directly outside the application. Real customer databases are not included.\n`);
console.log('Packaged demo created and verified: two-way customer isolation, admin visibility, status permissions and hashed passwords.');
