#!/usr/bin/env bash
# Rebuild one-page certificate previews with Poppler and ImageMagick.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p public/previews
for pdf in public/assets/*.pdf; do
  name="$(basename "$pdf" .pdf)"
  [[ "$name" == Chiranjeevi_Resume ]] && continue
  pdftoppm -scale-to 1500 -singlefile -png "$pdf" | convert png:- -strip -quality 84 "public/previews/$name.webp"
done
