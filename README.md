# ChatGPT Direct Text Paste

A lightweight, zero-permission Manifest V3 browser extension that forces clipboard text (`Ctrl+V` / `Cmd+V`) to paste directly into ChatGPT's prompt box instead of converting large text blocks into `pasted.txt` file attachments (which often freezes ChatGPT's UI controls).

## Features

- **Instant Direct Text Paste:** Intercepts `paste` events in the capture phase and inserts plain text natively into ChatGPT's editor.
- **Preserves Image Uploads:** Pasting screenshots or image files still triggers ChatGPT's native image uploader normally.
- **Zero Permissions & 100% Local:** Requests zero browser permissions and makes zero network calls.
- **Cross-Browser Support:** Works on Chrome, Edge, Brave, Opera, Arc, Vivaldi, Firefox, Zen, and Safari.

## Build from Source (macOS / Linux)

```bash
./scripts/build.sh
```

This produces:

- `dist/unpacked/` — unpacked WebExtension directory ready to load in Chrome, Edge, Brave, Firefox, etc.
- `dist/chatgpt-direct-paste-v1.0.0-webext.zip` — packaged WebExtension archive ready for store submission.

## Installation

### Chrome / Edge / Brave / Arc / Vivaldi / Opera

1. Run `./scripts/build.sh`.
2. Open your browser's extensions page (e.g. `chrome://extensions`).
3. Enable **Developer mode**.
4. Click **Load unpacked** and select `dist/unpacked/`.

### Firefox / Zen

1. Run `./scripts/build.sh`.
2. Open `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on...** and select `dist/unpacked/manifest.json` (or `dist/chatgpt-direct-paste-v1.0.0-webext.zip`).

### Safari (macOS / iOS)

1. Run `./scripts/build.sh` to generate `dist/unpacked/`.
2. Convert the WebExtension into a Safari Web Extension Xcode project using Apple's converter:
   ```bash
   xcrun safari-web-extension-converter dist/unpacked --project-location safari --app-name "ChatGPT Direct Text Paste"
   ```
3. Open the generated Xcode project in `safari/`, build and run the app, then enable **ChatGPT Direct Text Paste** in **Safari → Settings → Extensions**.
