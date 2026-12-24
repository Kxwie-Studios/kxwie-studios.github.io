# Lukas Seidl

Personal site for [kxwie-studios.github.io](https://kxwie-studios.github.io), built with plain HTML, CSS, and ES modules (no build step or runtime dependencies).

## Preview locally

Because the site uses ES modules (`type="module"`), serve `portfolio/` over HTTP:

```bash
python -m http.server 8080 --directory portfolio
```

Then open `http://localhost:8080`.

## Files

- `index.html`, `styles.css`: layout, dark/light themes, slide-over notes drawer, screenshot lightbox, and print CV rules.
- `src/data.js`: KiwiTweaks copy, grouped open-source projects, engineering notes, and fallback release metadata.
- `src/github.js`: reads `src/github-snapshot.json` (updated every 6 hours by `.github/workflows/sync-github.yml`) and supports ETag-backed live refresh.
- `src/app.js`: renders the project groups, engineering notes, KiwiTweaks screen switcher, lightbox, and `?project=<id>` deep-linked drawer.
