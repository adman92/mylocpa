import { site } from '../config/site';
// AI search and answer engines are explicitly welcome.
export const GET = () => new Response(`User-agent: *
Allow: /
Disallow: /thank-you

Sitemap: ${site.url}/sitemap-index.xml
`, { headers: { 'Content-Type': 'text/plain' } });
