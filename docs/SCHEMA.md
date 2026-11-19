# Database and architecture

The application uses Next.js App Router, Node.js 24, and SQLite through Node's built-in `node:sqlite` API. The SQL source of truth is `database/schema.sql`. The database is created in `storage/sgc.sqlite` by default, and seeds 93 catalog products on first use. Existing product edits are preserved by `INSERT OR IGNORE`. `DATABASE_PATH` can select a different persistent database file. Money is stored as integer RWF.

```mermaid
erDiagram
 USERS ||--o{ SESSIONS : authenticates
 USERS ||--o{ BOOKINGS : requests
 USERS ||--o{ ORDERS : places
 ORDERS ||--|{ ORDER_ITEMS : contains
 PRODUCTS ||--o{ ORDER_ITEMS : references
 USERS ||--o{ ACTIVITY_LOG : performs
 USERS {
  text id PK
  text email UK
  text name
  text phone
  text password_hash
  text role
 }
 SESSIONS {
  text token_hash PK
  text user_id FK
  integer expires_at
 }
 PRODUCTS {
  integer id PK
  text kind
  text category
  integer price
  text metadata
  integer active
 }
 BOOKINGS {
  text id PK
  text user_id FK
  text kind
  text service
  text start_date
  text end_date
  integer guests
  text status
  text request_key
 }
 ORDERS {
  text id PK
  text user_id FK
  integer total
  text status
  text request_key
 }
 ORDER_ITEMS {
  integer id PK
  text order_id FK
  integer product_id FK
  text product_name
  integer unit_price
  integer quantity
  text portion
  text inclusions
 }
 ACTIVITY_LOG {
  integer id PK
  text actor_id FK
  text action
  text record_id
  text details
 }
```

Additional infrastructure tables: `schema_migrations` records the installed schema version; `auth_attempts` stores bounded authentication attempt windows. All main records carry creation timestamps; products, bookings and orders carry update timestamps where appropriate. Schema version 1 is installed idempotently. Future structural changes need explicit new migrations rather than editing an installed schema in place.

## Constraints and decisions

- Unique case-insensitive email; public registration always creates a customer.
- Foreign keys enforce account, product, and order-line associations.
- Booking/order uniqueness is `(user_id, request_key)` to support safe submission retries.
- Prices and quantities are checked before committing. Order totals are calculated on the server, never accepted from a client cart.
- Line names, prices, portions, and wedding inclusions are snapshots. Catalog changes do not rewrite historical orders.
- Product metadata holds optional portions, badges, and cake package inclusions. Core identity, availability and price fields remain relational columns.
- Bakery categories are restricted to Wedding and Other Parties.
- Hidden products remain in the database for historical integrity.
- Transactions make multi-line order creation and status/audit changes atomic.

## Architecture and trust boundaries

```mermaid
flowchart LR
 Browser[Customer or staff browser] --> Public[Public pages and menus]
 Browser --> Account[Protected customer/admin pages]
 Browser --> API[Same-origin JSON route handlers]
 API --> Auth[Session lookup and role checks]
 Auth --> Store[Validation and database operations]
 Account --> Auth
 Store --> SQLite[(Persistent SQLite database)]
 Public --> Catalog[Read catalog]
 Catalog --> SQLite
 Browser -. Optional request-reference follow-up .-> WhatsApp[WhatsApp]
```

## Status lifecycles

Orders: pending → confirmed → preparing → ready → completed. Staff may cancel a non-terminal order. Bookings: pending → confirmed → completed; staff may cancel pending/confirmed bookings. Completed and cancelled records cannot be reopened through the UI or API. Each staff transition is audited.

Bookings are approval requests, not automatically allocated inventory. Staff must check actual availability before confirming. This scope avoids falsely promising a reserved room or event slot.
