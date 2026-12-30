// Federal and Ontario personal income tax for 2026 and 2027 (simplified, for estimates only).
// Checked December 30, 2026 against the CRA's T4127 payroll formulas (122nd to 124th editions) and the combined
// marginal rate tables at taxtips.ca/taxrates/on.htm. scripts/check.mjs repeats that comparison.
// Update every year: brackets, basic amounts, surtax, CPP, EI and the dividend tax credit.

export type Year = 2026 | 2027;
export const TAX_YEAR: Year = 2026;

type Rules = {
  fed: { brackets: number[]; rates: number[]; bpaMax: number; bpaMin: number; employment: number };
  on: { brackets: number[]; rates: number[]; bpa: number; surtax: { over: number; rate: number }[]; reduction: number };
  neDividend: { fed: number; on: number }; // non-eligible dividend tax credits, as a share of the grossed-up dividend
  cpp: { exemption: number; ympe: number; yampe: number; base: number; first: number; second: number };
  ei: { max: number; rate: number };
};
const FED_RATES = [0.14, 0.205, 0.26, 0.29, 0.33];
const ON_RATES = [0.0505, 0.0915, 0.1116, 0.1216, 0.1316];

export const RULES: Record<Year, Rules> = {
  2026: {
    fed: { brackets: [58523, 117045, 181440, 258482], rates: FED_RATES, bpaMax: 16452, bpaMin: 14829, employment: 1501 },
    on: { brackets: [53891, 107785, 150000, 220000], rates: ON_RATES, bpa: 12989, surtax: [{ over: 5818, rate: 0.2 }, { over: 7446, rate: 0.36 }], reduction: 300 },
    neDividend: { fed: 0.090301, on: 0.029863 },
    cpp: { exemption: 3500, ympe: 74600, yampe: 85000, base: 0.0495, first: 0.01, second: 0.04 },
    ei: { max: 68900, rate: 0.0163 },
  },
  2027: {
    fed: { brackets: [60044, 120088, 186157, 265203], rates: FED_RATES, bpaMax: 16879, bpaMin: 15214, employment: 1540 },
    on: { brackets: [55023, 110049, 150000, 220000], rates: ON_RATES, bpa: 13261, surtax: [{ over: 5940, rate: 0.2 }, { over: 7603, rate: 0.36 }], reduction: 306 },
    neDividend: { fed: 0.090301, on: 0.019863 },
    cpp: { exemption: 3500, ympe: 76700, yampe: 87400, base: 0.0475, first: 0.01, second: 0.04 },
    ei: { max: 70800, rate: 0.0164 },
  },
};
const NE_GROSS_UP = 1.15;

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

function fedBpa(income: number, f: Rules['fed']) {
  const [, , b3, b4] = f.brackets;
  if (income <= b3) return f.bpaMax;
  if (income >= b4) return f.bpaMin;
  return f.bpaMax - ((income - b3) / (b4 - b3)) * (f.bpaMax - f.bpaMin);
}

function ontarioHealthPremium(i: number) {
  if (i <= 20000) return 0;
  if (i <= 36000) return Math.min(300, (i - 20000) * 0.06);
  if (i <= 48000) return Math.min(450, 300 + (i - 36000) * 0.06);
  if (i <= 72000) return Math.min(600, 450 + (i - 48000) * 0.25);
  if (i <= 200000) return Math.min(750, 600 + (i - 72000) * 0.25);
  return Math.min(900, 750 + (i - 200000) * 0.25);
}

type Extra = {
  dividends?: number; // non-eligible dividends actually received, before the gross-up
  fedCredits?: number; // amounts that earn the lowest-rate credit, such as CPP and EI
  onCredits?: number;
};

