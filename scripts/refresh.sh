#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
python3 scripts/theme.py
(cd app && npm run build)
python3 scripts/combine.py
cmp docs/studio/index.html Luma_Studio.html
node app/examples.mjs
