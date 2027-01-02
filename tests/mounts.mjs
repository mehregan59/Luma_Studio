// Entry point for the existing GitHub Actions mount and fit check.
// Run the full USB design matrix plus the gallery and colour suites.
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
for (const name of ['quotes.mjs','electrical.mjs','calibration.mjs','bolts.mjs','print-resolution.mjs','tour.cjs', 'gallery.cjs', 'stands.cjs', 'bedside.cjs', 'preview.cjs', 'colour.mjs', 'strip-length.cjs', 'routes.mjs', 'tea.mjs', 'diy-ui.mjs', 'unified-settings.mjs', '../app/arttest.mjs', '../app/checks.mjs']) {
  const script = fileURLToPath(new URL(name, import.meta.url));
  execFileSync(process.execPath, [script, ...(name.endsWith('checks.mjs') ? ['--all'] : [])], {stdio:'inherit'});
}
