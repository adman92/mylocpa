import { site } from '../config/site';
// AI search and answer engines are explicitly welcome.
export const GET = () => new Response(site.launched ? `User-agent: *
Allow: /
Disallow: /thank-you

Sitemap: ${site.url}/sitemap-index.xml
` : `# Pre-launch: not open to search engines yet.
User-agent: *
Disallow: /
`, { headers: { 'Content-Type': 'text/plain' } });
