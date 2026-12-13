export type Industry = {
  slug: string;
  name: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  challenges: { title: string; body: string }[];
  services: string[]; // service slugs
  faqs: { q: string; a: string }[];
};

export const industries: Industry[] = [
  {
    slug: 'real-estate-agents',
    name: 'Real estate agents and brokers',
    short: 'Commission income, HST, PRECs and vehicle expenses, handled.',
    metaTitle: 'Accountant for Real Estate Agents in Toronto & Ontario | Mylo CPA',
    metaDescription: 'Tax and accounting for Ontario real estate agents and brokers: commission income, HST, Personal Real Estate Corporations (PRECs), expenses and instalments.',
    intro: 'Real estate agents earn uneven commission income, charge HST, and spend heavily on marketing and vehicles. Mylo CPA is run by a CPA who is also a registered real estate agent, so we understand how brokerage splits, T4As and PRECs work in practice.',
    challenges: [
      { title: 'Personal Real Estate Corporations', body: 'Ontario agents can earn commissions through a PREC. We model whether one saves you money and set it up properly with your brokerage.' },
      { title: 'HST on commissions', body: 'Commissions are taxable once you pass $30,000. We handle registration, filings and input tax credits on your business expenses.' },
      { title: 'Lumpy income and instalments', body: 'Big closing months make cash planning hard. We set aside tax, plan instalments and avoid April surprises.' },
      { title: 'Vehicle, phone and marketing expenses', body: 'We set up simple tracking for mileage, home office and marketing so every deduction is supported if the CRA asks.' },
    ],
    services: ['personal-tax', 'hst', 'corporate-tax', 'bookkeeping', 'tax-planning'],
    faqs: [
      { q: 'Should a real estate agent in Ontario incorporate?', a: 'A Personal Real Estate Corporation (PREC) usually makes sense once you earn meaningfully more than you spend personally, because retained income is taxed at the 12.2% small business rate instead of your personal rate. It adds annual costs for the T2 and financial statements, so we compare both options with your numbers.' },
      { q: 'Can real estate agents deduct their car?', a: 'Yes, the business-use portion of vehicle costs (fuel, insurance, maintenance, lease or capital cost allowance) is deductible if you keep a mileage log. Commuting to a single brokerage office generally does not count as business use.' },
    ],
  },
  {
    slug: 'lawyers',
    name: 'Lawyers and law firms',
    short: 'Trust accounting, professional corporations and partner tax.',
    metaTitle: 'Accountant for Lawyers & Law Firms in Ontario | Mylo CPA',
    metaDescription: 'Accounting for Ontario lawyers and small law firms: Law Society trust accounting, monthly reconciliations, professional corporations, HST and partner tax.',
    intro: 'Sole practitioners and small firms in Ontario must keep trust records to Law Society of Ontario standards on top of running a business. Mylo CPA keeps your general and trust books separate, reconciled monthly, and ready for your annual report.',
    challenges: [
      { title: 'Trust account reconciliations', body: 'Monthly three-way trust reconciliations prepared on schedule and documented to Law Society of Ontario requirements.' },
      { title: 'Professional corporations', body: 'Advice on whether a law professional corporation fits you, plus the T2, financial statements and owner pay each year.' },
      { title: 'Work in progress and HST', body: 'Correct HST on fees and disbursements, and clear reporting on billings, collections and WIP.' },
      { title: 'Partner and associate tax', body: 'Personal returns, instalments and planning for partners, associates and sole practitioners.' },
    ],
    services: ['bookkeeping', 'corporate-tax', 'personal-tax', 'hst', 'financial-statements'],
    faqs: [
      { q: 'Do lawyers in Ontario need monthly trust reconciliations?', a: 'Yes. Law Society of Ontario rules require licensees to reconcile their trust accounts monthly and keep the reconciliations on file. We prepare them each month as part of our bookkeeping service.' },
    ],
  },
  {
    slug: 'physicians-and-dentists',
    name: 'Physicians and dentists',
    short: 'Medicine professional corporations, OHIP income and tax planning.',
    metaTitle: 'Accountant for Doctors & Dentists in Ontario | Mylo CPA',
    metaDescription: 'Accounting and tax for Ontario physicians and dentists: medicine professional corporations, OHIP billing, salary vs. dividends, HST and retirement planning.',
    intro: 'Physicians and dentists are among the highest-earning professionals in Ontario, which makes good tax structure worth a lot. Mylo CPA supports new graduates through established practitioners with professional corporation setup, year-end filings and owner pay planning.',
    challenges: [
      { title: 'Professional corporation setup', body: 'Incorporating your practice, registering with your college, and setting up banking and books the right way from day one.' },
      { title: 'Salary vs. dividends', body: 'A yearly owner pay plan that balances tax, RRSP room, CPP and your family’s cash needs, within the TOSI rules.' },
      { title: 'HST-exempt income', body: 'Most medical services are HST-exempt, but some are not. We review your revenue streams so you register only if you need to.' },
      { title: 'Investing inside the corporation', body: 'Planning for passive income limits, holding companies and long-term wealth inside the corporation.' },
    ],
    services: ['corporate-tax', 'tax-planning', 'financial-statements', 'personal-tax', 'payroll'],
    faqs: [
      { q: 'When should a doctor incorporate in Ontario?', a: 'Many physicians benefit once their income exceeds their personal spending, because retained earnings are taxed at 12.2% inside a medicine professional corporation instead of personal rates above 50% at the top bracket. Residents and new graduates should model it first, since incorporation adds annual costs.' },
      { q: 'Do doctors have to charge HST?', a: 'Most physician services covered by OHIP and most medically necessary services are HST-exempt. Some services, such as certain cosmetic procedures and medical-legal reports, may be taxable.' },
    ],
  },
  {
    slug: 'health-clinics',
    name: 'Physiotherapy and health clinics',
    short: 'Multi-practitioner clinics, payroll vs. contractors and margins.',
    metaTitle: 'Accountant for Physiotherapy & Health Clinics in Ontario | Mylo CPA',
    metaDescription: 'Bookkeeping, payroll, HST and advisory for Ontario physiotherapy, chiropractic, massage and multidisciplinary clinics.',
    intro: 'Clinics juggle practitioners on different pay models, insurance and direct billing, a mix of exempt and taxable services, and tight margins. Mylo CPA gives clinic owners clean monthly books, reliable payroll and the numbers to see which services and practitioners actually drive profit.',
    challenges: [
      { title: 'Employees vs. contractors', body: 'Structuring practitioner arrangements properly and processing payroll or contractor payments accurately.' },
      { title: 'Practice software reconciliation', body: 'Matching your clinic management system, insurer payments and bank deposits every month.' },
      { title: 'Exempt and taxable services', body: 'Correct HST treatment for treatments, products and services across disciplines.' },
      { title: 'Profitability by practitioner', body: 'Reporting that shows utilisation, revenue per practitioner and margin by service line.' },
    ],
    services: ['bookkeeping', 'payroll', 'hst', 'fractional-cfo', 'internal-controls'],
    faqs: [
      { q: 'Are physiotherapy services subject to HST in Ontario?', a: 'Physiotherapy provided by a licensed physiotherapist is generally HST-exempt, but products sold and some other services may be taxable. Multidisciplinary clinics often have a mix, so we review each revenue stream.' },
    ],
  },
  {
    slug: 'restaurants',
    name: 'Restaurants and hospitality',
    short: 'POS reconciliation, tips, payroll and food cost reporting.',
    metaTitle: 'Restaurant Accountant & Bookkeeping in Toronto | Mylo CPA',
    metaDescription: 'Restaurant bookkeeping, payroll, HST and cost control in Toronto and the GTA. POS and delivery app reconciliation, tips, and food and labour cost reporting.',
    intro: 'Restaurants run on thin margins and lots of transactions from POS systems, delivery apps and suppliers. Mylo CPA reconciles it all monthly, runs payroll including tips, and gives you weekly visibility into food and labour costs.',
    challenges: [
      { title: 'POS and delivery app reconciliation', body: 'Matching sales from your POS, Uber Eats, DoorDash and Skip to actual deposits and fees.' },
      { title: 'Tips and payroll', body: 'Correct treatment of tips and tip-outs, shift-based payroll, and on-time remittances.' },
      { title: 'Food and labour cost', body: 'Prime cost reporting so you can act on rising costs before they eat your margin.' },
      { title: 'Cash controls', body: 'Simple controls on cash handling, voids and discounts to reduce shrinkage.' },
    ],
    services: ['bookkeeping', 'payroll', 'hst', 'internal-controls', 'corporate-tax'],
    faqs: [
      { q: 'What is a good food cost percentage for a restaurant?', a: 'Many full-service restaurants target food cost of roughly 28–35% of food sales and a combined food and labour (prime) cost under about 60–65%, but targets vary by concept. We track yours monthly against your own goals.' },
    ],
  },
];
