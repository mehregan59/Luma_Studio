# Publishing Luma Studio

The public site is [Luma Studio](https://mehregan59.github.io/Luma_Studio/). GitHub Pages serves the `docs` folder on `main`.

1. Edit the sources under `gallery` and `app`. All three collections share their light planner in `gallery/route.js`.
2. Run the rebuild and test commands in [README.md](README.md). Preview the generated `Luma_Studio.html` locally. The gallery source template alone is incomplete until the build inlines its dependencies.
3. Commit both generated HTML copies with the source, guide and fit samples. Keep `docs/.nojekyll` and any future custom domain configuration. The root `index.html` redirects to the landing page in `docs/index.html`; the studio is served from `docs/studio/`. The `gallery` and `simple-diy` bookmarks inside `docs` redirect to the relevant workspace.
4. Check the build and Pages runs on GitHub Actions after publishing. Test the live gallery and Simple DIY in a fresh browser session.

The hosted contact and quote settings are public in [docs/settings.json](docs/settings.json). Set `mode` to `off` to hide estimates. Leave private information out of this repository.
