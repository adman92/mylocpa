// Proposed "starting at" prices in CAD, before HST.
// Based on December 2026 research into published GTA firm pricing.
// Reviewed and kept by the owner, December 2026. The quote tool (src/pages/tools/bookkeeping-quote.astro) must match.

export type Plan = {
  name: string;
  price: string;
  unit?: string;
  blurb: string;
  features: string[];
  featured?: boolean;
};

export const bookkeepingPlans: Plan[] = [
  {
    name: 'Essentials',
    price: '$350',
    unit: '/month',
    blurb: 'For solo professionals and sole proprietors with simple books.',
    features: [
      'Up to ~75 transactions a month',
      'Monthly bank and card reconciliations',
      'Quarterly or annual HST filing',
      'Cloud books in QuickBooks Online or Xero',
      'Quarterly profit and loss review',
    ],
  },
  {
    name: 'Growth',
    price: '$750',
    unit: '/month',
    blurb: 'For incorporated practices and growing small businesses.',
    features: [
      'Up to ~250 transactions a month',
      'Everything in Essentials',
      'Monthly financial statements',
      'Receivables and payables tracking',
      'Monthly check-in call',
    ],
    featured: true,
  },
  {
    name: 'Scale',
    price: '$1,400',
    unit: '/month',
    blurb: 'For clinics, restaurants and multi-location businesses.',
    features: [
      'Higher transaction volumes',
      'Everything in Growth',
      'Payroll for up to 10 employees',
      'Budget vs. actual reporting',
      'Priority response',
    ],
  },
];

export const fixedFees: { service: string; price: string; note: string }[] = [
  { service: 'Personal tax return (T1)', price: 'from $175', note: 'Employment, investment and RRSP income. Couples filing together get a discount.' },
  { service: 'Self-employed or rental return (T1 + T2125/T776)', price: 'from $395', note: 'Real estate agents, contractors and other sole proprietors.' },
  { service: 'HST return (standalone)', price: 'from $150', note: 'Per quarterly or annual filing, including input tax credit review.' },
  { service: 'Corporate tax return (T2)', price: 'from $1,050', note: 'When year-end financial statements are already prepared.' },
  { service: 'Year-end package: financial statements + T2', price: 'from $1,950', note: 'Compiled financial statements, T2, and T4/T5 slips for the owner.' },
  { service: 'Payroll', price: 'from $99/month', note: 'Up to 5 employees, including remittances, T4s and ROEs.' },
  { service: 'Catch-up bookkeeping', price: 'from $450/month of records', note: 'Bringing late books up to date before a filing deadline.' },
  { service: 'Incorporation and setup', price: 'from $950', note: 'Incorporation, CRA accounts, HST registration and a chart of accounts. Government fees are extra.' },
];

export const advisoryPricing: { service: string; price: string; note: string }[] = [
  { service: 'Fractional CFO', price: 'from $2,500/month', note: 'Forecasting, KPIs, banking relationships and a monthly strategy session.' },
  { service: 'Tax planning session', price: 'from $350', note: 'A focused session on salary vs. dividends, incorporation, or a specific decision. Credited toward any engagement.' },
  { service: 'AI for finance and operations', price: 'Quoted per project', note: 'Opportunity review, business case, setup, controls and training.' },
  { service: 'Internal control and risk review', price: 'Quoted per project', note: 'Scoped to your processes, systems and size.' },
  { service: 'Transaction, M&A and financing support', price: 'Quoted per project', note: 'Buy-side and sell-side support, debt and equity raises.' },
];
