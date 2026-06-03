# Maintenance

Folio is meant to stay small. These are the few things you'll actually change.

## Add a Journal article

1. Create `src/content/journal/<slug>.md`:
   ```md
   ---
   title: Your title.
   description: One sentence for search + the OG card.
   pubDate: 2026-06-01
   ---

   Body in Markdown. Aim for 500–800 words.
   ```
2. That's it. The article appears on `/journal/` (newest first), gets its own route at
   `/journal/<slug>/`, its own metadata, and a sitemap entry. The filename is the slug.

## Update or add a project (case study)

Project entries on `/work/` are driven by `src/content/case-studies/`. Each file:

```md
---
title: A one-line framing of the project.
description: One sentence for search + OG.
client: Client Name
pagesBefore: 21
pagesAfter: 5
summary: The 3-sentence summary shown on the Work index.
heroColor: studio        # a room token: home | work | studio | journal | begin
---

The case body (≥ ~250 words — keep it above the floor so it indexes cleanly).
```

To control order on the Work index, edit the `order` array in `src/pages/work.astro`.

## Change the brand header

`src/components/BrandHeader.astro` — wordmark, the nav dots (`islands/NavDotHover.svelte`),
and the CTA. The five rooms and their order live in the `rooms` array inside
`NavDotHover.svelte`; keep it in sync with the pages and the `--folio-room-*` tokens.

## Swap a font

1. Drop the new `.woff2` in `public/fonts/`.
2. Update the `@font-face` `src` in `src/styles/fonts.css` and the family name in the
   `--folio-font-*` tokens in `src/styles/tokens.css`.
3. Update the two `<link rel="preload">` hrefs in `src/components/BaseHead.astro`.

Two families only — don't add a third.

## Change a colour, size, or spacing value

All of them live in `src/styles/tokens.css` as `--folio-*` custom properties. Never
hardcode a hex, font size, or radius in a component — change the token.

## The JS budget

Three Svelte islands, ceiling of four. A fourth is allowed; a fifth means reopening the
architecture. The route colour-wash is **not** an island (native View Transitions) —
keep it that way.

## SEO / health check cadence

Lighthouse is enforced automatically by CI on every push (`.github/workflows/ci.yml`).
Beyond that, after a deploy:

- **Once:** submit the sitemap (`/sitemap-index.xml`) in Google Search Console.
- **~Weekly for the first month, then occasionally:** check Search Console for indexing
  coverage and that the *Static-first, by default* article surfaces for a long-tail query.
- **Each deploy:** confirm no console errors and that `curl -sI` shows the security headers.

## Gotchas

- **`PUBLIC_SITE_URL`** must be set at build for correct canonical/OG/sitemap URLs. Unset
  = localhost (fine for dev, wrong for a real deploy).
- **Trailing slashes:** internal links use the trailing-slash form (`/work/`,
  `/journal/<slug>/`). Keep new links consistent so navigation stays a direct 200.
- **`content.config.ts`** must define a schema for any content folder; an empty/invalid
  one breaks the build.
