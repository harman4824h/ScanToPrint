<div align="center">

<img src="src-tauri/icons/128x128@2x.png" width="96" alt="QR-print logo">

# QR-print

**QR-code document printing for stationery and print shops.**
Customers scan a QR code, upload their files from their phone, and print, with no email or WhatsApp needed.

[![Latest release](https://img.shields.io/github/v/release/harman4824h/ScanToPrint?label=download)](https://github.com/harman4824h/ScanToPrint/releases/latest)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Platform: Windows](https://img.shields.io/badge/platform-Windows%2010%2F11-blue)

</div>

---

This is a fork of [ScanToPrint](https://github.com/mk-manishkandel/ScanToPrint) by mk-manishkandel and contributors. The app works the same. This fork changes the name, the logo and the look.

## What is new in this fork

- **Name:** the app is now called **QR-print** (installer, window, tray icon and every screen).
- **Logo:** a new blue eye logo, made by Prismatik Studios. It is the app icon, the installer icon, the browser tab icon and the mark on every screen.
- **Look:** an Apple-style light and dark theme. It follows the system colour scheme (no toggle in the app). Cards, buttons and fields use rounded corners; the accent is blue and switches are green. See the screenshots below.
- **Installer:** GitHub Actions builds the Windows installer with the new icons. See [Build and publish the installer](#build-and-publish-the-installer-this-fork).
- **Updates:** auto-update is off. This fork does not have the update signing key, so the app never installs updates from the original repo.

## Screenshots

Light mode (left) and dark mode (right). The theme follows the system setting; there is no app toggle.

| Light | Dark |
|---|---|
| ![Light mode](docs/screenshots/light.png) | ![Dark mode](docs/screenshots/dark.png) |

## Why

Most small print shops still say *"email it to me"* or *"send it on WhatsApp"*. That's slow, it fills the owner's personal inbox with strangers' documents, and every job needs the owner's hands.

QR-print puts a **QR code on the counter** instead. Customers scan it, upload, and either hand the job to staff or print it themselves on the shop's printer.

## Features

**For customers (any phone, no app install)**
- Upload PDFs, photos, Word, Excel, PowerPoint, text files, and more
- **Submit for print:** the job appears instantly on the shop's screen, with your notes
- **Print it yourself:** pick a printer, choose pages, copies, colour or B/W, single or double-sided, and paper size, and see the price before printing
- A job number and live status: *Waiting → Printing → Ready to collect*

**For the shop**
- Live print queue with a sound alert for every new job
- Preview, download or open files on the PC, then print with full options
- Printer setup: choose which Windows printers customers may use, and set their colour, duplex and paper options
- Your own price list, staff accounts (owner / staff roles), and job history with search
- Printable QR poster that detects the PC's network address automatically
- Customer files stay **on the shop PC** and are deleted automatically after N days
- Runs in the system tray, starts with Windows, and can update itself with signed updates (off in this fork)

**Payment** is a placeholder step for now (always "pay at the counter"). The code is ready for a payment gateway (eSewa, Khalti, FonePay…) to be added.

## How it works

```
 Customer's phone ──(shop Wi-Fi)──►  Shop Windows PC running QR-print
                                      ├─ Web server (customer page + staff dashboard) :8080
                                      ├─ SQLite database + file storage (C:\ProgramData\ScanToPrint)
                                      ├─ Converts Office files/images → PDF (Microsoft Office or LibreOffice, built-in)
                                      └─ Prints silently to Windows printers (bundled SumatraPDF)
```

Everything runs on the shop's own PC. No cloud account, no subscription, and customer files never leave the shop.

The data folder is still named `C:\ProgramData\ScanToPrint`, so jobs, settings and a QR poster from an older version keep working.

---

## Install (shop owners)

1. Download **`QR-print_x.y.z_x64-setup.exe`** from the [latest release](https://github.com/harman4824h/ScanToPrint/releases/latest).
2. Run it. If Windows shows **"Windows protected your PC"**, click **More info → Run anyway**. The installer isn't code-signed yet; this is expected.
3. The installer asks for admin rights. It installs QR-print for all users of the PC and adds a firewall rule named **QR-print** for port 8080, so phones on the shop Wi-Fi can open the page.
4. Open QR-print. On the first run it asks for the shop name and an owner password. That password is your login.
5. Go to **Printers → Scan for printers**, then turn on your printers. Pick the options each printer can do (colour, both sides, paper sizes). For example, the Epson L3210 prints one side at a time, so leave double-sided off.
6. For Word/Excel/PowerPoint files the app uses **Microsoft Office** if it's installed on the PC. If not, install the free [LibreOffice](https://www.libreoffice.org/download/). PDFs and photos work without either. Choose which file types customers may send or print themselves in **Settings → File types**.
7. In your Wi-Fi router, **reserve a fixed IP address** for this PC, so the QR code keeps working.
8. In Windows, set the shop Wi-Fi network to **Private**.
9. Open **QR poster**, print it, and put it at the counter.

Already installed an older build called "Chhaap"? Uninstall it first, then run this installer.

### Day to day
- QR-print lives in the **system tray** (bottom-right). Closing the window does **not** stop it. Use tray → **Quit QR-print** to stop it.
- Staff can open the dashboard from any device on the Wi-Fi: `http://<PC-IP>:8080/admin`.
- **Updates:** auto-update is off in this fork, so no update banner appears. To update, download the newer installer from the [releases page](https://github.com/harman4824h/ScanToPrint/releases) and run it. Your data stays in place.

### Troubleshooting
| Problem | Fix |
|---|---|
| Customers can't open the page | Their phone must be on the shop Wi-Fi. Check the Wi-Fi is set to **Private** in Windows. Make sure the PC's IP matches the QR poster (reserve it on the router). |
| Word/Excel files say "can't convert" | Install Microsoft Office or LibreOffice, then click **Retry convert** on the job. |
| A print failed | Check the printer is on and has paper, then use **Print…** on the job again. |
| Tray tooltip says "NOT RUNNING" | Another program is using port 8080. Close it and restart QR-print. |
| Stuck at the login screen after upgrading | The PC still has data from an older install, so first-run setup is skipped. Rename `C:\ProgramData\ScanToPrint` to `ScanToPrint.bak`, restart QR-print, and complete the new setup. Your old jobs stay in the `.bak` folder. |
| Anything else | Logs are in `C:\ProgramData\ScanToPrint\logs`. [Open an issue](https://github.com/harman4824h/ScanToPrint/issues/new/choose) and attach them. |

---

## Development

| Part | Tech |
|---|---|
| Desktop shell, tray, installer, auto-update | [Tauri 2](https://tauri.app) (`src-tauri/`) |
| Server, API, conversion, printing | Rust: Axum, tokio, SQLite via sqlx (`crates/core/`) |
| Customer page and dashboard | React, Vite, Tailwind CSS (`web/`), embedded into the binary |
| Printing | [SumatraPDF](https://www.sumatrapdfreader.org) (bundled, pinned and checksum-verified) |
| Office → PDF | Microsoft Office via COM when installed, else LibreOffice headless (both installed separately) |

```bash
npm ci
npm run web:build
cargo run -p scantoprint-core --bin dev-server   # http://localhost:8080, data in ./data
npm run web:dev                                  # optional: UI hot reload on :5173
```

Works on macOS, Linux and Windows. Outside Windows, printing goes to a mock printer. See **[CONTRIBUTING.md](CONTRIBUTING.md)** for the project layout, checks and rules.

The look lives in `web/src/index.css` (colour tokens, wallpaper, glass blur) and `web/src/components/ui.tsx` (buttons, cards, fields, switches, sheet, logo). Use the tokens (`bg-ink`, `text-frost`, `text-gold`, `bg-gold`, `bg-field`, `bg-midnight`…) and not raw Tailwind colours. The logo mark is `web/src/assets/qr-print-mark.svg`, the browser tab icon is `web/public/favicon.svg`, and the app icon source is `src-tauri/app-icon.svg` (make the icon files with `npm run tauri icon src-tauri/app-icon.svg`).

## Build and publish the installer (this fork)

1. On GitHub, open **Actions → Build Windows installer → Run workflow** and pick branch `main`.
2. When the run ends, open it and download **QR-print_x.y.z_x64-setup.exe** from **Artifacts**.
3. To publish it, go to **Releases → Draft a new release**, choose a new tag (for example `qr-print-v0.1.14`), write the notes, and attach the `.exe`.

To change the version, update it in `src-tauri/tauri.conf.json`, `Cargo.toml`, `package.json` and `web/package.json`, then run `node scripts/check-versions.mjs`.

The workflow builds with `src-tauri/tauri.installer.conf.json`, which turns signed update files off. The upstream "Release" workflow needs the upstream signing key, so it cannot publish releases for this fork.

## Contributing

Issues and pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). To report a security problem, see [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) © mk-manishkandel and contributors. Name, logo and liquid-glass look of this fork: harman4824h. Logo by Prismatik Studios.

QR-print bundles **SumatraPDF** (© Krzysztof Kowalczyk et al., GPLv3) unmodified, as a separate program used for printing. See [`src-tauri/binaries/SumatraPDF-LICENSE.txt`](src-tauri/binaries/SumatraPDF-LICENSE.txt). LibreOffice is not bundled.
