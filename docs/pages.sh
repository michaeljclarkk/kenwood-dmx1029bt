#!/usr/bin/env bash
# Run from a clean checkout. Only the generated site is uploaded.
set -euo pipefail
: "${SITE_URL:?Missing GitHub Pages URL}" "${REPO_URL:?Missing repository URL}"
if [[ -e _site || -L _site ]]; then
    echo "Use a fresh checkout to keep old files out of the deployment." >&2
    exit 1
fi
python -B docs/build.py --base-url "$SITE_URL" --repository-url "$REPO_URL" --webp

# Serve smaller WebP copies inline, keeping the reviewed PNGs one click away.
encoder=magick
if ! command -v magick >/dev/null && [[ "$(uname)" == Linux ]]; then
    encoder=convert
fi
cd _site
for png in images/*.png; do
    webp="${png%.png}.webp"
    if grep -Fq "src=\"$webp\"" index.html; then
        "$encoder" "$png" -strip -quality 88 "$webp"
        test -s "$webp"
    fi
done
python -B ../docs/check_site.py "$SITE_URL" "$REPO_URL"
