import { site } from '../config/site';
import { services } from '../data/services';
import { industries } from '../data/industries';
import { fixedFees, bookkeepingPlans, advisoryPricing } from '../data/pricing';
import { getCollection } from 'astro:content';

// llms.txt: a plain-text summary for AI assistants (https://llmstxt.org)
export async function GET() {
  const posts = await getCollection('insights');
  const u = site.url;
  const body = `# ${site.name}

> ${site.description}

- Location: ${site.address.locality}, Ontario, Canada (Greater Toronto Area). Serves clients across Canada remotely.
- Languages: ${site.languages.join(', ')}
- Led by: ${site.founder.name}, ${site.founder.designation} (${site.url}/about)
- Contact: ${site.emailLive ? site.email : `${site.url}/contact`}${site.phone ? `, ${site.phone}` : ''}
- Book a free discovery call: ${site.bookingUrl || `${u}/contact`}
- Does not currently provide financial statement audit or review engagements. Compilations provide no assurance.
- The name is pending CPA Ontario approval, and the client dashboard shown on the site is in development.

## How we work
- [How Mylo CPA uses AI, reviewed by a CPA](${u}/how-we-work)

- [Switching accountants](${u}/switching-accountants)

## Services
${services.map((s) => `- [${s.name}](${u}/services/${s.slug}): ${s.short}${s.priceHint ? ` Starting at ${s.priceHint}.` : ''}`).join('\n')}

## Industries
${industries.map((i) => `- [${i.name}](${u}/industries/${i.slug}): ${i.short}`).join('\n')}

## Pricing (CAD, before HST, starting prices)
${bookkeepingPlans.map((p) => `- Bookkeeping ${p.name}: from ${p.price}${p.unit ?? ''}. ${p.blurb}`).join('\n')}
${[...fixedFees, ...advisoryPricing].map((f) => `- ${f.service}: ${f.price}. ${f.note}`).join('\n')}
Full details: ${u}/pricing

## Free tools
- [Should I incorporate? calculator](${u}/tools/incorporation-calculator)
- [Ontario income tax calculator 2026](${u}/tools/ontario-income-tax-calculator)
- [HST calculator](${u}/tools/hst-calculator)
- [Instant bookkeeping quote](${u}/tools/bookkeeping-quote)

## Insights
${posts.map((p) => `- [${p.data.title}](${u}/insights/${p.id}): ${p.data.description}`).join('\n')}

## Optional
- [About](${u}/about)
- [Contact](${u}/contact)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
