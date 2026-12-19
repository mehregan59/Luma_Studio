#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
(cd app && npm run build && npm run test:quick)
cp app/Luma_Studio.html Luma_Studio.html
cp app/Luma_Studio.html docs/index.html
echo "Standalone and Pages files updated. Regenerate any example projects affected by the changes."
