// Sample client views for /how-we-work. Every figure is made up. Each view must add up:
// revenue lines = revenue, expense lines = expenses, revenue - expenses = net.
export interface View {
  id: string; tab: string; business: string;
  net: number; cash: number;
  revenueTitle: string; revenue: [string, number][];
  expenses: [string, number][];
  watch: { label: string; value: string; note: string };
  items: { what: string; amount: string; date: string; ask: string; suggested: string; other: string }[];
  note: string;
  ask: { q: string; a: string; from: string };
}
export const views: View[] = [
  {
    id: 'clinic', tab: 'Clinic', business: 'Example Clinic', net: 22250, cash: 48310,
    revenueTitle: 'Revenue by service',
    revenue: [['Physiotherapy', 41300], ['Massage therapy', 24700], ['Chiropractic', 18200]],
    expenses: [['Payroll and contractors', 43900], ['Rent', 9400], ['Supplies and software', 8650]],
    watch: { label: 'Payroll and contractors', value: '52.1%', note: 'of revenue this month' },
    items: [
      { what: 'Warehouse store', amount: '$312.40', date: 'Dec 14', ask: 'What was this for?', suggested: 'Clinic supplies', other: 'Personal' },
      { what: 'E-transfer received', amount: '$1,850.00', date: 'Dec 11', ask: 'Who paid this?', suggested: 'Patient payment', other: 'My own money' },
      { what: 'Equipment supplier', amount: '$2,975.00', date: 'Dec 9', ask: 'Repair or new equipment?', suggested: 'New equipment', other: 'Repair' },
    ],
    note: 'Payroll and contractors are now over half of revenue. Let\'s check hours against bookings before you hire again.',
    ask: { q: 'Why was November better than October?', a: 'Net income rose by $4,050, from $18,200 to $22,250. Revenue grew by $5,300, mostly from massage therapy, while expenses rose by $1,250.', from: 'October and November income statements' },
  },
  {
    id: 'restaurant', tab: 'Restaurant', business: 'Example Restaurant', net: 11800, cash: 36420,
    revenueTitle: 'Sales by channel',
    revenue: [['Dine-in', 71400], ['Takeout and delivery', 24900], ['Catering', 9700]],
    expenses: [['Food and drink', 33900], ['Payroll', 36200], ['Rent and other', 24100]],
    watch: { label: 'Food and drink cost', value: '32.0%', note: 'of sales this month' },
    items: [
      { what: 'Cash withdrawal', amount: '$600.00', date: 'Dec 15', ask: 'What was this for?', suggested: 'Till float', other: 'Personal' },
      { what: 'Produce supplier', amount: '$1,284.55', date: 'Dec 12', ask: 'We are missing the receipt.', suggested: 'I will send it', other: 'No receipt' },
      { what: 'Event deposit', amount: '$2,500.00', date: 'Dec 10', ask: 'When is the event?', suggested: 'January', other: 'December' },
    ],
    note: 'One produce supplier raised prices in November. Worth getting a second quote before the new year.',
    ask: { q: 'What pushed food cost up?', a: 'Food and drink cost was 32.0% of sales in November, or $33,900. Bills from one produce supplier rose by $1,700 from October, more than any other supplier.', from: 'supplier bills and November sales' },
  },
  {
    id: 'agent', tab: 'Real estate agent', business: 'Example Agent', net: 20300, cash: 57900,
    revenueTitle: 'Commission by type',
    revenue: [['Sales', 24500], ['Leases', 3200], ['Referrals', 2300]],
    expenses: [['Marketing', 4150], ['Brokerage fees', 3600], ['Vehicle and other', 1950]],
    watch: { label: 'HST set aside', value: '$3,290', note: 'for your next return' },
    items: [
      { what: 'Restaurant', amount: '$148.20', date: 'Dec 13', ask: 'Was this a client meal?', suggested: 'Client meal', other: 'Personal' },
      { what: 'Gas station', amount: '$82.10', date: 'Dec 12', ask: 'Which vehicle?', suggested: 'Work vehicle', other: 'Personal' },
      { what: 'Photographer', amount: '$395.00', date: 'Dec 8', ask: 'Which listing was this for?', suggested: 'A current listing', other: 'General marketing' },
    ],
    note: 'A strong month. Let\'s compare staying as you are with a PREC before your next few closings.',
    ask: { q: 'How much HST have I set aside?', a: '$3,290 for November. You collected $3,900 on commissions and paid $610 on expenses.', from: 'November HST summary' },
  },
];
for (const v of views) {
  const sum = (r: [string, number][]) => r.reduce((t, [, n]) => t + n, 0);
  if (sum(v.revenue) - sum(v.expenses) !== v.net) throw new Error(`Sample view does not add up: ${v.id}`);
}
