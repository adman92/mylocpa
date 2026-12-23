// ─────────────────────────────────────────────────────────────
// Central settings. Most business details live here so they can
// be changed in one place. Items marked TODO need real values.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Mylo CPA',
  legalName: 'Mylo CPA', // TODO: confirm final name once CPA Ontario approves it (e.g. "Mylo CPA Professional Corporation")
  url: 'https://mylocpa.adilmansoor92.workers.dev', // TODO: change to https://mylocpa.ca once the domain is connected
  // Keep false until the placeholder bio/details are replaced. While false, search engines are asked not to index the site.
  launched: false,
  tagline: 'Accounting that keeps pace.',
  description:
    'Mylo CPA is a CPA-led accounting firm in the Greater Toronto Area offering personal and corporate tax, bookkeeping, payroll, financial statements and fractional CFO advisory for professionals and small businesses across Canada.',
  email: 'hello@mylocpa.ca', // TODO
  phone: '', // TODO e.g. '+1-416-000-0000' (leave empty to hide)
  founder: {
    name: 'Founder Name', // TODO
    title: 'CPA, Founder',
    linkedin: '', // TODO
  },
  address: {
    locality: 'Toronto', // TODO: city you register the business in
    region: 'ON',
    country: 'CA',
  },
  areaServed: ['Toronto', 'Mississauga', 'Brampton', 'Vaughan', 'Markham', 'Oakville', 'Richmond Hill', 'Ontario', 'Canada'],
  languages: ['English', 'Hindi', 'Urdu', 'Punjabi'],
  hours: 'Mon–Fri, 9am–6pm ET',
  responsePromise: 'We reply within one business day.', // TODO: confirm this is a promise you want to make
  // Booking link (create a free Cal.com account and paste the link, e.g. https://cal.com/mylocpa/discovery)
  bookingUrl: '', // TODO
  // Form handling: free key from https://web3forms.com (sends submissions to your email).
  web3formsKey: '', // TODO
  social: {
    linkedin: '', // TODO
    instagram: '',
    x: '',
    youtube: '',
  },
};

export const nav = [
  { label: 'Services', href: '/services' },
  { label: 'Who we serve', href: '/industries' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Tools', href: '/tools' },
  { label: 'Insights', href: '/insights' },
  { label: 'About', href: '/about' },
];
