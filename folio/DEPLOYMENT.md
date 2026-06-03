# Deployment

Folio builds to a folder of static files and deploys to **Cloudflare Workers static
assets**. There is no server, no adapter, no runtime — Cloudflare serves `dist/` from
the edge.

## One-time setup

1. A Cloudflare account.
2. Authenticate Wrangler: `npx wrangler login` (OAuth), or set `CLOUDFLARE_API_TOKEN`
   (token needs **Workers Scripts: Edit**, **Account Settings: Read**, **User Details: Read**).

`wrangler.jsonc` is already configured:

```jsonc
{
  "name": "blue-sun-c7ec",
  "compatibility_date": "2026-05-29",
  "assets": { "directory": "./dist" }
}
```

No `main` script — this is an assets-only deployment.

## Manual deploy

```sh
PUBLIC_SITE_URL="https://your-domain" npm run build
npx wrangler deploy
```

`PUBLIC_SITE_URL` binds the domain at build time — it drives every canonical URL, OG
tag, and the sitemap. The same build ships to any domain by changing this one value.

## Custom domain

To serve from a real domain instead of `*.workers.dev`:

1. Add the domain to your Cloudflare account (a zone).
2. In the Cloudflare dashboard → the Worker → **Settings → Domains & Routes**, add a
   custom domain.
3. Rebuild with `PUBLIC_SITE_URL="https://your-domain"` and `wrangler deploy` so the
   metadata matches the new domain.

## Analytics (optional)

Cloudflare Web Analytics is cookie-less and needs no consent banner. To enable it:

1. Cloudflare dashboard → **Web Analytics** → add a site → copy the token.
2. Build with the token:
   ```sh
   PUBLIC_SITE_URL="https://your-domain" PUBLIC_CF_BEACON_TOKEN="<token>" npm run build
   npx wrangler deploy
   ```

Without the token the analytics beacon is simply omitted (no broken script).

## CI deploy / quality gate

`.github/workflows/ci.yml` (at the repo root) builds the site and runs **Lighthouse CI**
on every PR and push to `main`, failing the run if any route drops below the gate:

- Performance ≥ 90 · Accessibility ≥ 95 · Best Practices ≥ 95 · SEO ≥ 95

It runs in GitHub's runner (which has Chrome). Manual `wrangler deploy` works
independently of CI. To add an auto-deploy step, append a `wrangler deploy` job gated
on the Lighthouse job passing, using a `CLOUDFLARE_API_TOKEN` repository secret.

## Security headers

`public/_headers` ships a baseline CSP plus `X-Content-Type-Options`, `Referrer-Policy`,
`X-Frame-Options`, COOP, and `Permissions-Policy`. Cloudflare applies these to every
route. Verify after deploy: `curl -sI https://your-domain | grep -i content-security`.
