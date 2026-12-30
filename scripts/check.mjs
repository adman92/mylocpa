// Checks the built site. Run with: npm run check
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { personalTax, corporateTax, cpp, eiPremium, takeHome, ownerPay, landTransferTax, employerCost, rentalSale } from '../src/lib/tax.ts';
import { tools } from '../src/data/tools.ts';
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

// 6. The other calculators, against published figures for both years.
const next = (f) => (f(1) - f(0)) * 100; // rate on one more dollar
const rates = {
  // income: [regular income, capital gains, non-eligible dividends]
  2026: [[56000, 23.15, 11.58, 12.80], [80000, 29.65, 14.83, 20.28], [100000, 31.48, 15.74, 22.38], [130000, 43.41, 21.70, 36.10], [170000, 44.97, 22.48, 37.90], [200000, 48.26, 24.13, 41.68], [240000, 49.82, 24.91, 43.47], [300000, 53.53, 26.76, 47.74]],
  2027: [[57000, 23.15, 11.58, 13.95], [80000, 29.65, 14.83, 21.43], [105000, 31.48, 15.74, 23.53], [112000, 33.89, 16.95, 26.31], [118000, 37.91, 18.95, 30.93], [130000, 43.41, 21.70, 37.25], [170000, 44.97, 22.48, 39.05], [200000, 48.26, 24.13, 42.83], [240000, 49.82, 24.91, 44.62], [300000, 53.53, 26.76, 48.89]],
};
for (const [y, rows] of Object.entries(rates)) for (const [inc, reg, gain, div] of rows) {
  const yr = Number(y), tax = (t, x) => { const r = personalTax(t, yr, x); return r.total - r.healthPremium; };
  near(next((d) => tax(inc + d)), reg, 0.02, `${y} rate at ${inc}`);
  near(next((d) => tax(inc + d / 2)), gain, 0.02, `${y} capital gains rate at ${inc}`);
  near(next((d) => tax(inc, { dividends: d })), div, 0.02, `${y} non-eligible dividend rate at ${inc}`);
}
near(cpp(74600, 2026).total, 4230.45, 0.01, '2026 CPP maximum');
near(cpp(200000, 2026).total, 4646.45, 0.01, '2026 CPP and CPP2 maximum');
near(cpp(76700, 2027).total, 4209, 0.01, '2027 CPP maximum');
near(cpp(200000, 2027).total, 4637, 0.01, '2027 CPP and CPP2 maximum');
near(eiPremium(200000, 2026), 1123.07, 0.01, '2026 EI maximum');
near(eiPremium(200000, 2027), 1161.12, 0.01, '2027 EI maximum');
near(employerCost(200000, 2027).ei, 1625.57, 0.01, '2027 employer EI maximum');
near(landTransferTax(368000).ontario, 4000 - 5, 6, 'land transfer tax on $368,000');
near(landTransferTax(1000000).total, 16475, 0.01, 'land transfer tax on $1,000,000');
near(landTransferTax(1000000, { toronto: true, firstTime: true }).total, 32950 - 8475, 0.01, 'Toronto first-time buyer at $1,000,000');
near(landTransferTax(4000000, { toronto: true }).city, 36475 + 25000 + 44000, 0.01, 'Toronto tax on $4,000,000');
for (const y of [2026, 2027]) for (const p of [40000, 150000, 400000]) for (const s of [0, 50000, p]) {
  const r = ownerPay(p, s, y); near(r.net + r.personalTax + r.corpTax + r.cpp, p, 0.05, `owner pay adds up (${y}, ${p}, ${s})`);
  const t = takeHome(p, y); near(t.net + t.tax.total + t.cpp + t.ei, p, 0.01, `take-home adds up (${y}, ${p})`);
}
// Rental sales. CRA Folio S3-F4-C1, Example 8: building proceeds become $180,000 and land proceeds $320,000.
const ex8 = rentalSale({ price: 500000, landPrice: 400000, cost: 500000, landCost: 300000, cca: 20000, selling: 0 });
near(ex8.moved, 80000, 0.01, 'folio example 8 amount moved'); near(ex8.landGain, 20000, 0.01, 'folio example 8 land gain'); near(ex8.terminalLoss, 0, 0.01, 'folio example 8 terminal loss');
// CRA Guide T4037, partly rented duplex, building only: recapture $2,772.
const duplex = rentalSale({ price: 56000, landPrice: 0, cost: 37500, landCost: 0, cca: 37500 - 34728, selling: 3360 });
near(duplex.recapture, 2772, 0.01, 'T4037 duplex recapture'); near(duplex.buildingGain, 15140, 0.01, 'T4037 duplex building gain');
// Whatever the split, the parts add up to the real profit.
for (const landPrice of [0, 150000, 340000, 600000]) for (const cca of [0, 40000, 300000]) {
  const s = { price: 600000, landPrice, cost: 500000, landCost: 200000, cca, selling: 24000 }, r = rentalSale(s);
  near(r.capitalGain + r.recapture - r.terminalLoss, s.price - s.selling - s.cost + cca, 0.01, `rental sale adds up (${landPrice}, ${cca})`);
}
for (const t of tools) if (!pages.has(`/tools/${t.slug}`)) bad('/tools', `missing ${t.slug}`);

console.log(`${pages.size} pages checked`);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('No problems found');
