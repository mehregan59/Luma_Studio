# Unreleased · bedside lithophanes, frameless pictures and LED tea lights

- **Folding fan, fitted stands, one export flow and a personal-use licence:** Simple DIY gains the only Fan: frameless, 10–15 separate numbered blades, rounded, flat, lotus or pointed tips, 120–160° opening, a pivot pin that prints lying down, a snap-on cap, a snap-on clip that stops every blade on its outer side, and a two-arm stand or no stand (`app/fan.mjs`, `tests/fan.mjs`, `tests/fan.py`). The flat Photo art Fan is retired; its links and saved designs open the folding fan. Photo art stands now read the real lower outline: the cradle climbs about a quarter of the height under Heart, Hex, Oval, Diamond, Drop, Cloud and the two feet of the Star, while the foot stays flat and wide; Lamps gain **No stand**. Lamps and Photo art gain brightness, gamma, inverted tones and **Reset this photo**; every workspace warns about photos with too few pixels and previews daylight, warm white or light off (Lamps and Photo art also compare lit and unlit side by side). One export centre serves every shape: the slicer choice decides every file (the Simple DIY fit test is a 3MF project too), a list shows what the download holds, and **Download everything** packs the print files, the design file with every setting and the original photos. Reset keeps the photos. The website no longer links an offline copy or the source; `Licence.md` and a Licence page (EN/FR/DE) reserve all rights to Mehregan Ebrahimi for personal, non-commercial use. The fan, its pin, cap, clip and stand and the deeper cradles have not been sliced or printed.
- **New shapes, one Clear button and edge-to-edge pages:** Lamps gain Origami, Wave, Moon, Pagoda, Hourglass, Dome, Cone and Lantern; Photo art gains Fan, Diamond, Drop, Cloud, Star, Polaroid (photo window with a white border) and Book (self-standing folded diptych); Simple DIY gains Globe, a sphere-like sleeve that swells between two 8 mm collars and reuses Luna's base, diffuser and cap (overhang limited to 35°). One "Clear photos and start again" button replaces Remove/Move; sample pictures show only while no own photo is in use and design cards preview the visitor's photo. Frame, stand, light and colour choices a visitor changed follow to the next shape; when it cannot use them a notice appears and the shape's own settings are shown. The studio and landing page fill the window width. English, French and German wording for all of it; `tests/new-shapes.mjs` and `tests/new-shapes.py` cover it. Not sliced or printed.
- **Four-photo composition on every shape:** add up to four distinct photos without replacing existing photos, remove/reorder them, choose side-by-side, top-to-bottom or grid layouts, and adjust each crop independently. Full-shape composition preview, geometry sampling and colour exports share slot coordinates. Saved gallery projects include all photos; share links still exclude them. Controls translated EN/FR/DE.

- **Photo adjustment on all shapes:** aspect-preserving placement, zoom-out to 0.05×, drag/scroll crop editing, fit/fill and rotation. Portal uses physical panel coordinates rather than stretching its arch. Up to six photos have independent crops on wrapped/multi-sided lamps and Luna, retained in saved designs and local drafts. Non-flat colour is selectable with EN/FR/DE time and filament-waste warnings; geometry-preserving four-material projects now cover curved shades and cylinders. Real printing and filament/nozzle calibration remain required.

