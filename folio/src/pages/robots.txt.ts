import type { APIRoute } from 'astro';

// robots.txt is generated so the Sitemap URL derives from the env-var `site`
// (PUBLIC_SITE_URL) rather than hardcoding a domain.
export const GET: APIRoute = ({ site }) => {
  const sitemap = site ? new URL('sitemap-index.xml', site).href : '/sitemap-index.xml';
  const body = `User-agent: *
Allow: /

Sitemap: ${sitemap}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
};
