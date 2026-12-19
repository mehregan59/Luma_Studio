# Luma Studio 9

Design a rechargeable lithophane lamp, make a relief from a photo and export the parts for printing. The designer runs locally from one HTML file. The editor includes its 3D engine, controller reference, firmware and build instructions.

![Halo lamp with illuminated mountain relief, pinstripe bezel and removable stand](assets/app.png)

## Make it yourself or request a quote

Use **Free DIY files** to print your own lamp. The optional **Made to order** estimate updates as you design. It combines printing and assembly in one line and shows electronics at purchase cost. Shipping is extra.

For a custom lamp, use **Export JSON** in the estimate and manually attach that file plus the **original photo** to your email draft. The quote JSON holds settings only. Regular **Save** files can contain the full photo. See [quote instructions and pricing](docs/QUOTES.md) and [public settings](docs/settings.json).

## Start with the fit tests

1. Download **Luma_Studio.html**, save it to disk and open it in a current desktop browser. Chrome or Chromium with hardware acceleration is a good starting point. The 3D view uses WebGL. Use **Open** to restore a Luma design.
2. Choose **Lamp** for shape, picture size, LED tape and stand. Set the cut interval to the distance between marks on your strip. The editor calculates complete runs. Set the board mount before exporting the stand.
3. Choose **Photo** to crop an image and select monochrome or colour. Compare **Relief** with the lamp on and off. **Lamp** returns to the assembled view. **Finish** selects plain, pinstripe, Tide or physical wood, metal and stone textures.
4. Open **Board** to inspect the two copper layers, check the selected components, enter power data and choose PCB mounting. Read [Builder responsibility and safety](hardware/SAFETY.md) before starting.
5. Under **Print**, export the four fit samples. Test the board with its actual USB-C module and cable, the insert, snap, wire clips and LED tape before committing to a whole print. Print at 100% scale. A [default test set](examples/Fit%20test/) is provided.
6. Use **Build** for the step-by-step checklist, parts CSV and illustrated guide. Save the design to keep the photo, settings and checklist. Generate a fresh guide after changing the design.

The [example guide](Luma_Build_Guide.html) and [parts list](examples/Monochrome/Parts.csv) apply to the default 108 × 144 mm Halo, Simple stand, 70 × 50 mm screw-mounted board and one battery. The resulting housing measures 134 × 170 × 42.88 mm. The example uses eight 100 mm LED runs. Confirm the assumed 8 mm width, 1.5 mm installed height and 25 mm cut interval on your tape.

## Colour checks

Keep **Classic** for the original profile. Under **Photo → Full colour**, the **Colour test strip** repeats one area of your photo at print scale using Classic, Balanced and Rich. The [colour guide](docs/COLOUR.md) explains how to check the sliced layers and lighting before making changes. There is also a [printable colour chart](Luma_Colour_Test.3mf).

## Choose a print

| Picture | Shape | Starting sample spacing with a 0.2 mm nozzle | Print orientation |
| --- | --- | --- | --- |
| Monochrome | Halo rectangle, Orbit circle | 0.12 mm | Upright with removable supports, or flat |
| Monochrome | Luna cylinder | 0.12 mm | Upright sleeve |
| Cyan, magenta, yellow and white | Halo or Orbit | 0.10 mm | Flat with the colour bodies kept together |

For a 0.4 mm nozzle, start at 0.20 mm spacing. Sample spacing, layer height and nozzle diameter describe different things. The finest setting is 0.06 mm. Halving sample spacing roughly quadruples the grid size. Compact simplifies the mesh, preserving the selected grid for image sampling. Original and optional colour grouping remain available. Grouping trades small colour details for smaller files. See the [measured sizes and checks](docs/VALIDATION.md).

The 80–350 mm setting controls the picture dimensions. Small designs retain a minimum housing size for the electronics. Large designs can exceed your build plate. Check each part and the purge tower in your slicer. Rescaling a complete assembly also changes its connector, screw and clip fit.

