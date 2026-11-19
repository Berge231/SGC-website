# Design and Implementation of a Web-Based Customer Request Management System for Spiderman Game Center Ltd

**Submission date:** 25 November 2026  
**Author, registration number, institution, programme, supervisor:** to be supplied by the student.  
**Status:** report source draft describing the local implementation. Institutional formatting, personal details, screenshots and supervisor-specific requirements remain to be finalized. No interviews, surveys, deployment results, or business statistics are claimed without evidence.

## Abstract

This project implements a website and customer request management system for Spiderman Game Center Ltd in Masaka, Kigali. The system presents entertainment activities, accommodation, food and drinks, and wedding/party cakes. Registered customers submit booking and order requests, while authorized staff review requests and update progress. A relational SQLite database provides persistent storage. The implementation uses Next.js and React for the application, server-side JSON endpoints for mutations, and cookie-based database sessions for authentication. Server validation, ownership checks, role restrictions, transactional order creation, and price snapshots protect the consistency of stored requests. WhatsApp remains an optional follow-up channel rather than the only record of a transaction. The system is implemented for a local academic demonstration; public deployment and institutional report approval are separate remaining activities.

## 1. Introduction

### 1.1 Background and problem statement

A center offering several services needs a consistent way for visitors to explore offerings and submit requests. A website that only prepares WhatsApp messages cannot independently retain a customer request or show its progress. In the initial project, catalog data was local source data, carts existed only in the browser component state, and booking actions opened WhatsApp. No persistent customer/admin workflow was available.

The project addresses this technical gap by adding a shared database, authenticated customer accounts, an administrative review interface, and visible request statuses. This statement describes observed limitations of the initial software; it does not claim measured deficiencies in the company's real-world operations.

### 1.2 Objectives

The general objective is to provide a web-based platform for presenting services and managing customer requests. Specific objectives are to implement registration and sign-in, persist bookings and orders, enforce access by role and customer ownership, provide administrative catalog/status controls, preserve historical order pricing, and document operation and testing.

### 1.3 Scope

The implementation covers public information pages, food and drinks, Wedding/Other Parties cakes, event/visit booking requests, apartment stay requests, customer history, staff catalog maintenance and request status updates. It does not collect online payments, automatically allocate room inventory, send email notifications, or guarantee availability. Booking confirmation is a staff approval decision. These boundaries must be checked against the final marking rubric.

## 2. Requirements and methodology

The confirmed assignment requires a website, database, authentication, administrator dashboard and written report. Requirements were translated into small end-to-end workflows and implemented incrementally. The schema and security boundaries were established first; customer and staff features were connected to persistence; then validation, tests and documentation were added.

Functional requirements include account registration, sign-in/out, customer booking/order submission, customer history, admin-only request review and status transitions, and catalog maintenance. Non-functional requirements include persistent data, clear validation feedback, accessible form labels, responsive layouts, password hashing, session expiry, prepared SQL statements, atomic database operations and reproducible setup.

Actors are guests, authenticated customers, administrators and the local system/database owner. Guests browse information and menus. Customers save requests and view their own history. Administrators maintain products and manage requests. The local database owner provisions staff access and performs identity-checked recovery.

## 3. System design

The application is a Next.js App Router system running on Node.js 24. Public pages describe the business and display database-backed menus. Protected server-rendered pages read customer sessions and redirect unauthenticated visitors. JSON route handlers accept state-changing requests only from the same origin and verify permissions before performing operations.

SQLite is accessed through Node's built-in database API. The core entities are users, sessions, products, bookings, orders, order items and staff activity. Infrastructure tables track schema version and authentication attempt windows. See `docs/SCHEMA.md` for the ER diagram, architecture diagram and constraints; the executable schema is `database/schema.sql`.

One customer can have many orders and bookings. One order contains many order lines. Each line references a product but also stores historical name, price, portion and inclusions. This snapshot prevents subsequent catalog changes from changing the meaning or total of a historical order. Monetary values are whole Rwandan francs. Foreign keys and transactions maintain integrity.

Order statuses progress from pending to confirmed, preparing, ready and completed; cancellation is permitted before completion. Bookings progress from pending to confirmed and completed, or cancellation. Staff updates record the acting account and transition in the activity log.

## 4. Implementation

### 4.1 Authentication and access control

Passwords are stored as salted scrypt hashes. A successful sign-in creates a random opaque session token; only its SHA-256 digest is stored in the database. The browser receives an HTTP-only, SameSite cookie, with secure cookies enabled for production HTTPS. Sessions expire after seven days and logout revokes the active token. Registration always assigns the customer role, ignoring any supplied privilege claim. Staff accounts are provisioned through a local administrator command rather than public registration.

