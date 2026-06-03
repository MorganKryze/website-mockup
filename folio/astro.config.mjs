// @ts-check
import { defineConfig } from 'astro/config';

import svelte from '@astrojs/svelte';
import sitemap from '@astrojs/sitemap';

// Folio is pure-static (no SSR). Output builds to dist/ and is served as
// Cloudflare Workers static assets — no adapter in v1.
//
// `site` is supplied at build/deploy time via the PUBLIC_SITE_URL env var and
// is the single source for canonical URLs, OG URLs, and the sitemap. It falls
// back to localhost for local dev so nothing hardcodes a production domain.
const site = process.env.PUBLIC_SITE_URL || 'http://localhost:4321';

// https://astro.build/config
export default defineConfig({
  site,
  output: 'static',
  // Directory format + always-trailing-slash so internal links, canonical URLs,
  // sitemap, and what Cloudflare serves at 200 all agree (no redirect hops).
  trailingSlash: 'always',
  integrations: [svelte(), sitemap()],
});
