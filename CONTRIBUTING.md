# Contributing to Personal OS

Feedback and pull requests in English or Russian are welcome. You can try the [offline demo](README.md#try-the-demo) without creating an account.

## Give feedback

Open a [feedback report](https://github.com/caeskiras/Personal-OS/issues/new?template=feedback.yml). Describe one thing you tried, the result and what you expected. Include your browser, device and interface theme when relevant. Use fictional data. Public issues are visible to everyone.

## Good first contributions

- [**Keyboard navigation**](https://github.com/caeskiras/Personal-OS/issues/1). Make the day cells in [MonthCalendar](app/components/MonthCalendar.jsx) operable with Enter and Space. Keep the selected date and event count accessible and verify that the details panel still opens on touch.
- [**Calendar tests**](https://github.com/caeskiras/Personal-OS/issues/2). Add a case in [booking.test.mjs](tests/booking.test.mjs) for two availability windows on the same day. Assert that no appointment spans the gap.
- **Translations.** Start a Russian quick-start guide that walks through the offline preview and link it from the README.

Check [open issues](https://github.com/caeskiras/Personal-OS/issues) first to avoid duplicating work. For a database or authentication change, describe the proposed behavior and access boundaries before implementation.

## Submit a change

1. Fork the repository, create a branch and run `npm ci` with Node.js 22.12+.
2. Keep the patch focused and add tests for changed calculations. Use the existing theme tokens and shared controls for UI changes.
3. Run `npm test` and `npm run demo`. Follow the [manual preview check](docs/development.md#manual-preview-check). For full-app changes, run `npm run build` with development credentials and report any checks you could not run.
4. Open a pull request describing what changed and how you tested it. For UI work, include a screenshot with sample data. Keep credentials, database exports and personal records out of the patch.

Contributions are made under the project's [MIT license](LICENSE).
