export type Pillar = 'tax' | 'accounting' | 'advisory';

export type Service = {
  slug: string;
  pillar: Pillar;
  name: string;
  short: string; // one-liner for cards
  metaTitle: string;
  metaDescription: string;
  intro: string; // the direct answer, first paragraph (good for AI engines)
  includes: string[];
  idealFor: string[];
  priceHint?: string;
  note?: string; // scope note shown under what's included
  sample?: boolean; // show the sample monthly report
  faqs: { q: string; a: string }[];
};

export const pillars: Record<Pillar, { name: string; tagline: string; description: string }> = {
  tax: {
    name: 'Tax',
    tagline: 'File right. Pay only what you owe.',
    description: 'Personal and corporate tax preparation, planning and CRA support for individuals, professionals and owner-managed corporations.',
  },
  accounting: {
    name: 'Accounting',
    tagline: 'Books you can actually use.',
    description: 'Bookkeeping, payroll, HST and year-end accounts on modern cloud software, with reports through the year.',
  },
  advisory: {
    name: 'Advisory',
    tagline: 'Help with the decisions ahead.',
    description: 'Fractional CFO support, internal controls advice, and transaction and financing support for businesses ready to grow.',
  },
};

export const services: Service[] = [
  // ── TAX ──────────────────────────────────────────────
  {
    slug: 'personal-tax',
    pillar: 'tax',
    name: 'Personal tax returns',
    short: 'T1 returns for individuals, families, the self-employed and landlords.',
    metaTitle: 'Personal Tax Accountant in Toronto & the GTA | Mylo CPA',
    metaDescription: 'CPA-reviewed personal tax returns (T1) for employees, families, self-employed professionals, real estate agents and landlords in Ontario. Fixed fees, filed online.',
    intro: 'We prepare and e-file personal income tax returns (T1) for individuals and families across Ontario and Canada. That includes self-employed income (T2125), rental properties (T776), investments and capital gains, and we identify and assess the deductions and credits relevant to your circumstances. A CPA reviews every return.',
    includes: [
      'T1 preparation and e-filing with the CRA',
      'Self-employment (T2125) and rental (T776) schedules',
      'Capital gains, investment income and foreign reporting (T1135)',
      'RRSP, FHSA, child care, medical and donation claims',
      'Couples’ returns prepared together, to compare who should claim what',
      'Review of your notice of assessment, and help with CRA letters',
    ],
    idealFor: ['Employees with investments', 'Real estate agents and sole proprietors', 'Landlords', 'Newcomers to Canada', 'Families'],
    priceHint: 'from $175',
    faqs: [
      { q: 'When is the personal tax deadline in Canada?', a: 'Most individuals must file and pay by April 30. If you or your spouse are self-employed, the filing deadline is June 15, but any balance owing is still due April 30, so interest starts after that date. These are different obligations, so filing by June 15 doesn’t give you longer to pay.' },
      { q: 'What makes a personal return cost more?', a: 'The starting price covers employment, investment and RRSP income. Self-employment, rentals, many investment sales, foreign property reporting, several late years or a long exchange with the CRA take more time. We confirm your fee before we start.' },
      { q: 'What do I need to send you?', a: 'Your T-slips (T4, T5, T3 and others), RRSP and FHSA receipts, and expense records if you are self-employed or own a rental. We send a checklist for your return after you book, with instructions for sending documents securely.' },
      { q: 'Can you file returns for previous years?', a: 'Yes. We can prepare late and prior-year returns, and assess whether the CRA’s Voluntary Disclosures Program could apply. The CRA decides each application.' },
    ],
  },
  {
    slug: 'corporate-tax',
    pillar: 'tax',
    name: 'Corporate tax returns',
    short: 'T2 returns for small corporations and professional corporations.',
    metaTitle: 'Corporate Tax (T2) Accountant for Small Businesses in Ontario | Mylo CPA',
    metaDescription: 'T2 corporate tax returns for Ontario small businesses and professional corporations (doctors, lawyers, real estate). Year-end packages with fixed fees.',
    intro: 'We prepare T2 corporate income tax returns for Canadian-controlled private corporations, including professional corporations for physicians, dentists, lawyers and real estate professionals. We assess your eligibility for the small business deduction and claim it where available, plan how you pay yourself, and track your filing and payment dates separately.',
    includes: [
      'T2 corporate return, including the Ontario schedules',
      'Small business deduction eligibility, including associated corporations',
      'Shareholder loan, dividend and salary reporting (T4, T5)',
      'Capital cost allowance (CCA) on vehicles, equipment and leaseholds',
      'Instalment planning, so payments are expected',
      'Financial information reported on the CRA’s GIFI schedules',
    ],
    idealFor: ['Professional corporations', 'Holding companies', 'Owner-managed small businesses', 'Restaurants and clinics'],
    priceHint: 'from $1,050',
    faqs: [
      { q: 'When is a T2 corporate return due?', a: 'Filing and paying have different deadlines. The T2 is due within six months of the corporation’s year-end. Tax is generally due earlier, two months after year-end. An eligible Canadian-controlled private corporation gets three months, if it claims the small business deduction this year or did last year, and its prior-year taxable income (with associated corporations) was within the business limit. Your dates depend on your year-end.' },
      { q: 'What is the small business tax rate in Ontario?', a: 'For an eligible Canadian-controlled private corporation (CCPC), the combined rate on active business income within the small business limit is 11.2%: 9% federal plus 2.2% Ontario. The limit is usually $500,000 a year. It’s shared with associated corporations, and can be reduced by high investment income or taxable capital. Ontario cut its rate from 3.2% on July 1, 2026, so a tax year that spans that date is generally prorated. Active business income over the limit is generally taxed at 26.5%, and investment income and personal services businesses have their own rates.' },
      { q: 'Do you prepare the financial statements too?', a: 'Yes. Our year-end package covers compiled financial statements where they’re appropriate, the T2, and the owner’s T4 or T5 slips. If your corporation only needs year-end accounts for its T2, we’ll tell you.' },
    ],
  },
  {
    slug: 'tax-planning',
    pillar: 'tax',
    name: 'Tax planning and advice',
    short: 'Salary vs. dividends, incorporation, and planning ahead of big decisions.',
    metaTitle: 'Tax Planning for Professionals & Business Owners in Ontario | Mylo CPA',
    metaDescription: 'Proactive tax planning from a CPA: whether to incorporate, salary vs. dividends, income splitting rules (TOSI), real estate and year-end planning.',
    intro: 'Tax planning is about decisions you make before year-end, not after. We help professionals and business owners decide whether to incorporate, how to pay themselves, how to handle real estate and investments, and how to stay on the right side of rules like TOSI.',
    includes: [
      'Should-I-incorporate analysis with real numbers',
      'Owner pay strategy: salary, dividends or a mix',
      'Year-end planning and instalment reviews',
      'Real estate tax: principal residence, rentals and flips',
      'Holding company and investment structure reviews',
      'Support with CRA reviews, audits and objections',
    ],
    note: 'We support clients responding to CRA tax reviews, examinations and audits. These services are distinct from financial statement audit and review engagements, which we do not currently provide.',
    idealFor: ['High-income professionals', 'New business owners', 'Real estate investors', 'Families planning ahead'],
    priceHint: 'from $350 per session',
    faqs: [
      { q: 'When does it make sense to incorporate?', a: 'Incorporation usually pays off when your business earns more than you need to live on, because an eligible corporation can pay 11.2% on active business income within the small business limit, instead of your personal marginal rate. That mostly defers tax until you take the money out. It also adds costs and paperwork, so we model your numbers before you decide.' },
      { q: 'Is salary or dividends better?', a: 'It depends on your income, RRSP and CPP goals, other income and family situation. Salary creates RRSP room and CPP benefits, while dividends can lower payroll costs. Many owners use a mix and review it each year.' },
    ],
  },

  // ── ACCOUNTING ───────────────────────────────────────
  {
    slug: 'bookkeeping',
    pillar: 'accounting',
    name: 'Bookkeeping',
    short: 'Monthly cloud bookkeeping with reconciliations and clear reports.',
    metaTitle: 'Bookkeeping Services in Toronto & the GTA | Monthly Plans | Mylo CPA',
    metaDescription: 'CPA-led monthly bookkeeping on QuickBooks Online or Xero for small businesses, clinics, restaurants and professionals. Clear monthly pricing.',
    intro: 'We provide CPA-led monthly bookkeeping on QuickBooks Online or Xero. Your transactions are categorised, your bank and credit cards are reconciled every month, and you get reports you can make decisions with, not just a file for tax time.',
    includes: [
      'Transaction categorisation and receipt matching',
      'Monthly bank, credit card and loan reconciliations',
      'Accounts receivable and payable tracking, on Growth and Scale',
      'Quarterly or monthly reports, depending on your plan',
      'Software setup, migration and app integrations',
      'Catch-up and clean-up of past periods',
    ],
    idealFor: ['Clinics and medical practices', 'Restaurants', 'Law and real estate practices', 'Businesses with up to about 500 transactions a month'],
    priceHint: 'from $350/month',
    sample: true,
    note: 'Receivables, payables and monthly statements start with the Growth plan. Payroll and budget comparisons are part of Scale. Year-end accounts, the T2 and catch-up work are quoted separately. The pricing page explains what each plan covers.',
    faqs: [
      { q: 'How much does bookkeeping cost in Toronto?', a: 'Published GTA prices for monthly bookkeeping generally range from about $300 to $2,000 a month depending on transaction volume and complexity. Mylo CPA plans start at $350 a month, and you get a fixed quote before you commit.' },
      { q: 'Which software do you use?', a: 'We work primarily in QuickBooks Online and Xero, which can connect to many banks, payment processors, and point-of-sale or practice systems. We confirm what works with yours before setup.' },
      { q: 'My books are behind. Can you help?', a: 'Yes. We offer catch-up bookkeeping to bring past months up to date, then move you to a monthly plan so they stay current.' },
    ],
  },
  {
    slug: 'payroll',
    pillar: 'accounting',
    name: 'Payroll',
    short: 'Pay runs, CRA remittances, T4s and ROEs handled for you.',
    metaTitle: 'Payroll Services for Small Businesses in Ontario | Mylo CPA',
    metaDescription: 'Small business payroll in Ontario: pay runs, source deductions, CRA remittances, T4s, ROEs and WSIB/EHT support. Plans from $99/month.',
    intro: 'We run payroll for Ontario small businesses: calculating pay and source deductions, scheduling CRA remittances, and filing T4s and Records of Employment. Owner-managers can also get help choosing between salary and dividends.',
    includes: [
      'Weekly, bi-weekly or monthly pay runs with direct deposit',
      'CPP, EI and income tax source deductions and remittances',
      'Year-end T4 and T4 Summary filing',
      'Records of Employment (ROE)',
      'Ontario Employer Health Tax (EHT) and WSIB guidance',
      'Owner salary vs. dividend planning',
    ],
    idealFor: ['Restaurants', 'Clinics', 'Small teams of 1–25', 'Owner-managers paying themselves a salary'],
    priceHint: 'from $99/month',
    faqs: [
      { q: 'When are payroll remittances due?', a: 'Most small employers are regular remitters and must send source deductions to the CRA by the 15th of the month after employees are paid. Late remittances attract penalties, which is one of the main reasons to outsource payroll.' },
      { q: 'When are T4 slips due?', a: 'T4 slips must be given to employees and filed with the CRA by the last day of February for the previous calendar year, or the next business day if that falls on a weekend.' },
    ],
  },
  {
    slug: 'financial-statements',
    pillar: 'accounting',
    name: 'Year-end financial statements',
    short: 'Year-end accounts and, where appropriate, compiled financial statements.',
    metaTitle: 'Year-End Financial Statements & Compilations in Ontario | Mylo CPA',
    metaDescription: 'Year-end accounts and compiled financial statements (CSRS 4200) for Ontario corporations, alongside your T2. Compilations provide no assurance.',
    intro: 'A T2 corporate tax return requires financial statement information, typically reported through the CRA’s GIFI schedules. We prepare year-end accounts and, where appropriate, compiled financial statements under CSRS 4200. We’ll help you work out which one you need.',
    includes: [
      'Year-end adjusting entries and accruals',
      'Balance sheet and income statement for your T2',
      'Compiled statements with the CSRS 4200 report, where appropriate',
      'Shareholder loan and dividend reconciliation',
      'A check on what your lender or landlord actually requires',
      'A fixed package price with your T2',
    ],
    idealFor: ['Professional corporations', 'Holding companies', 'Small businesses asked for statements by a third party'],
    priceHint: 'from $1,950 with T2',
    note: 'A compilation is not an audit or a review, and it provides no assurance. A lender, investor or other third party may require audited or reviewed statements, and compiled statements may not meet that requirement. Tell us early who will use the statements, because it affects whether and how we can take on the work.',
    faqs: [
      { q: 'What is a compilation engagement?', a: 'It’s when a CPA helps prepare financial statements from information you provide, without auditing or reviewing that information, and without giving any assurance. The Canadian standard, CSRS 4200, replaced the older “Notice to Reader” for periods ending on or after December 14, 2021. It sets out what the CPA must do and the report that goes with the statements.' },
      { q: 'Does every corporation need compiled statements to file a T2?', a: 'No. The T2 needs financial statement information, usually on the CRA’s GIFI schedules, and that comes from properly prepared year-end accounts. A formal compilation is a separate engagement. It may be worthwhile if you, your shareholders or a third party need financial statements.' },
      { q: 'Do you do audits or review engagements?', a: 'Not at this time. If a lender or investor requires audited or reviewed statements, you’ll need a firm licensed for that work. We can help you prepare for it and work with that firm.' },
    ],
  },
  {
    slug: 'hst',
    pillar: 'accounting',
    name: 'HST registration and filing',
    short: 'Registration, quarterly and annual HST returns, and input tax credits.',
    metaTitle: 'HST Registration & Filing for Ontario Businesses | Mylo CPA',
    metaDescription: 'GST/HST registration and returns for Ontario businesses, real estate agents and professionals. Input tax credit reviews and filing dates tracked for you.',
    intro: 'Most Ontario businesses must register for HST once their taxable sales pass the $30,000 small supplier limit. We handle registration, prepare and file your returns, and review the input tax credits you may be able to claim. The rate and treatment depend on what you sell and where your customers are.',
    includes: [
      'GST/HST registration with the CRA',
      'Monthly, quarterly or annual returns',
      'Input tax credit (ITC) review',
      'Quick Method comparison, if you’re eligible',
      'HST on real estate commissions and new housing rebates',
      'CRA HST review support',
    ],
    idealFor: ['Real estate agents and brokers', 'Consultants and contractors', 'Restaurants and retail'],
    priceHint: 'from $150/return',
    faqs: [
      { q: 'When do I have to register for HST?', a: 'Generally, once your taxable supplies exceed $30,000 over four consecutive calendar quarters, or in a single quarter. The test counts worldwide taxable sales, including zero-rated ones, and those of associated businesses. It leaves out exempt sales and items such as sales of capital property. Passing it in one quarter means you must charge HST right away. Special rules apply to some businesses, and taxi and ride-sharing drivers must register from the start. You can also register earlier by choice.' },
      { q: 'Do health care providers charge HST?', a: 'It depends on the service and the provider’s qualifications. Most physician, dental and physiotherapy care is exempt. Certain cosmetic procedures, reports and products may be taxable, and some items are zero-rated. We review each type of revenue.' },
    ],
  },

  // ── ADVISORY ─────────────────────────────────────────
  {
    slug: 'fractional-cfo',
    pillar: 'advisory',
    name: 'Fractional CFO',
    short: 'Senior financial leadership, part-time, at a fraction of a full-time hire.',
    metaTitle: 'Fractional CFO Services in Toronto & Canada | Mylo CPA',
    metaDescription: 'Fractional CFO services for growing owner-managed businesses: budgets, forecasts, cash flow, pricing and lender preparation. Monthly retainers from $2,500.',
    intro: 'A fractional CFO gives your business senior financial leadership a few days a month instead of a full-time salary of $200,000 or more. We build your budgets and forecasts, watch cash flow with you, and help you prepare for conversations with your bank.',
    includes: [
      'Cash flow forecasts and 12-month budgets',
      'Key figures and a monthly performance review',
      'Pricing and margin analysis',
      'Preparation for bank and lender conversations',
      'Financing readiness',
      'Board and partner reporting',
    ],
    idealFor: ['Businesses with $1M–$20M in revenue', 'Multi-location clinics and restaurants', 'Owners planning for growth, financing or a sale'],
    priceHint: 'from $2,500/month',
    faqs: [
      { q: 'How much does a fractional CFO cost in Canada?', a: 'Published Canadian ranges for fractional CFO retainers run from about $2,500 to over $15,000 a month depending on company size and scope. Mylo CPA engagements start at $2,500 a month and are scoped to what you actually need.' },
      { q: 'What is the difference between a bookkeeper, a controller and a CFO?', a: 'A bookkeeper records transactions, a controller makes sure the numbers are accurate and closed each month, and a CFO uses those numbers to plan, forecast, raise money and guide strategy. We can help with all three.' },
    ],
  },
  {
    slug: 'ai-advisory',
    pillar: 'advisory',
    name: 'AI for finance and operations',
    short: 'Find where AI pays off, put it to work safely, and measure the result.',
    metaTitle: 'AI Consulting for Finance Teams & Small Business in Toronto | Mylo CPA',
    metaDescription: 'CPA-led AI advisory for Canadian businesses: find the right uses, build the business case, set controls and train your people, measured against an agreed result.',
    intro: 'We help you choose where AI will improve a number you care about, then get it working with the right controls. Our founder, Adil Mansoor, CPA, CA, built the AI strategy for the finance function of a global engineering and technology firm, and now helps deliver AI strategy across its corporate services.',
    includes: [
      'AI opportunity review, ranked by value and risk',
      'Business case with a starting number and a target',
      'Tool selection that fits the software you already use',
      'Workflow setup for reporting, invoicing and forecasting',
      'Data, privacy and approval rules your people can follow',
      'Training, and a review of results after 90 days',
    ],
    idealFor: ['Finance teams that want faster, clearer reporting', 'Professional practices handling confidential data', 'Owners who have tried AI and seen little change'],
    priceHint: 'Quoted per project',
    faqs: [
      { q: 'Why hire a CPA for AI advice?', a: 'Because the hard part is usually deciding what is worth doing, proving that it worked and keeping it under control. That is finance work. A CPA brings a business case, controls and accountability to the choice of tools.' },
      { q: 'Can your fee depend on results?', a: 'For some advisory work, it may be possible to tie part of the fee to a result agreed in writing, where professional rules allow it. We don’t do this for tax returns or compiled financial statements. Those stay on fixed fees.' },
      { q: 'Is our data safe?', a: 'Before any tool is used, we agree what data it can see, where that data is stored and whether it is used for training. Confidential information shouldn’t go into a tool that doesn’t meet the standard we set together.' },
    ],
  },
  {
    slug: 'internal-controls',
    pillar: 'advisory',
    name: 'Internal controls and risk advisory',
    short: 'Find the gaps in your processes before they cost you.',
    metaTitle: 'Internal Controls & Risk Advisory for Small Businesses | Mylo CPA',
    metaDescription: 'Non-assurance internal controls advice for small and mid-sized businesses: cash handling, payroll, payables, fraud risk and system access, with an action plan.',
    intro: 'We look at how money moves through your business, and where errors or fraud could slip through. You get advice on cash, payroll, payables and system access, in a short action plan sized for a small business.',
    includes: [
      'Process walkthroughs and risk mapping',
      'Cash handling and point-of-sale controls',
      'Payables, payroll and approval workflows',
      'Splitting key duties and limiting system access',
      'Common fraud risks, and ways to reduce them',
      'Prioritised, practical recommendations',
    ],
    idealFor: ['Restaurants with cash and tips', 'Clinics with multiple practitioners', 'Owners stepping back from day-to-day operations'],
    priceHint: 'Quoted per project',
    note: 'This is non-assurance advisory work. It does not include an audit opinion, a review report or any assurance conclusion on your controls or financial statements.',
    faqs: [
      { q: 'Is internal controls advice the same as an audit?', a: 'No. It’s consulting work focused on improving your processes. We don’t test controls in order to give an opinion, and nobody should rely on the work as assurance.' },
    ],
  },
  {
    slug: 'transaction-advisory',
    pillar: 'advisory',
    name: 'Transaction and financing support',
    short: 'Support when buying, selling or raising capital.',
    metaTitle: 'Transaction Support, M&A & Financing Advisory | Mylo CPA',
    metaDescription: 'Financial due diligence support, sale preparation and financing packages for owner-managed Canadian businesses and professional practices.',
    intro: 'Buying a practice, selling a business or borrowing to grow is when the numbers matter most. Our founder has led acquisitions and financings in senior corporate roles, and we bring that experience to owner-managed businesses.',
    includes: [
      'Buy-side financial due diligence',
      'Sell-side readiness and normalised earnings',
      'Financial models and lender packages',
      'Debt financing and refinancing support',
      'Financial information for investors',
      'Coordination with your lawyer and lender',
    ],
    note: 'This is non-assurance advisory work. We don’t provide legal advice, sell securities or give fairness opinions.',
    idealFor: ['Professionals buying or selling a practice', 'Owners planning an exit', 'Businesses seeking bank or private financing'],
    priceHint: 'Quoted per project',
    faqs: [
      { q: 'Can you help me buy a clinic or practice?', a: 'Yes. We review the target’s financial statements, tax filings and normalised earnings, flag risks, and help structure the purchase (share or asset) with your lawyer.' },
    ],
  },
];

export const servicesByPillar = (p: Pillar) => services.filter((s) => s.pillar === p);
