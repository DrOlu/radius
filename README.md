# Radius for Desktop

Radius for Desktop is the Radius web application in a native window. Sign in with your email or Google account and work in a dedicated app instead of a browser tab.

## Download

Installers are on the [Releases](https://github.com/DrOlu/radius/releases) page.

| File | Platform |
|---|---|
| `Radius-<version>-arm64.dmg` | macOS on Apple Silicon (M1 and later) |
| `Radius-<version>.dmg` | macOS on Intel |
| `Radius Setup <version> x64.exe` | Windows 10 or 11, 64-bit |
| `Radius-<version>.AppImage` | Linux, 64-bit (x86-64) |
| `Radius-<version>-arm64.AppImage` | Linux, ARM64 |

### macOS

1. Open the `.dmg` and drag **Radius** into **Applications**.
2. On first launch, if macOS reports that it cannot verify the developer, right-click **Radius** in Applications and choose **Open**, then confirm. This is required only once.

### Windows

1. Run the installer and follow the prompts.
2. If Windows SmartScreen reports an unknown publisher, choose **More info**, then **Run anyway**.

## Sign in

Open Radius, enter your email address, complete the **Verify you are human** check, and select **Next**. A sign-in code is sent to your address. You can also continue with Google.

Your session is kept on this device, so you stay signed in the next time you open the app.

## How it works

Radius for Desktop loads the Radius web application inside a secure application window. It does not store your credentials, and it cannot access your files or system. Links to other sites, such as documentation or terms, open in your default browser.

## Build from source

Requires Node.js 18 or later.

```bash
npm install
npm start            # run the app
npm run dist:mac     # build macOS installers into release/
npm run dist:win     # build the Windows installer into release/
npm run dist:linux  # build Linux AppImages into release/
npm run icons       # regenerate build/ icons from icons/icon.png (Pillow required)
```

## License

Private. All rights reserved.
