// 2026 federal and Ontario personal income tax (simplified).
// Rates, surtax and combined marginal rates checked against taxtips.ca (confirmed there to CRA), December 2026.
// Sources: CRA 2026 rates; Ontario 2026 indexation factor 1.019.
// Excludes credits other than the basic personal amount, the Ontario low-income
// tax reduction, CPP/EI, and other adjustments. For estimates only.

export const TAX_YEAR = 2026;

const FED = {
  brackets: [58523, 117045, 181440, 258482],
  rates: [0.14, 0.205, 0.26, 0.29, 0.33],
  bpaMax: 16452,
  bpaMin: 14829,
};

const ON = {
  brackets: [53891, 107785, 150000, 220000],
  rates: [0.0505, 0.0915, 0.1116, 0.1216, 0.1316],
  bpa: 12989,
  surtax: [
    { over: 5818, rate: 0.2 },
    { over: 7446, rate: 0.36 },
  ],
};

export const SMALL_BUSINESS_RATE_ON = 0.112; // 9% federal + 2.2% Ontario (Ontario was 3.2% before July 1, 2026; years spanning that date are prorated), first $500k of active business income
export const GENERAL_RATE_ON = 0.265;
export const SBD_LIMIT = 500000;

function bracketTax(income: number, brackets: number[], rates: number[]) {
  let tax = 0;
  let lower = 0;
  for (let i = 0; i < rates.length; i++) {
    const upper = brackets[i] ?? Infinity;
    if (income > lower) tax += (Math.min(income, upper) - lower) * rates[i];
    lower = upper;
  }
  return tax;
}

function marginal(income: number, brackets: number[], rates: number[]) {
  const i = brackets.findIndex((b) => income <= b);
  return rates[i === -1 ? rates.length - 1 : i];
}

function fedBpa(income: number) {
  const [, , b3, b4] = FED.brackets;
  if (income <= b3) return FED.bpaMax;
  if (income >= b4) return FED.bpaMin;
  return FED.bpaMax - ((income - b3) / (b4 - b3)) * (FED.bpaMax - FED.bpaMin);
}

function ontarioHealthPremium(i: number) {
  if (i <= 20000) return 0;
  if (i <= 36000) return Math.min(300, (i - 20000) * 0.06);
  if (i <= 48000) return Math.min(450, 300 + (i - 36000) * 0.06);
  if (i <= 72000) return Math.min(600, 450 + (i - 48000) * 0.25);
  if (i <= 200000) return Math.min(750, 600 + (i - 72000) * 0.25);
  return Math.min(900, 750 + (i - 200000) * 0.25);
}

export function personalTax(taxable: number) {
  const income = Math.max(0, taxable);
  const fed = Math.max(0, bracketTax(income, FED.brackets, FED.rates) - fedBpa(income) * FED.rates[0]);
  const onBasic = Math.max(0, bracketTax(income, ON.brackets, ON.rates) - ON.bpa * ON.rates[0]);
  const surtax = ON.surtax.reduce((s, t) => s + Math.max(0, onBasic - t.over) * t.rate, 0);
  const ohp = ontarioHealthPremium(income);
  const ontario = onBasic + surtax + ohp;
  const total = fed + ontario;

  // Combined marginal rate including surtax effect
  const onM = marginal(income, ON.brackets, ON.rates);
  const surtaxFactor = 1 + (onBasic > ON.surtax[1].over ? 0.56 : onBasic > ON.surtax[0].over ? 0.2 : 0);
  // The federal basic personal amount shrinks between the third and fourth brackets, which adds a little to the rate there.
  const [, , b3, b4] = FED.brackets;
  const bpaClawback = income > b3 && income <= b4 ? ((FED.bpaMax - FED.bpaMin) / (b4 - b3)) * FED.rates[0] : 0;
  const marginalRate = marginal(income, FED.brackets, FED.rates) + bpaClawback + onM * surtaxFactor;

  return {
    federal: fed,
    ontario,
    healthPremium: ohp,
    total,
    afterTax: income - total,
    averageRate: income ? total / income : 0,
    marginalRate,
  };
}

export function corporateTax(profit: number) {
  const p = Math.max(0, profit);
  return Math.min(p, SBD_LIMIT) * SMALL_BUSINESS_RATE_ON + Math.max(0, p - SBD_LIMIT) * GENERAL_RATE_ON;
}

export const money = (n: number) => n.toLocaleString('en-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 });
export const pct = (n: number) => `${(n * 100).toFixed(2)}%`;
