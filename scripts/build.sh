#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DIST_DIR="$ROOT_DIR/dist"
STAGE_DIR="$DIST_DIR/unpacked"

VERSION=$(python3 -c 'import json; print(json.load(open("src/manifest.json"))["version"])')

echo "Building ChatGPT Direct Text Paste v$VERSION..."

rm -rf "$DIST_DIR"
mkdir -p "$STAGE_DIR/icons"

# Copy extension source and icons
cp "$ROOT_DIR/src/manifest.json" "$STAGE_DIR/"
cp "$ROOT_DIR/src/content.js" "$STAGE_DIR/"
cp "$ROOT_DIR/icons/"*.png "$STAGE_DIR/icons/"

# Create universal WebExtension ZIP (Chrome Web Store, Edge Add-ons, Firefox AMO)
(
  cd "$STAGE_DIR"
  zip -r -X "$DIST_DIR/chatgpt-direct-paste-v${VERSION}-webext.zip" . -x "*.DS_Store"
)

echo "Created: dist/chatgpt-direct-paste-v${VERSION}-webext.zip"
echo "Unpacked build ready at: dist/unpacked/"
