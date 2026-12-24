# Lukas Seidl — Portfolio

Static personal site built with plain HTML, CSS, and ES modules (zero build step or runtime dependencies), live at [kxwie-studios.github.io](https://kxwie-studios.github.io) alongside [kiwitweaks.net](https://kiwitweaks.net).

## Preview Locally

Because the site uses ES modules (`type="module"`), serve `portfolio/` over HTTP:

```bash
python -m http.server 8080 --directory portfolio
```

Then open `http://localhost:8080`.

## Structure

- `index.html`, `styles.css` — editorial single-page layout, dark/light themes, slide-over notes drawer, screenshot lightbox, and print CV stylesheet.
- `src/data.js` — KiwiTweaks overview, open-source project notes, output samples, and fallback repository metadata.
- `src/github.js` — hydrates repository releases and CI status from `src/github-snapshot.json` (updated every 6 hours by `.github/workflows/sync-github.yml`) with ETag-backed live GitHub refresh.
- `src/app.js` — interactive ledger, tablists, syntax-tinted samples, deep-linking (`?project=<id>`), drawer navigation, and lightbox controls.
