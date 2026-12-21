# Lukas Seidl — Portfolio

Static personal portfolio site built with plain HTML, CSS, and ES modules (no build step or runtime dependencies).

## Preview Locally

Because the site uses ES modules (`type="module"`), serve `portfolio/` over HTTP:

```bash
# Node.js
npx --yes serve portfolio

# or Python
python -m http.server 8080 --directory portfolio
```

Then open `http://localhost:8080`.

## Updating Content

All profile metadata, featured projects, capabilities, and certificates live in `src/data.js`:

- **Add a project:** Append an entry to `featuredProjects`.
- **Add a certificate:** Update or append an entry in `certificates` (`status`: `"verified"`, `"in-progress"`, or `"planned"`, plus `credentialUrl` for verification links).
- **Connected GitHub repositories:** Fetched automatically from `https://api.github.com/users/Kxwie-Studios/repos` via `src/github.js` with session caching and static fallback.

## Deployment

Upload or connect the `portfolio/` directory directly to GitHub Pages, Cloudflare Pages, or Netlify with no build command required.
