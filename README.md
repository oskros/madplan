# madplan

Madkabalen moved to https://oskros.github.io/madkabalen/ (repo `oskros/madkabalen`).

This repo keeps the old address working. GitHub Pages serves it from `main` at `/madplan/`:

- `index.html` and `404.html` send every old link to the same path, query and hash under `/madkabalen/`.
- `sw.js` replaces the old app's service worker at `/madplan/sw.js`. Installed copies pick it up on their next update check. It deletes the old app's caches (only those named for the `/madplan/` scope, so the new app's caches on the same origin stay), unregisters itself and moves open windows to `/madkabalen/`.
