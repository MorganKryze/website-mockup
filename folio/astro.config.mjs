// @ts-check
import { defineConfig } from 'astro/config';

import svelte from '@astrojs/svelte';

// https://astro.build/config
// Folio is pure-static (no SSR). Output builds to dist/ and is served as
// Cloudflare Workers static assets — no adapter in v1. Integrations (svelte,
// sitemap) and the env-var `site` are added in later stories.
export default defineConfig({
  output: 'static',
  integrations: [svelte()],
});