// The filing year by client type, printed on the folded sheet on the homepage.
// Standard CRA due dates. When a date falls on a weekend or holiday it moves to the next business day.
export type Who = 'individual' | 'self' | 'corp';
export const who: { id: Who; label: string; next: string }[] = [
  { id: 'corp', label: 'Corporation', next: 'a corporation' },
  { id: 'self', label: 'Self-employed', next: 'the self-employed' },
  { id: 'individual', label: 'Individual', next: 'individuals' },
];
export const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
type Item = { m: number; d: number; t: string; fixed?: true }; // fixed: does not move off a weekend
export const year: Record<Who, Item[]> = {
  // Assumes a December 31 year-end and quarterly HST
  corp: [
    { m: 1, d: 31, t: 'HST return, Q4' },
    { m: 2, d: 28, t: 'T4 and T5 slips' },
    { m: 3, d: 31, t: 'Corporate tax balance' },
    { m: 4, d: 30, t: 'HST return, Q1' },
    { m: 6, d: 30, t: 'T2 corporate return' },
    { m: 7, d: 31, t: 'HST return, Q2' },
    { m: 10, d: 31, t: 'HST return, Q3' },
    { m: 12, d: 31, t: 'Year-end', fixed: true },
  ],
  self: [
    { m: 3, d: 1, t: 'RRSP deadline' },
    { m: 3, d: 15, t: 'Instalment' },
    { m: 4, d: 30, t: 'Tax and HST payment' },
    { m: 6, d: 15, t: 'T1 and HST returns' },
    { m: 9, d: 15, t: 'Instalment' },
    { m: 12, d: 15, t: 'Instalment' },
  ],
  individual: [
    { m: 3, d: 1, t: 'RRSP deadline' },
    { m: 4, d: 30, t: 'T1 return and payment' },
  ],
};