- **Wide desktop layout and one workspace frame:** the landing page uses the full desktop width (content up to 1720 px). In the studio, the design list, preview and settings share one framed surface with hairline dividers on a soft gradient page, in light and dark and in Simple DIY. In smaller desktop windows the top bar stays on one row: secondary actions show their icon only and long German and French tab names no longer overlap.
- **Privacy policy for the public site:** sections 4 and 5 now describe GitHub Pages hosting (IP address logged by GitHub for security), no visitor statistics, no cookies, and the order service hosted by Lovable (English, French, German).
- **Complete French and German wording:** a click-through of every design, tab and option recorded each text the studio shows; about 670 rows were added to `gallery/lang.js` (Photo art frame, stand and lighting panels, shade editor, strip layout, messages, guides, parts lists and the order email). The Privacy policy, Order terms and Imprint gain a French version, and their header, footer and tab title follow the chosen language. The tour's Back button is now Previous, so Back can mean the rear part. `tests/translations.mjs` checks the rows, guides and emails offline; `tests/translations.py` repeats the click-through (`--live` also in French and German).
- **Export per slicer and free-use wording:** the slicer choice now decides the file. Bambu Studio and OrcaSlicer each get a 3MF project written for that program (OrcaSlicer files end in `_OrcaSlicer.3mf`; opened and sliced with OrcaSlicer 2.4.2). Other slicer shows STL downloads only; because STL holds no colour, a colour picture downloads as a colour set ZIP: a standard 3MF with named colours, one STL per colour part in the same position and a read-me (`tests/export-formats.mjs`, `tests/export-formats.py`). The landing page states that designing and exporting are free, and that an order is printed and shipped at the agreed price only after the customer confirms it.
- **Phase 6 · share links and My designs:** a Share button in the header copies a link that opens the current design (`studio/#d=…`, compressed settings, never the photo) and keeps up to 12 designs on the device to reopen or delete. Works for Lamps, Photo art and Simple DIY. `tests/share.py` covers it.
- **Phase 5 · quality:** an axe-core audit (WCAG 2.1 A and AA) of the landing page and the studio in light and dark reports no violations after fixing four contrast and naming findings (`tests/a11y.py`); the studio gains a Skip to settings link. The website is installable and reopens without a connection after one visit (`docs/manifest.webmanifest`, `site/sw.js` built into `docs/sw.js`, pages always fetched fresh when online; `tests/offline.py`). `tests/run-browser.sh` runs every browser check.
- **Phase 4 · online order request:** on the website the estimate dialog gains a form (name, email, optional message, optional photo by an unticked box) that sends the request with the design settings and estimate to the address in `orderEndpoint` of `docs/settings.json` and shows a reference. A failed send keeps the form and points to the email draft; the offline file and an empty `orderEndpoint` keep the email draft only. The service itself lives outside this repository. `tests/order.py` covers it.
- **Phase 3 · export centre:** every Print section opens with an export centre: one slicer choice (Bambu Studio, OrcaSlicer, other slicer) shared by Lamps, Photo art and Simple DIY and remembered on the device, three matching steps, and the main download following the choice (3MF project, or the complete STL kit for other slicers). Lamps and Photo art add a short checklist before the downloads (own photo, fit warnings, size). OrcaSlicer 2.4.2 opened and sliced the default Halo, Orbit and Luna projects (five plates each) with `tests/orca.sh`; `tests/export.py` covers the interface and a real project download.
- **Phase 2 · landing page:** the website now opens on a landing page (`site/`, built into `docs/index.html`) in English, French and German with light and dark appearance: how it works, design cards that open the studio on that design (`studio/?design=Reed`, `?design=luna`), print-file and order sections, questions and safety. The studio moves to `docs/studio/`; old root `#simple-diy`, `gallery/` and `simple-diy/` bookmarks redirect. The studio brand links back to the landing page on the website. Description, share image and icon added. `tests/landing.py` covers it.
- **Phase 1 · professional look:** a light/dark appearance switch in the header follows the device until a choice is made and is remembered. All stylesheet colours pass through `--c-<hex>` tokens; `scripts/theme.py` writes `gallery/theme.css` and runs with every rebuild. Every settings section ends with Previous/Next step buttons in Lamps, Photo art and Simple DIY. The design in progress, including an uploaded photo, is kept on the device and offered as **Continue where you left off?** on the next visit; **Start new** forgets it. Nothing is uploaded. `tests/phase1.py` checks these in a browser.
- **Phase 1 · waiting states and visual refresh:** an opening screen covers the studio until every script has run. Gallery exports (parts ZIP, colour 3MF, test STL) show a shared progress panel with a percentage and mark their button busy; reading a personal photo and building the Simple DIY preview show a short note on the stage. The header is one calm bar with the brand on the left, Open and Save grouped on the right and the appearance switch beside the language; on phones it uses two tidy rows and long translated estimate labels are shortened instead of pushing the page wide. Cards, tiles and dialogs share softer shadows. New styles live in `gallery/refresh.css`, waiting helpers in `gallery/loading.js`; `tests/phase1b.py` covers them.
- **Fix · kept photo follows its design:** with personal photos on two gallery designs, Continue now restores the photo of the design that was shown last; each uploaded picture remembers its own file. `tests/phase1.py` covers the two-photo case.
- **Fix · tour in French and German:** the opening tour and its Tour button now work when the studio starts in French or German. The translator no longer rewrites scripts that are still loading.

- **Unified settings and colour lithophanes:** shared Shape, Picture, Frame, Stand, Lighting and Print icon navigation; Simple DIY assembly and print files are combined under Print. Flat Photo art and Portal gain shared CMY controls, preview, saved settings and outline-preserving four-material 3MF downloads. Curved designs retain monochrome with explicit guidance.

- **Adjustable LED strip dimensions:** Simple DIY, Lamps and Photo art now share 4–20 mm width and 0.5–16 mm mounted-height controls. Luna replaces its fixed 8/10 mm selector with measured width and height inputs, including 5 × 12 mm. Routing, clips, fit warnings, saved designs and exports use the selected dimensions; existing defaults are unchanged.

