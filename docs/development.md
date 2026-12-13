# Development notes

Use Node.js 22.12 or newer on the 22.x line and npm. The commands below run from the repository root.

| Command | What it does |
| --- | --- |
| `npm ci` | Installs the versions in package-lock.json. |
| `npm test` | Runs the Node test suite without a database. |
| `npm run demo` | Bundles the local preview into dist/personal-os.html. Rebuild after edits. |
| `npm run dev` | Starts Next.js on localhost:3000 with your development environment. |
| `npm run build` | Creates an optimized Next.js build. Requires the public Supabase variables. |

## Where to start

- [HomeScreen](../app/components/HomeScreen.jsx) lays out daily widgets. [AnalyticsScreen](../app/components/AnalyticsScreen.jsx) groups records into chart periods. The two screens share [dashboard calculations](../lib/dashboard-metrics.mjs).
- [Module metadata](../lib/modules.js) and [icons](../lib/moduleIcons.js) define the available modules. [The store](../lib/store.js) loads the user's choices.
- [Database adapters](../lib/db) translate Supabase records to UI objects. [Booking slots](../lib/booking/slots.js) are calculated separately from the database.
- [The preview build](../demo/build.mjs) substitutes [in-memory fixtures](../demo/fixtures.js) while bundling the two screens. It reads no environment file and strips the remote font import. Full module routes open a short description in the demo.
- [The tests](../tests) use Node's built-in test runner. For date-sensitive changes, check local midnight, week boundaries and non-UTC time zones.

## Full application

Use a separate development instance of Supabase. Configure email authentication and the local callback and password-reset URLs for your development origin. The browser uses the public URL and anonymous key. Only the server-side booking routes use the service role key.

The SQL in this repository is incomplete. In particular, the numbered files start at 0002 and jump from 0006 to 0020. Migration 0003 disables row-level security on several tables. Keep existing application data out of development and never use this sequence as a fresh deployment recipe.

A reproducible database setup needs a reviewed baseline for authentication, user profiles and module preferences, domain tables and the booking tables. It also needs policies tested with two unrelated accounts. Check that each account can read and modify only its own records, including child records. Verify that a public booking link exposes available times without exposing private calendar records.

## Manual preview check

1. Open the generated HTML offline. Mark one task complete and toggle a habit. Both counters should change.
2. Open a day with calendar dots and close the detail panel with Escape.
3. Switch to Analytics, change the period and theme, and return to Today. The changes should persist until reload.
4. Repeat on a narrow viewport and check for clipped controls or horizontal scrolling.