// `taxable` is ordinary taxable income. Dividends are added separately in `extra`.
export function personalTax(taxable: number, year: Year = TAX_YEAR, extra: Extra = {}) {
  const { fed: F, on: O, neDividend } = RULES[year];
  const dividends = Math.max(0, extra.dividends ?? 0);
  const grossed = dividends * NE_GROSS_UP;
  const cash = Math.max(0, taxable) + dividends;
  const income = Math.max(0, taxable) + grossed;

  const fed = Math.max(0, bracketTax(income, F.brackets, F.rates) - (fedBpa(income, F) + (extra.fedCredits ?? 0)) * F.rates[0] - grossed * neDividend.fed);
  const onBasic = Math.max(0, bracketTax(income, O.brackets, O.rates) - (O.bpa + (extra.onCredits ?? 0)) * O.rates[0]);
  const surtax = O.surtax.reduce((s, t) => s + Math.max(0, onBasic - t.over) * t.rate, 0);
  const beforeReduction = Math.max(0, onBasic + surtax - grossed * neDividend.on);
  // Ontario tax reduction: twice the basic amount, less the tax itself.
  const onTax = Math.max(0, beforeReduction - Math.max(0, 2 * O.reduction - beforeReduction));
  const ohp = ontarioHealthPremium(income);
  const ontario = onTax + ohp;
  const total = fed + ontario;

  // Combined marginal rate on ordinary income, including surtax
  const onM = marginal(income, O.brackets, O.rates);
  const surtaxFactor = 1 + (onBasic > O.surtax[1].over ? 0.56 : onBasic > O.surtax[0].over ? 0.2 : 0);
  // The federal basic personal amount shrinks between the third and fourth brackets, which adds a little to the rate there.
  const [, , b3, b4] = F.brackets;
  const bpaClawback = income > b3 && income <= b4 ? ((F.bpaMax - F.bpaMin) / (b4 - b3)) * F.rates[0] : 0;
  const marginalRate = marginal(income, F.brackets, F.rates) + bpaClawback + onM * surtaxFactor;

  return { federal: fed, ontario, healthPremium: ohp, total, afterTax: cash - total, averageRate: cash ? total / cash : 0, marginalRate };
}

// One side of CPP (the employee's or the employer's), split the way the tax return treats it.
export function cpp(earnings: number, year: Year) {
  const c = RULES[year].cpp;
  const main = Math.max(0, Math.min(earnings, c.ympe) - c.exemption);
  const base = main * c.base;
  const first = main * c.first;
  const second = Math.max(0, Math.min(earnings, c.yampe) - c.ympe) * c.second;
  return { base, enhanced: first + second, total: base + first + second };
}
export const eiPremium = (earnings: number, year: Year) => Math.min(Math.max(0, earnings), RULES[year].ei.max) * RULES[year].ei.rate;

// Salary to take-home pay. `ei` is false for owners who control more than 40% of the voting shares.
export function takeHome(salary: number, year: Year, { rrsp = 0, ei = true, dividends = 0 } = {}) {
  const pay = Math.max(0, salary);
  const c = cpp(pay, year);
  const e = ei ? eiPremium(pay, year) : 0;
  const taxable = Math.max(0, pay - c.enhanced - rrsp);
  const t = personalTax(taxable, year, { dividends, fedCredits: c.base + e + Math.min(pay, RULES[year].fed.employment), onCredits: c.base + e });
  return { tax: t, cpp: c.total, ei: e, net: pay + dividends - c.total - e - t.total, marginalRate: t.marginalRate };
}

// Sole proprietor: income tax plus both halves of CPP. No EI unless they opt in.
export function selfEmployed(profit: number, year: Year, other = 0) {
  const p = Math.max(0, profit);
  const c = cpp(p, year);
  const taxable = Math.max(0, p + Math.max(0, other) - c.total - c.enhanced);
  const t = personalTax(taxable, year, { fedCredits: c.base, onCredits: c.base });
  return { tax: t, cpp: c.total * 2, total: t.total + c.total * 2, marginalRate: t.marginalRate };
}

// Pay out a year's profit from an eligible small corporation as `salary`, with the rest as non-eligible dividends.
export function ownerPay(profit: number, salary: number, year: Year) {
  const p = Math.max(0, profit);
  let s = Math.min(Math.max(0, salary), p);
  // The employer's share of CPP also has to come out of the profit.
  for (let i = 0; i < 40 && s + cpp(s, year).total > p + 0.005; i++) s = Math.max(0, p - cpp(s, year).total);
  const employerCpp = cpp(s, year).total;
  const left = Math.max(0, p - s - employerCpp);
  const corpTax = corporateTax(left);
  const dividends = left - corpTax;
  const h = takeHome(s, year, { ei: false, dividends });
  return { salary: s, dividends, corpTax, cpp: employerCpp + h.cpp, personalTax: h.tax.total, net: h.net, rrspRoom: s * 0.18 };
}

