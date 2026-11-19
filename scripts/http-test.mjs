// Run against an isolated server using the same DATABASE_PATH as this process.
import assert from 'node:assert/strict';
import { randomUUID, randomBytes } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { db, passwordHash } from '../lib/store.mjs';
const base = process.env.SGC_BASE_URL || 'http://localhost:3100';
if (!process.env.DATABASE_PATH)
    throw new Error('Set DATABASE_PATH to the isolated acceptance-test database used by the server.');
if (process.env.DATABASE_URL) throw new Error('Run this acceptance script against an isolated local SQLite database.');
const results = [];
const password = randomBytes(20).toString('hex'), suffix = randomUUID().slice(0, 8);
const email = `staff-${suffix}@example.test`;
const staffId = randomUUID();
(await db().prepare("INSERT INTO users(id,name,email,phone,password_hash,role) VALUES(?,?,?,?,?,'admin')").run(staffId, 'Demo Staff', email, '+250780000000', passwordHash(password)));
async function request(resource, input, cookie = '', origin = base) {
    const response = await fetch(`${base}/api/system/${resource}`, input === undefined ? { headers: { Cookie: cookie } } : { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: origin, Cookie: cookie }, body: JSON.stringify(input) });
    return { status: response.status, body: await response.json(), cookie: response.headers.get('set-cookie')?.split(';')[0] || cookie };
}
async function check(name, fn) { await fn(); results.push({ test: name, result: 'PASS' }); console.log('PASS', name); }
let customer, other, staff, bookingId, orderId;
await check('Public pages and catalog respond', async () => {
    for (const path of ['/', '/apartments', '/sgc-bakery', '/food-and-drinks-menu', '/login', '/register'])
        assert.equal((await fetch(base + path)).status, 200);
    assert.equal((await request('catalog?kind=bakery')).body.items.length, 12);
});
await check('Protected pages redirect guests; protected API returns 401', async () => { const page = await fetch(base + '/admin', { redirect: 'manual' }); assert.equal(page.status, 307); assert.equal((await request('records')).status, 401); });
await check('Cross-origin mutation is rejected', async () => assert.equal((await request('register', { email: 'cross@example.test' }, '', 'https://attacker.invalid')).status, 403));
await check('Registration creates an authenticated customer; injected admin role ignored', async () => { const r = await request('register', { name: 'Demo Customer', email: `customer-${suffix}@example.test`, phone: '+250780000001', password, role: 'admin' }); assert.equal(r.status, 200); customer = r.cookie; const me = await request('me', undefined, customer); assert.equal(me.body.user.role, 'customer'); });
await check('Separate customer account is created', async () => { const r = await request('register', { name: 'Other Customer', email: `other-${suffix}@example.test`, phone: '+250780000002', password }); assert.equal(r.status, 200); other = r.cookie; });
await check('Booking persists and duplicate retries return same reference', async () => { const input = { kind: 'event', service: 'Silver Play Package', startDate: '2099-01-15', guests: 10, requestKey: randomUUID() }; const a = await request('bookings', input, customer), b = await request('bookings', input, customer); assert.equal(a.status, 201); assert.equal(a.body.id, b.body.id); bookingId = a.body.id; });
await check('Apartment dates are validated', async () => { const r = await request('bookings', { kind: 'apartment', service: 'Executive Studio Suite', startDate: '2099-01-15', endDate: '2099-01-14', guests: 2, requestKey: randomUUID() }, customer); assert.equal(r.status, 400); });
await check('Checkout quote uses server prices before submission', async () => { const r = await request('quote', { items: [{ id: 101, quantity: 2, portion: 'Half', unitPrice: 1 }] }, customer); assert.equal(r.status, 200); assert.equal(r.body.total, 30000); });
await check('Cake order persists with authoritative price and inclusions', async () => { const r = await request('orders', { items: [{ id: 9100, quantity: 1, unitPrice: 1 }], requestKey: randomUUID() }, customer); assert.equal(r.status, 201); orderId = r.body.id; const history = await request('records', undefined, customer); const order = history.body.orders.find(o => o.id === orderId); assert.equal(order.total, 200000); assert.ok(JSON.parse(order.items[0].inclusions).length > 0); });
await check('Customers cannot view another customer history or change staff data', async () => { const r = await request('records', undefined, other); assert.equal(r.body.orders.length, 0); assert.equal(r.body.bookings.length, 0); assert.equal((await request('status', { kind: 'order', id: orderId, status: 'confirmed' }, other)).status, 403); assert.equal((await request('product', { name: 'Forged' }, other)).status, 403); });
await check('Admin sign-in grants staff access', async () => { const r = await request('login', { email, password }); assert.equal(r.status, 200); staff = r.cookie; assert.equal((await request('me', undefined, staff)).body.user.role, 'admin'); assert.equal((await fetch(base + '/admin', { headers: { Cookie: staff } })).status, 200); });
await check('Admin changes are visible to customer; invalid status jumps fail', async () => { assert.equal((await request('status', { kind: 'booking', id: bookingId, status: 'confirmed' }, staff)).status, 200); assert.equal((await request('status', { kind: 'order', id: orderId, status: 'completed' }, staff)).status, 400); assert.equal((await request('records', undefined, customer)).body.bookings.find(b => b.id === bookingId).status, 'confirmed'); });
await check('Admin catalog changes reach public menus', async () => { const r = await request('product', { name: 'Acceptance Party Cake', kind: 'bakery', category: 'other-parties', categoryLabel: 'Other Parties Cakes', price: 18000, active: true }, staff); assert.equal(r.status, 200); assert.ok((await request('catalog?kind=bakery')).body.items.some(p => p.id === r.body.id)); await request('product', { id: r.body.id, name: 'Acceptance Party Cake', kind: 'bakery', category: 'other-parties', categoryLabel: 'Other Parties Cakes', price: 18000, active: false }, staff); });
await check('Logout revokes the session', async () => { assert.equal((await request('logout', {}, other)).status, 200); assert.equal((await request('records', undefined, other)).status, 401); });
mkdirSync('test-results', { recursive: true });
writeFileSync('test-results/http-results.json', JSON.stringify({ date: new Date().toISOString(), base, results }, null, 2));
writeFileSync('test-results/visual-demo.json', JSON.stringify({ email, password, customerEmail: `customer-${suffix}@example.test` }, null, 2));
console.log(`${results.length} HTTP acceptance checks passed. Isolated demonstration access is stored in ignored test-results/visual-demo.json.`);
