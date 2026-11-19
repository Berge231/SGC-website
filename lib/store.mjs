import { DatabaseSync } from 'node:sqlite';
import { readFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { randomBytes, randomUUID, scryptSync, timingSafeEqual, createHash } from 'node:crypto';
let connection;
export function db() {
    if (connection)
        return connection;
    const file = process.env.DATABASE_PATH || resolve(process.cwd(), 'storage', 'sgc.sqlite');
    if (file !== ':memory:')
        mkdirSync(dirname(file), { recursive: true });
    connection = new DatabaseSync(file);
    connection.exec('PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;');
    connection.exec(readFileSync(resolve(process.cwd(), 'database/schema.sql'), 'utf8'));
    const insert = connection.prepare(`INSERT OR IGNORE INTO products(id,name,kind,category,category_label,price,description,image,metadata) VALUES(?,?,?,?,?,?,?,?,?)`);
    const items = JSON.parse(readFileSync(resolve(process.cwd(), 'database/catalog.json'), 'utf8'));
    transaction(() => { for (const p of items)
        insert.run(p.id, p.name, p.kind, p.category, p.categoryLabel, p.price, p.desc || '', p.img || '', JSON.stringify(p)); });
    return connection;
}
export function transaction(fn) {
    const connection = db();
    connection.exec('BEGIN IMMEDIATE');
    try {
        const result = fn();
        connection.exec('COMMIT');
        return result;
    }
    catch (error) {
        connection.exec('ROLLBACK');
        throw error;
    }
}
export function passwordHash(password) {
    const salt = randomBytes(16).toString('hex');
    return `${salt}:${scryptSync(password, salt, 64).toString('hex')}`;
}
export function passwordMatches(password, stored) {
    const [salt, hash] = stored.split(':');
    if (!salt || !hash)
        return false;
    const expected = Buffer.from(hash, 'hex');
    const actual = scryptSync(password, salt, 64);
    return expected.length === actual.length && timingSafeEqual(actual, expected);
}
export const digest = value => createHash('sha256').update(value).digest('hex');
export function createSession(userId) {
    const token = randomBytes(32).toString('hex');
    db().prepare('DELETE FROM sessions WHERE expires_at < ?').run(Date.now());
    db().prepare('INSERT INTO sessions VALUES(?,?,?)').run(digest(token), userId, Date.now() + 7 * 86400000);
    return token;
}
export function sessionUser(token) {
    if (!token || token.length !== 64)
        return null;
    return db().prepare(`SELECT u.id,u.name,u.email,u.phone,u.role FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>?`).get(digest(token), Date.now()) || null;
}
export function throttle(key, limit = 10) {
    const now = Date.now();
    db().prepare('DELETE FROM auth_attempts WHERE expires_at < ?').run(now);
    const row = db().prepare('SELECT attempts FROM auth_attempts WHERE key=?').get(key);
    if (row && Number(row.attempts) >= limit)
        throw new Error('Too many attempts. Please wait 15 minutes.');
    db().prepare(`INSERT INTO auth_attempts(key,attempts,expires_at) VALUES(?,1,?) ON CONFLICT(key) DO UPDATE SET attempts=attempts+1`).run(key, now + 15 * 60000);
}
export function text(value, label, min = 1, max = 1000) {
    if (typeof value !== 'string' || value.trim().length < min || value.trim().length > max)
        throw new Error(`${label} must contain ${min}–${max} characters.`);
    return value.trim();
}
export function createCustomer(input) {
    const name = text(input.name, 'Name', 2, 100), email = text(input.email, 'Email', 3, 254).toLowerCase(), phone = text(input.phone, 'Phone', 7, 25);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        throw new Error('Enter a valid email address.');
    if (!/^\+?[\d\s()-]{7,25}$/.test(phone))
        throw new Error('Enter a valid phone number.');
    text(input.password, 'Password', 12, 128);
    const password = input.password;
    const id = randomUUID();
    try {
        db().prepare('INSERT INTO users(id,name,email,phone,password_hash) VALUES(?,?,?,?,?)').run(id, name, email, phone, passwordHash(password));
    }
    catch (error) {
        if (String(error).includes('UNIQUE'))
            throw new Error('Unable to register with these details. Try signing in.');
        throw error;
    }
    return id;
}
export function catalog(kind, includeInactive = false) {
    return db().prepare(`SELECT * FROM products WHERE kind=? ${includeInactive ? '' : 'AND active=1'} ORDER BY id`).all(kind).map(p => ({
        ...JSON.parse(String(p.metadata)), id: Number(p.id), name: p.name, kind: p.kind, category: p.category, categoryLabel: p.category_label,
        price: Number(p.price), desc: p.description, img: p.image, active: !!p.active,
    }));
}
export const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Kigali', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
function validDate(value) {
    return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
}
export const services = {
    event: ['Silver Play Package', 'Superhero Gold Package', 'VIP Platinum Extravaganza', 'School / Group Visit', 'Mobile Playground Rental', 'General Visit'],
    apartment: ['Executive Studio Suite', 'Family Suite - 2 Bedroom', 'Deluxe Penthouse Suite', 'Long-Term Serviced Residence'],
};
export function createBooking(userId, input) {
    const kind = input.kind;
    if (!Object.hasOwn(services, kind) || !services[kind].includes(input.service))
        throw new Error('Choose a valid service.');
    if (!validDate(input.startDate) || input.startDate < today())
        throw new Error('Choose today or a future date.');
    if (kind === 'apartment' && (!validDate(input.endDate) || input.endDate <= input.startDate))
        throw new Error('Check-out must be after check-in.');
    const guests = Number(input.guests);
    if (!Number.isInteger(guests) || guests < 1 || guests > 500)
        throw new Error('Guests must be between 1 and 500.');
    const notes = text(input.notes || '', 'Notes', 0, 2000), key = text(input.requestKey, 'Request key', 10, 100);
    return transaction(() => {
        const existing = db().prepare('SELECT id FROM bookings WHERE user_id=? AND request_key=?').get(userId, key);
        if (existing)
            return String(existing.id);
        const id = `BKG-${randomUUID()}`;
        db().prepare('INSERT INTO bookings(id,user_id,kind,service,start_date,end_date,guests,notes,request_key) VALUES(?,?,?,?,?,?,?,?,?)').run(id, userId, kind, input.service, input.startDate, kind === 'apartment' ? input.endDate : null, guests, notes, key);
        return id;
    });
}
export function quoteOrder(input) {
    if (!Array.isArray(input.items) || input.items.length < 1 || input.items.length > 100)
        throw new Error("Choose 1–100 order lines.");
    const lines = input.items.map(line => {
        const p = db().prepare('SELECT * FROM products WHERE id=? AND active=1').get(Number(line.id));
        if (!p)
            throw new Error('An item is unavailable. Refresh the menu.');
        const quantity = Number(line.quantity);
        if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99)
            throw new Error('Quantity must be between 1 and 99.');
        const meta = JSON.parse(String(p.metadata));
        let price = Number(p.price), portion = '';
        if (meta.portions?.length) {
            const selected = meta.portions.find(v => v.label === line.portion);
            if (!selected)
                throw new Error(`Select a portion for ${p.name}.`);
            price = selected.price;
            portion = selected.label;
        }
        return { id: Number(p.id), name: String(p.name), price, portion, quantity, inclusions: JSON.stringify(meta.inclusions || []) };
    });
    const total = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);
    if (!Number.isSafeInteger(total) || total > 100000000)
        throw new Error('Order total is too large. Contact our team.');
    return { items: lines, total };
}
export function createOrder(userId, input) {
    if (!Array.isArray(input.items) || input.items.length < 1 || input.items.length > 100)
        throw new Error('Choose 1–100 order lines.');
    const key = text(input.requestKey, 'Request key', 10, 100), notes = text(input.notes || '', 'Notes', 0, 2000);
    return transaction(() => {
        const existing = db().prepare('SELECT id FROM orders WHERE user_id=? AND request_key=?').get(userId, key);
        if (existing)
            return String(existing.id);
        const { items: lines, total } = quoteOrder(input);
        const id = `ORD-${randomUUID()}`;
        db().prepare('INSERT INTO orders(id,user_id,total,notes,request_key) VALUES(?,?,?,?,?)').run(id, userId, total, notes, key);
        const insert = db().prepare('INSERT INTO order_items(order_id,product_id,product_name,portion,unit_price,quantity,inclusions) VALUES(?,?,?,?,?,?,?)');
        for (const l of lines)
            insert.run(id, l.id, l.name, l.portion, l.price, l.quantity, l.inclusions);
        return id;
    });
}
export function records(user) {
    const where = user.role === 'admin' ? '' : ' WHERE r.user_id=?';
    const args = user.role === 'admin' ? [] : [user.id];
    const orders = db().prepare(`SELECT r.*,u.name,u.email FROM orders r JOIN users u ON u.id=r.user_id${where} ORDER BY r.created_at DESC LIMIT 500`).all(...args).map(o => ({ ...o, items: db().prepare('SELECT * FROM order_items WHERE order_id=?').all(o.id) }));
    const bookings = db().prepare(`SELECT r.*,u.name,u.email FROM bookings r JOIN users u ON u.id=r.user_id${where} ORDER BY r.created_at DESC LIMIT 500`).all(...args);
    return { orders, bookings };
}
export function changeStatus(user, kind, id, status) {
    if (user.role !== 'admin')
        throw new Error('Administrator access required.');
    const table = kind === 'order' ? 'orders' : kind === 'booking' ? 'bookings' : null;
    if (!table)
        throw new Error('Invalid request type.');
    const transitions = kind === 'order' ? { pending: ['confirmed', 'cancelled'], confirmed: ['preparing', 'cancelled'], preparing: ['ready', 'cancelled'], ready: ['completed', 'cancelled'], completed: [], cancelled: [] } : { pending: ['confirmed', 'cancelled'], confirmed: ['completed', 'cancelled'], completed: [], cancelled: [] };
    transaction(() => {
        const record = db().prepare(`SELECT status FROM ${table} WHERE id=?`).get(id);
        if (!record || !transitions[record.status]?.includes(status))
            throw new Error('This status change is not allowed. Refresh the page.');
        db().prepare(`UPDATE ${table} SET status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).run(status, id);
        db().prepare('INSERT INTO activity_log(actor_id,action,record_id,details) VALUES(?,?,?,?)').run(user.id, `${kind}.status`, id, `${record.status} → ${status}`);
    });
}
export function saveProduct(user, input) {
    if (user.role !== 'admin')
        throw new Error('Administrator access required.');
    const name = text(input.name, 'Product name', 2, 120), description = text(input.description || '', 'Description', 0, 1000), price = Number(input.price);
    if (!Number.isSafeInteger(price) || price < 1 || price > 10000000)
        throw new Error('Price must be a positive whole RWF amount.');
    const kind = input.kind, category = text(input.category, 'Category', 2, 60);
    const labels = { wedding: 'Wedding Cakes', 'other-parties': 'Other Parties Cakes', specials: 'Specials & Oven', grilled: 'Grilled & Nyamachoma', brochettes: 'Brochettes', pizza: 'Artisan Pizza', burgers: 'Burgers & Wings', pasta: 'Pasta & Noodles', beef: 'Beef Steaks', drinks: 'Fresh Juices & Mojitos', coffee: 'Coffee (Hot & Iced)', tea: 'African & Spiced Tea', dessert: 'Dessert & Ice Cream', sides: 'Side Accompaniments' };
    if (!Object.hasOwn(labels, category))
        throw new Error('Choose a valid category.');
    const label = labels[category];
    if (!['bakery', 'food'].includes(kind))
        throw new Error('Invalid catalog.');
    if (kind === 'bakery' && !['wedding', 'other-parties'].includes(category))
        throw new Error('Bakery categories are Wedding and Other Parties only.');
    if (kind === 'food' && ['wedding', 'other-parties'].includes(category))
        throw new Error('Choose a valid food category.');
    const image = text(input.image || '', 'Image', 0, 300);
    if (image && (!image.startsWith('/') || image.startsWith('//') || image.includes('..') || image.includes('\\')))
        throw new Error('Use a local image path beginning with /.');
    let portions;
    if (input.portions) {
        try {
            portions = JSON.parse(input.portions);
        }
        catch {
            throw new Error('Portions must be valid JSON.');
        }
        if (!Array.isArray(portions) || portions.length > 10 || portions.some(p => typeof p.label !== 'string' || !p.label.trim() || p.label.length > 50 || !Number.isSafeInteger(p.price) || p.price < 1 || p.price > 10000000) || new Set(portions.map(p => p.label)).size !== portions.length)
            throw new Error('Each portion needs a unique label and positive whole RWF price.');
    }
    let inclusions;
    if (input.inclusions) {
        try {
            inclusions = JSON.parse(input.inclusions);
        }
        catch {
            throw new Error('Enter valid package extras.');
        }
        if (!Array.isArray(inclusions) || inclusions.length > 10 || inclusions.some(p => typeof p.name !== 'string' || !p.name.trim() || p.name.length > 80 || !Number.isInteger(p.quantity) || p.quantity < 1 || p.quantity > 1000))
            throw new Error('Enter valid extra names and quantities.');
    }
    return transaction(() => {
        const previous = input.id ? db().prepare('SELECT * FROM products WHERE id=?').get(Number(input.id)) : null;
        if (input.id && !previous)
            throw new Error('Product not found.');
        const meta = previous ? JSON.parse(String(previous.metadata)) : {};
        if (portions)
            meta.portions = portions;
        if (inclusions)
            meta.inclusions = inclusions;
        if (kind === 'bakery')
            delete meta.portions;
        meta.subcategory = kind === 'bakery' ? (category === 'wedding' ? 'Custom Cake Packages' : 'Celebration Cakes') : (meta.subcategory || label);
        const active = input.active === true || input.active === 'on' ? 1 : 0;
        let id;
        if (previous) {
            id = Number(previous.id);
            db().prepare('UPDATE products SET name=?,kind=?,category=?,category_label=?,price=?,description=?,image=?,metadata=?,active=?,updated_at=CURRENT_TIMESTAMP WHERE id=?').run(name, kind, category, label, price, description, image, JSON.stringify(meta), active, id);
        }
        else {
            const result = db().prepare('INSERT INTO products(name,kind,category,category_label,price,description,image,metadata,active) VALUES(?,?,?,?,?,?,?,?,?)').run(name, kind, category, label, price, description, image, JSON.stringify(meta), active);
            id = Number(result.lastInsertRowid);
        }
        db().prepare('INSERT INTO activity_log(actor_id,action,record_id,details) VALUES(?,?,?,?)').run(user.id, 'product.save', String(id), name);
        return id;
    });
}