- **LED routing:** available reel length up to 10 m; selectable 1–30 spiral/oval/tower wraps or serpentine bends, with Auto count retained. Exact counts respect cut marks and mounting clearance; impossible choices show fit warnings. Old saved files default to automatic turn counts.

- **Simple DIY controls:** Shape, Picture, Finish, Stand, Lighting, Build and Print use consistent buttons and spacing. Stand has its own settings tab. Tea-light models hide absent back/cable views, unused frame texture controls and USB stand support advice; Lighting shows the actual light holder. Luna guides and estimates describe lights inside the ring, not an adjustable rear gap. Frame / Frameless is independent of lighting: tea lights keep the selected frame. Open tea-light frames use matching M3 screw retainers and inserts (four for Halo/Orbit, three for Luna), with a contoured stand. Frameless disables USB lights instead of restoring a frame. Older saved tea-light designs without a frame setting remain frameless.

- **Stands follow the picture:** the slot of every stand, including the LED tea-light stand, now curves with an open or frameless Bend instead of staying straight, so a frameless Bend stands in every stand. Heart, Hex and Oval cradles follow the lower outline in every stand; the earlier coarse cradle cut into Hex and Oval pictures on Pedestal, Arch, Line, Grove and Trunk. Choosing a stand or the LED tea light no longer adds a frame back to a frameless picture. `tests/stands.cjs` places all 98 picture, frame and stand combinations plus 72 Bend sizes and angles and checks for overlap, support and slot fit; it runs in the GitHub check.

- **Lamp list:** uniform-width cards remove the gap before Dune. Order is ceiling (Kite, Twist, Dune), bedside (Aura, Pebble, Reed, Bloom), then other lamps (Tide, Folio, Portal).

- **Tour:** clear backdrop with no blur; each callout positions beside its highlighted area and follows scrolling, resizing and translated text. Compact screens use the preview/control toolbar as the target.
- **USB Photo art frames:** Frame and Lighting now lead to a matching M3 screw frame + LED back ZIP. The socket-free open-frame download is reserved for daylight and LED tea lights. Four M3 insert seats and matching rear screw holes are generated together for every Photo art shape; saved USB-lit designs switch to screw connections. Simple DIY also requires its five M3 screws on LED-lit frames; snap geometry stays available for other fit samples.

- **Lamp cards:** each lamp preset shows a one-line explanation with its real size, shape, relief wall range and default light. The texts were written with AI from the preset data and are checked against it in `tests/bedside.cjs`; French and German included.
- **Fix · Simple DIY Luna with LED tea lights:** a darkest relief thicker than the picture edge (up to the 4 mm maximum) no longer overlaps the ring base. The outer wall is relieved above the flat border. `tests/tea.mjs` covers 81 maximum-relief cases and now runs in the GitHub check together with `tests/tour.cjs`.

- **Opening tour:** a six-step, skippable tour opens with the studio, with Back/Next, Escape dismissal and a replay button. Highlights the workspace without altering selections or edits. English, French and German; desktop and phone layouts.

- **Workspace:** restore the side design list from 900 px and add Hide designs / Show designs. Hiding the shelf gives the preview more space while keeping collection switching, the selected design and edits intact.

- **Lamps:** Aura (soft capsule), Pebble (sculpted pebble) and Reed (fluted lantern) add direct lithophane shade test STLs and a Free bedside design option. Choose your own photo, reshape the profile, and select separate stand fit tests. Saved designs preserve the new identity and photo crop. Existing Photo art indices remain unchanged.
- **Photo art:** a frameless (Bare) picture now accepts every stand, not just the LED tea-light stand. It sits in a closer, 9 mm deep slot. Bend still needs its frame to stand.
- **Photo art:** a frameless picture offers only daylight or flameless LED tea lights. USB strip and puck are shown as unavailable with an **Add a frame** shortcut. Choosing the tea light no longer adds a frame.
- **Simple DIY:** new **LED tea light** lighting choice for Halo, Orbit and Luna. It is frameless: only the picture and a tea-light stand (or ring base for Luna) are printed, with one to four recesses. Build notes, parts list, guide and estimate follow the choice.
- Fit warnings in Photo art offer a one-tap fix where one exists, such as deepening the frame or adding one.
- The settled Photo art and Lamps preview is drawn above screen resolution for smoother edges, with a finer frame rim.
- French and German text for the new options. New tests: `tests/tea.mjs` and frameless stand cases in `tests/gallery.cjs`.

# Release 14 · LED layouts and minimal stands

- Fit continuous serpentine, oval and spiral routes to flat carriers. Cut & Join offers numbered sections, wire links and optional connector seats. Assembly diagrams, parts lists and estimates follow the route.
- Choose strip and wire retention independently. Download a fit sample and print separate caps for locking bridges and covers.
- Start new designs with a low Minimal stand and matched graphite finishes on a pearl background. Earlier stands and custom colours remain available.
- Exercise the new routes, pricing and exported mesh edges in the automated checks.

