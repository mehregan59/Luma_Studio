#!/bin/bash
# Run every browser check against a local copy of the website. Needs Python Playwright with Chromium.
# Usage: bash tests/run-browser.sh [path to axe.min.js]   (the accessibility audit is skipped without it)
set -euo pipefail
cd "$(dirname "$0")/.."
port=${PORT:-8766}
python3 -m http.server "$port" --directory docs >/dev/null 2>&1 &
server=$!
trap 'kill $server' EXIT
sleep 1
site="http://localhost:$port"
python3 tests/landing.py "$site"
python3 tests/fittings.py "$site"
python3 tests/consent.py "$site"
python3 tests/quote_ui.py "$site"
for t in export order share phase1 phase1b; do python3 "tests/$t.py" "$site/studio/"; done
python3 tests/photo-persistence.py "$site/studio/"
python3 tests/new-shapes.py "$site/studio/"
python3 tests/fan.py "$site/studio/"
python3 tests/offline.py "$site"
python3 tests/tour-scroll.py "$site/studio/"
python3 tests/tour-scroll.py
if [ -n "${1:-}" ]; then python3 tests/a11y.py "$site" "$1"; else echo "SKIP accessibility audit (pass the path to axe.min.js)"; fi
echo "ALL BROWSER CHECKS PASSED"
