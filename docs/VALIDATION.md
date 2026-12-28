# Luma Studio 13.1 · validation

## Collections and estimates

Switch between Lamps, Photo art and Simple DIY. The header and tabs remain visible. Check the price tag with a strip, puck, E14 and E27 cord sets, daylight and a different number of LED tea lights. Remove the frame and stand to check the deductions. Reopen a settings JSON from a different tab and confirm that the original design and total return. Use the same checks at a phone width.

## Pattern checks in Bambu Studio

After installing the app dependencies, run the following from the repository root with a local Bambu Studio executable. Without the environment variable, the same test generates and inspects the 3MF projects without slicing.

```sh
BAMBU_STUDIO=/path/to/bambu-studio node tests/patterns.mjs
```

The test builds 36 frame projects with five plates each. Every family uses Plain, four-colour Pinstripe and Tide, and all three textures for Wood, Metal and Marble. The matrix uses standard relief depth, a 0.4 mm nozzle and the Simple stand. Halo and Luna use a USB strip and snap-in closure. Orbit uses a puck and M3 screws. The Simple stand requests automatic tree supports for Orbit and for Halo with the Slate finish. The Luna Simple base uses normal supports for Rough stone and Slate. The Luna tower requests normal supports only when a USB strip and its retaining clips are selected.

For a single case, add `PATTERN_FILTER=052` before the command to test Halo, Marble, Slate. A one-digit prefix restricts the family to Halo (0), Orbit (1) or Luna (2). Inspect any warnings in the output and review sliced layers before printing.

## Luna

The matte metal cap uses evenly spaced noise samples across its face to reduce very small regions near the axis. Repeat the export with **Finish → Smooth cap face** enabled to remove relief from the bed-facing cap surface. The rim wall and strip tower stay unchanged. Choose **Smooth rear face** separately if needed.

## Textured frame slicing

Use **Simple DIY → Orbit**, choose a USB puck, M3 fasteners, the Simple stand, a 0.4 mm nozzle and Wood. Export the frame 3MF, then repeat with **Finish → Smooth rear face** enabled. Slice all five plates in Bambu Studio. Check the first-layer contact and support placement before printing.

The full-texture project should set a 45° bridge angle on the cover and bezel. The smooth version should keep it on the bezel only. Automatic tree supports belong to the Simple stand in both projects. Switching rear finish should leave the remaining four meshes identical. The automated tests also check these object settings for a one-part export and check the number of filament slots in multi-colour projects.

The check addresses time spent finding bridge directions on bed-facing texture. Slicing time still depends on the design, machine and settings. The check does not measure print adhesion or physical fit.

## Simple DIY

The full layout test covers Halo, Orbit and Luna with a 6 × 12 mm side-bending light on flat covers, 8 × 1.5 mm wrap tape on towers or the nominal Ø60 × 8 mm puck, both fastening options, all eleven stands per family and three sizes (80 mm, default and 350 mm). The 396 configurations passed 11,280 pair checks on the simplified solids. These checks include the light and a representative 3 mm lead. They test geometric overlap only. They do not model cable stiffness, adhesion, tipping, stresses or the temperature of the finished lamp.

The automated checks also cover cut intervals, sampled path length, guide and parts lists, cost estimates, twelve sets of fit-test parts, STL archives and 3MF packaging. Mesh checks include paired, oppositely oriented edges on the default stand, rear cover and lighting part across the tested sizes and lights. The browser check exercised Inside, switching to the fixed puck and back, editing the strip, downloading a gallery clip plate and downloading a Simple DIY ZIP with a clip sample. Mobile layout was checked at 393 px. Additional rear-cover tests use 4 × 1, 7 × 2 and 10 × 14 mm strip sections.

## Gallery

The paired back test exports all seven default Photo art shapes with both USB light sources and both fasteners. It checks each of the 28 pairs for frame-to-back interference, connected solids and closed STL edges. This does not measure retaining force, wiring clearance under load or print tolerances.

The checks cover the lower cable openings of 14 frame exports, 126 Photo Art stand exports, 28 desk lamp stand exports, 315 flameless tea-light sizing cases and 28 tea-light stand exports. The software renderer also exercises 41 combinations of lamp or picture shape and lighting, including the interior diagrams. These are geometry and interface tests. Valid flat strip layouts are also checked for closed edges on the standalone clip plate at 80, 160, 250 and 350 mm. Gallery retention and shade attachment require further prototyping.

## Before assembly

No physical print, heat test or Bambu Studio slicing was performed for this revision. Print the fit samples first. Confirm the real light dimensions, cut marks, minimum permitted bend radius, cord diameter and connector clearances. Validate stability, light coverage and heat with the actual materials. Use only flameless LED tea lights.

## OrcaSlicer

`bash tests/orca.sh` writes the default Halo, Orbit and Luna 3MF projects and opens and slices them with the `orca-slicer` program. With OrcaSlicer 2.4.2 (28 December 2026) all three opened and sliced, five plates each. The CMY + white colour sample (`Luma_Colour_Test.3mf`) opened and reported its geometry in OrcaSlicer 2.4.2; headless slicing of that sample stopped with code -102, so colour slicing in OrcaSlicer is not confirmed. Check the purge tower position and the preview by filament in the program. Printed results were not checked.
