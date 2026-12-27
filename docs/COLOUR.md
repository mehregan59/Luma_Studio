# Checking a warm or brown image

**Start with the same lighting.** Compare prints from the relief side, with the flat sides facing the same diffuser. Keep lamp brightness, distance, ambient light and viewing angle fixed. Put each print in the same position in turn. If both turn cooler on the same lamp, check the illumination before spending filament on another print. If you photograph the result, lock exposure and white balance across the comparison.

## What to look for in Bambu Studio

Open the picture 3MF as a project. Keep the white body, border and coloured volumes together. Match the white, cyan, magenta and yellow spools to their assigned materials. The included project assigns them to slots 1, 2, 3 and 4 respectively. Confirm which physical AMS slots the print dialog will use.

| Height from the plate | Nominal layers | What to expect |
| --- | --- | --- |
| 0–0.20 mm | 1–2 | White foundation |
| 0.20–0.90 mm | 3–9 | Cyan, magenta, yellow or white, depending on location |
| Above 0.90 mm | 10 onward | White relief that varies in thickness |

These ranges describe this flat 0.10 mm colour process. The Bambu reference project used to check the design had the same colour height range. A print may use fewer coloured layers in bright regions. The upper surface looks pale without transmitted light. White thickness and the pigments underneath both affect the illuminated image.

1. Select the correct printer, nozzle, material and plate. Check the first layer and colour region are at 0.10 mm and the picture uses full infill. For a 0.2 mm nozzle, check the requested 0.04 mm upper layers from Z = 1.0 mm if your profile supports them.
2. Slice the picture, switch **Preview** to the filament colour scheme and isolate one layer at a time. Check layers 3–9, especially whether orange and brown areas have both yellow and magenta paths. Compare the same layers with the full-resolution inspector in Luma. Luma shows material areas before slicing. A slicer can suppress thin areas or change their widths.
3. Check that the part assignments survived any profile changes and that the actual spools match them. Inspect purge and transition settings when a colour that should be clean looks contaminated. Keep the extrusion paths for the photo aligned.

## When to adjust

Leave **Classic** selected for the original conversion. A warmer source image and a neutral-looking test alone cannot identify a fault. A source photo, a sliced preview and an illuminated print from the same project provide the strongest comparison.

If the print remains neutral under controlled lighting and the correct materials are present, print the **Colour test strip** under **Photo → Full colour**. It repeats approximately 26 × 30 mm from the centre of your current crop at the same physical scale. Centre an area that contains both warm tones and a known neutral. Each panel uses the same white height field, dose multiplier, channel settings and patch width.

| Left | Centre | Right |
| --- | --- | --- |
| Classic, original mapping | Balanced, moderate boost | Rich, strongest boost |

Choose the least adjustment that gives a convincing result. For a cool cast, try raising yellow from 1.00 to 1.05. If the result is green, test magenta separately. Keep the neutral reference neutral. If the sliced preview drops small patches, try wider colour patches before increasing pigment. That option sacrifices some edge detail. Leave colour grouping off while comparing.

## Included chart

[Luma_Colour_Test.3mf](../Luma_Colour_Test.3mf) is a separate three-panel chart made for a 0.2 mm nozzle. The 83.6 × 32.4 mm strip contains the same twenty colour patches in each panel. Orient it with the grey row at the top and the white patch at the upper left of each group. The following rows contain skin and brown tones, warm colours and green, cooler tones and pink, and saturated colours. It uses wider colour patches for easier inspection. Generate a photo-specific strip for a direct comparison with your chosen settings.

The new profiles are adjustable estimates. They share the original seven-layer limit and keep the original thickness of the white relief surface. They have not been calibrated against an instrumented print. The preview approximates transmitted light. A digital colour swatch, a sliced material map and a backlit print show different properties of the image.

## Gallery colour pictures

Photo art supports Tile, Arch, Heart, Hex, Oval and Freeform with the same CMY controls and seven pigment steps as Simple DIY. Lamps supports the flat Portal picture. Bend, other curved/wrapped shades and Luna remain monochrome: this process needs a flat bed-facing foundation. The gallery clips the white part to the selected contour and retains only pigment patches fully inside it. Select Picture → Full colour, then Print → CMY + white picture 3MF. After preparation, press Download colour 3MF. Reopen the project with all parts assembled, check four filament slots and the purge tower, and inspect the sliced layers at 100% scale. Separate frame and stand downloads do not acquire picture pigments. STL is monochrome. Calibrate using the intended filament and backlight.
