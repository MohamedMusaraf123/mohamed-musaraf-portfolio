# musaraf.dev: developer portfolio

Personal portfolio of **Mohamed Musaraf T**, Full Stack Developer (Angular, Node.js), Coimbatore, India.

It is built with Angular 22 using standalone components, signals and SCSS, with no UI library. It is prerendered to static HTML at build time, so search engines and link previews get the full page without running any JavaScript.

## Quick start

```bash
npm install
npm start            # dev server → http://localhost:4200
```

| Script | What it does |
| --- | --- |
| `npm start` | Dev server with live reload |
| `npm run build` | Production build + prerender → `dist/portfolio/browser/` |
| `npm run preview` | Serve the built site locally → http://localhost:4300 (run `build` first) |
| `npm run test:e2e` | Build, serve and run the Playwright smoke tests (desktop + mobile) |
| `npm run test:e2e:ui` | Same tests in Playwright's interactive UI |

The first time you run the tests, install the browser once with `npx playwright install chromium`.

## Editing content

**All text, numbers and links live in one typed file: [`src/app/data/portfolio.data.ts`](src/app/data/portfolio.data.ts).**
Components only render that data.

- Missing facts are written as `todo('...')`. Under `npm start` they render as amber `[...]` tags (placeholder links are never clickable); the production build leaves them out entirely. See [`TODO.md`](TODO.md) for the full list.
- To swap a case-study mockup for a real image, put the file in `public/images/` and set `screenshot` and `screenshotAlt` on that case.
- To re-theme the site, change `--accent` and `--accent-ink` in [`src/styles.scss`](src/styles.scss). All colours are CSS custom properties.

## Project structure

```
src/
  index.html                 fonts, favicon, fallback meta
  styles.scss                design tokens, buttons, chips, cards, reveal + reduced-motion rules
  app/
    app.ts                   page shell (skip link, landmarks, section order)
    data/portfolio.data.ts   ← every fact on the site
    shared/
      icon.ts                inline SVG icon set
      txt.ts                 renders text or an amber placeholder
      action-link.ts         button-styled link (placeholder-aware)
      reveal.ts              IntersectionObserver fade/slide-in directive
      seo.ts                 title, meta, Open Graph/Twitter, JSON-LD Person
    sections/
      nav/ hero/ stats/ marquee/ work/ journey/ about/ contact/ footer/
      work/mockups/          HTML/CSS product mockups (dashboard, form engine, 3D viewer)
e2e/smoke.spec.ts            Playwright smoke tests
scripts/serve-static.mjs     zero-dependency static server (preview + tests)
```

## Tests

`e2e/smoke.spec.ts` runs against the **real production build**, the same files that get deployed, in a desktop and a mobile browser. It checks that:

- the page loads with exactly one `<h1>`, the meta description, JSON-LD, and no JavaScript errors
- every nav link (Work / Journey / About / Contact) scrolls its section into view, including through the mobile menu
- every `mailto:` link points to `mohamedmuj123@gmail.com`
- the production build has no placeholders and no empty headings
- the GitHub and resume links point to the real profiles

## Deploy

The build output is plain static files in `dist/portfolio/browser/`, so any static host works.

### GitHub Pages (via GitHub Actions)

1. Push this folder to a GitHub repo, on the `main` branch.
2. In the repo, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Push to `main`. [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs the Playwright tests and deploys only if they pass.

The workflow sets the base href for you:
- Repo named `<user>.github.io` → served at `https://<user>.github.io/`
- Any other repo name → served at `https://<user>.github.io/<repo>/`

### Vercel

1. Import the repo at <https://vercel.com/new>.
2. Vercel reads [`vercel.json`](vercel.json): it runs `npm run build` and publishes `dist/portfolio/browser`. You don't need to change any settings.
3. Optional: add a custom domain in Project → Settings → Domains, then set `seo.siteUrl` in the data file.

## Checking Lighthouse

```bash
npm run build && npm run preview
```

Then open http://localhost:4300 in Chrome and run **DevTools → Lighthouse** (Mobile, all categories). Use an incognito window so extensions don't skew the score.
