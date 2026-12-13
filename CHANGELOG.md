# Release notes

## 0.2.0 · 2026-12-13

### Try the dashboard offline

Open `personal-os.html` in your browser. The demo uses six weeks of fictional records. Complete a task, toggle a habit, inspect a calendar day and compare the weekly and monthly charts. Switching views keeps your changes. Reloading resets them.

### Changes

- Added a standalone build of the Today and Analytics screens. The preview has no login or network dependency.
- Fixed the task counter so completing a due or overdue task increases the completed count for the local day.
- Fixed focus progress so the daily target scales with elapsed calendar days and excludes time before signup.
- Added accessible names for task buttons and pressed states for habit controls.
- Added regression tests for dashboard metrics, availability windows, time zones, buffers and overlapping meetings.
- Added the MIT license, English documentation, screenshots and a bilingual feedback form.

### Limitations

The interface is in Russian. The demo covers two screens and uses in-memory data. Full module editing and public bookings require a compatible Supabase installation. The SQL files do not yet provide a complete fresh database setup.
