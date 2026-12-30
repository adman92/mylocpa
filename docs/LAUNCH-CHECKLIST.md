# Launch checklist

What has to be confirmed before the site opens to the public. The site stays hidden from search engines until `launched` is set to `true` in `src/config/site.ts`.

## 1. Regulatory (owner, CPA Ontario)

- [ ] **Firm name approved.** Then update `name` and `legalName` in `src/config/site.ts`, restore `legalName` in `src/lib/schema.ts`, and check the logo, footer, terms, privacy policy and `llms.txt`.
- [ ] **Firm registered** with CPA Ontario, with professional liability insurance in place. The site makes no claim about registration today.
- [ ] **Business structure.** If it's a professional corporation, CPA Ontario requires "Professional Corporation" in the corporate name.
- [ ] **Compilations.** Confirm whether you may issue CSRS 4200 reports without a Public Accounting Licence, the exact prescribed report wording, and what changes when a third party will rely on the statements.
- [ ] **Outcome-based fees** for advisory work (`ai-advisory` FAQ and the article "What AI should change…").
- [ ] **Comparison wording** on How we work ("What often happens" and "What you get with us").
- [ ] **Employer approval** for outside work, and for describing the current role on the About page.
- [ ] **Clients outside Ontario.** Confirm which provinces and filings you can take on, Quebec in particular.
- [ ] **Incorporation service.** Confirm which steps you may do and which need a lawyer.

## 2. Privacy and AI (owner, then a lawyer)

The privacy policy must keep its draft notice until all of these are answered.

- [ ] Accounting, tax, payroll, storage, email and e-signature providers
- [ ] AI tools and providers, and the plan or contract for each
- [ ] Whether client information is used to train any model (contract term and account setting)
- [ ] Storage locations, and whether anything is processed outside Canada
- [ ] Subprocessors used by those providers
- [ ] How long records are kept, and how they're deleted
- [ ] Security controls: sign-in protection, encryption, device and access rules
- [ ] How clients see or correct their information
- [ ] Privacy contact or privacy officer, by name or role
- [ ] Breach response and who sends notices
- [ ] Whether clients can opt out of AI, and what that changes
- [ ] How documents are exchanged (the site says "a secure method", unnamed)
- [ ] Web3Forms and Cal.com: retention settings and terms

## 3. Pricing scope (owner)

- [ ] Number of bank and card accounts in each plan (shown as "confirmed in your proposal")
- [ ] Fee for more than one entity (shown as "confirmed in your proposal")
- [ ] When going over the transaction limit triggers a new fee
- [ ] Monthly HST filing (shown as quoted)
- [ ] Payroll past 5 employees: the quote tool uses $8 per extra employee, which the pricing page doesn't show
- [ ] The couples discount on personal returns: no amount is published
- [ ] Fractional CFO and transaction services stay on this site. Decide how they sit beside your other brand
- [ ] Meaning of "Priority response" on Scale

## 4. Operating model (owner)

The site says these today. Change them if they aren't true:

- [ ] The founder personally reviews every filing and report, and is each client's contact
- [ ] Clients are told if anyone else helps prepare their file
- [ ] Month-end closing dates are agreed in writing
- [ ] Enquiries get a reply within one business day

## 5. Content to recheck

- [ ] **Massage therapy HST:** update the clinic page and guide if the Budget 2026 exemption becomes law
- [ ] **Full first-year equipment write-off** and the **$10,000 trades travel limit:** update the guides if enacted
- [ ] **March 31, 2027:** the Ontario enhanced HST rebates close to new agreements. Update `hst-rebates-new-homes-ontario` and `first-time-home-buyer-ontario`
- [ ] **Every January:** `src/lib/tax.ts`, the calculator titles, and the yearly figures in the guides (tax brackets, deadlines, RRSP/TFSA/FHSA, self-employed, salary vs. dividends, hiring). Run `npm run check` after
- [ ] Legal review of the terms of use, which are still marked as a draft

## 6. Going live

1. Connect the domain, then update `url` in `src/config/site.ts` and `site` in `astro.config.mjs`.
2. Turn on the email address and set `emailLive` to `true`.
3. Run `npm run build`, then `npm run check`.
4. Set `launched` to `true`. This opens `robots.txt` and removes the noindex tag.
5. Add the site to Google Search Console, submit the sitemap, and ask for indexing of the main pages.
6. Send a test enquiry and a test booking.
