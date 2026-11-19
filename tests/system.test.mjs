import test from 'node:test';
import assert from 'node:assert/strict';
process.env.DATABASE_PATH = ':memory:';
delete process.env.DATABASE_URL;
const { db, createCustomer, passwordMatches, createSession, sessionUser, digest, createBooking, createOrder, records, changeStatus, saveProduct, catalog, services, throttle } = await import('../lib/store.mjs');
const alice = (await createCustomer({ name: 'Alice Example', email: 'alice@example.test', phone: '+250780000001', password: 'a long test password' }));
const bob = (await createCustomer({ name: 'Bob Example', email: 'bob@example.test', phone: '+250780000002', password: 'another test password' }));
(await db().prepare("UPDATE users SET role='admin' WHERE id=?").run(bob));
const customer = { id: alice, role: 'customer' }, admin = { id: bob, role: 'admin' };
test('schema migrations, foreign keys, and cake-only seed', async () => {
    assert.equal((await db().prepare('PRAGMA foreign_keys').get()).foreign_keys, 1);
    assert.equal((await db().prepare('SELECT MAX(version) AS version FROM schema_migrations').get()).version, 2);
    assert.equal((await catalog('bakery')).length, 12);
    assert.ok((await catalog('bakery')).every(p => ['wedding', 'other-parties'].includes(p.category)));
});
test('passwords are salted, verified, and never stored in plaintext', async () => {
    const row = (await db().prepare('SELECT password_hash FROM users WHERE id=?').get(alice));
    assert.ok(passwordMatches('a long test password', row.password_hash));
    assert.ok(!passwordMatches('wrong password', row.password_hash));
    assert.notEqual(row.password_hash, 'a long test password');
});
test('registration validates identity and prevents duplicate email / role injection', async () => {
    (await assert.rejects(async () => (await createCustomer({ name: 'A', email: 'bad', phone: 'bad', password: 'short' }))));
    (await assert.rejects(async () => (await createCustomer({ name: 'Again Example', email: 'ALICE@example.test', phone: '+250780000001', password: 'a long test password' }))));
    const id = (await createCustomer({ name: 'Injected Role', email: 'role@example.test', phone: '+250780000003', password: 'a long test password', role: 'admin' }));
    assert.equal((await db().prepare('SELECT role FROM users WHERE id=?').get(id)).role, 'customer');
});
test('sessions are opaque, hashed, expire and can be revoked', async () => {
    const token = (await createSession(alice));
    assert.equal((await sessionUser(token)).id, alice);
    assert.equal((await db().prepare('SELECT token_hash FROM sessions WHERE token_hash=?').get(token)), undefined);
    (await db().prepare('UPDATE sessions SET expires_at=0 WHERE token_hash=?').run(digest(token)));
    assert.equal((await sessionUser(token)), null);
    const second = (await createSession(alice));
    (await db().prepare('DELETE FROM sessions WHERE token_hash=?').run(digest(second)));
    assert.equal((await sessionUser(second)), null);
});
test('booking validation rejects invalid dates, reversed stays, invalid services and guest counts', async () => {
    const input = { kind: 'apartment', service: services.apartment[0], startDate: '2099-01-10', endDate: '2099-01-11', guests: 2, requestKey: 'booking-validation' };
    (await assert.rejects(async () => (await createBooking(alice, { ...input, startDate: '2000-01-01' }))));
    (await assert.rejects(async () => (await createBooking(alice, { ...input, endDate: '2099-01-09' }))));
    (await assert.rejects(async () => (await createBooking(alice, { ...input, startDate: '2099-02-30' }))));
    (await assert.rejects(async () => (await createBooking(alice, { ...input, guests: 0 }))));
    (await assert.rejects(async () => (await createBooking(alice, { ...input, service: 'Invented suite' }))));
});
test('booking saves pending, duplicate retries return the same reference, customers see only their records', async () => {
    const input = { kind: 'event', service: services.event[0], startDate: '2099-01-10', guests: 10, requestKey: 'booking-idempotency' };
    const id = (await createBooking(alice, input));
    assert.equal((await createBooking(alice, input)), id);
    assert.equal((await records(customer)).bookings.find(b => b.id === id).status, 'pending');
    assert.equal((await records({ id: bob, role: 'customer' })).bookings.length, 0);
    assert.ok((await records(admin)).bookings.some(b => b.id === id));
});
test('server ignores forged prices; order line snapshots preserve original prices and inclusions', async () => {
    const input = { items: [{ id: 9100, quantity: 2, unitPrice: 1 }], requestKey: 'order-snapshot' };
    const id = (await createOrder(alice, input));
    assert.equal((await createOrder(alice, input)), id);
    const order = (await records(customer)).orders.find(o => o.id === id);
    assert.equal(order.total, 400000);
    assert.equal(order.items[0].unit_price, 200000);
    assert.ok(JSON.parse(order.items[0].inclusions).length > 0);
    (await db().prepare('UPDATE products SET price=250000 WHERE id=9100').run());
    assert.equal((await records(customer)).orders.find(o => o.id === id).total, 400000);
    (await db().prepare('UPDATE products SET price=200000 WHERE id=9100').run());
});
test('portion pricing, inactive products and bad quantities are enforced; failed orders roll back', async () => {
    (await assert.rejects(async () => (await createOrder(alice, { items: [{ id: 101, quantity: 1 }], requestKey: 'portion-missing' }))));
    const id = (await createOrder(alice, { items: [{ id: 101, quantity: 2, portion: 'Half' }], requestKey: 'portion-valid' }));
    assert.equal((await records(customer)).orders.find(o => o.id === id).total, 30000);
    (await assert.rejects(async () => (await createOrder(alice, { items: [{ id: 101, quantity: -1 }], requestKey: 'quantity-invalid' }))));
    const before = (await db().prepare('SELECT COUNT(*) AS n FROM orders').get()).n;
    (await assert.rejects(async () => (await createOrder(alice, { items: [{ id: 9100, quantity: 1 }, { id: 999999, quantity: 1 }], requestKey: 'rollback-invalid' }))));
    assert.equal((await db().prepare('SELECT COUNT(*) AS n FROM orders').get()).n, before);
    (await db().prepare('UPDATE products SET active=0 WHERE id=9100').run());
    (await assert.rejects(async () => (await createOrder(alice, { items: [{ id: 9100, quantity: 1 }], requestKey: 'inactive-invalid' }))));
    (await db().prepare('UPDATE products SET active=1 WHERE id=9100').run());
});
test('only administrators can change statuses, valid lifecycle and audit log are enforced', async () => {
    const id = (await records(customer)).orders[0].id;
    (await assert.rejects(async () => (await changeStatus(customer, 'order', id, 'confirmed'))));
    (await assert.rejects(async () => (await changeStatus(admin, 'order', id, 'completed'))));
    for (const status of ['confirmed', 'preparing', 'ready', 'completed'])
        (await changeStatus(admin, 'order', id, status));
    (await assert.rejects(async () => (await changeStatus(admin, 'order', id, 'pending'))));
    assert.equal((await db().prepare('SELECT COUNT(*) AS n FROM activity_log WHERE record_id=?').get(id)).n, 4);
});
test('catalog creation/editing is admin-only, persisted, and restricted to valid bakery categories', async () => {
    const input = { name: 'Test Party Cake', kind: 'bakery', category: 'other-parties', categoryLabel: 'Other Parties Cakes', price: 19000, active: true };
    (await assert.rejects(async () => (await saveProduct(customer, input))));
    (await assert.rejects(async () => (await saveProduct(admin, { ...input, category: 'breads' }))));
    const id = (await saveProduct(admin, input));
    assert.equal((await catalog('bakery')).find(p => p.id === id).price, 19000);
    (await saveProduct(admin, { ...input, id, price: 21000, active: false }));
    assert.ok(!(await catalog('bakery')).some(p => p.id === id));
});
test('authentication throttling rejects repeated attempts', async () => {
    for (let i = 0; i < 10; i++)
        (await throttle('test-rate'));
    (await assert.rejects(async () => (await throttle('test-rate'))));
});
test('staff can edit portions and package extras; malformed options are rejected', async () => {
    const cake = { name: 'Option Test Cake', kind: 'bakery', category: 'wedding', price: 30000, active: true, inclusions: JSON.stringify([{ name: 'Topper', quantity: 2 }]) };
    const id = (await saveProduct(admin, cake));
    assert.deepEqual((await catalog('bakery')).find(p => p.id === id).inclusions, [{ name: 'Topper', quantity: 2 }]);
    (await assert.rejects(async () => (await saveProduct(admin, { ...cake, inclusions: JSON.stringify([{ name: 'Topper', quantity: -1 }]) }))));
    const food = { name: 'Option Test Food', kind: 'food', category: 'grilled', price: 9000, active: true, portions: JSON.stringify([{ label: 'Small', price: 4000 }, { label: 'Large', price: 9000 }]) };
    const foodId = (await saveProduct(admin, food));
    const orderId = (await createOrder(alice, { items: [{ id: foodId, quantity: 2, portion: 'Small' }], requestKey: 'option-food-order' }));
    assert.equal((await records(customer)).orders.find(o => o.id === orderId).total, 8000);
    (await assert.rejects(async () => (await saveProduct(admin, { ...food, portions: JSON.stringify([{ label: 'Same', price: 100 }, { label: 'Same', price: 200 }]) }))));
});
