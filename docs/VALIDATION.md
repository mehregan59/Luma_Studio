# Release checks

## Software and geometry

| Check | Result |
| --- | --- |
| Shape, stand and size sweep | 72 assemblies across 3 shapes, 8 stands and 80, 144 and 350 mm |
| Mixed dimensions and fractional LED intervals | 23 assemblies, including 80 × 350 and 350 × 80 mm |
| Independent assembly regression | 45 cases, 23,719 pair tests, zero reported conflicts |
| Mounts | 27 assemblies plus 27 fit sets across three mounts, three sizes and three shapes. M2 centre positions checked against the component-side drawing |
| Binary STL | 115 mixed-case parts, 27 PCB coupons, 26 stand parts and 10 default kit or fit parts passed the signed volume and paired-edge checks |
| 3MF | All provided project examples and stand projects read with lib3mf. The checks include body validity, orientation, plate counts and filament indices |
| Sampling | 40 combinations of nozzle, picture shape and sample spacing. Fine sampling and colour orientation guards passed |
| Colour | All 1,401 white grid rows retained in the default Halo. No gap or intersection between the stacked CMY spans. Compact and Original give identical per-cell pigment start and end heights for the example |
| Colour proof | Exact agreement with the corresponding crop in the original full-size separation for all three profiles and 12 further fixture cases. Digital colour doses increase on the chart's 16 chromatic patches |
| Browser | Local Chromium, WebGL preview, 390 px-wide layout, PCB highlighting, power alerts, configuration save and restore with photo and checklist, cancel during export, offline controller and guide downloads, image and filament inspector, test strip and print files |
| Controller | Original project, PCB, schematic and Arduino sketch compared byte for byte with the supplied files. KiCad 10.0.8 reported zero ERC errors or warnings and zero unrouted pads |

The assembly checks use static envelopes, simplified components and sampled cable guides. They allow intended contacts and the USB envelope inside the component allowance. Electronics, optics and cable samples in the design view are reference geometry. The coloured picture uses material bodies inside a white host. The body volumes should not be added together. The mesh checks do not model slicer path selection, insertion motion, plastic flex, fatigue, tip stability, actual solder and wire clearances, temperatures or light output.

## Example file sizes

Measured in decimal MB for the built-in mountain scene on a 108 × 144 mm Halo, 0.2 mm nozzle. The default colour mode is Classic with fine patches. Size varies greatly with image content.

| Picture-only 3MF | Original | Compact | Compact with grouping |
| --- | ---: | ---: | ---: |
| Monochrome, 0.12 mm spacing | 15.51 | 4.73 | — |
| CMY + white, 0.10 mm spacing | 17.56 | 14.32 | 9.56 |

File sizes are compressed downloads. Grouping changes how nearby patches are dithered. Compact simplifies the white relief to a 0.010 mm tolerance along sampled lines. An export progress bar reports browser preparation up to download handoff. No Bambu Studio slicing time, printer time or operating-system disk progress was measured.

## Hardware review

The physical controller is reported working by its builder. KiCad reports three dangling vias, two silkscreen clearance warnings and twelve schematic comparison warnings. The reports are included with the project. Verify the cell connector pitch and polarity, capacitor location, module pin order and power track sizing before manufacture. The original sketch has not been compiled or run for this release. The PAUTIX strip load, heat and battery runtime remain unverified. Read [the bench guide](../hardware/BUILD.md) and [builder responsibilities](../hardware/SAFETY.md).

No physical prints, electrical bench work, safety certification or Bambu Studio slicing were performed for this release. Review the [colour check](COLOUR.md) and evaluate the fit coupons and final toolpaths on the target machine.

## Repeat the checks

See [app/README.txt](../app/README.txt) for commands. Node and Python checks can run locally. The GitHub workflow runs a smaller set on each push and pull request. The workflow has been prepared for the repository and has not run on GitHub.
