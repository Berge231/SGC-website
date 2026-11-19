# Submission readiness audit

> Historical baseline. Local implementation has since added a database, authentication, customer/admin workflows and report documentation. See README.md and docs/TESTING.md for current features and evidence. Deployment is deferred by user instruction.

Reviewed: 12 November 2026. Scope: local source, assets, repository state, TypeScript, ESLint, and production build. No application code changed during this audit. Browser, real-device, live deployment, and actual WhatsApp delivery tests remain outstanding. The user confirmed submission on 25 November 2026 and requires a full system with a database, admin dashboard, authentication, and written report. The detailed marking rubric has not yet been supplied.

## Assessment

The repository implements a business website with four main pages: home, apartments, food and drinks, and bakery. It includes menu search/filtering, in-memory carts, portion selection, and forms that prepare WhatsApp messages. It is not currently a persistent booking/order management system. A successful WhatsApp handoff still requires the customer to send the message and staff to confirm availability.

The database, authentication, admin dashboard, and report are confirmed essential requirements and substantial gaps. Do not assign a completion percentage until detailed requirements are mapped to the marking rubric. Online payments have not been requested.

## Confirmed scope and deadline plan

There are 13 calendar days from 12 November to 25 November 2026. Target a complete submission package on 24 November, preserving 25 November for submission issues. This is a delivery target, not a guarantee.

The minimum coherent system should let a customer register/sign in, create a booking or order saved in the database, and view their own records and statuses. Authorized administrators should manage requests, update statuses, and manage the offered catalog. Each request needs an ID, customer association, timestamps, and a documented status lifecycle. Access must be enforced on the server/database, including ownership of customer records and administrator permissions. Store order line-item prices as snapshots so later catalog edits do not change historical orders. WhatsApp should be an optional follow-up after saving, rather than the sole record of a request.

Proposed data model: users/profiles, roles, categories/products, orders/order_items, bookings, and booking services or apartment units as needed. Use the authentication provider's password handling rather than storing application plaintext passwords. Define availability rules explicitly: if requests need staff approval, show pending status and do not promise a reserved slot. Automatic reservation requires transactional conflict checks and capacity rules.

| Dates | Required result |
|---|---|
| 12–13 November | Confirm detailed scope, choose backend/hosting, define schema, request statuses, use cases, and report outline. Start the report immediately. |
| 14–15 November | Database migrations/seed data, registration/login/logout, protected routes and server authorization, customer ownership checks. |
| 16–18 November | Save customer bookings/orders, customer history/status pages, admin request list/detail/status management, catalog management. Complete one end-to-end workflow first, then extend it to the remaining required services. |
| 19–20 November | Validation, access-control tests, order totals, date rules, mobile/accessibility fixes, content consistency, reliable production build. |
| 21 November | Deploy, migrate/seed the hosted database, verify production flows, prepare safe demonstration accounts. |
| 22–23 November | Finalize report, ER diagram, architecture/use-case diagrams, user/admin guide, screenshots and test evidence. Rehearse the demonstration. |
| 24 November | Clean-machine reproduction, final fixes, backup, freeze and package source/report. |
| 25 November | Submit before the actual cutoff; retain confirmation and backup copies. |

Expected report content, subject to institutional format: problem/background, objectives and scope, requirements, methodology, design/architecture, ER diagram and data dictionary, implementation, testing/results, deployment/user guide, limitations/future work, conclusion, and references. Describe implemented behavior and include actual evidence; do not present planned features as completed.

The user supplied a Google Maps place link for Spiderman Game Center Ltd. Its place coordinates encoded in the URL are latitude -1.9938517 and longitude 30.2019689. The current iframe instead points to a broad Masaka/Kigali search. Update the map and directions link to the supplied place and verify the pin visually. The browsing tool could not load the Maps page, so ratings, opening hours, and business details were not independently verified.

## Checks performed

| Check | Result | Interpretation |
|---|---|---|
| `npx tsc --noEmit` | Passed | Current source passes TypeScript checks. |
| `npm run lint` | Failed: 1 error, 50 warnings | Explicit `any` in `components/MenuShowcase.tsx:331`; warnings mostly unused code, plus a raw image warning. |
| `npm run build` | Failed | Google Fonts fetches failed for Playfair Display and Plus Jakarta Sans. Network-dependent build failure here; no successful production build verified. |
| Literal local image references in app/components/data | No missing files detected | Does not prove dynamically constructed paths or remote images work. |
| Public assets | Approximately 47.8 MB | Includes original HEIC files and large promotional PNGs; not all assets are downloaded on every visit. |
| Remote imagery | 34 distinct Unsplash URLs found | Requires connectivity and external availability; business suitability needs review. |
| Bakery catalog | 12 retained cake items | Six wedding and six other-party cakes. |
| Automated tests | No test script or dedicated test suite found | No regression evidence for customer flows. |

## Essential fixes before submission

### 1. Establish scope and acceptance criteria

Obtain the marking rubric, approved proposal, exact deadline, required report structure, submission format, and hosting requirements. Create a requirement-to-feature table with evidence for each requirement. Describe the project honestly as a website with WhatsApp inquiries unless persistent management features are added.

### 2. Produce a reliable production build

Fix the lint error with a typed category identifier, then remove unused imports/state/props or wire them to their intended behavior. Self-host approved font files using the installed Next.js local-font guidance, or choose system fonts, to remove the current Google Fonts build dependency. Run lint, TypeScript, production build, and production start successfully. Verify a clean checkout can install dependencies and reproduce these results.

### 3. Correct booking form behavior

