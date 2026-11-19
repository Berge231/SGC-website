# Local user and administrator guide

## Start the application

Install Node.js 24 or later. From the project directory run `npm ci`, `npm run db:init`, and `npm run dev`. Open the Local URL printed by Next.js. For a production-mode local demo, run `npm run build`, set `COOKIE_SECURE=false` only for localhost HTTP, then run `npm start`. Public HTTPS deployments must use secure cookies.

## Create a staff account

Set `ADMIN_EMAIL`, `ADMIN_PASSWORD` (12–128 characters), and optionally `ADMIN_NAME`/`ADMIN_PHONE` in the current process environment. Run `npm run admin:create`; clear those environment values afterward. There is no built-in default password and public signup cannot assign admin privileges. Do not commit secrets or database files.

## Customer tasks

1. Open Create account and provide name, email, phone, and a password of at least 12 characters.
2. For a visit/event/stay, open New booking, choose the type/service, dates, guest count and notes, then save. Apartment checkout must be later than check-in.
3. For food/cakes, select items in the public menu. Select a portion when required, adjust the cart, and continue to checkout. Sign in if prompted. Load the saved cart, add notes, and save the request.
4. My account shows reference numbers, prices, statuses, booking dates and order lines. Refresh to see staff updates.
5. Use the optional WhatsApp link to ask about a saved request. The link itself does not send a message or change the request status.
6. Sign out when using a shared computer.

The checkout draft is stored in the current browser tab's session storage. Menu carts themselves are component state; navigating away before continuing to checkout loses that selection. The checkout draft survives the sign-in/registration flow in the same tab.

## Administrator tasks

1. Sign in with the privately provisioned staff account; open Admin.
2. Review pending bookings and orders. Check requested dates and notes with operational staff.
3. Update the allowed next status. For food, progress through confirmed/preparing/ready/completed; for bookings use confirmed/completed. Cancel when appropriate.
4. Manage catalog lets you add products and edit names, descriptions, categories, images, prices and availability. Food portions and cake package extras have labeled name/price or name/quantity fields. Add or remove options as needed.
5. Deactivate unavailable products. Historical orders retain their original prices.
6. Review recent staff activity in the dashboard. The completed-order value is an order-value metric, not proof of collected payment.

## Recovery, backups and limitations

The local database owner can reset a password after independently verifying the account holder: set `RECOVERY_EMAIL` and `RECOVERY_PASSWORD`, run `npm run account:recover`, and clear the variables. This revokes every session for the account. There is no public email reset or verification service.

Run `npm run db:backup` to create a consistent private backup using SQLite's backup API. Alternatively, stop the application before copying the database and its WAL-related files. Protect backups as personal data. Restore only with the application stopped. For a clean demonstration, point `DATABASE_PATH` to a new file and provision a new admin account. Never delete a working database just to reseed products.

Rate limiting is intended for a small local demonstration: 10 authentication attempts per email and 200 overall per 15-minute window. A public deployment needs operational rate limits, recovery verification, retention procedures, HTTPS, backups, monitoring, and review of the business content.
