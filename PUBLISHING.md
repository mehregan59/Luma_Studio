# Repository and Pages checklist

The project runs offline. Publishing is optional. No hosting credentials, user accounts or tokens are required to run the designer.

1. Extract the GitHub archive. Keep the hidden `.github` folder, `.gitignore` and `docs/.nojekyll`. Work in a private repository until sharing rights, project licensing and hardware warnings are settled.
2. Review the KiCad project, sketch and controller documentation before publication. The HTML embeds them, including the review plots. Removing a source folder from Git alone will leave a copy in the built page.
3. Confirm that screenshots and example files use the built-in artwork. Keep user photos, saved designs, personal order information, credentials and manufacturing records private.
4. Install the dependencies with `cd app && npm ci`. Return to the root and run `bash scripts/refresh.sh`. Check the changed files with `git status --short`. For a new repository, initialize Git on the main branch and commit the reviewed contents. Add your own repository as the remote when ready.
5. After pushing the reviewed files, check the **Build and checks** workflow. To publish the editor, select **Settings → Pages → Deploy from a branch**, choose **main** and **/docs**, then save. Use the site URL GitHub supplies. A GitHub source preview of an HTML file shows its code.
6. Test the published editor in a fresh browser session. Check photo import, local saving, cancellation, PCB data and fit downloads. Keep release archives as release attachments. The full starter kit contains large STL and 3MF examples that can stay outside the Git history.

## Made-to-order settings

The optional estimation and email features use [docs/settings.json](docs/settings.json). Review the address and prices before sharing a copy. Set the mode to `off` for a DIY-only site. Keep customer files private. Any future online store and checkout belong on an external service. See the [two-file request and configuration guide](docs/QUOTES.md).

## Updating the board

The parser verifies a specific two-layer KiCad layout. The controller highlights use that layout's reference names. A revised board can require changes in `app/read_board.py`, `app/manual.mjs`, `app/electrical.mjs`, `app/geometry.mjs` and the checks. Regenerate and review KiCad plots and reports for the revision. Recheck the USB location, mounting holes and enclosure with the physical project. Rebuild the editor before sharing.
