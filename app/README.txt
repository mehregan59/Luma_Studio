LUMA STUDIO 9   /   Source

The ready-to-open Luma_Studio.html is in the parent folder. Run these commands
from app/ in Bash with Node 24, npm and Python 3.

    npm ci
    npm run build
    npm run test:quick

To refresh the standalone and Pages copies together, run
bash scripts/refresh.sh from the repository root. Do not edit compiled files.
The embedded ZIP uses archive timestamps, so rebuilding can change file hashes.

Source map

    spec.mjs                  Housing dimensions, LED plan, battery fit, cable routes
    geometry.mjs              Mechanical parts, reference envelopes and fit samples
    texture.mjs, surface.mjs  Carved finishes and their preview materials
    relief.mjs, mono.mjs      Image relief, sleeve and monochrome geometry
    compact.mjs, detail.mjs   Bounded scanline simplification and CMY packing
    pigments.mjs, colour.mjs  Flat separation grid, colour profiles and CMY bodies
    proof.mjs                 Three-panel colour test at the actual sample spacing
    optics.mjs, inspect.mjs   Illumination, transmission and material maps
    scaffold.mjs              Removable print braces
    print.mjs, worker.mjs     STL and 3MF writing, design saves, progress and notes
    read_board.py             KiCad layout to board.json
    electrical.mjs            Controller, power, parts list and quality guidance
    manual.mjs                PCB diagram and printable assembly guide
    bundle.py                 Packages the hardware and firmware for offline use
    quotes.mjs, order-ui.mjs  Estimate, email draft and settings-only export
    ../docs/settings.json     Public prices, availability and contact options
    main.mjs, ui.html         Controls and editor
    display.mjs, art.js       3D views and built-in example artwork

The 70 x 50 tray is laid out with positive local X toward USB. Export reflects
the structural meshes together and reverses the winding to preserve the
component-side mounting orientation. The picture never undergoes that reflection.
Keep the legacy 51 mm tray for previously saved projects as appropriate.

Optional longer tests from the app directory

    npm test
    node assembly_sweep.mjs
    node layout_checks.mjs
    node ../tests/mounts.mjs
    node finish_checks.mjs
    node stand_samples.mjs

The stand generator writes to ../Stands/. The test scripts need disk space
for meshes. Use a disposable checkout. Independent readers require Python 3
with numpy, scipy, lib3mf and trimesh. Check logs for warnings and BAD markers.

    python3 exact.py qa6/*.stl mount-test/*.stl ../Stands/*.stl
    python3 exact.py skins/*.stl surfaces6/*.stl
    python3 verify.py qa/*.3mf ../Stands/*.3mf
    node ../tests/colour.mjs ../Luma_Colour_Test.3mf

For browser QA install the Python playwright package and its Chromium browser.
Set CHROMIUM to a local Chrome executable if desired. From the repository root
create an empty test-output/ and run these inside it.

    python3 ../tests/browser.py
    python3 ../tests/quote_ui.py
    python3 ../tests/photo.py
    python3 ../tests/examples.py
    python3 ../app/verify.py ../examples/*/*.3mf *.3mf
    python3 ../app/exact.py mono.zip fit.zip
    python3 ../app/checkcolour.py ../examples/Colour/Halo_CMYW.3mf
    python3 ../app/checkcolour.py OriginalC.3mf

The examples script overwrites generated examples in ../examples. Compare the
last two pigment-field hashes. The colour reader is specific to the default
108 x 144 mm rectangular example at 0.10 mm spacing. Colour solids are embedded
inside the white host. Their volumes are not additive.

For electronics, inspect hardware/review and read hardware/BUILD.md and
hardware/SAFETY.md. Recheck all hardware with real components before use.
