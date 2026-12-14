# Aleks Fit

Personal fitness app (training, food, stats) as a home screen web app.

- `index.html` - the whole app (vanilla JS, no build step). Data lives in localStorage key `aleks-fit-v2`.
- `sw.js` - offline cache. Bump `VERSION` when shipping changes.
- `manifest.webmanifest`, `icons/` - home screen install.
- Deployed to GitHub Pages by `.github/workflows/pages.yml` on every push to `main`.
