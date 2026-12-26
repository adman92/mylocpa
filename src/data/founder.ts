import { site } from '../config/site';
const f = site.founder;
export const years = new Date().getFullYear() - f.careerStart;

// Facts only. Keep confidential or in-progress work out of this file.
export const credentials = [
  { k: 'CPA, CA', v: `Chartered Professional Accountant, CPA Ontario, since ${f.since}` },
  { k: 'Big Four', v: 'Five years at Ernst & Young in audit and transaction advisory' },
  { k: '5 acquisitions', v: 'Led from $15M to $135M, from valuation to integration' },
  { k: '$800M', v: 'Regional business supported as Finance Director, Americas' },
];

export const timeline = [
  { when: '2024 to present', role: 'Head of Strategic Finance and Corporate Development', org: 'Global engineering and technology firm', note: 'Serves as CFO of a high-growth software business. Leads acquisitions, spin-outs, venture investments and financing. Built the finance function\'s AI strategy and now helps deliver AI strategy across corporate services.' },
  { when: '2019 to 2024', role: 'Finance Director, Americas Strategy, Analytics and FP&A', org: 'Global engineering and technology firm', note: 'Senior finance partner to regional leadership for an $800M business across the U.S., Canada and Colombia.' },
  { when: '2014 to 2019', role: 'Senior Accountant, then Manager', org: 'Ernst & Young, Toronto', note: 'Audits and SOX programs for public companies; financial due diligence on acquisitions, divestitures and investments.' },
];

export const education = [
  'CPA, CA, Chartered Professional Accountants of Ontario (2016)',
  'FPAC, Certified Corporate FP&A Professional, Association for Financial Professionals (2020)',
  'Graduate Diploma in Professional Accounting, Rotman School of Management (2015)',
  'Bachelor of Commerce, Rotman Commerce, University of Toronto (2014)',
];

export const boards = [
  'Board officer for two technology subsidiaries of a global engineering firm',
  'Board advisor to an early-stage PropTech company, supporting multiple capital raises',
  'Registered real estate agent in Ontario, with commercial transaction experience',
];
