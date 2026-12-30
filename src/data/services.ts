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
    description: 'Bookkeeping, payroll, HST and year-end financial statements on modern cloud software, done monthly and on time.',
  },
  advisory: {
    name: 'Advisory',
    tagline: 'A CFO in your corner.',
    description: 'Fractional CFO support, internal control reviews, and transaction and financing support for businesses ready to grow.',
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
    metaDescription: 'CPA-prepared personal tax returns (T1) for employees, families, self-employed professionals, real estate agents and landlords in Ontario. Fixed fees, filed online.',
    intro: 'Mylo CPA prepares and e-files personal income tax returns (T1) for individuals and families across Ontario and Canada. That includes self-employed income (T2125), rental properties (T776), investments and capital gains, with every available deduction and credit reviewed by a CPA.',
    includes: [
      'T1 preparation and e-filing with the CRA',
      'Self-employment (T2125) and rental (T776) schedules',
      'Capital gains, investment income and foreign reporting (T1135)',
      'RRSP, FHSA, childcare, medical and donation optimisation',
      'Couples’ returns prepared together to optimise credits',
      'Reviewing CRA notices of assessment and responding to letters',
    ],
    idealFor: ['Employees with investments', 'Real estate agents and sole proprietors', 'Landlords', 'Newcomers to Canada', 'Families'],
    priceHint: 'from $175',
    faqs: [
      { q: 'When is the personal tax deadline in Canada?', a: 'Most individuals must file and pay by April 30. If you or your spouse are self-employed, the filing deadline is June 15, but any balance owing is still due April 30, so interest starts after that date.' },
      { q: 'What do I need to send you?', a: 'Your T-slips (T4, T5, T3 and others), RRSP and FHSA receipts, and expense records if you are self-employed or own a rental. We send a tailored checklist and secure upload link after you book.' },
      { q: 'Can you file returns for previous years?', a: 'Yes. We regularly file late and prior-year returns, and can help you use the CRA Voluntary Disclosures Program where it applies.' },
    ],
  },
  {
    slug: 'corporate-tax',
    pillar: 'tax',
    name: 'Corporate tax returns',
    short: 'T2 returns for small corporations and professional corporations.',
    metaTitle: 'Corporate Tax (T2) Accountant for Small Businesses in Ontario | Mylo CPA',
    metaDescription: 'T2 corporate tax returns for Ontario small businesses and professional corporations (doctors, lawyers, real estate). Year-end packages with fixed fees.',
    intro: 'Mylo CPA prepares T2 corporate income tax returns for Canadian-controlled private corporations, including professional corporations for physicians, dentists, lawyers and real estate professionals. We make sure you claim the small business deduction, plan owner pay, and file on time.',
    includes: [
      'T2 corporate return with Ontario schedules (CO-1 integrated)',
      'Small business deduction and associated-corporation analysis',
      'Shareholder loan, dividend and salary reporting (T4, T5)',
      'Capital cost allowance (CCA) on vehicles, equipment and leaseholds',
      'Instalment planning so there are no surprises',
      'Coordination with your year-end financial statements',
    ],
    idealFor: ['Professional corporations', 'Holding companies', 'Owner-managed small businesses', 'Restaurants and clinics'],
    priceHint: 'from $1,050',
    faqs: [
      { q: 'When is a T2 corporate return due?', a: 'A T2 must be filed within six months of the corporation’s fiscal year-end. Any balance owing is generally due within two months of year-end, or three months for a Canadian-controlled private corporation that claimed the small business deduction and meets certain conditions.' },
      { q: 'What is the small business tax rate in Ontario?', a: 'For a Canadian-controlled private corporation, the combined federal and Ontario rate on the first $500,000 of active business income is 11.2% (9% federal plus 2.2% Ontario). Ontario cut its rate from 3.2% on July 1, 2026, so a tax year that spans that date uses a blend of the two. Income above that is taxed at the general rate of 26.5%.' },
      { q: 'Do you prepare the financial statements too?', a: 'Yes. Most clients choose our year-end package, which includes the financial statements, the T2, and the owner’s T4 or T5 slips for one fixed fee.' },
    ],
  },
  {
    slug: 'tax-planning',
    pillar: 'tax',
    name: 'Tax planning and advice',
    short: 'Salary vs. dividends, incorporation, and planning ahead of big decisions.',
    metaTitle: 'Tax Planning for Professionals & Business Owners in Ontario | Mylo CPA',
    metaDescription: 'Proactive tax planning from a CPA: whether to incorporate, salary vs. dividends, income splitting rules (TOSI), real estate and year-end planning.',
    intro: 'Tax planning is about decisions you make before year-end, not after. Mylo CPA helps professionals and business owners decide whether to incorporate, how to pay themselves, how to handle real estate and investments, and how to stay on the right side of rules like TOSI.',
    includes: [
      'Should-I-incorporate analysis with real numbers',
      'Owner pay strategy: salary, dividends or a mix',
      'Year-end planning and instalment reviews',
      'Real estate tax: principal residence, rentals and flips',
      'Holding company and investment structure reviews',
      'Support with CRA reviews, audits and objections',
    ],
    idealFor: ['High-income professionals', 'New business owners', 'Real estate investors', 'Families planning ahead'],
    priceHint: 'from $350 per session',
    faqs: [
      { q: 'When does it make sense to incorporate?', a: 'Incorporation usually pays off when your business earns more than you need to live on, because profits left in the corporation are taxed at 11.2% instead of your personal marginal rate. It also adds costs and paperwork, so we model your numbers before you decide.' },
      { q: 'Is salary or dividends better?', a: 'It depends on your income, RRSP and CPP goals, other income and family situation. Salary creates RRSP room and CPP benefits, while dividends can lower payroll costs. Most owners benefit from a deliberate mix that is reviewed each year.' },
    ],
  },

  // ── ACCOUNTING ───────────────────────────────────────
  {
    slug: 'bookkeeping',
    pillar: 'accounting',
    name: 'Bookkeeping',
    short: 'Monthly cloud bookkeeping with reconciliations and clear reports.',
    metaTitle: 'Bookkeeping Services in Toronto & the GTA | Monthly Plans | Mylo CPA',
    metaDescription: 'CPA-led monthly bookkeeping on QuickBooks Online or Xero for small businesses, clinics, restaurants and professionals. Transparent monthly pricing.',
    intro: 'Mylo CPA provides CPA-led monthly bookkeeping on QuickBooks Online or Xero. Your transactions are categorised, your bank and credit cards are reconciled every month, and you get reports you can make decisions with, not just a file for tax time.',
    includes: [
      'Transaction categorisation and receipt matching',
      'Monthly bank, credit card and loan reconciliations',
      'Accounts receivable and payable tracking',
      'Monthly or quarterly financial reports',
      'Software setup, migration and app integrations',
      'Catch-up and clean-up of past periods',
    ],
    idealFor: ['Clinics and medical practices', 'Restaurants', 'Law and real estate practices', 'Any business with 20–500 transactions a month'],
    priceHint: 'from $350/month',
    faqs: [
      { q: 'How much does bookkeeping cost in Toronto?', a: 'Published GTA prices for monthly bookkeeping generally range from about $300 to $2,000 a month depending on transaction volume and complexity. Mylo CPA plans start at $350 a month, and you get a fixed quote before you commit.' },
      { q: 'Which software do you use?', a: 'We work primarily in QuickBooks Online and Xero, connected to your bank feeds, payment processors, and point-of-sale or practice management system.' },
      { q: 'My books are behind. Can you help?', a: 'Yes. We offer catch-up bookkeeping to bring past months up to date, then move you to a monthly plan so it does not happen again.' },
    ],
  },
  {
    slug: 'payroll',
    pillar: 'accounting',
    name: 'Payroll',
    short: 'Pay runs, CRA remittances, T4s and ROEs handled for you.',
    metaTitle: 'Payroll Services for Small Businesses in Ontario | Mylo CPA',
    metaDescription: 'Small business payroll in Ontario: pay runs, source deductions, CRA remittances, T4s, ROEs and WSIB/EHT support. Plans from $99/month.',
    intro: 'Mylo CPA runs payroll for Ontario small businesses: calculating pay and source deductions, remitting to the CRA on time, and filing T4s and Records of Employment. Owner-managers can also get help choosing between salary and dividends.',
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
      { q: 'When are T4 slips due?', a: 'T4 slips must be given to employees and filed with the CRA by the last day of February for the previous calendar year.' },
    ],
  },
  {
    slug: 'financial-statements',
    pillar: 'accounting',
    name: 'Year-end financial statements',
    short: 'Compiled year-end financial statements for your corporation, lender or landlord.',
    metaTitle: 'Year-End Financial Statements & Compilations in Ontario | Mylo CPA',
    metaDescription: 'Year-end compiled financial statements for Ontario corporations, prepared by a CPA, bundled with your T2 corporate tax return.',
    intro: 'Every corporation needs year-end financial statements to file its T2. Mylo CPA prepares compiled year-end financial statements under Canadian standards (CSRS 4200), usually bundled with your corporate tax return. Mylo CPA does not currently provide audit or review engagements.',
    includes: [
      'Year-end adjusting entries and accruals',
      'Balance sheet, income statement and notes',
      'Compilation engagement report (CSRS 4200)',
      'Shareholder loan and dividend reconciliation',
      'Lender and landlord packages',
      'Bundled with the T2 corporate return',
    ],
    idealFor: ['Professional corporations', 'Holding companies', 'Small businesses needing statements for a bank'],
    priceHint: 'from $1,950 with T2',
    faqs: [
      { q: 'What is a compilation engagement (Notice to Reader)?', a: 'A compilation engagement is when a CPA prepares financial statements from information you provide, without auditing or reviewing it. It replaced the older “Notice to Reader” in 2021 under the CSRS 4200 standard, and it is the most common and affordable type of year-end statement for small private corporations.' },
      { q: 'Do you do audits or review engagements?', a: 'Not at this time. If a lender or investor requires audited or reviewed statements, we can coordinate with a licensed public accounting firm.' },
    ],
  },
  {
    slug: 'hst',
    pillar: 'accounting',
    name: 'HST registration and filing',
    short: 'Registration, quarterly and annual HST returns, and input tax credits.',
    metaTitle: 'HST Registration & Filing for Ontario Businesses | Mylo CPA',
    metaDescription: 'GST/HST registration and returns for Ontario businesses, real estate agents and professionals. Maximise input tax credits and never miss a deadline.',
    intro: 'Ontario businesses charge 13% HST once they pass the $30,000 small supplier threshold. Mylo CPA handles registration, prepares and files your HST returns monthly, quarterly or annually, and makes sure you claim every eligible input tax credit.',
    includes: [
      'GST/HST registration with the CRA',
      'Monthly, quarterly or annual returns',
      'Input tax credit (ITC) review',
      'Quick method analysis where it saves money',
      'HST on real estate commissions and new housing rebates',
      'CRA HST review support',
    ],
    idealFor: ['Real estate agents and brokers', 'Consultants and contractors', 'Restaurants and retail'],
    priceHint: 'from $150/return',
    faqs: [
      { q: 'When do I have to register for HST?', a: 'You must register once your taxable revenue exceeds $30,000 in a single calendar quarter or over four consecutive calendar quarters. Many businesses register voluntarily earlier so they can claim input tax credits.' },
      { q: 'Do doctors charge HST?', a: 'Most medical services provided by physicians are exempt from HST, so many physicians do not register. Some services, such as certain cosmetic procedures or medical-legal reports, may be taxable. We review your revenue mix to confirm.' },
    ],
  },

  // ── ADVISORY ─────────────────────────────────────────
  {
    slug: 'fractional-cfo',
    pillar: 'advisory',
    name: 'Fractional CFO',
    short: 'Senior financial leadership, part-time, at a fraction of a full-time hire.',
    metaTitle: 'Fractional CFO Services in Toronto & Canada | Mylo CPA',
    metaDescription: 'Fractional CFO services for growing Canadian businesses: forecasting, cash flow, KPIs, pricing, banking and financing. Monthly retainers from $2,500.',
    intro: 'A fractional CFO gives your business senior financial leadership a few days a month instead of a full-time salary of $200,000 or more. Mylo CPA builds your forecasts and dashboards, manages cash flow and banking relationships, and sits beside you on the decisions that shape your growth.',
    includes: [
      'Cash flow forecasts and 12-month budgets',
      'KPI dashboards and monthly performance reviews',
      'Pricing, margin and unit economics analysis',
      'Bank, lender and investor relationship management',
      'Financing readiness and capital raise preparation',
      'Board and partner reporting',
    ],
    idealFor: ['Businesses with $1M–$20M in revenue', 'Multi-location clinics and restaurants', 'Founders preparing to raise capital or sell'],
    priceHint: 'from $2,500/month',
    faqs: [
      { q: 'How much does a fractional CFO cost in Canada?', a: 'Published Canadian ranges for fractional CFO retainers run from about $2,500 to over $15,000 a month depending on company size and scope. Mylo CPA engagements start at $2,500 a month and are scoped to what you actually need.' },
      { q: 'What is the difference between a bookkeeper, a controller and a CFO?', a: 'A bookkeeper records transactions, a controller makes sure the numbers are accurate and closed each month, and a CFO uses those numbers to plan, forecast, raise money and guide strategy. Mylo can cover all three under one roof.' },
    ],
  },
  {
    slug: 'ai-advisory',
    pillar: 'advisory',
    name: 'AI for finance and operations',
    short: 'Find where AI pays off, put it to work safely, and measure the result.',
    metaTitle: 'AI Consulting for Finance Teams & Small Business in Toronto | Mylo CPA',
    metaDescription: 'CPA-led AI advisory for Canadian businesses: find the right uses, build the business case, set controls and train your team, measured against an agreed result.',
    intro: 'We help you choose where AI will improve a number you care about, then get it working with the right controls. Our team is led by Adil Mansoor, CPA, CA, who built the AI strategy for the finance function of a global engineering and technology firm and now helps deliver AI strategy across its corporate services.',
    includes: [
      'AI opportunity review, ranked by value and risk',
      'Business case with a starting number and a target',
      'Tool selection that fits the software you already use',
      'Workflow setup for reporting, invoicing and forecasting',
      'Data, privacy and approval rules your team can follow',
      'Training, and a review of results after 90 days',
    ],
    idealFor: ['Finance teams that want faster, clearer reporting', 'Professional practices handling confidential data', 'Owners who have tried AI and seen little change'],
    priceHint: 'Quoted per project',
    faqs: [
      { q: 'Why hire a CPA for AI advice?', a: 'Because the hard part is usually deciding what is worth doing, proving that it worked and keeping it under control. That is finance work. A CPA brings a business case, controls and accountability to the choice of tools.' },
      { q: 'Can your fee depend on results?', a: 'For some advisory work, part of the fee can be tied to a result we agree in writing before we start. Professional rules do not allow this for preparing tax returns or compiled financial statements, so those stay on fixed fees.' },
      { q: 'Is our data safe?', a: 'Before any tool is used, we agree what data it can see, where that data is stored and whether it is used for training. Confidential information stays out of any tool that does not meet the standard we set together.' },
    ],
  },
  {
    slug: 'internal-controls',
    pillar: 'advisory',
    name: 'Internal control and risk reviews',
    short: 'Find the gaps in your processes before they cost you.',
    metaTitle: 'Internal Control & Risk Reviews for Small Businesses | Mylo CPA',
    metaDescription: 'Internal control reviews for small and mid-sized businesses: cash handling, payroll, payables, fraud risk and system access, with a practical action plan.',
    intro: 'An internal control review looks at how money moves through your business and where errors or fraud could slip through. Mylo CPA reviews your cash, payroll, payables and system access, then gives you a short, prioritised action plan sized for a small business.',
    includes: [
      'Process walkthroughs and risk mapping',
      'Cash handling and point-of-sale controls',
      'Payables, payroll and approval workflows',
      'Segregation of duties and system access review',
      'Fraud risk assessment',
      'Prioritised, practical recommendations',
    ],
    idealFor: ['Restaurants with cash and tips', 'Clinics with multiple practitioners', 'Owners stepping back from day-to-day operations'],
    priceHint: 'Quoted per project',
    faqs: [
      { q: 'Is an internal control review the same as an audit?', a: 'No. An internal control review is a consulting engagement focused on improving your processes. It does not result in an audit opinion on your financial statements.' },
    ],
  },
  {
    slug: 'transaction-advisory',
    pillar: 'advisory',
    name: 'Transaction and financing support',
    short: 'Support when buying, selling or raising capital.',
    metaTitle: 'Transaction Support, M&A & Financing Advisory | Mylo CPA',
    metaDescription: 'Financial due diligence, quality of earnings support, and debt and equity financing preparation for small and mid-sized Canadian businesses.',
    intro: 'Buying a practice, selling a business or raising capital is when the numbers matter most. Mylo CPA brings hands-on experience in M&A, debt financing and equity raises to help you prepare, negotiate and close with confidence. Larger mandates are delivered through an affiliated advisory practice.',
    includes: [
      'Buy-side financial due diligence',
      'Sell-side readiness and normalised earnings',
      'Financial models and lender packages',
      'Debt financing and refinancing support',
      'Equity raise preparation and investor materials',
      'Commercial real estate transaction insight',
    ],
    idealFor: ['Professionals buying or selling a practice', 'Owners planning an exit', 'Businesses seeking bank or private financing'],
    priceHint: 'Quoted per project',
    faqs: [
      { q: 'Can you help me buy a clinic or practice?', a: 'Yes. We review the target’s financial statements, tax filings and normalised earnings, flag risks, and help structure the purchase (share or asset) with your lawyer.' },
    ],
  },
];

export const servicesByPillar = (p: Pillar) => services.filter((s) => s.pillar === p);
