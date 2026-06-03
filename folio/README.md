# Folio

A five-room editorial site for a small (fictional) design studio. Built static-first
with Astro and a tiny set of Svelte islands, deployed to Cloudflare Workers static assets.

The site is its own argument: fewer pages, less JavaScript, less infrastructure.

## Stack

- **Astro 6** — renders every page to static HTML; `output: 'static'`, no adapter.
- **Svelte 5** — three hydrated islands, nothing more: the Home viewport animation,
  the Studio "won't do" reveal, and the nav-dot hover preview.
- **Native View Transitions** — the route colour-wash (not an island).
- **Cloudflare Workers static assets** — serves `dist/` from the edge.

No CSS framework, no test framework, no UI kit. All visual values come from the
`--folio-*` tokens in `src/styles/tokens.css`. Two self-hosted fonts (General Sans,
JetBrains Mono); five pastel room colours, ink, one gray.

## Develop

```sh
npm install
npm run dev        # http://localhost:4321
```

## Build

```sh
npm run build      # → ./dist  (set PUBLIC_SITE_URL to bind the domain)
npm run preview    # serve the build locally
```

`PUBLIC_SITE_URL` is the single source for canonical URLs, Open Graph tags, and the
sitemap. It defaults to `http://localhost:4321` for local work; set it at build/deploy
time to bind a real domain. Nothing hardcodes a production URL.

```sh
PUBLIC_SITE_URL="https://your-domain" npm run build
```

## Deploy

```sh
npx wrangler deploy   # uploads ./dist as Workers static assets
```

See **[DEPLOYMENT.md](./DEPLOYMENT.md)** for the full walkthrough (domain binding,
analytics token, CI) and **[MAINTENANCE.md](./MAINTENANCE.md)** for adding articles,
projects, fonts, and the SEO-check cadence.

## Structure

```text
folio/
├── src/
│   ├── pages/          # 5 rooms + work/[slug] + journal/[slug]  (12 routes)
│   ├── layouts/        # MagazineLayout — chrome + magazine anatomy + ClientRouter
│   ├── components/     # BaseHead, BrandHeader, ProjectEntry, … + islands/
│   ├── content/        # journal/ + case-studies/ (typed collections)
│   ├── styles/         # tokens.css (the design system) + base.css
│   └── pages/robots.txt.ts
└── public/             # fonts/, _headers, favicon
```
