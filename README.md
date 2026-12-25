# Lukas Seidl

Personal site and printable CV for [kxwie-studios.github.io](https://kxwie-studios.github.io), built with plain HTML, CSS, and ES modules (no build step or runtime dependencies).

## Preview locally

Because the site uses ES modules (`type="module"`), serve `portfolio/` over HTTP:

```bash
python -m http.server 8080 --directory portfolio
```

Then open `http://localhost:8080` (or `/cv.html` for the printable CV).

## Files

- `index.html`, `styles.css`: compact editorial layout, subtle entrance and scroll animations, sliding tab underline, dark/light themes, notes drawer, and screenshot lightbox.
- `cv.html`, `cv.css`: dedicated 1-page printable A4 CV page covering Siconnex, Red Bull IT (2027), KiwiTweaks, open-source projects, and technical skills.
- `404.html`: matching dark/light fallback page linking back to `/` and `/cv.html`.
- `src/data.js`: experience, KiwiTweaks details, grouped open-source projects, engineering notes, and fallback release metadata.
- `src/github.js`: reads `src/github-snapshot.json` (updated every 6 hours by `.github/workflows/sync-github.yml`) and supports ETag-backed live refresh.
- `src/app.js`: renders experience, projects, notes, animated tab switcher, lightbox, scroll reveal, and `?project=<id>` deep-linked drawer.
