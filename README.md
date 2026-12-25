# Radius — native shell for radius.earendil.com

A thin Electron window that opens https://radius.earendil.com/enter. It is a **shell,
not a copy**: every request goes to the real origin, so Turnstile and session binding
behave as they do in a browser.

## Run / build

```bash
npm install
npm start                      # opens the app
npm run dist:mac               # release/Radius-<version>.dmg (arm64 + x64)
npm run dist:win               # release/Radius Setup <version>.exe
```

## Security posture

- `contextIsolation: true`, `nodeIntegration: false`, `sandbox: true` — verified: the
  page cannot reach `window.require`.
- Only `radius.earendil.com` navigates in-app; anything else (docs, terms, OAuth) opens
  in the user's default browser.
- No credentials, tokens or cookies are handled by the shell; the site's own storage
  (persisted in the Electron user-data dir) holds the session.

## What testing showed (2026-12-24)

| Environment | Turnstile on /enter | Result |
|---|---|---|
| Browser on **radius.cyberagent.ng** (proxy) | error **110200**, widget not rendered | fails — sitekey `0x4AAA…K` is not allow-listed for that hostname |
| Browser on **radius.earendil.com** | renders "Verify you are human" checkbox | passes **when a human clicks it** |
| Electron shell, automated test | widget not rendered | Turnstile detects the automated embedded runtime (`navigator.webdriver=true`) |
| Electron shell, real user (expected) | should render the checkbox | **needs a manual click test — do this before shipping** |

The proxied hostnames (`radius.cyberagent.ng` etc.) can only work if the Turnstile
widget's hostname allow-list includes them — that is a setting on the Radius operator's
Cloudflare account, not something a proxy or a shell can supply.

## Manual acceptance test

1. `npm start` — the window loads *Enter Radius*.
2. Type an email. **A "Verify you are human" checkbox must appear.** If it does not,
   Electron is being flagged as automation on your machine — report it; do not ship.
3. Click the checkbox, then **Next**. The page should advance to the code/password step.
4. Close and reopen the app — the session should persist.

## Built artefacts (release/)

| File | Platform | Size |
|---|---|---|
| `Radius-1.0.0-arm64.dmg` | macOS Apple Silicon | ~98 MB |
| `Radius-1.0.0.dmg` | macOS Intel | ~103 MB |
| `Radius Setup 1.0.0 x64.exe` | Windows 10/11 x64 (NSIS installer) | ~82 MB |

Both DMGs pass `hdiutil verify`. The arm64 DMG was mounted, installed to /Applications and
launched: it loads `https://radius.earendil.com/enter` with the page sandboxed.

**Unsigned.** No Apple Developer ID or Windows code-signing certificate was available on the
build machine, so: macOS Gatekeeper will show "unidentified developer" (right-click → Open,
or `xattr -cr /Applications/Radius.app`); Windows SmartScreen will show "unknown publisher"
(More info → Run anyway). For public distribution, sign with a Developer ID and an
Authenticode certificate — `electron-builder` picks both up automatically from the
keychain / `CSC_LINK` when present.
