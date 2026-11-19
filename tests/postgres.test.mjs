import test, {mock} from 'node:test';
import assert from 'node:assert/strict';
import {PGlite} from '@electric-sql/pglite';

const postgres = new PGlite();
mock.module('pg', {defaultExport: {Pool: class {
    async query(sql, values) {
        if (sql === 'SELECT pg_advisory_xact_lock(830171)') return {rows:[],rowCount:1};
        if (!values && sql.includes('CREATE TABLE')) {
            await postgres.exec(sql);
            return {rows:[],rowCount:0};
        }
        const result = await postgres.query(sql, values);
        return {rows:result.rows,rowCount:result.affectedRows || result.rows.length};
    }
    async connect() { return this; }
    release() {}
    async end() { await postgres.close(); }
}}});
process.env.DATABASE_URL = 'postgresql://test:test@localhost/test';
const store = await import('../lib/store.mjs');
const {closeDatabase} = await import('../lib/database.mjs');

test('PostgreSQL schema and customer/admin workflows', async () => {
    try {
        const id = await store.createCustomer({name:'Cloud Customer',email:'cloud@example.test',
            phone:'+250780000001',password:'cloud test password'});
        const token = await store.createSession(id);
        assert.equal((await store.sessionUser(token)).id,id);
        await store.throttle('cloud-auth',1);
        await assert.rejects(store.throttle('cloud-auth',1), /Too many/);
        await assert.rejects(store.createCustomer({name:'Duplicate',email:'CLOUD@example.test',
            phone:'+250780000001',password:'cloud test password'}));
        const products = await store.catalog('bakery');
        assert.ok(products.length);
        await store.db().prepare("UPDATE users SET role='admin' WHERE id=?").run(id);
        const admin = {id,role:'admin'};
        const newProduct = await store.saveProduct(admin,{name:'Cloud Party Cake',kind:'bakery',
            category:'other-parties',price:25000,active:true});
        assert.ok(Number(newProduct) >= 1000000);
        const orderInput = {items:[{id:newProduct,quantity:2}],requestKey:'cloud-order-test'};
        const order = await store.createOrder(id,orderInput);
        assert.equal(await store.createOrder(id,orderInput),order);
        const records = await store.records(admin);
        assert.equal(Number(records.orders[0].total),50000);
        assert.equal(records.orders[0].items.length,1);
        await store.changeStatus(admin,'order',order,'confirmed');
        assert.equal((await store.records(admin)).orders[0].status,'confirmed');
        await assert.rejects(store.createOrder(id,{items:[{id:-1,quantity:1}],requestKey:'cloud-bad-order'}));
        assert.equal((await store.records(admin)).orders.length,1);
        const bookingInput = {kind:'event',service:store.services.event[0],startDate:'2099-01-10',
            guests:7,requestKey:'cloud-booking-test'};
        const booking = await store.createBooking(id,bookingInput);
        assert.equal(await store.createBooking(id,bookingInput),booking);
        await store.db().prepare('INSERT OR REPLACE INTO gallery_draft VALUES(1,?)').run('[]');
        await store.db().prepare('INSERT OR REPLACE INTO gallery_draft VALUES(1,?)').run('[1]');
        assert.equal((await store.db().prepare('SELECT layout FROM gallery_draft WHERE id=1').get()).layout,'[1]');
        await store.db().prepare('INSERT INTO gallery_media(id,mime,body,caption,link) VALUES(?,?,?,?,?)')
            .run('cloud-image','image/png',Buffer.from([1,2,3]),'','');
        assert.equal(Number((await store.db().prepare('SELECT length(body) AS size FROM gallery_media WHERE id=?').get('cloud-image')).size),3);
        assert.equal((await store.db().prepare('SELECT substr(body,?,?) AS bytes FROM gallery_media WHERE id=?').get(1,2,'cloud-image')).bytes.length,2);
    } finally { await closeDatabase(); }
});
