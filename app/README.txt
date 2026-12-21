Simple DIY is the print builder inside Luma Studio.

From the repository root run

npm ci --prefix app
bash scripts/refresh.sh
npm test --prefix app
npm run test:all --prefix app

Open Luma_Studio.html at the repository root to use both workspaces.
app/Luma_Studio.html is the intermediate build of Simple DIY only.
Keep gallery/route.js and the gallery source alongside this directory.
Use the validation instructions at docs/VALIDATION.md for this release.
Historical board and firmware utilities belong to the previous design.
