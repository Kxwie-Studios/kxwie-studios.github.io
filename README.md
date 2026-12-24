# Lukas Seidl — Portfolio

Static personal portfolio site built with plain HTML, CSS, and ES modules (no build step or runtime dependencies), live at [kxwie-studios.github.io](https://kxwie-studios.github.io) alongside [kiwitweaks.net](https://kiwitweaks.net).

## Preview Locally

Because the site uses ES modules (`type="module"`), serve `portfolio/` over HTTP:

```bash
python -m http.server 8080 --directory portfolio
```

Then open `http://localhost:8080`.

## Updating Content

- Profile, featured projects, Systems Workbench previews, verification practices, and study tracks live in `src/data.js`.
- Repository, release asset, and CI status data hydrate immediately from `src/github-snapshot.json` (kept fresh every 6 hours via `.github/workflows/sync-github.yml`) with optional ETag-backed live refresh in `src/github.js`.
