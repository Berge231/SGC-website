# Submission checklist — 25 November 2026

## Local implementation acceptance

- [ ] Record the exact marking rubric and map each item to a feature/report section.
- [ ] Clean installation on Node.js 24+ works with `npm ci`.
- [ ] Database initializes and the admin provisioning command works.
- [ ] `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build` pass on the final version.
- [ ] Customer registration, login/logout and session restrictions are demonstrated.
- [ ] A customer saves an event booking and an apartment stay request.
- [ ] A customer submits a food order with portions and a cake order with inclusions.
- [ ] Administrator updates each request; customer sees the updated status.
- [ ] Customer B cannot read customer A's records or perform administrator actions.
- [ ] Product edits/availability are reflected in the menus; historical order prices stay unchanged.
- [ ] Restart the app and confirm saved data remains available.
- [ ] Final desktop/mobile navigation, dialogs, forms, carts, images and map are checked.
- [ ] Business content, contact details, package claims and image permissions are owner-approved.

## Written submission and demonstration

- [ ] Insert author, registration number, institution, course and supervisor details.
- [ ] Apply the institution's report structure and required citation style.
- [ ] Add final screenshots, actual test results, ER diagram and architecture diagram.
- [ ] Clearly state limitations and deferred deployment; do not claim unavailable features.
- [ ] Rehearse: browse → register → book/order → admin approval → customer status → catalog change.
- [ ] Include README, schema/seed, source, package lock, report, guide and test evidence.
- [ ] Include required public assets, including currently untracked image folders.
- [ ] Exclude node_modules, .next, live runtime databases, real customer data and private secrets. The explicitly requested fictional demo database and evaluator login passwords are included in demo/.
- [ ] Back up the final source and local database separately; identify the exact submitted version.
- [ ] Confirm submission format, cutoff time and whether a hosted URL is mandatory.
- [ ] Submit by 25 November and retain the submission receipt.

## Deployment — explicitly deferred by the user

Use a Node.js 24+ host with persistent disk and one application instance, or adapt the storage layer to a managed database before using ephemeral/serverless hosting. Mount a private writable directory and set `DATABASE_PATH` to it. Keep the schema/seed files present at runtime. Use secure HTTPS cookies (do not set `COOKIE_SECURE=false` publicly). Provision a private staff password, run production checks, configure backups, and test direct route refreshes, login, checkout and restart persistence. The existing Node SQLite implementation cannot be published unchanged as a static site or a Cloudflare Worker.
