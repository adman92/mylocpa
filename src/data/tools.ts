// Every calculator, in the order shown on the Tools page. `guides` are article ids that explain the topic.
export type Tool = { slug: string; name: string; blurb: string; group: string; guides?: string[] };
export const tools: Tool[] = [
  { slug: 'take-home-pay-calculator', name: 'Take-home pay calculator', blurb: 'What lands in your account after tax, CPP and EI, for 2026 or 2027.', group: 'Pay and personal tax', guides: ['ontario-tax-brackets-2027'] },
  { slug: 'ontario-income-tax-calculator', name: 'Ontario income tax calculator', blurb: 'Federal and Ontario tax, your marginal rate and your after-tax income.', group: 'Pay and personal tax', guides: ['ontario-tax-brackets-2027'] },
  { slug: 'rrsp-tax-savings-calculator', name: 'RRSP and FHSA tax savings calculator', blurb: 'How much tax a contribution could save you.', group: 'Pay and personal tax', guides: ['rrsp-vs-tfsa-vs-fhsa'] },
  { slug: 'land-transfer-tax-calculator', name: 'Land transfer tax calculator', blurb: 'Ontario and Toronto tax on a home, with first-time buyer rebates.', group: 'Home and property', guides: ['land-transfer-tax-ontario-toronto', 'hst-rebates-new-homes-ontario'] },
  { slug: 'capital-gains-tax-calculator', name: 'Capital gains tax calculator', blurb: 'Tax on selling an investment, a cottage or a rental, including recapture.', group: 'Home and property', guides: ['capital-gains-tax-ontario', 'selling-rental-property-tax-ontario'] },
  { slug: 'self-employed-tax-calculator', name: 'Self-employed tax calculator', blurb: 'Income tax and CPP on your profit, and what to set aside each month.', group: 'Self-employed and business owners', guides: ['self-employed-how-much-tax-ontario', 'self-employed-tax-deductions-ontario'] },
  { slug: 'incorporation-calculator', name: 'Should I incorporate? Calculator', blurb: 'Compare a sole proprietor with a corporation, and estimate the tax you could defer.', group: 'Self-employed and business owners', guides: ['how-to-incorporate-ontario', 'prec-real-estate-agents-ontario'] },
  { slug: 'salary-vs-dividend-calculator', name: 'Salary or dividends calculator', blurb: 'What you keep in 2027 if your corporation pays you salary, dividends or a mix.', group: 'Self-employed and business owners', guides: ['salary-vs-dividends-ontario'] },
  { slug: 'hst-calculator', name: 'HST calculator', blurb: 'Add or remove HST or GST for Ontario and every other province.', group: 'Running a business', guides: ['hst-registration-ontario'] },
  { slug: 'employee-cost-calculator', name: 'Employee cost calculator', blurb: 'The full yearly cost of a hire, with the employer’s CPP and EI.', group: 'Running a business', guides: ['hiring-first-employee-ontario'] },
  { slug: 'bookkeeping-quote', name: 'Instant bookkeeping quote', blurb: 'A price range for bookkeeping, payroll and year-end in about 30 seconds.', group: 'Running a business' },
];
export const toolGroups = [...new Set(tools.map((t) => t.group))];
