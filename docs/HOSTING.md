# Deploy to Render and Supabase

The hosted app uses Supabase PostgreSQL for records and a private Supabase Storage bucket for uploaded gallery media. Existing login and administrator permissions continue to run on the server. Render runs the Next.js application.

## 1. Create a Supabase project

Create a project at https://supabase.com/dashboard. Save the database password privately.

In **Connect**, choose the **Session pooler** connection string on port 5432. Replace the password placeholder with your URL-encoded password. Download the database CA certificate from the dashboard's database SSL settings.

Copy `.env.example` to `.env.local` in the project folder. Enter:

- `DATABASE_URL` with the session pooler connection string.
- `DATABASE_CA_CERT` with the certificate PEM, enclosed in double quotes. Use literal `\n` between lines if preferred. Certificate verification stays enabled.
- `SUPABASE_URL` with the project's HTTPS URL.
- `SUPABASE_SERVICE_ROLE_KEY` with the server-side legacy service_role API key from the project's API settings.
- `SUPABASE_STORAGE_BUCKET=sgc-gallery`.
- `SQLITE_SOURCE=storage/sgc.sqlite`, or the path of your current local database.

These credentials stay on your computer and Render's server. Keep `.env.local` out of Git and avoid posting its contents in chat.

## 2. Transfer the current website data

Pause local admin changes while transferring so the backup includes the final edits and uploads.

From the project directory:

```powershell
npm ci
npm run cloud:migrate
```

The command makes a consistent SQLite backup in `storage/backups/`, creates the PostgreSQL schema and private gallery bucket, transfers records and uploads gallery files. The target must be unused. The initial product seed is replaced by the source catalog, including your custom cakes, image paths and package inclusions. Accounts retain their password hashes. Existing sessions and obsolete Instagram credentials are omitted, so users sign in again.

The database import commits as one transaction. On a failure, the command rolls back imported records and attempts to remove uploaded objects. A process interruption can leave unused Storage objects. Inspect the bucket before retrying if the command was terminated.

If starting with an empty site instead, run `npm run cloud:init`, then create your administrator with `ADMIN_EMAIL` and `ADMIN_PASSWORD` set privately:

```powershell
node --env-file=.env.local scripts/admin.mjs
```

The migration and initialization commands need your real Supabase project settings. Their live connection cannot be verified before those are supplied.

## 3. Test against Supabase locally

```powershell
npm run dev
```

Check sign-in, existing cakes, bookings, orders, seasonal events and the public gallery. Upload a private photo, confirm it is visible only to an administrator, then publish and unpublish it.

To return to SQLite development, remove or clear `DATABASE_URL` and restart the app. Your local SQLite file remains available.

## 4. Push the code and create the Render service

Commit the prepared changes and push them to your GitHub repository. Ensure new cake images under `public/` are included.

In https://dashboard.render.com, select **New → Blueprint**, connect the repository and use its `render.yaml`.

Enter the same database and storage values from `.env.local` when prompted. For a multiline CA certificate, paste the PEM or use literal `\n`. Keep `COOKIE_SECURE` unset on Render so production login cookies require HTTPS.

The blueprint selects Node.js 24 and the free web service plan. It installs dependencies, builds the app and starts Next.js on Render's assigned port. The health check verifies database connectivity at `/api/health`.

After deployment, open Render's HTTPS address and repeat the local checks. Verify an upload survives a Render restart. Run only one public service for this application configuration.

## Storage and free plan limits

Gallery objects are private. The server checks publication or administrator access before proxying each media request, including video byte ranges. Credentials and storage object paths are kept off the public page.

The current uploader accepts JPEG, PNG, WebP and MP4 files up to 32 MiB each. Large videos can consume free storage and transfer quotas quickly. Render's free service sleeps when idle, and Supabase free projects can pause after inactivity. Plan limits and prices can change.

Back up hosted PostgreSQL using a Supabase export or `pg_dump`. Download Storage objects separately. The existing `npm run db:backup` command backs up local SQLite only.

References:

- https://render.com/docs/deploy-nextjs-app
- https://render.com/docs/free
- https://supabase.com/docs/guides/database/connecting-to-postgres
- https://supabase.com/docs/guides/storage/buckets/fundamentals
- https://supabase.com/pricing