Protected pages check session identity, and mutation endpoints repeat authorization checks. Customer history queries include the current account ID. Staff-only operations reject customer accounts. The implementation includes bounded authentication attempts but is not presented as independently security-certified.

### 4.2 Customer workflows

A signed-in customer chooses event/visit or apartment booking, enters dates and guest count, and saves a request. Invalid dates, past start dates, invalid services and invalid guest counts are rejected on the server. Apartment checkout must follow check-in. The saved record appears as pending in the customer account.

Food and cake menus retrieve active products from SQLite. Customers filter/search, choose portions where applicable and build a cart. Checkout preserves a draft in session storage through sign-in. On submission the server retrieves authoritative product prices, validates quantities and availability, computes the total and commits the order with all lines in a transaction. A request key makes retries idempotent. WhatsApp follow-up includes the stored reference number.

### 4.3 Administrative workflows

The dashboard displays customer count, pending requests and completed-order value. Administrators review booking/order details and make permitted status transitions. Catalog controls add/edit products and hide unavailable items while retaining historical references. Food portions and cake package extras are editable as labeled fields. These are validated and preserved in order snapshots.

### 4.4 Interface and location

The interface retains the business's public presentation and adds customer/admin workspaces. Account links are available throughout the site. Booking dialogs use native modal dialog behavior and preserve focus. Forms use associated labels and visible status/error messages. The map uses the place coordinates supplied by the project owner: latitude -1.9938517, longitude 30.2019689. Third-party business ratings and hours were not independently verified by the audit.

## 5. Testing and evaluation

The implementation includes an isolated in-memory database test suite for schema integrity, authentication, access boundaries, session expiry/revocation, date rules, duplicate submissions, server-side prices, historical snapshots, portions, transaction rollback, status transitions, audit logging and catalog controls. An HTTP acceptance test exercises actual endpoints when the local server is running. Use `docs/TESTING.md` and the current command outputs as the test evidence.

Static validation consists of ESLint, TypeScript and the production build. A failed build is not counted as success. Browser checks should record the date, viewport and flows actually exercised; automated endpoint checks do not prove visual correctness or screen-reader compatibility. Screenshots should be captured from the final version and contain fictional demonstration data only.

The recorded local browser check exercised cake selection, registration with checkout return, a saved cake order, apartment booking, staff sign-in and booking confirmation. The account was sampled at mobile width 390 and desktop widths 1280/1440. The screenshot below documents the staff dashboard with fictional data.

![Local staff dashboard with fictional demonstration requests](screenshots/admin-dashboard.jpg)

## 6. Operation, limitations and future work

Run the system using the README and user guide. The default SQLite file lives outside source-controlled data and requires a persistent writable filesystem. A public deployment must retain this file across restarts, use HTTPS, and establish backups and recovery procedures. The project's deployment is intentionally deferred at the user's request.

Current limitations include manual availability confirmation, no payment collection, no email verification or automatic password-reset emails, no automatic notifications, and no automatic availability allocation. Menu carts are not retained until checkout creates a tab-scoped draft. Larger deployments would benefit from managed relational storage, stronger operational rate limiting, pagination beyond the current 500-record history cap, automated availability allocation, and a managed authentication/recovery service. These should be prioritized by actual requirements rather than added solely for presentation.

## 7. Conclusion

The implementation extends the initial public website with persistent customer requests and a staff management workflow. Customers can associate requests with an account and view progress, while authorized staff maintain products and update statuses. Transactional writes and price snapshots support consistent historical records. Final submission requires matching the detailed institutional rubric, adding personal/institutional information, recording final verification evidence and packaging the exact version demonstrated.

## References and project evidence

- Project source: `app/`, `components/`, `lib/store.mjs`, `database/schema.sql` and `tests/`.
- Installed Next.js 16.3.5 documentation: `node_modules/next/dist/docs/`, particularly authentication, route handlers, cookies and mutating data.
- Node.js documentation: built-in SQLite and crypto APIs used by the implementation. Consult the documentation matching the Node.js version used for submission.
- User-provided Google Maps location for Spiderman Game Center Ltd; coordinates extracted from the supplied place link. Business facts and image permissions must be confirmed by the owner.
- Existing photo assets and external Unsplash images: complete the institution's required asset acknowledgments after verifying their provenance and permitted use.