- Prevent past event/check-in dates; require checkout after check-in when checkout is supplied.
- Validate trimmed names and reasonable phone input; provide visible, specific error messages.
- Change wording such as guaranteed/instant confirmation and inquiry sent to explain that a WhatsApp draft has opened and staff must confirm.
- Handle a blocked popup or unavailable WhatsApp with a usable link/copy fallback.
- Fix the event modal's initial child-count value: `10-20 Children` does not equal an available option value.
- Decide whether forms reset or preserve input when reopened; test consistently.
- Ensure the event modal can scroll on small screens. Unlike the apartment modal, it has no maximum-height/overflow treatment.

### 4. Finish navigation and content consistency

- Shared Footer uses same-page `#attractions`, `#events`, and `#hero` links even on bakery/food pages where those IDs are absent. Point these to home-page sections.
- Instagram and Facebook links currently open the service homepages, rather than business profiles. Supply real profiles or remove the links.
- Home MenuShowcase still advertises 50+ bakery items and breads/pastries although the bakery catalog now contains 12 cakes. Update its count, description, and any preview products to match the agreed offering.
- Confirm all prices, package inclusions, apartment rates, contact numbers, map location, and operating hours with the owner.
- Verify evidence for testimonials, Google ratings, review counts, 50k+ visitors, and safety claims. Remove or clearly label illustrative content that cannot be substantiated.
- Confirm cake inclusion wording such as `Champamye` and `Fire Work` with the owner; do not guess the intended product.
- Update or label past seasonal promotions. The July–August 2026 summer event is in the past at the audit date.

### 5. Make dialogs, menus, and forms accessible

Booking dialogs and cart drawers need an accessible name, dialog semantics, appropriate focus management, Escape handling, focus return, and prevention of background interaction. Associate form labels with inputs. Give icon-only close/quantity buttons descriptive names. Test dropdown navigation with keyboard, visible focus, touch, and screen-reader basics. Verify scrolling and contrast in the rendered application.

### 6. Complete verification and deployment

Run the application in desktop and mobile browsers. Test every page, header/footer link, dropdown, modal, search, empty result, cart action, food portion, price calculation, and WhatsApp payload. Verify all 12 cake prices and wedding inclusions. Check refresh and navigation behavior: both React carts currently live only in component state and are lost on reload/unmount. Persistence is a product decision; implement it if users must retain an order.

Check the production browser console and network requests, deploy to the intended host, test its HTTPS URL and direct route refreshes, and prepare a local fallback demonstration. Do not claim browser performance, responsive layout, or successful message delivery until tested.

### 7. Finish the submission package

Replace the starter README with purpose, actual features, stack, prerequisites, installation/build commands, external dependencies, configuration, usage, limitations, and deployment URL. Prepare the required report, diagrams, screenshots, test-results table, user guide, and presentation/demo script according to the rubric. Include image/source acknowledgments where appropriate. Ensure all required images are committed/included: `public/Images/` and converted cake images are currently untracked. Keep source and report backups and produce a final tagged or otherwise clearly identified submission snapshot.

## Required management-system work (scope confirmed by user)

- Persistent database records for bookings/orders and statuses, with identifiers and timestamps.
- Server-side validation and controlled database access.
- Protected admin interface for authorized staff to manage bookings, products, prices, and availability.
- Authentication/authorization and role tests if user/admin accounts are required.
- Conflict prevention if the system promises to reserve rooms or event slots.
- Reporting/export and customer status views only where specified.
- Payment integration only if explicitly required; a reliable inquiry workflow does not require online payments.

The bakery Firebase file is a commented configuration template. The React pages use local TypeScript data and do not use that template as a database integration. The public static food page references `firebase-config.js`, which is missing in its directory. The suggested bakery Firebase example uses a modular SDK, while its legacy script expects a compat-style `db.collection` API. These legacy paths must be removed, redirected, or deliberately maintained and tested; they should not be presented as completed backend features.

## Improvements after essential fixes

Compress large display images and remove unnecessary original uploads from the deployed public folder after checking references. Prefer appropriately sized optimized images. Review external photos for relevance and replace them with approved business photos where available. Add distinct food/bakery metadata, social preview image, and favicon; sitemap/canonical/robots setup is useful for a public launch. Add intentional not-found and error experiences where they improve the product. Handle clipboard failures. Add reduced-motion support if animations require it. Keep improvements subordinate to assessed requirements.

## Suggested fourteen-day schedule

This schedule starts when work begins; confirm the actual deadline rather than assuming fourteen days remain.

| Days | Deliverable |
|---|---|
| 1 | Confirm rubric; freeze scope; list acceptance criteria and missing deliverables. |
| 2–3 | Clean checks, reliable fonts/build, navigation/content corrections. |
| 4–6 | Booking validation and any required persistence/admin functionality. If a full system is required, prioritize one complete booking workflow before optional modules. |
| 7–8 | Dialog accessibility, responsive behavior, carts, images, and end-to-end customer flow testing. |
| 9 | Production deployment and clean-checkout reproduction. |
| 10–11 | Report, diagrams, user guide, screenshots, test evidence, references. Start these earlier alongside implementation. |
| 12 | Full demonstration rehearsal and independent review against the rubric. |
| 13 | Fix remaining defects; verify backup and final package. |
| 14 | Submission buffer; submit early enough to handle upload problems. |

## Definition of submission-ready

- Every rubric requirement has an implementation or agreed scope explanation and verifiable evidence.
- Clean install, lint, type-check, build, and production run succeed.
- Required customer/admin journeys pass documented acceptance tests.
- No misleading confirmations, dead navigation, missing required assets, or placeholder links remain.
- Desktop/mobile/keyboard checks and intended-host deployment checks are recorded.
- Documentation, source, assets, report, and demo materials match the delivered functionality.
- Known limitations are documented, the exact final version is backed up, and the submission package opens on another machine.