# Release 13.1 · Integrated design tabs and estimates

- Keep the same header and collection controls in Lamps, Photo art and Simple DIY. Open saved projects from any tab.
- Show a live estimate for the selected design with configurable lighting rates, frame and stand allocations, size tiers and colour surcharge. Quote exports keep photos separate.
- Keep the seven tea-light stand handles independent of the number of LED symbols on the diagram.
- Request automatic tree supports on the Halo Simple stand with the Slate finish and normal supports on Luna strip towers with clips and Luna Simple bases with Rough stone or Slate.
- Space matte grain more evenly on the Luna cap. Offer a separate smooth cap face for faster slicing.
- Add an optional 36-project Bambu Studio regression test.

# Release 13.0.1 · Textured frame slicing

- Set a 45° bridge angle on textured rear covers and front rims or caps in Simple DIY 3MF exports. This reduces automatic direction searches while Bambu Studio prepares infill.
- Added **Finish → Smooth rear face** for wood, metal and marble. It leaves the side walls, stand and picture unchanged. Full texture remains the default.
- Request automatic tree supports on the Orbit Simple stand. Keep all other parts on their own settings.
- Reserve a blank start-script slot for each filament in multi-material projects and include the selected process layer heights in the export.

# Release 13 · Snap-in backs and adjustable stands

- Replaced lamp illustrations and all samples with new scenes mapped onto the live 3D models. Simple DIY follows Photo art in the tab row.
- Added releasable snap backs with optional M3 fastening to Halo, Orbit, Luna and seven powered Photo art frames. The open frame remains available.
- Added optional strip clips with adjustable spacing, clearance and edge grip, plus Line, Grove and Trunk stands.
- Added rear fit samples and tests for matching back plates, stand exports and mechanical clearances.

# Release 12 · USB lighting and clip plates

- Combined the lamp and photo art gallery with Simple DIY, including mobile layouts, custom shades, frame profiles and stand tests.
- Replaced the upright spiral seat with a flat adhesive surface and printed clip pairs on Halo and Orbit. The inside view, printable guide and fit samples use the selected dimensions.
- Added a separate printable clip plate test for flat gallery lighting, with adjustable strip dimensions, cut marks and minimum bend radius.
- Kept a wrap for towers, the fixed USB puck option, bottom cable routing and flameless LED tea-light accessories.
- The current designer uses wired lighting. Older electronics files in the repository belong to an earlier design and do not apply to these parts.

# Release 9

- Added an optional Made to order estimate on the opening screen and the Print tab. DIY downloads remain free.
- Added public pricing and contact settings, a pause option and a disabled external shop link.
- Added a settings-only JSON download and a draft requesting two manually attached files. Open the settings and original photo together or in sequence to restore the saved crop.
- Added tests for price boundaries, safe links, offline and hosted settings, mobile layout and photo-free export.

# Release 8

- Added an interactive component and copper map from the supplied two-layer KiCad layout. The board and firmware are preserved.
- Added the screw-mounted 70 × 50 mm tray with its asymmetric post pattern. A 3 mm lift accommodates solder joints. The connection side follows the physical board orientation. Both clip options remain available.
- Added the PCB and USB coupon to the insert, snap and LED retention tests.
- Added load estimates with unknown ratings flagged, a one-pack runtime model, reel planning, a printable guide, CSV parts list and ten-step checklist.
- Added export and save progress, cancellation and sampling recommendations. The 0.06 mm option remains available.
- Kept the Classic colour conversion. Added optional Balanced and Rich settings, individual pigment controls, wider patches, a photo-specific comparison print and layer coverage percentages. Corrected the tiled full-resolution inspector.
- Added a static Pages entry, build workflow and regression checks.

Read [compatibility and safety notes](README.md) before combining old and new print files.

## Ready projects for Lamps and Photo art
- With Bambu Studio or OrcaSlicer chosen, Lamps and Photo art download ready 3MF projects instead of STL: one complete project (picture, frame, stand, one plate each) and a 3MF for every single part. STL stays for "Other slicer".
- Seller name and street added to the Imprint and Privacy Policy.

## Order guidance and consent

- The estimate window says which files help most (a print-ready Bambu Studio project, or the original photo), lists what is attached, and takes an optional `.3mf` project.
- Sending, by form or email draft, needs the privacy policy and the order terms to be accepted first.
- New pages: `privacy.html`, `terms.html`, `imprint.html` (English and German), built from `site/` by `scripts/combine.py`. Checks: `tests/consent.py`, `tests/order.py`.
