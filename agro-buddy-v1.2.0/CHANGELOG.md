# Changelog

## 1.2.0 — 2026-12-13

- Renamed the project and app to Agro Buddy, added a matching logo and app icon, and aligned package, service-worker, server and page versions.
- Fixed local date calculation so Bangladesh time does not fall back to the previous UTC date.
- Fixed the dashboard's “Milk today” total to count only sales from the current local date.
- Updated the displayed business name in the app header and footer when changed in Settings; old Hazi Agro Group browser settings migrate to Agro Buddy.
- Added correct SVG and PNG response content types to the local server.
- Updated CSV and JSON download names to Agro Buddy.

## 1.1.0 — 2026-11-05

- Added edit and delete actions for transactions, cattle purchases, milk sales, pond treatment records and tasks. Related ledger rows update or delete with their source record.
- Resized entry dialogs to fit the available screen and fixed close/cancel so empty required fields do not block dismissal.
- Added clear success messages after create, update and delete actions.

## 1.0.0 — 2026-11-05

- Initial responsive farm management MVP.
- Added local dashboard, accounting categories, cattle purchases, milk sales, pond treatments, task tracking, CSV/JSON export, bilingual display, theme toggle and app-shell caching.
- Data stays in one browser on one device; cloud accounts, approval permissions and cross-device sync are not part of this release.
