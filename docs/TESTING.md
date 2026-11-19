# Verification evidence

Initial implementation verification: 12 November 2026. This is local testing, not a public deployment certificate.

| Check | Observed result |
|---|---|
| Backend regression suite | 12 tests passed, 0 failed using an isolated in-memory database |
| TypeScript | `npx tsc --noEmit` passed |
| Production build | Next.js 16.3.5 Webpack production build passed; required an unrestricted local process because of Windows sandbox worker/output permissions |
| HTTP acceptance | 14 checks passed against the production server on localhost:3100, using `storage/acceptance.sqlite` |
| Browser customer flow | Cake → cart → sign-up → preserved checkout → saved order/reference/inclusions verified |
| Browser booking flow | Apartment date entry → saved pending request in customer account verified |
| Browser staff flow | Staff login → dashboard → booking confirmation → changed status and activity entry verified |
| Responsive sampling | Account/dashboard sampled at desktop widths 1280/1440 and mobile width 390; mobile account showed no horizontal overflow |
| Restart persistence | Browser-created apartment request retained its confirmed status after the production server was restarted |
| Backup | SQLite backup command created a consistent private backup |
| Lint | Passed without warnings after explicit exports for legacy HTML event handlers |
| Screenshot evidence | `docs/screenshots/admin-dashboard.jpg`, fictional demonstration data only |

The build scripts use the documented `--webpack` option because Turbopack's CSS subprocess failed under the local environment. Google font downloads were removed; system fonts make the build independent of that external request.

## Reproduce automated checks

Run `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build`.

For HTTP tests, use a separate database in both terminals. In PowerShell, server terminal:

```powershell
$env:DATABASE_PATH = Join-Path (Get-Location) 'storage/acceptance.sqlite'
$env:COOKIE_SECURE = 'false' # localhost HTTP only
npm start -- --port 3100
```

Test terminal:

```powershell
$env:DATABASE_PATH = Join-Path (Get-Location) 'storage/acceptance.sqlite'
$env:SGC_BASE_URL = 'http://localhost:3100'
node scripts/http-test.mjs
```

The script creates fictional accounts and records in the isolated database. Results go to ignored `test-results/http-results.json`. Synthetic visual-test credentials are written to ignored `test-results/visual-demo.json`; do not put that file in the submission archive. Repeated HTTP runs add further fictional records. The default demonstration database is not used by these checks.

## Important test scenarios

- Anonymous access to account/admin/API data is blocked.
- Public registration cannot inject the admin role.
- Customer B receives no customer A booking/order history.
- Customer cannot perform staff product or status mutations.
- Cross-origin JSON mutations are rejected.
- Session expiry and logout/recovery revocation are enforced.
- Invalid dates, quantities, unavailable items and missing portions fail.
- Client-supplied prices cannot change server-calculated totals.
- Retried submissions return the same stored reference.
- Multi-line failures roll back; historical totals survive product changes.
- Status updates follow a defined lifecycle and leave an audit record.
- Catalog edits become visible in database-backed customer menus.

## Final acceptance still requiring human review

Match the detailed marking rubric, verify all business content and asset permissions, review the final institutional report, and perform broad real-device/browser coverage. The recorded responsive sampling is not exhaustive accessibility or cross-browser certification. No real WhatsApp messages were sent. Google Maps connectivity, external imagery on every network, and public hosting were not fully verified. Deployment is deferred by user instruction.

## Packaged demonstration database

The user requested a database and evaluator passwords inside the source archive. `npm run demo:package` creates a separate fictional database with one admin and two customers, each with a booking and order. Its creation verifies customer isolation in both directions, administrator visibility of all four requests, rejection of a customer status mutation, and that each supplied password matches its stored hash. The archive excludes the existing live storage directory. Anyone holding the packaged database can inspect the fictional data outside the website; application role checks protect access through the website.
