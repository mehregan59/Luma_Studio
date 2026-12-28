#!/bin/bash
# Open and slice the Simple DIY 3MF projects in a real OrcaSlicer (not part of npm test: needs the program).
# Usage: bash tests/orca.sh   (orca-slicer on PATH, for example: nix shell nixpkgs#orca-slicer -c bash tests/orca.sh)
set -euo pipefail
cd "$(dirname "$0")/.."
out=$(mktemp -d)
node tests/orca.mjs "$out"
for f in "$out"/Luma_*.3mf; do
  orca-slicer --datadir "$out/data" --debug 1 --info "$f" >/dev/null
  orca-slicer --datadir "$out/data" --debug 1 --slice 0 --export-3mf "$f.sliced.3mf" "$f" >/dev/null 2>&1
  plates=$(unzip -l "$f.sliced.3mf" | grep -c 'plate_[0-9]*\.gcode$')
  [ "$plates" -ge 1 ] || { echo "FAIL $f: no sliced plate"; exit 1; }
  echo "PASS $(basename "$f") opens and slices in OrcaSlicer: $plates plates"
done
