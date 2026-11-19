PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS schema_migrations (version INTEGER PRIMARY KEY, applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS users (
 id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE COLLATE NOCASE,
 phone TEXT NOT NULL, password_hash TEXT NOT NULL,
 role TEXT NOT NULL DEFAULT 'customer' CHECK(role IN ('customer','admin')),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS sessions (
 token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user_id);
CREATE TABLE IF NOT EXISTS auth_attempts (
 key TEXT PRIMARY KEY, attempts INTEGER NOT NULL DEFAULT 1, expires_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS products (
 id INTEGER PRIMARY KEY, name TEXT NOT NULL, kind TEXT NOT NULL CHECK(kind IN ('bakery','food')),
 category TEXT NOT NULL, category_label TEXT NOT NULL, price INTEGER NOT NULL CHECK(price >= 0),
 description TEXT NOT NULL DEFAULT '', image TEXT NOT NULL DEFAULT '', metadata TEXT NOT NULL DEFAULT '{}',
 active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)), updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS orders (
 id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id),
 status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','confirmed','preparing','ready','completed','cancelled')),
 total INTEGER NOT NULL CHECK(total >= 0), notes TEXT NOT NULL DEFAULT '',
 request_key TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, UNIQUE(user_id, request_key)
);
CREATE INDEX IF NOT EXISTS orders_user ON orders(user_id,created_at);
CREATE TABLE IF NOT EXISTS order_items (
 id INTEGER PRIMARY KEY, order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
 product_id INTEGER NOT NULL REFERENCES products(id), product_name TEXT NOT NULL,
 portion TEXT NOT NULL DEFAULT '', unit_price INTEGER NOT NULL CHECK(unit_price >= 0),
 quantity INTEGER NOT NULL CHECK(quantity BETWEEN 1 AND 99), inclusions TEXT NOT NULL DEFAULT '[]'
);
CREATE TABLE IF NOT EXISTS bookings (
 id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id),
 kind TEXT NOT NULL CHECK(kind IN ('event','apartment')), service TEXT NOT NULL,
 start_date TEXT NOT NULL, end_date TEXT, guests INTEGER NOT NULL CHECK(guests BETWEEN 1 AND 500),
 notes TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','confirmed','completed','cancelled')),
 request_key TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, UNIQUE(user_id,request_key)
);
CREATE INDEX IF NOT EXISTS bookings_user ON bookings(user_id,created_at);
CREATE TABLE IF NOT EXISTS activity_log (
 id INTEGER PRIMARY KEY, actor_id TEXT NOT NULL REFERENCES users(id),
 action TEXT NOT NULL, record_id TEXT NOT NULL, details TEXT NOT NULL DEFAULT '',
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT OR IGNORE INTO schema_migrations(version) VALUES(1);
CREATE TABLE IF NOT EXISTS gallery_media (
 id TEXT PRIMARY KEY, source TEXT UNIQUE, mime TEXT NOT NULL, body BLOB NOT NULL,
 thumbnail BLOB, caption TEXT NOT NULL, link TEXT NOT NULL, published TEXT,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS gallery_instagram (
 id INTEGER PRIMARY KEY CHECK(id=1), token TEXT NOT NULL, expires INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS gallery_draft (
 id INTEGER PRIMARY KEY CHECK(id=1), layout TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS gallery_batches (
 id TEXT PRIMARY KEY, title TEXT NOT NULL, created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS home_events (
 id TEXT PRIMARY KEY, kind TEXT NOT NULL, content TEXT NOT NULL, created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS gallery_batch_media (
 media_id TEXT PRIMARY KEY REFERENCES gallery_media(id) ON DELETE CASCADE,
 batch_id TEXT NOT NULL REFERENCES gallery_batches(id)
);
INSERT OR IGNORE INTO schema_migrations(version) VALUES(2);
CREATE TABLE IF NOT EXISTS gallery_objects (
 media_id TEXT PRIMARY KEY REFERENCES gallery_media(id) ON DELETE CASCADE,
 path TEXT NOT NULL, thumbnail_path TEXT
);
