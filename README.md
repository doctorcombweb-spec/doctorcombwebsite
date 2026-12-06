# Doctor Comb website

Static site for Doctor Comb (hair replacement clinic, Delhi) with a Sanity-powered blog, deployed on Vercel.

```
public/          Everything the site serves (HTML pages, assets/, Hero/, dist/, sitemap, robots)
src/css, src/js  Source CSS and JS. Built into public/dist/ by `npm run build:assets`
scripts/         generate-blogs.js (blog pages + sitemap, runs on every Vercel build),
                 build-assets.js, server.js (local), image tools (*.py)
studio/          Sanity Studio (deployed separately)
docs/            Guides and reports
design-source/   Raw design files and screenshots (local only, not in git)
_archive/        Retired files kept for reference
```

## Common tasks

| Task | Command |
|---|---|
| Run locally (http://localhost:8080) | `npm start` |
| Rebuild CSS/JS after editing `src/` | `npm run build:assets` |
| Regenerate blog pages from Sanity | `npm run generate-blogs` |
| Generate responsive image sizes | `npm run images:optimize` |

Notes:
- Pages in `public/` load the built files in `public/dist/`, not `src/`. After editing `src/`, run `npm run build:assets` and bump the `?v=` tag on the changed file's `<script>`/`<link>` (and in `scripts/generate-blogs.js`), because `dist/` is cached for a year.
- On Vercel, `generate-blogs.js` pulls posts from Sanity, writes the blog pages and sitemap, and inlines the page CSS into each HTML file. A Sanity webhook triggers a rebuild on create, update and delete.
