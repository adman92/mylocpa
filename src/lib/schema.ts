import { site } from '../config/site';

export const orgId = `${site.url}/#organization`;

export function orgSchema() {
  const sameAs = Object.values(site.social).filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': ['AccountingService', 'ProfessionalService'],
    '@id': orgId,
    name: site.name,
    // legalName is left out until CPA Ontario approves the name.
    url: site.url,
    logo: `${site.url}/logo.png`,
    image: `${site.url}/og.png`,
    description: site.description,
    ...(site.emailLive ? { email: site.email } : {}),
    ...(site.phone ? { telephone: site.phoneTel } : {}),
    address: { '@type': 'PostalAddress', addressLocality: site.address.locality, addressRegion: site.address.region, addressCountry: site.address.country },
    areaServed: site.areaServed.map((name) => ({ '@type': name === 'Canada' ? 'Country' : name === 'Ontario' ? 'State' : 'City', name })),
    knowsLanguage: site.languages,
    priceRange: '$$',
    founder: { '@type': 'Person', name: site.founder.name, ...(site.founder.photo ? { image: `${site.url}${site.founder.photo}` } : {}), honorificSuffix: site.founder.designation, jobTitle: 'Founder', url: `${site.url}/about`, ...(site.founder.linkedin ? { sameAs: [site.founder.linkedin] } : {}) },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${site.url}${it.href}` })),
  };
}

export function serviceSchema(s: { name: string; description: string; slug: string; priceHint?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    description: s.description,
    url: `${site.url}/services/${s.slug}`,
    provider: { '@id': orgId },
    areaServed: [{ '@type': 'State', name: 'Ontario' }, { '@type': 'Country', name: 'Canada' }],
    serviceType: s.name,
  };
}
