# Requirements and evidence map

Confirmed by the user: full website, database, admin dashboard, authentication and written report; deadline 25 November 2026. Local implementation is authorized; deployment is deferred. Detailed institutional marking criteria are still needed for final sign-off.

| Requirement | Implementation | Evidence / acceptance |
|---|---|---|
| Public website | Home, apartment, food/drinks and cake routes | HTTP route checks and sampled browser navigation |
| Relational database | `database/schema.sql`, `lib/store.mjs` | Migration/foreign-key tests; persistent SQLite file |
| Authentication | Login/register routes, session cookies, scrypt, logout/recovery | Password/session tests; HTTP registration/logout; browser checkout registration |
| Access control | `lib/auth.ts` and API authorization | Role injection, customer isolation, forbidden staff mutation tests |
| Booking requests | `/book`, bookings table | Date/service/guest validation; browser apartment request |
| Orders | `/checkout`, orders/order_items tables | Server quote, price, portion, snapshot, rollback and retry tests |
| Customer account | `/account` | Saved booking/order references and statuses observed in browser |
| Administrator dashboard | `/admin` | Staff sign-in, request status update and audit log observed |
| Catalog maintenance | `/admin/catalog` | Product creation/edit/hide and portion/extra validation tests |
| Location | Specific owner-provided coordinates in contact map/directions | Coordinates wired; external map service availability remains a manual check |
| Test evidence | `tests/system.test.mjs`, `scripts/http-test.mjs`, `docs/TESTING.md` | Reproducible automated checks and documented browser sampling |
| Written report | `docs/REPORT.md`, schema/architecture diagrams | Report source drafted; author/institutional formatting and rubric review remain |
| Setup / operating guide | README and `docs/USER_GUIDE.md` | Database initialization, private demo setup and backup commands exercised |
| Submission package | `scripts/package.ps1` | Source archive includes the fictional demo database and evaluator logins; live storage stays private |
| Hosting | Deferred by user | Persistent Node host required, documented in checklist |

## Demonstration sequence

1. Explain the business problem and scope; show the public website and cake categories.
2. Register/sign in as a customer; create a booking request and show its reference.
3. Add a food portion or cake to the cart, review the server quote, and save the order.
4. Sign in as staff; review details and progress a request to its next allowed status.
5. Return to the customer account and show the updated status.
6. Change a product price/availability or package extra; show the menu update and historical order snapshot.
7. Show the ER diagram, schema, automated test results, and a restart-persistence check.
8. State limitations accurately: manual availability confirmation, no online payment/email delivery, local deployment only.
