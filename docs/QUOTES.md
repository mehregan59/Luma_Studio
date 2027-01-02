# Made to order

The price tag in the studio header follows the active design in Lamps, Photo art and Simple DIY. Select it to review the printing, assembly, options and lighting breakdown. Prices are provisional in euros. Shipping is extra. The estimate excludes bulbs, electrical installation and hardware outside the listed kit. Lighting or frame fit errors need individual review.

## Updating prices

Edit [settings.json](settings.json) on the published branch. A fresh page load reads this file. For offline use, rebuild the HTML to embed the new rates. Keep amounts numeric with at most two decimal places. A lighting rate of `null` shows a known subtotal and asks for that item to be priced separately.

| Setting | Initial rate | Applied to |
| --- | ---: | --- |
| `stripAtCost` | €12 | Each 2 m USB strip kit with dimmer. Shorter cuts still use a kit. |
| `puckAtCost` | €8 | USB LED puck |
| `cordAtCost` | €10 | E14 or E27 cord set |
| `teaAtCost` | €2 | Each flameless LED tea light that fits the stand |
| `wireLinkAtCost` | €0.30 | Each two-wire link between cut sections |
| `connectorAtCost` | €0.50 | Each solderless end, two per link when selected |
| `joinLabour` | €0.50 | Each join between cut sections, including soldered links |
| `extraPhoto` | €1.50 | Each additional photo after the first. Repeating one image is free. |
| `photoDisc` | €4 | Printed Luna photo disc, even when reusing one image |
| `extraFinish` | €1 | Each additional distinct frame or stand colour. The picture uses its own colour fee. |
| Daylight | €0 | No light kit |

## Discount, minimum and rounding

| Setting | Initial value | Effect |
| --- | ---: | --- |
| `discountPercent` | 15 | Percentage off printing and assembly. Light hardware is not discounted. |
| `minimumPrice` | 25 | Raises a lower total to this amount in euros. |
| `roundTo90` | `false` | Rounds the total **up** to the next price ending in .90. This can cancel part of a discount. |

The studio labels every total as a rough estimate. The final cost follows after the design file and original photo have been checked. A customer may add a suggested price, which is included in the email draft. These settings are public, so keep private costs and limits out of them.

## Order size limit

`maxOrderMm` (230) is the largest size accepted for an order, checked against the width, height and depth of the assembled design including its stand. A larger design cannot be sent as a request. DIY downloads are not limited.

## Printing and assembly

The longer dimension of the selected picture or shade determines the first matching `upToMm` tier. For a cylinder, use diameter and height. The tier includes the complete printed design with a stand. The provisional 300 and 350 mm tiers extend the existing scale to €54.90 and €64.90. A colour picture adds `colourExtra` after the base calculation.

- `standPercent` allocates 15% of each tier to a printed stand. A design without a stand excludes that amount. Stand styles have the same rate.
- `framePercent` allocates 30% to a new frame for Photo art or Simple DIY. A bare insert and an existing frame exclude this cost. The remaining price covers the lithophane and assembly. Frame pricing includes the selected fastening method.
- For Lamps the shade and assembly use the tier amount remaining after the stand allocation. A suspension cord is separate.
- The calculation rounds each allocation to cents and assigns the remainder to the picture or shade. A full tier with both printed parts is charged only once.

For example, the default 108 × 144 mm Halo with a stand costs €24.90 for printing and assembly minus a €3.74 discount plus €12 for the USB strip kit, giving a rough €33.16 total before shipping.

## Contact

The contact is kontakt@revo3dprint.com. Choose `quote` for email drafts, `off` to hide estimates or `shop` with a valid HTTPS `shopUrl` for an external shop. Live estimates stay hidden if the settings cannot be loaded or validated.

The settings JSON contains no image. Photos are opt-in. The online service accepts one original up to 8 MB. For more photos or larger files, select the originals, download Luma_Originals.zip, and attach it to the email draft. The archive keeps the original bytes and metadata, numbered by slot. Photos.txt lists missing selections. To restore a complete set, extract the ZIP and open the JSON and all numbered photos together in Studio. Attach any 3MF separately.

Printing extras are discounted along with assembly. Wire and connector hardware is charged at the listed rates. A missing rate marked `null` displays an incomplete subtotal and leaves the online estimate field blank. These are starting estimates, not measured production costs. Check them against actual parts, labour and filament before quoting. The studio never sends emails or receives payments.

## Online order form

`orderEndpoint` in `docs/settings.json` is the https address that receives order requests from the website. The studio posts the form fields `name`, `email`, `message`, `offer`, `language`, `designTitle`, `summary`, `estimateTotal` (euros), `design` (the design JSON), `sourceUrl`, a hidden `trap` field and, only when the customer ticks the box, `photo` (JPEG, PNG or WebP up to 8 MB). The service answers `{"ok":true,"reference":"LUMA-…"}`. Leave `orderEndpoint` empty to offer the email draft only. The offline file never sends anything.
