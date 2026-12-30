export type Industry = {
  slug: string;
  name: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  challenges: { title: string; body: string }[];
  obligations: string[]; // tax and compliance points to stay on top of
  monthly: string[]; // recurring bookkeeping, payroll and reporting
  value: string; // the practical result of working together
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
    intro: 'Real estate agents earn uneven commission income, charge HST, and spend heavily on marketing and vehicles. Our founder is a CPA, a registered real estate agent and co-founder of a real estate brokerage, so we know brokerage splits, T4As and PRECs from both sides.',
    challenges: [
      { title: 'Personal or corporate commissions', body: 'Ontario agents can earn commissions through a Personal Real Estate Corporation (PREC). We compare both options with your numbers, then coordinate the setup with your lawyer and brokerage if it makes sense.' },
      { title: 'HST on commissions', body: 'Commissions are generally taxable, and most active agents pass the small supplier limit quickly. We handle registration, returns and input tax credits on your business costs.' },
      { title: 'Uneven income and instalments', body: 'Big closing months make cash planning hard. We estimate tax as you earn, so you know how much of each commission to set aside.' },
      { title: 'Vehicle, home office and marketing', body: 'We set up simple tracking for mileage, home office and listing costs, so you have support for your claims if the CRA asks.' },
    ],
    obligations: [
      'HST returns, on the schedule the CRA assigns or you elect',
      'Form T2125 with your personal return, due June 15 if you’re self-employed. Any balance is still due April 30',
      'Quarterly tax instalments, once the CRA requires them',
      'A T2, corporate records and T4 or T5 slips if you earn through a PREC',
    ],
    monthly: [
      'Commission statements matched to brokerage deposits',
      'Expenses sorted by listing, vehicle and general marketing',
      'HST collected, HST paid and the amount to set aside',
      'For teams and brokerages: splits, referral fees and contractor payments',
    ],
    value: 'You know what each closing leaves you after tax and HST, before you spend it.',
    services: ['personal-tax', 'hst', 'corporate-tax', 'bookkeeping', 'tax-planning'],
    faqs: [
      { q: 'Should a real estate agent in Ontario incorporate?', a: 'A Personal Real Estate Corporation (PREC) is usually worth considering once you earn meaningfully more than you spend personally. Income kept in an eligible corporation can be taxed at the 11.2% small business rate, which defers personal tax until you take the money out. It also adds yearly costs, so we compare both options with your numbers.' },
      { q: 'Can real estate agents deduct their car?', a: 'You can deduct the business-use portion of vehicle costs, such as fuel, insurance, maintenance and lease payments or capital cost allowance, if you keep a mileage log. Driving between home and a regular brokerage office generally doesn’t count as business use.' },
    ],
  },
  {
    slug: 'lawyers',
    name: 'Lawyers and law firms',
    short: 'Trust bookkeeping, professional corporations and partner tax.',
    metaTitle: 'Accountant for Lawyers & Law Firms in Ontario | Mylo CPA',
    metaDescription: 'Accounting for Ontario lawyers and small law firms: trust and general bookkeeping, monthly reconciliations, professional corporations, HST and partner tax.',
    intro: 'Sole practitioners and small firms have two sets of books to protect: the firm’s money and their clients’ money. We keep them separate, prepare the monthly reconciliations for your review, and show you how the business side is doing.',
    challenges: [
      { title: 'Trust account bookkeeping', body: 'We prepare the monthly comparison of the bank, the trust ledger and client balances. You review and sign it, and you remain responsible for meeting Law Society of Ontario rules.' },
      { title: 'Professional corporations', body: 'We work through whether a professional corporation fits your income and spending, then prepare the T2 and year-end accounts each year.' },
      { title: 'How partners and owners are paid', body: 'Salary, dividends and partnership draws are taxed differently. We compare them each year and plan instalments around the answer.' },
      { title: 'Unbilled work and slow collections', body: 'Busy isn’t the same as paid. We report what’s billed, what’s collected and what’s still sitting in progress.' },
    ],
    obligations: [
      'HST on fees, and on disbursements that aren’t paid as your client’s agent',
      'Monthly trust comparisons, completed within the Law Society’s deadline',
      'Year-end work in progress, which can no longer be left out of income just because it’s unbilled',
      'Payroll remittances, plus a check on whether contract lawyers and clerks are contractors or employees',
    ],
    monthly: [
      'General and trust accounts reconciled separately',
      'Billings, collections and work in progress',
      'Payroll for associates and staff',
      'Profit and cash reports, by lawyer or practice area if your data allows',
    ],
    value: 'You see which matters and practice areas pay, while the trust file is kept in order each month.',
    services: ['bookkeeping', 'corporate-tax', 'personal-tax', 'hst', 'payroll'],
    faqs: [
      { q: 'Do lawyers in Ontario need monthly trust reconciliations?', a: 'Yes. Law Society of Ontario rules call for a monthly trust comparison, completed within 25 days after month-end. We can prepare it as part of your bookkeeping. You review and sign it, and responsibility for trust compliance stays with you as the licensee.' },
      { q: 'Do lawyers charge HST on disbursements?', a: 'It depends on the cost. HST generally applies when a disbursement is part of your own service, such as couriers or copies. It generally doesn’t when you paid the cost as your client’s agent, as with some government fees.' },
    ],
  },
  {
    slug: 'physicians-and-dentists',
    name: 'Physicians and dentists',
    short: 'Professional corporations, owner pay and tax planning.',
    metaTitle: 'Accountant for Doctors & Dentists in Ontario | Mylo CPA',
    metaDescription: 'Accounting and tax for Ontario physicians and dentists: professional corporations, salary vs. dividends, passive income, HST, payroll and practice expenses.',
    intro: 'Your training took years, and the financial side probably got an afternoon. We help physicians and dentists decide whether to incorporate, how to pay themselves and what to do with money left in the corporation, then look after the filings.',
    challenges: [
      { title: 'Professional corporations', body: 'We help you decide whether incorporating fits your income and spending. If it does, we work with your lawyer and your college’s requirements, and set up the books and tax accounts.' },
      { title: 'Salary or dividends', body: 'Salary builds RRSP room and CPP. Dividends avoid payroll. We review the mix each year with your family’s cash needs and the tax on split income rules in mind.' },
      { title: 'Investing inside the corporation', body: 'More than $50,000 a year of investment income can reduce access to the federal small business rate. We plan for that before the portfolio gets there.' },
      { title: 'Practice costs', body: 'Overhead, staff, equipment and locum costs add up differently in each practice. We track them, so you can see what a clinic day really earns.' },
    ],
    obligations: [
      'A T2 within six months of year-end, with tax usually due earlier',
      'HST on taxable services. Most medical and dental care is exempt, but some cosmetic work and third-party reports aren’t',
      'T4 or T5 slips for what you pay yourself and any family members',
      'Personal instalments, which often surprise new graduates in their second year',
    ],
    monthly: [
      'OHIP, insurer and patient payments matched to deposits',
      'Payroll and source deductions for staff',
      'Practice expenses compared with prior months',
      'Cash set aside for corporate and personal tax',
    ],
    value: 'You make pay, investment and equipment decisions with the tax result in front of you.',
    services: ['corporate-tax', 'tax-planning', 'financial-statements', 'personal-tax', 'payroll'],
    faqs: [
      { q: 'When should a doctor incorporate in Ontario?', a: 'Incorporating is usually worth a look once your income is well above what you spend personally. Income kept in an eligible professional corporation can be taxed at the 11.2% small business rate instead of your personal rate, which defers tax until you take the money out. Incorporation adds yearly costs, so residents and new graduates should run the numbers first.' },
      { q: 'Do doctors and dentists have to charge HST?', a: 'Most medical and dental care is HST-exempt. Some services, such as certain cosmetic procedures and medical-legal reports, may be taxable, and some dental supplies are zero-rated. We review what you bill to see whether you need to register.' },
    ],
  },
  {
    slug: 'health-clinics',
    name: 'Physiotherapy and health clinics',
    short: 'Practitioner pay, payroll, HST and clinic margins.',
    metaTitle: 'Accountant for Physiotherapy & Health Clinics in Ontario | Mylo CPA',
    metaDescription: 'Bookkeeping, payroll, HST and reporting for Ontario physiotherapy, chiropractic, massage and multidisciplinary clinics, including employee vs. contractor reviews.',
    intro: 'A clinic can be fully booked and still short of cash. Practitioners are paid in different ways, insurers pay on their own schedule, and each service can have its own HST treatment. We bring it together, so you can see what’s working.',
    challenges: [
      { title: 'How practitioners are paid', body: 'Percentage splits, hourly pay, room rent and guarantees each affect margin and tax. We show you what each arrangement costs the clinic.' },
      { title: 'Employee or contractor', body: 'The label in the contract doesn’t settle it. We go through the factors the CRA looks at and flag arrangements to review with an employment lawyer.' },
      { title: 'HST by service', body: 'Treatment depends on the service and the provider’s qualifications. We map your service list, so exempt, zero-rated and taxable sales are kept apart.' },
      { title: 'Insurer and direct billing', body: 'We match your clinic software, insurer payments and bank deposits every month, so unpaid claims don’t go unnoticed.' },
    ],
    obligations: [
      'HST on taxable services and products, with input tax credits limited to the taxable side',
      'Massage therapy: taxable today. Budget 2026 proposed an exemption for services after November 5, 2026, and it still needs to become law',
      'Payroll remittances, T4s and records for each practitioner',
      'Employer Health Tax, once Ontario payroll passes the exemption',
    ],
    monthly: [
      'Clinic software reconciled to insurer payments and the bank',
      'Practitioner pay calculated from an agreed method',
      'Revenue and margin by service line, and by location if you have more than one',
      'Payroll and contractor cost as a share of revenue',
    ],
    value: 'You can tell which services, practitioners and hours support the clinic, and which need a second look.',
    services: ['bookkeeping', 'payroll', 'hst', 'corporate-tax', 'internal-controls'],
    faqs: [
      { q: 'Are physiotherapy services subject to HST in Ontario?', a: 'Physiotherapy provided to an individual by a licensed physiotherapist is generally HST-exempt. Products and some other services may be taxable. Clinics with several disciplines often have a mix, so we review each source of revenue.' },
      { q: 'Should clinic practitioners be employees or contractors?', a: 'It depends on the real working relationship: who controls the work, who supplies the equipment, and who carries the financial risk. If the CRA treats a contractor as an employee, the clinic can owe CPP, EI, penalties and interest. We review the tax side, and an employment lawyer should review the agreement.' },
    ],
  },
  {
    slug: 'restaurants',
    name: 'Restaurants and hospitality',
    short: 'Sales reconciliation, tips, payroll and food cost reporting.',
    metaTitle: 'Restaurant Accountant & Bookkeeping in Toronto | Mylo CPA',
    metaDescription: 'Restaurant bookkeeping, payroll, HST and cost control in Toronto and the GTA. POS and delivery app reconciliation, tips, and food and labour cost reporting.',
    intro: 'In a restaurant, a small change in food or labour cost can use up the month’s profit. We reconcile your sales channels, run payroll and tips, and report your main costs every month, so you can respond while it still helps.',
    challenges: [
      { title: 'Food and labour cost', body: 'We report food, drink and labour against sales, so you can see whether the issue is price, portion, waste or scheduling.' },
      { title: 'POS and delivery apps', body: 'We match sales from your POS and delivery apps to deposits, fees and HST, so sales aren’t understated and fees aren’t missed.' },
      { title: 'Tips and payroll', body: 'Tips you control and tips paid straight to staff are treated differently. We help you set up a method and keep remittances on schedule.' },
      { title: 'Cash and inventory', body: 'We suggest practical controls over cash, voids, discounts and stock counts that suit the size of your team.' },
    ],
    obligations: [
      'HST on meals, with the right treatment for groceries, catering and small takeout orders',
      'Source deductions, often on a tighter schedule as payroll grows',
      'CPP and EI on tips the restaurant controls',
      'HST held in your account that isn’t yours to spend',
    ],
    monthly: [
      'Sales by channel, matched to the bank',
      'Food and labour as a percentage of sales',
      'Supplier bills, amounts owing and price changes',
      'Results by location, if you run more than one',
    ],
    value: 'You get one page a month that shows where the margin went, and what to look at first.',
    services: ['bookkeeping', 'payroll', 'hst', 'internal-controls', 'corporate-tax'],
    faqs: [
      { q: 'What is a good food cost percentage for a restaurant?', a: 'There’s no single right number. Often-quoted targets are around 28–35% of food sales, but they vary with your concept, menu and pricing. Your own trend matters more, so we track it monthly against a goal you set.' },
      { q: 'Do restaurants pay CPP and EI on tips?', a: 'Generally yes when the restaurant controls the tips, such as a mandatory service charge or an employer-run pool. Generally no when customers’ tips go directly to staff. All tips are taxable income to the employee.' },
    ],
  },
  {
    slug: 'small-businesses',
    name: 'Other small businesses and professionals',
    short: 'Consultants, trades, retail, online and family-run companies.',
    metaTitle: 'Small Business Accountant in Toronto & the GTA | Mylo CPA',
    metaDescription: 'Accounting, tax, HST and payroll for Ontario consultants, contractors, retailers, online sellers and family-run companies, with fixed fees and regular reporting.',
    intro: 'Your business doesn’t have to fit one of our main industries. If you’re an owner-managed company, a consultant or a sole proprietor, you need the same basics: accurate books, filings on time and someone to call before a big decision.',
    challenges: [
      { title: 'Sole proprietor or corporation', body: 'We compare the tax, costs and paperwork at your income, and tell you if it’s too early to incorporate.' },
      { title: 'Consultants with one main client', body: 'If you’re incorporated but work like an employee, the personal services business rules can raise your tax sharply. We check for that early.' },
      { title: 'Profit without cash', body: 'Growth, inventory and slow-paying customers can drain an account. We show you where the cash went and what’s coming due.' },
      { title: 'Books that fell behind', body: 'We bring past months up to date, sort out overdue returns, and move you to a routine you can keep.' },
    ],
    obligations: [
      'HST registration, once your taxable sales pass the small supplier limit',
      'A T2 for a corporation, or Form T2125 with your personal return',
      'Payroll remittances and T4s, even if you’re the only employee',
      'Records and receipts, generally kept for six years',
    ],
    monthly: [
      'Bank and card accounts reconciled',
      'What customers owe you, and what you owe suppliers',
      'HST and tax to set aside',
      'Profit compared with earlier months, with a note on what changed',
    ],
    value: 'You spend less time on paperwork, and you have current numbers when you need to decide something.',
    services: ['bookkeeping', 'corporate-tax', 'personal-tax', 'hst', 'tax-planning'],
    faqs: [
      { q: 'When should a small business hire an accountant?', a: 'Good times are before you incorporate, when you register for HST, when you hire your first employee, or when the books take you more than a few hours a month. Early advice is usually cheaper than fixing things later.' },
      { q: 'Do you take on businesses outside your main industries?', a: 'Yes, if we can do the work well. If your business needs experience we don’t have, we’ll tell you on the first call.' },
    ],
  },
];
