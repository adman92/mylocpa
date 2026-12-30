# mylocpa.ca

The website for Mylo CPA. It is built with [Astro](https://astro.build) as a fast static site and hosted free on Cloudflare Workers.

## Where to change things
| What | File |
|---|---|
| Firm details: email, phone, booking link, form key, socials, founder | `src/config/site.ts` |
| Prices | `src/data/pricing.ts` |
| Services, with their copy and FAQs | `src/data/services.ts` |
| Industries | `src/data/industries.ts` |
| Blog articles (Markdown) | `src/content/insights/*.md` |
| Tax rates used by the calculators | `src/lib/tax.ts` (update every January) |
| Colours and fonts | `src/styles/global.css` |

## Run locally
```bash
npm install
```
```bash
npm run dev
```

## Check before publishing
```bash
npm run build
```
```bash
npm run check
```
This looks for broken links, missing page details, mismatched prices, tax maths errors, and wording we've agreed not to use. Open items before launch are in `docs/LAUNCH-CHECKLIST.md`.

## Deploy (Cloudflare Workers static assets, free)
1. Push this repo to GitHub.
2. In Cloudflare, go to **Workers & Pages → Create application → From Git repository → Connect GitHub**, then choose the repo.
3. Use the build command `npm run build` and the deploy command `npx wrangler deploy`. `wrangler.jsonc` tells Cloudflare to serve `dist`.
4. Add your custom domain under the project's **Custom domains** tab.

Every push to `main` redeploys automatically.

## SEO and AEO built in
- Static HTML, self-hosted fonts and almost no JavaScript, for fast Core Web Vitals.
- Structured data on every page (JSON-LD): AccountingService, Service, FAQPage, BreadcrumbList, Article, Person and WebApplication.
- `sitemap-index.xml`, `robots.txt` (AI crawlers allowed) and `llms.txt`.
- A "short answer first" format on articles and FAQs.
