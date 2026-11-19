import test from 'node:test';
import assert from 'node:assert/strict';
process.env.DATABASE_PATH = ':memory:';
const { db, createCustomer, passwordMatches, createSession, sessionUser, digest, createBooking, createOrder, records, changeStatus, saveProduct, catalog, services, throttle } = await import('../lib/store.mjs');
const alice = createCustomer({ name: 'Alice Example', email: 'alice@example.test', phone: '+250780000001', password: 'a long test password' });
const bob = createCustomer({ name: 'Bob Example', email: 'bob@example.test', phone: '+250780000002', password: 'another test password' });
db().prepare("UPDATE users SET role='admin' WHERE id=?").run(bob);
const customer = { id: alice, role: 'customer' }, admin = { id: bob, role: 'admin' };
test('schema migrations, foreign keys, and cake-only seed', () => {
    assert.equal(db().prepare('PRAGMA foreign_keys').get().foreign_keys, 1);
    assert.equal(db().prepare('SELECT MAX(version) AS version FROM schema_migrations').get().version, 2);
    assert.equal(catalog('bakery').length, 12);
    assert.ok(catalog('bakery').every(p => ['wedding', 'other-parties'].includes(p.category)));
});
test('passwords are salted, verified, and never stored in plaintext', () => {
    const row = db().prepare('SELECT password_hash FROM users WHERE id=?').get(alice);
    assert.ok(passwordMatches('a long test password', row.password_hash));
    assert.ok(!passwordMatches('wrong password', row.password_hash));
    assert.notEqual(row.password_hash, 'a long test password');
});
test('registration validates identity and prevents duplicate email / role injection', () => {
    assert.throws(() => createCustomer({ name: 'A', email: 'bad', phone: 'bad', password: 'short' }));
    assert.throws(() => createCustomer({ name: 'Again Example', email: 'ALICE@example.test', phone: '+250780000001', password: 'a long test password' }));
    const id = createCustomer({ name: 'Injected Role', email: 'role@example.test', phone: '+250780000003', password: 'a long test password', role: 'admin' });
    assert.equal(db().prepare('SELECT role FROM users WHERE id=?').get(id).role, 'customer');
});
test('sessions are opaque, hashed, expire and can be revoked', () => {
    const token = createSession(alice);
    assert.equal(sessionUser(token).id, alice);
    assert.equal(db().prepare('SELECT token_hash FROM sessions WHERE token_hash=?').get(token), undefined);
    db().prepare('UPDATE sessions SET expires_at=0 WHERE token_hash=?').run(digest(token));
    assert.equal(sessionUser(token), null);
    const second = createSession(alice);
    db().prepare('DELETE FROM sessions WHERE token_hash=?').run(digest(second));
    assert.equal(sessionUser(second), null);
});
test('booking validation rejects invalid dates, reversed stays, invalid services and guest counts', () => {
    const input = { kind: 'apartment', service: services.apartment[0], startDate: '2099-01-10', endDate: '2099-01-11', guests: 2, requestKey: 'booking-validation' };
    assert.throws(() => createBooking(alice, { ...input, startDate: '2000-01-01' }));
    assert.throws(() => createBooking(alice, { ...input, endDate: '2099-01-09' }));
    assert.throws(() => createBooking(alice, { ...input, startDate: '2099-02-30' }));
    assert.throws(() => createBooking(alice, { ...input, guests: 0 }));
    assert.throws(() => createBooking(alice, { ...input, service: 'Invented suite' }));
});
test('booking saves pending, duplicate retries return the same reference, customers see only their records', () => {
    const input = { kind: 'event', service: services.event[0], startDate: '2099-01-10', guests: 10, requestKey: 'booking-idempotency' };
    const id = createBooking(alice, input);
    assert.equal(createBooking(alice, input), id);
    assert.equal(records(customer).bookings.find(b => b.id === id).status, 'pending');
    assert.equal(records({ id: bob, role: 'customer' }).bookings.length, 0);
    assert.ok(records(admin).bookings.some(b => b.id === id));
});
test('server ignores forged prices; order line snapshots preserve original prices and inclusions', () => {
    const input = { items: [{ id: 9100, quantity: 2, unitPrice: 1 }], requestKey: 'order-snapshot' };
    const id = createOrder(alice, input);
    assert.equal(createOrder(alice, input), id);
    const order = records(customer).orders.find(o => o.id === id);
    assert.equal(order.total, 400000);
    assert.equal(order.items[0].unit_price, 200000);
    assert.ok(JSON.parse(order.items[0].inclusions).length > 0);
    db().prepare('UPDATE products SET price=250000 WHERE id=9100').run();
    assert.equal(records(customer).orders.find(o => o.id === id).total, 400000);
    db().prepare('UPDATE products SET price=200000 WHERE id=9100').run();
});
test('portion pricing, inactive products and bad quantities are enforced; failed orders roll back', () => {
    assert.throws(() => createOrder(alice, { items: [{ id: 101, quantity: 1 }], requestKey: 'portion-missing' }));
    const id = createOrder(alice, { items: [{ id: 101, quantity: 2, portion: 'Half' }], requestKey: 'portion-valid' });
    assert.equal(records(customer).orders.find(o => o.id === id).total, 30000);
    assert.throws(() => createOrder(alice, { items: [{ id: 101, quantity: -1 }], requestKey: 'quantity-invalid' }));
    const before = db().prepare('SELECT COUNT(*) AS n FROM orders').get().n;
    assert.throws(() => createOrder(alice, { items: [{ id: 9100, quantity: 1 }, { id: 999999, quantity: 1 }], requestKey: 'rollback-invalid' }));
    assert.equal(db().prepare('SELECT COUNT(*) AS n FROM orders').get().n, before);
    db().prepare('UPDATE products SET active=0 WHERE id=9100').run();
    assert.throws(() => createOrder(alice, { items: [{ id: 9100, quantity: 1 }], requestKey: 'inactive-invalid' }));
    db().prepare('UPDATE products SET active=1 WHERE id=9100').run();
});
test('only administrators can change statuses, valid lifecycle and audit log are enforced', () => {
    const id = records(customer).orders[0].id;
    assert.throws(() => changeStatus(customer, 'order', id, 'confirmed'));
    assert.throws(() => changeStatus(admin, 'order', id, 'completed'));
    for (const status of ['confirmed', 'preparing', 'ready', 'completed'])
        changeStatus(admin, 'order', id, status);
    assert.throws(() => changeStatus(admin, 'order', id, 'pending'));
    assert.equal(db().prepare('SELECT COUNT(*) AS n FROM activity_log WHERE record_id=?').get(id).n, 4);
});
test('catalog creation/editing is admin-only, persisted, and restricted to valid bakery categories', () => {
    const input = { name: 'Test Party Cake', kind: 'bakery', category: 'other-parties', categoryLabel: 'Other Parties Cakes', price: 19000, active: true };
    assert.throws(() => saveProduct(customer, input));
    assert.throws(() => saveProduct(admin, { ...input, category: 'breads' }));
    const id = saveProduct(admin, input);
    assert.equal(catalog('bakery').find(p => p.id === id).price, 19000);
    saveProduct(admin, { ...input, id, price: 21000, active: false });
    assert.ok(!catalog('bakery').some(p => p.id === id));
});
test('authentication throttling rejects repeated attempts', () => { for (let i = 0; i < 10; i++)
    throttle('test-rate'); assert.throws(() => throttle('test-rate')); });
test('staff can edit portions and package extras; malformed options are rejected', () => {
    const cake = { name: 'Option Test Cake', kind: 'bakery', category: 'wedding', price: 30000, active: true, inclusions: JSON.stringify([{ name: 'Topper', quantity: 2 }]) };
    const id = saveProduct(admin, cake);
    assert.deepEqual(catalog('bakery').find(p => p.id === id).inclusions, [{ name: 'Topper', quantity: 2 }]);
    assert.throws(() => saveProduct(admin, { ...cake, inclusions: JSON.stringify([{ name: 'Topper', quantity: -1 }]) }));
    const food = { name: 'Option Test Food', kind: 'food', category: 'grilled', price: 9000, active: true, portions: JSON.stringify([{ label: 'Small', price: 4000 }, { label: 'Large', price: 9000 }]) };
    const foodId = saveProduct(admin, food);
    const orderId = createOrder(alice, { items: [{ id: foodId, quantity: 2, portion: 'Small' }], requestKey: 'option-food-order' });
    assert.equal(records(customer).orders.find(o => o.id === orderId).total, 8000);
    assert.throws(() => saveProduct(admin, { ...food, portions: JSON.stringify([{ label: 'Same', price: 100 }, { label: 'Same', price: 200 }]) }));
});
