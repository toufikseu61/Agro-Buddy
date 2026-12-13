# Agro Buddy — v1.2.0

Agro Buddy is a responsive, offline-first farm record app for a small farm in Kushtia, Mirpur. The interface supports Bangla and English, light and dark themes, and can be installed as a PWA.

## Run locally

1. Install Node.js 20 or newer.
2. Open a terminal in the project folder.
3. Run `npm start`.
4. Open `http://127.0.0.1:4173` in a browser.

For an app preview without a local server, open `preview-standalone.html` in a modern browser.

## Features

- Dashboard with monthly income, operating costs, profit, receivables and a 7-day chart.
- Separate ledger categories for income, operating costs, owner capital, loans and cattle purchases.
- Cattle purchase counts, seller, cost and payment status.
- Milk sale records for local and vendor sales, including received and due amounts.
- Pond treatment and cost records.
- Farm tasks with sector, assignee, due date and completion status.
- Add, edit and delete actions with confirmation and success messages.
- CSV export, JSON backup, and print-to-PDF.
- Local browser storage and an app-shell service worker cache.
- Responsive forms, Bangla/English, light/dark theme and editable business name.

## Data and deployment limits

This release stores records in one browser on one device. It has no user accounts, role permissions, approval workflow, cloud backup, cross-device sync or multi-user database. Browser storage can be cleared, so export JSON backups regularly. It is not ready to share sensitive financial data across employees or to deploy as a multi-user service.

`server.js` is a local static-file server, not a production backend. Hosting the static files publicly does not add authentication or sync. Those require a backend, database, secure login, authorization rules, HTTPS and tested backup/restore.

## Versioning

- Current version: `1.2.0` (`package.json`, footer, settings, service-worker cache and changelog).
- Patch versions fix bugs; minor versions add compatible features; major versions mark breaking changes.
