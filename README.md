# her-operations.com

Prof. Monir Jalili's teaching site: course hubs, weekly "OM in the News" commentary, and interactive tools.
Built with [Astro](https://astro.build) as a static site and hosted on DigitalOcean App Platform. Every push to `main` redeploys the site.

## Where things live

| To change… | Edit… |
|---|---|
| A course hub (title, term, weekly topics, intro) | `src/content/courses/<code>.md` |
| Add a course | Copy `mg316.md` to a new file, e.g. `mg340.md`, and set `code`, `title`, `weeks` (`active: false` lists it under "Other courses") |
| Add a weekly news post | New file in `src/content/news/YYYY-MM-DD-short-title.md` (see `example-weekly-post.md`) — set `courses` and `week` so it appears in that course's week row |
| Add an interactive tool / creative piece | Put the HTML at `public/lab/<slug>/index.html` and add a card file `src/content/lab/<slug>.md` |
| About page | `src/pages/about.astro` |
| Colors and fonts | `src/styles/global.css` |

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Deploy settings (DigitalOcean App Platform → Static Site)

- Build command: `npm run build`
- Output directory: `dist`
- Custom domain: `her-operations.com` (+ `www`)
