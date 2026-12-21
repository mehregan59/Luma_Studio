#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
(cd app && npm run build)
python3 scripts/combine.py
cmp docs/index.html Luma_Studio.html
node app/examples.mjs
