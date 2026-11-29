#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."
for file in extension/*.js; do node --check "$file"; done
version=$(node -p "require('./extension/manifest.json').version")
mkdir -p dist
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
archive="bezos-laugh-v$version.zip"
(cd extension && zip -Xqr "$stage/$archive" .)
unzip -tq "$stage/$archive"
mv "$stage/$archive" "dist/$archive"
(cd dist && sha256sum "$archive" > SHA256SUMS)
