# Spiderman Game Center — customer request management system

For Render and Supabase deployment, follow [the hosting guide](docs/HOSTING.md). Set `DATABASE_URL` to use PostgreSQL and private Supabase Storage, or leave it unset for local SQLite.

Local academic project due **25 November 2026**. Next.js 16.3.5, React 19, Node.js 24+, SQLite, Tailwind CSS.

## Implemented

- Public home, apartments, food/drinks, and Wedding/Other Parties cake menus.
- Registration, login/logout, salted password hashes, revocable seven-day sessions.
- Database-backed catalog and customer booking/order requests.
- Customer history with statuses and optional WhatsApp reference follow-up.
- Admin dashboard, allowed status transitions, activity log, product/portion/package-extra editing and availability controls.
- Server-side role/ownership checks, validation, transactional orders, authoritative prices, historical snapshots and safe retry keys.

## Ready-to-run packaged demonstration

The submission archive includes `demo/sgc.sqlite` and evaluator passwords in `demo/DEMO_ACCESS.txt`. All sample customer information is fictional. From the extracted project root run `npm ci`, then `npm run demo:run`. Sign in at `/login` with the supplied admin, Customer One or Customer Two account. Each customer has a separate booking and order; the administrator can manage all requests. The demo runner selects the supplied database without replacing your existing local database.

## Run locally

Install Node.js 24 or later, then run these commands from the project directory:

```powershell
npm ci
npm run db:init
npm run demo:setup
npm run dev
```

Open the Local URL printed by Next.js. Demonstration credentials are generated privately in `storage/LOCAL_ACCESS.txt`. They are not committed or packaged. You can also register a customer through the website; public registration cannot create staff accounts.

The default database is `storage/sgc.sqlite`. The SQL schema and catalog seed are in `database/`. Initialization preserves existing product edits. Set `DATABASE_PATH` to use another persistent file. Do not put a writable database in `public/`.

For a production-mode localhost demo:

```powershell
npm run build
$env:COOKIE_SECURE = 'false' # localhost HTTP only
npm start
```

The scripts use Webpack to avoid the observed Windows Turbopack worker failure. A restricted execution sandbox may require permission to create build output/start a local server. System fonts avoid build-time Google Fonts downloads.

## Checks

```powershell
npm test
npm run lint
npx tsc --noEmit
npm run build
```

See [testing evidence](docs/TESTING.md) for the isolated HTTP acceptance test and browser checks. No real customer data is needed.

## Staff provisioning and recovery

The public mosaic is at `/gallery`. From the operations dashboard, open **Manage gallery** to upload photos and videos from a computer or phone, choose the tiles, arrange them, save a private draft and preview the layout. Confirm permission for public display before clicking **Publish gallery**. **Unpublish now** removes an individual tile immediately. The site stores uploaded media in SQLite. Keep the database on persistent writable storage and include it in backups. Serve the app over HTTPS in production and configure any reverse proxy to accept uploads up to 32 MiB plus multipart overhead.



For a non-demo staff account, set `ADMIN_EMAIL` and `ADMIN_PASSWORD` (12–128 characters) in the process environment, then run `npm run admin:create`. Optional: `ADMIN_NAME` and `ADMIN_PHONE`. Clear variables afterward. No default password exists.

The local database owner can perform identity-checked recovery with `RECOVERY_EMAIL` and `RECOVERY_PASSWORD` followed by `npm run account:recover`. All sessions for that user are revoked. No email reset service is configured.

## Documentation and submission

- [Requirements and demonstration sequence](docs/REQUIREMENTS.md)
- [Schema, ER diagram and architecture](docs/SCHEMA.md)
- [Customer/admin user guide](docs/USER_GUIDE.md)
- [Report source draft](docs/REPORT.md)
- [Verification evidence](docs/TESTING.md)
- [Final submission checklist](docs/SUBMISSION_CHECKLIST.md)
- [Historical audit](SUBMISSION_AUDIT.md)

Run `npm run submission:package` in PowerShell to create `submission/SGC-local-submission.zip` containing source, public assets, schema/seed and documentation. The fictional demo runtime database and its login passwords are included. Existing live `storage/`, private local access files, dependencies and generated build output are excluded. Personal/institutional details, final report formatting and owner-approved business information are still required.

## Scope and deployment

Bookings are requests requiring staff approval, not automatic inventory reservations. No online payment, email verification, automatic notification or public self-service password reset is included. Menu carts are temporary until checkout saves a tab-scoped draft. Histories show up to 500 latest records. Before public deployment, review security/retention procedures, external images and business claims, configure backups and HTTPS, and test the selected host.

Deployment is deferred at the user's request. This implementation needs Node.js 24+ and persistent disk. It is not a static export and cannot run unchanged on ephemeral serverless storage or as a Cloudflare Worker. See the submission checklist for hosting requirements. Public legacy menu HTML entry points redirect to the database-backed routes; old scripts remain as reference assets, not the backend.