// Land transfer tax. Ontario rates since 2017; Toronto's rates above $3 million since April 1, 2026.
const ON_LTT = { limits: [55000, 250000, 400000, 2000000], rates: [0.005, 0.01, 0.015, 0.02, 0.025] };
const TO_LTT = { limits: [55000, 250000, 400000, 2000000, 3000000, 4000000, 5000000, 10000000, 20000000], rates: [0.005, 0.01, 0.015, 0.02, 0.025, 0.044, 0.0545, 0.065, 0.0755, 0.086] };
export function landTransferTax(price: number, { toronto = false, firstTime = false, house = true } = {}) {
  const calc = (t: typeof ON_LTT) => {
    const n = house ? t.limits.length : 3; // the higher rates only apply to one or two single family residences
    return bracketTax(Math.max(0, price), t.limits.slice(0, n), t.rates.slice(0, n + 1));
  };
  const ontario = calc(ON_LTT);
  const city = toronto ? calc(TO_LTT) : 0;
  const ontarioRebate = firstTime && house ? Math.min(4000, ontario) : 0;
  const cityRebate = firstTime && house ? Math.min(4475, city) : 0;
  return { ontario, city, rebate: ontarioRebate + cityRebate, total: ontario + city - ontarioRebate - cityRebate };
}

// Sale of a rental property with land and one building, both sold in the same year at arm's length.
// Income Tax Act 13(1) recapture, 20(16) terminal loss, 13(21.1)(a) land and building, 39(1)(b) no capital loss on a building.
// Follows CRA "Calculation A" (Guide T4036). Assumes the building is alone in its class and the price is fair market value.
type RentalSale = { price: number; landPrice: number; cost: number; landCost: number; cca: number; selling: number };
export function rentalSale(r: RentalSale) {
  const price = Math.max(0, r.price), cost = Math.max(0, r.cost);
  const landPrice = Math.min(Math.max(0, r.landPrice), price), landCost = Math.min(Math.max(0, r.landCost), cost);
  const buildingPrice = price - landPrice, buildingCost = cost - landCost;
  const ucc = buildingCost - Math.min(Math.max(0, r.cca), buildingCost);
  // If the building sells below its undepreciated cost, a gain on the land is moved to the building first.
  const proceeds = buildingPrice < ucc ? Math.min(price - Math.min(landPrice, landCost), Math.max(buildingPrice, ucc)) : buildingPrice;
  const buildingShare = price ? buildingPrice / price : 0; // selling costs follow the original split
  const net = proceeds - r.selling * buildingShare;
  const recapture = Math.max(0, Math.min(net, buildingCost) - ucc);
  const terminalLoss = Math.max(0, ucc - net);
  const buildingGain = Math.max(0, net - buildingCost);
  const landGain = price - proceeds - r.selling * (1 - buildingShare) - landCost;
  const capitalGain = buildingGain + landGain;
  return { ucc, moved: proceeds - buildingPrice, recapture, terminalLoss, buildingGain, landGain, capitalGain, income: Math.max(0, capitalGain) / 2 + recapture - terminalLoss };
}

export function employerCost(pay: number, year: Year, { vacation = 0, wsib = 0, eht = 0, benefits = 0 } = {}) {
  const wages = Math.max(0, pay);
  const vac = wages * vacation;
  const gross = wages + vac;
  const c = cpp(gross, year).total;
  const e = eiPremium(gross, year) * 1.4;
  const other = gross * (wsib + eht);
  return { vacation: vac, cpp: c, ei: e, other, benefits, total: gross + c + e + other + benefits };
}

export function corporateTax(profit: number) {
  const p = Math.max(0, profit);
  return Math.min(p, SBD_LIMIT) * SMALL_BUSINESS_RATE_ON + Math.max(0, p - SBD_LIMIT) * GENERAL_RATE_ON;
}

export const money = (n: number) => n.toLocaleString('en-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 });
export const pct = (n: number) => `${(n * 100).toFixed(2)}%`;
