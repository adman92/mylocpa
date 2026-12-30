// An example year for an incorporated client, by month. Shown on the homepage calendar.
export const lanes = [
  { id: 'all', label: 'The whole year', note: 'An example year for one kind of corporation' },
  { id: 'tax', label: 'Tax', note: 'Corporate, personal, HST and payroll filings' },
  { id: 'acc', label: 'Accounting and reporting', note: 'Bookkeeping, payroll, monthly reports and year-end accounts' },
  { id: 'cfo', label: 'Fractional CFO', note: 'Budgets, forecasts, KPIs and lender conversations' },
] as const;
type Cell = [title: string, detail: string];
export const work: { m: number; tax?: [day: number, t: string]; acc: Cell; cfo: Cell }[] = [
  { m: 1, tax: [31, 'HST return'], acc: ['Payroll reset', 'New rates loaded before the first pay run'], cfo: ['Cash forecast', 'Twelve months of cash, by month'] },
  { m: 2, tax: [28, 'T4 and T5 slips'], acc: ['Monthly report', 'January results with a CPA note'], cfo: ['KPI review', 'The few numbers that run your business'] },
  { m: 3, tax: [31, 'Corporate tax payment'], acc: ['Year-end accounts', 'Adjusted and ready for your T2'], cfo: ['Strategy session', 'Margins, pricing and priorities'] },
  { m: 4, tax: [30, 'T1 filing, tax and HST'], acc: ['Quarterly review', 'First quarter against last year'], cfo: ['Forecast update', 'Actuals in, outlook revised'] },
  { m: 5, acc: ['Monthly report', 'April results with a CPA note'], cfo: ['Lender package', 'What your bank needs to see'] },
  { m: 6, tax: [30, 'T2 return filing'], acc: ['Monthly report', 'May results with a CPA note'], cfo: ['Strategy session', 'Hiring, space and equipment'] },
  { m: 7, tax: [31, 'HST return'], acc: ['Quarterly review', 'Half-year results and trends'], cfo: ['Forecast update', 'Actuals in, outlook revised'] },
  { m: 8, acc: ['Monthly report', 'July results with a CPA note'], cfo: ['KPI review', 'What moved, and why'] },
  { m: 9, acc: ['Monthly report', 'August results with a CPA note'], cfo: ['Strategy session', 'Plans for the coming year'] },
  { m: 10, tax: [31, 'HST return'], acc: ['Quarterly review', 'Third quarter against budget'], cfo: ['Forecast update', 'Where the year will land'] },
  { m: 11, acc: ['Monthly report', 'October results with a CPA note'], cfo: ['Budget draft', 'First pass at next year'] },
  { m: 12, tax: [31, 'Year-end'], acc: ['Year-end prep', 'Books tidied before the close'], cfo: ['Budget set', 'Targets agreed for next year'] },
];
