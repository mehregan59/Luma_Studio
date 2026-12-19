# Made to order

Luma Studio offers free DIY files and an optional estimate for a finished lamp. A visitor can design a lamp without entering a name, email or payment details.

## Requesting a quote

1. Choose the size, stand, finish and picture. Use **View estimate** on the opening screen or **Made to order** in the Print tab.
2. Select **Export JSON** in the estimate. The small file ending in `_Settings.json` contains the design parameters, including the crop and colour adjustments. It excludes the photo, original filename, checklist and price. The regular **Save** command produces a personal project that can include the entire photo.
3. Select **Request a quote by email**. The browser asks your mail app to open a draft. Attach the settings JSON and the original full-resolution JPG, PNG or WebP yourself. Review both files and the recipient before sending. The original image may contain camera or location metadata.
4. If the mail app does not open, expand **Review or copy the request**. Copy the text into an email to the address shown and attach the same two files.

No files are uploaded or attached automatically. A draft does not place an order. Availability, final price and delivery cost must be confirmed separately.

## Restoring a design

Choose **Open** and select both files together. Alternatively, open the settings JSON, then select **Choose original photo** in the Photo tab. Luma reapplies the saved crop, orientation, tones and colour settings. Use the same original image to reproduce the preview. The sample is a placeholder until you choose a photo or explicitly choose **Use sample**. Check the preview and the hardware before confirming a build.

Keep customer files out of the repository. Treat customer-supplied settings as a design request. Recheck the price, fit and electrical limits independently before making a lamp.

## Changing the public settings

Edit [settings.json](settings.json) in the repository under `docs`. Commit the change. After the site deploys, reload the designer. The hosted page reads that file on each visit. The standalone HTML uses the settings from the last build. To update that download too, run `bash scripts/refresh.sh` at the repository root and commit both generated HTML files. Previously downloaded offline copies keep their old settings.

| Setting | Effect |
| --- | --- |
| `mode` | `"quote"` enables estimates and email drafts. `"off"` keeps only the DIY workflow. `"shop"` switches the contact button to an external link. |
| `contactEmail` | Public address for the draft. An empty string pauses email requests while keeping the estimate. |
| `shopUrl` | Future external HTTPS shop link. It stays inactive in quote mode. No image, settings or customer data are appended. |
| `leadTime` | Optional public text displayed below the estimate. |
| `electronicsAtCost` | Purchase cost in euros for the reference electronics, including one battery. |
| `tiers` | Arrange by increasing `upToMm`. Each row sets `printAndAssembly` and the full-colour addition `colourExtra` in euros. |

Only use public values. Never store passwords, API keys, customer data or internal cost calculations here. Invalid or unavailable hosted settings hide the estimate and leave the designer and free downloads available.

## Pricing rules

The longer side of the **picture** selects the tier, including the upper boundary. The housing and stand extend beyond it. Printing and assembly include the lithophane, frame, stand, diffuser and assembly work. The colour addition is part of that line. The selected stand and finish carry no separate surcharge. The second line covers electronics at purchase cost. Shipping is excluded.

For example, with the original settings a 120 × 120 mm monochrome Halo is €19.90 for printing and assembly plus €20.00 for electronics, or **€39.90**. The default 108 × 144 mm Halo falls into the 150 mm tier.

Orbit, Luna, sizes above the last tier, extra bays, changes to the reference electronics and detected fit or power conflicts need an individual quote. Extra bays describe space only. The reference circuit uses one compatible battery.

No payment or checkout runs in the designer. Keep any future checkout and order management on a separate service.
