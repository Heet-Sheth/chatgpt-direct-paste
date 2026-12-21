# ChatGPT Direct Text Paste

[![Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-Install-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/laiomoapokadibcigkcgcobfppeiajdj)
[![Firefox Add-ons](https://img.shields.io/badge/Firefox_Add--ons-Install-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white)](https://addons.mozilla.org/addon/chatgpt-direct-text-paste/)

![GitHub Release](https://img.shields.io/github/v/release/Heet-Sheth/chatgpt-direct-paste?label=GitHub&color=10A37F)
![Chrome Web Store Version](https://img.shields.io/chrome-web-store/v/laiomoapokadibcigkcgcobfppeiajdj?label=Chrome%20Web%20Store&logo=googlechrome&logoColor=white)
![Chrome Web Store Users](https://img.shields.io/chrome-web-store/users/laiomoapokadibcigkcgcobfppeiajdj?label=Chrome%20Users)
![Mozilla Add-on Version](https://img.shields.io/amo/v/chatgpt-direct-text-paste?label=Firefox%20AMO&logo=firefoxbrowser&logoColor=white)
![Mozilla Add-on Downloads](https://img.shields.io/amo/dw/chatgpt-direct-text-paste?label=Firefox%20Downloads)
![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)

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

### From Browser Extension Stores (Recommended)
* **Chrome / Brave / Arc / Vivaldi / Opera / Edge:** Install from the [Chrome Web Store](https://chromewebstore.google.com/detail/laiomoapokadibcigkcgcobfppeiajdj)
* **Firefox / Zen / Floorp:** Install from [Firefox Add-ons (AMO)](https://addons.mozilla.org/addon/chatgpt-direct-text-paste/)

### Manual Installation (From GitHub Releases)
1. Download the latest `chatgpt-direct-paste-vX.X.X-webext.zip` from the [Releases](https://github.com/Heet-Sheth/chatgpt-direct-paste/releases/latest) page and extract it.
2. **Chromium Browsers (`chrome://extensions` / `brave://extensions`):** Enable **Developer mode** → click **Load unpacked** → select the extracted folder.
3. **Firefox (`about:debugging#/runtime/this-firefox`):** Click **Load Temporary Add-on…** → select `manifest.json` inside the extracted folder.
