# Contributing to ScanToPrint

Thanks for helping! Bug reports, ideas, translations, docs and code are all welcome.

## Ways to help
- **Report a bug or request a feature:** open an [issue](https://github.com/mk-manishkandel/ScanToPrint/issues/new/choose). Please include your Windows version, your printer model and the relevant log lines from `C:\ProgramData\ScanToPrint\logs`.
- **Security problems:** please follow [SECURITY.md](SECURITY.md) and don't open a public issue.
- **Code:** for anything bigger than a small fix, open an issue first so we can agree on the approach.

## Development setup

You need Rust (the version is pinned in `rust-toolchain.toml`; `rustup` installs it automatically) and Node.js 22+.

```bash
git clone https://github.com/mk-manishkandel/ScanToPrint.git
cd ScanToPrint
npm ci
npm run web:build
cargo run -p scantoprint-core --bin dev-server   # http://localhost:8080
npm run web:dev                                  # optional: UI hot reload on :5173
```

The full desktop app (tray icon, auto-start, updater) runs with `npm run tauri dev`.

You can develop on macOS or Linux. Printing uses a **mock printer** there, which saves files to `data/mock-printer/` instead of printing. Real printing through SumatraPDF only runs on Windows. CI builds and tests on both Windows and macOS.

## Project layout

| Path | What |
|---|---|
| `crates/core/` | The server: HTTP API, database, file conversion, printing. Most logic and tests live here. |
| `crates/core/migrations/` | Database migrations (see the rules below). |
| `src-tauri/` | Desktop shell: window, tray, auto-start, auto-update, installer config. |
| `web/` | React + Tailwind UI: customer portal (`src/customer`) and staff dashboard (`src/admin`). |
| `scripts/` | Version check and the SumatraPDF download script. |

## Before you open a pull request

Run the same checks as CI:

```bash
node scripts/check-versions.mjs
cargo fmt --all --check
cargo clippy --workspace --all-targets --locked -- -D warnings
cargo test --workspace --locked
npm run web:build
```

- Add or update tests in `crates/core` for behaviour changes.
- Keep PRs focused, one change per PR.
- Describe what you tested, especially anything printer-related on real Windows hardware.

## Rules that protect installed shops

These keep auto-updates safe for every shop running ScanToPrint:

- **Never edit a released migration** in `crates/core/migrations/`. Add a new numbered file instead.
- **Don't change** the bundle `identifier` in `src-tauri/tauri.conf.json`, or the default port `8080`. Printed QR posters depend on the port.
- New settings go in `crates/core/src/settings.rs` with a default value, so no migration is needed.
- Customer endpoints must always check the job token (`authorize` in `http/customer.rs`).

## Design: liquid glass (light)

The UI uses one light glass palette, defined as Tailwind tokens in `web/src/index.css`. Use these token classes (for example `bg-ink`, `text-steel`, `border-line`), not raw Tailwind colours such as `slate-*` or `red-*`. The wallpaper is blue-sky to sunset; frosted white panels sit on top of it.

| Token | Value | Use |
|---|---|---|
| `midnight` | rgba(118,130,160,0.16) | Recessed glass: tracks, chips, inner boxes |
| `ink` | rgba(255,255,255,0.62) | Glass cards, panels, menus (frosted, blurred) |
| `deep` | rgba(255,255,255,0.42) | Sidebar and lighter glass |
| `field` | rgba(255,255,255,0.5) | Text fields and pickers |
| `shade` | rgba(16,22,40,0.32) | Dim behind sheets and dialogs |
| `frost` | `#17171f` | Main text and headings |
| `steel` | `#565a6b` | Secondary text, labels, captions |
| `gold` | `#0b74f0` | Accent: primary buttons, links, highlights, logo |
| `gold-soft` | `#2a86f7` | Accent on hover |
| `cobalt` | `#2f7bf6` | "Info" badge fill only, never text |
| `mint` | `#1aa34a` | Success: paid, ready, done, switches |
| `danger` | `#e0352c` | Errors and invalid fields |
| `navy-hover` | rgba(255,255,255,0.82) | Hover and selected glass |
| `line` / `line-strong` | rgba(20,24,40,0.1 / 0.22) | Dividers and borders |

- Text on a gold (blue) background is white.
- **Glass surfaces.** Cards, panels, fields and bars use the frosted tokens (`bg-ink`, `bg-deep`, `bg-field`) with `backdrop-blur`. They are translucent on purpose, so the wallpaper shows through. Large blurred panels can show green-grey patches on some Windows graphics drivers; if that happens, make the panels more solid.
- For accent rings and borders, use gold at 25–50% opacity (`ring-gold/25`).
- **Use the full width.** Staff pages fill the space beside the sidebar; don't cap a page with `max-w-*`. On wide screens, put sections side by side (`xl:grid-cols-2`) instead.
- **One stroke per element.** Text fields show focus by turning their own border gold; don't add a ring or outline on top.
- The printed QR poster must stay black on white (`print:` classes), so it doesn't waste toner.
- **Type:** DM Sans, bundled via `@fontsource-variable/dm-sans`. Don't load fonts from the internet; shops may be offline, and the CSP blocks it. Use `tabular-nums` for job codes, prices and counts.
- **Icons:** `lucide-react` only. No emoji as icons. Decorative icons get `aria-hidden`, and icon-only buttons use `IconButton`, which requires a `label`.
- **Touch:** controls are at least 44px tall (`min-h-11`). Use the shared components in `web/src/components/ui.tsx` (`Button`, `Segmented`, `Stepper`, `Switch`, `Sheet`, `EmptyState`…) instead of one-off styles. For choices and dates use `Select` and `DatePicker` from `web/src/components/pickers.tsx`, never a native `<select>` or `<input type="date">`: their menus and calendars can't be themed.
- **Motion:** use the short `animate-fade-in` / `animate-rise` / `animate-sheet-up` tokens. They are switched off automatically for reduced-motion users.
- An option a printer can't do (e.g. colour) stays visible but disabled, with the reason, rather than disappearing.

## Commit signing

`main` only accepts signed commits. If you open a PR, a maintainer squash-merges it and GitHub signs the merge commit, so you don't need to set up signing yourself.

## Code of conduct

This project follows the [Contributor Covenant](CODE_OF_CONDUCT.md). Be kind.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