**3MF** includes layout and filament assignments for Bambu Studio. Review the selected printer, plate, layer ranges, nozzle and materials. The colour picture uses its own four-spool project. Slice and inspect the toolpaths by filament before printing. The local colour process approximates transmission through printed layers. Results depend on filament, extrusion and light. **STL** contains single-material geometry. A colour picture loses its pigment assignments in STL.

## Controller and assembly

![Interactive component-side PCB map with the USB-C charger nets highlighted](assets/pcb.png)

- [Controller build and pin guide](hardware/BUILD.md) · [Safety](hardware/SAFETY.md) · [KiCad project](hardware/kicad/) · [Schematic PDF](hardware/review/Schematic.pdf) · [Original Digispark firmware](firmware/README.md)
- [Design-rule report](hardware/review/drc.rpt) · [Electrical-rule report](hardware/review/erc.rpt) · [Plots for review](hardware/review/plots/)
- **Board → Components** also offers the controller kit ZIP and the original sketch for offline use.

The builder reports a working prototype. The KiCad files and firmware are preserved as supplied. Before ordering boards, review the open warnings, check C2 against the physical board and verify the battery plug. The list specifies C2 at the 5 V output while the layout connects it across BT1. The battery listing specifies a 1.25 mm connector and the footprint is PH 2.00 mm. The firmware's dimming increment can wrap near maximum. See the bench guide.

The reference electronics use **one compatible protected 1S pack**. The design can reserve up to four physical bays. The calculator always uses one pack. The builder assumes responsibility for the PCB, battery, charging, insulation, power limits, testing and operation. Never connect loose packs together using this guide. Enter measurements for the actual strip and continuous ratings for your hardware. An estimated runtime and a successful geometry check cannot certify electrical safety.

![Inside the tray with board, touch sensor and cell placement](assets/inside.png)

### Mechanical compatibility

The default tray has four M2 posts aligned to the asymmetric holes in the 70 × 50 mm KiCad board. It adds 3 mm to the tray and raises the USB opening. Viewed from the open tray, the 50 mm KiCad board has its USB and touch wall on the left. The legacy 51 mm tray keeps it on the right. Two clip variants support 50 and 51 mm board widths. Older projects without a mount field open with the 51 mm clip tray. Check the connector position with the coupon. Re-export a matching stand after changing the mount, size or housing depth. Use five M3 screws for the serviceable rear and the snap rim or cap to retain the diffuser and picture.

### Reference parts supplied by the builder

[PAUTIX USB COB strip](https://www.amazon.de/dp/B08S3TM81M) and [protected 1S battery listing](https://www.amazon.de/dp/B08V11Z88Q). These identify the original purchases. Check the specifications of the actual items before use.

## Develop locally

Use Node.js 22.16+ or 24, npm, Python 3 and Bash. On Windows use WSL or a Bash environment with `python3`. Opening the finished designer requires none of these build tools.

```sh
cd app
npm ci
npm run build
npm run test:quick
cd ..
```

The build reads the supplied KiCad layout, regenerates the PCB map, packages the controller files and embeds the worker, WebAssembly and dependency notices. The result is `app/Luma_Studio.html`. Use `bash scripts/refresh.sh` from the repository root to rebuild and update both the standalone copy and the Pages entry. See [source notes](app/README.txt) and [validation](docs/VALIDATION.md) for additional tests. Keep the matching controller revision with the mechanical mounting coordinates.

### Share on GitHub

Extract the repository archive so this README, `.github`, `docs` and `app` are at the repository root. Read [Publishing and privacy](PUBLISHING.md) before making it public. The included check workflow builds and tests the project. Publication is manual. The static site entry is `docs/index.html`.

Photos are processed locally. Saved designs may contain the original image. Keep personal design files and exports out of a public repository. The controller and firmware are embedded in the HTML, so anyone with the page can download them.

### Licensing

No distribution licence has been selected for the original project. Confirm rights and choose terms for the software, hardware, artwork and firmware before public distribution. [Third-party notices](THIRD_PARTY_NOTICES.txt) accompany bundled dependencies.
