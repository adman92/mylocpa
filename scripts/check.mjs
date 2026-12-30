// Checks the built site. Run with: npm run check
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { personalTax, corporateTax } from '../src/lib/tax.ts';
import { bookkeepingPlans, fixedFees } from '../src/data/pricing.ts';

const root = new URL('..', import.meta.url).pathname;
const dist = join(root, 'dist');
const problems = [];
const bad = (where, what) => problems.push(`${where}: ${what}`);
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(dist);
const pages = new Map(files.filter((f) => f.endsWith('.html')).map((f) => ['/' + relative(dist, f).replace(/\.html$/, '').replace(/(^|\/)index$/, ''), readFileSync(f, 'utf8')]));
const text = (h) => h.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&#39;|’/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ');

// 1. Wording that must not come back.
const banned = [
  [/every corporation needs (year-end )?financial statements/i, 'absolute claim about T2 financial statements'],
  [/every available deduction|every eligible input tax credit|make sure you claim/i, 'guarantee about deductions or credits'],
  [/will not compromise the privacy/i, 'absolute privacy guarantee'],
  [/only use tools that agree not to train/i, 'unsupported claim about AI vendors'],
  [/live from your bank feed/i, 'planned feature shown as live'],
  [/licensed public accountant|public accounting licen[cs]e|registered with CPA Ontario/i, 'authorization not confirmed'],
  [/affiliated advisory|founder cfo/i, 'undisclosed business relationship'],
  [/most clients choose|popular with|clients love|testimonial/i, 'claim about clients'],
  [/\bour team|team led by/i, 'implies a larger team'],
  [/risk reviews?\b|internal control reviews?\b/i, 'could read as assurance'],
  [/never miss a deadline|guaranteed/i, 'guarantee'],
];
// 2. Page basics, links and structured data.
const titles = new Map(), descs = new Map();
for (const [url, h] of pages) {
  const t = text(h);
  for (const [re, why] of banned) { const m = t.match(re); if (m) bad(url, `"${m[0]}" (${why})`); }
  const one = (re) => h.match(re)?.[1] ?? '';
  const title = one(/<title>([\s\S]*?)<\/title>/), desc = one(/<meta name="description" content="([^"]*)"/);
  if (!title || !desc) bad(url, 'missing title or description');
  if (desc.length > 200) bad(url, `description is ${desc.length} characters`);
  if (titles.has(title)) bad(url, `same title as ${titles.get(title)}`); titles.set(title, url);
  if (descs.has(desc)) bad(url, `same description as ${descs.get(desc)}`); descs.set(desc, url);
  if (!/<link rel="canonical"/.test(h)) bad(url, 'no canonical link');
  const h1 = (h.match(/<h1[\s>]/g) ?? []).length; if (h1 !== 1) bad(url, `${h1} h1 headings`);
  for (const m of h.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) bad(url, 'image without alt text');
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { const d = JSON.parse(m[1]); if (/"(aggregateRating|review)"/.test(m[1])) bad(url, 'ratings in structured data'); if (!d['@type']) bad(url, 'structured data without a type'); } catch { bad(url, 'invalid structured data'); }
  }
  for (const m of h.matchAll(/href="(\/[^"]*)"/g)) {
    const [path, hash] = m[1].split('#'); const p = path === '/' ? '/' : path.replace(/\/$/, '');
    const target = pages.get(p);
    if (target === undefined) { if (!existsSync(join(dist, p))) bad(url, `broken link ${m[1]}`); }
    else if (hash && !target.includes(`id="${hash}"`)) bad(url, `missing anchor ${m[1]}`);
  }
}
// 3. Things that must stay.
const need = (url, re, what) => { if (!re.test(text(pages.get(url) ?? ''))) bad(url, `missing: ${what}`); };
const industries = ['real-estate-agents', 'lawyers', 'physicians-and-dentists', 'health-clinics', 'restaurants', 'small-businesses'];
for (const i of industries) {
  if (!pages.has(`/industries/${i}`)) bad('/industries', `missing page ${i}`);
  for (const p of ['/', '/industries']) if (!pages.get(p).includes(`/industries/${i}"`)) bad(p, `no link to ${i}`);
}
need('/privacy', /Draft for final review/, 'draft notice (remove only after owner and legal sign-off)');
need('/how-we-work', /isn't available yet/, 'notice that the client view is in development');
need('/services/financial-statements', /no assurance/, 'compilation disclaimer');
need('/tools/incorporation-calculator', /illustration, not advice/, 'calculator limits');
need('/', /illustrative figures/, 'sample report label');
// 4. Prices agree everywhere they appear.
const quote = readFileSync(join(root, 'src/pages/tools/bookkeeping-quote.astro'), 'utf8');
const bk = quote.match(/BK = \[([\d, ]+)\]/)[1].split(',').map(Number);
const plan = bookkeepingPlans.map((p) => Number(p.price.replace(/\D/g, '')));
if (bk[0] !== plan[0] || bk[1] !== plan[1] || bk[3] !== plan[2]) bad('pricing', 'quote tool does not match the plans');
if (!text(pages.get('/pricing')).includes(`$${bk[2].toLocaleString('en-CA')}/month`)) bad('pricing', '250 to 500 tier does not match the quote tool');
const fee = (s) => fixedFees.find((f) => f.service.startsWith(s)).price;
for (const [slug, name] of [['personal-tax', 'Personal tax'], ['corporate-tax', 'Corporate tax'], ['hst', 'HST'], ['payroll', 'Payroll'], ['financial-statements', 'Year-end']]) {
  const amt = fee(name).match(/\$[\d,]+/)[0]; if (!text(pages.get(`/services/${slug}`)).includes(amt)) bad(`/services/${slug}`, `price should be ${amt}`);
}
// 5. Tax maths against published 2026 Ontario combined marginal rates (taxtips.ca, excluding the health premium).
const near = (a, b, tol, what) => { if (Math.abs(a - b) > tol) bad('tax', `${what}: got ${a}, expected ${b}`); };
for (const [inc, rate] of [[40000, 19.05], [56000, 23.15], [80000, 29.65], [100000, 31.48], [110000, 33.89], [115000, 37.91], [130000, 43.41], [170000, 44.97], [200000, 48.26], [240000, 49.82], [300000, 53.53]]) {
  near(personalTax(inc).marginalRate * 100, rate, 0.011, `marginal rate at ${inc}`);
  const step = personalTax(inc + 100), at = personalTax(inc); // the tax itself has to move at the same rate
  near((step.total - step.healthPremium - at.total + at.healthPremium), rate, 0.02, `tax on the next $100 at ${inc}`);
}
near(corporateTax(100000), 11200, 0.01, 'corporate tax on $100,000');
near(corporateTax(600000), 56000 + 26500, 0.01, 'corporate tax on $600,000');

console.log(`${pages.size} pages checked`);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('No problems found');
