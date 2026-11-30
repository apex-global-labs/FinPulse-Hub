# Country Data Coverage Matrix — Finance Calculators

**Audit date:** 2026-11-30  
**Scope:** All 45 finance calculator IDs in `docs/FINANCE_TOOL_MASTER_REGISTRY.md`  
**Audit branch:** `feat/country-data-auto-manual-fallback-phase-1` (PR #79 candidate)  
**Status:** Source-based first-pass coverage audit; not a tax/legal certification and not an integration-completion claim.

## Status definitions

- **Complete:** The specific capability described by that column is implemented and evidenced for the tool.
- **Partial:** A bounded subset exists, or the user must explicitly choose/confirm context; important country/jurisdiction cases remain unsupported.
- **Missing:** No verified tool-specific country dataset or integration was found in the inspected source.
- **N/A:** The capability is not relevant to that calculator.
- **Manual fallback Complete** means a user-entered value/assumption remains available; it does not mean an automatic data source exists.

## Portfolio summary

| Dimension | Complete | Partial | Missing | N/A |
|---|---:|---:|---:|---:|
| Country → currency/context | 3 | 39 | 0 | 3 |
| Country-specific tax/rate/fee data | 0 | 10 | 34 | 1 |
| Manual fallback | 42 | 2 | 0 | 1 |

The first dimension is intentionally conservative: the global country/currency registry provides a primary-currency suggestion, but for most calculators country and currency remain independent settings and applying a suggestion is an explicit user action. This does not silently convert any numeric input.

## Complete 45-tool matrix

| Stable ID | Calculator | Country → currency/context | Country-specific tax/rate/fee data | Manual fallback | Evidence / gap |
|---|---|---|---|---|---|
| `currency` | Currency Converter | Complete | Partial | Complete | Country suggests source currency; destination currency and reference rate remain user-controlled. Frankfurter reference-rate flow with manual rate fallback. |
| `mortgage` | Mortgage Calculator | Partial | Missing | Complete | Global currency presentation is available; mortgage APR, property tax, insurance and fees remain manual. No country mortgage-rate feed. |
| `loan` | Loan Calculator | Partial | Missing | Complete | Currency display only; lender APR, origination fees and local lending rules remain manual. |
| `emi` | EMI Calculator | Partial | Missing | Complete | Currency display only; interest rate and fees remain user-entered. |
| `compound` | Compound Interest Calculator | Partial | Missing | Complete | Currency presentation only; return/APY, contribution and compounding assumptions remain manual. |
| `percentage` | Percentage Calculator | N/A | N/A | N/A | Dimensionless calculation; no country, currency or local-rate dataset applies. |
| `tip` | Tip Calculator | Partial | Missing | Complete | Global currency display; local tipping conventions or default percentages are not inferred. |
| `car` | Auto / Car Loan Calculator | Partial | Missing | Complete | Currency presentation only; APR, taxes, registration and dealer fees remain manual. |
| `amortization` | Loan Amortization Calculator | Partial | Missing | Complete | Currency presentation only; loan rate, fees and repayment assumptions remain manual. |
| `savings` | Savings Goal Calculator | Partial | Missing | Complete | Currency presentation only; savings rate and deposit assumptions remain manual. |
| `freelance` | Freelance Hourly Rate Calculator | Partial | Missing | Complete | Currency presentation only; local tax, platform fees and market rates remain manual. |
| `margin` | Profit Margin Calculator | Partial | Missing | Complete | Currency presentation only; no country-specific VAT, fees or benchmark margins are inferred. |
| `affordability` | Mortgage Affordability Calculator | Partial | Missing | Complete | Currency presentation only; local mortgage rates, property taxes, insurance and HOA remain manual. |
| `payoff` | Mortgage Payoff & Extra Payment Calculator | Partial | Missing | Complete | Currency presentation only; loan rate and extra-payment assumptions remain manual. |
| `refinance` | Mortgage Refinance Comparison | Partial | Missing | Complete | Currency presentation only; lender rates, closing costs and jurisdiction fees remain manual. |
| `personal-loan` | Personal Loan Calculator | Partial | Missing | Complete | Currency presentation only; APR and lender fees remain manual. |
| `student-loan` | Student Loan Repayment Calculator | Partial | Missing | Complete | Currency presentation only; country-specific repayment plans and statutory thresholds are not modeled. |
| `simple-interest` | Simple Interest Calculator | Partial | Missing | Complete | Currency presentation only; interest rate and term remain user-entered. |
| `retirement` | Retirement Savings Calculator | Partial | Missing | Complete | Currency presentation only; expected returns, inflation and contribution assumptions are manual. Asset scenarios are not country tax rules. |
| `401k` | 401k Contribution Calculator | N/A | Partial | Complete | Explicit US-specific account model; USD-denominated. IRS limits/eligibility are not enforced by the calculator; contribution and match assumptions remain user-entered. |
| `ira` | Roth vs Traditional IRA Comparison | N/A | Partial | Complete | Explicit US-specific account model; USD-denominated. Eligibility and contribution-limit enforcement are outside the current model; assumptions remain user-entered. |
| `inflation` | Inflation Calculator | Partial | Partial | Complete | Existing country-tagged 2026 IMF estimate presets for BD, US, CA and GB plus custom/manual rate; macroeconomic projections, not personal inflation. |
| `cd` | CD Calculator | Partial | Missing | Complete | Country-specific product terminology may vary; APY, term and bank conditions remain manual. |
| `apy` | APY Calculator | Partial | Missing | Complete | Currency presentation only; APY and compounding assumptions remain manual. |
| `tax` | Tax Calculator | Partial | Missing | Complete | Uses a user-entered estimated tax rate; no statutory country rate is inferred. |
| `income-tax` | Income Tax Calculator | Partial | Partial | Partial | Country filters existing profiles for US, UK, Canada and Bangladesh; user must choose filing status/region/taxpayer category. Unsupported jurisdictions need manual/other-profile handling; tax audit has material scope limitations. |
| `sales-tax` | Sales Tax Calculator | Partial | Partial | Complete | BD/GB and Canadian province/territory starting presets; US requires local manual rate. Place-of-supply, product taxability and exemptions remain user responsibility. |
| `vat-gst` | VAT / GST Calculator | Partial | Partial | Complete | BD/GB and Canadian province/territory starting presets; unsupported countries require custom rate. Product/service treatment and place-of-supply are not inferred. |
| `tax-refund` | Tax Refund Estimator | Partial | Missing | Complete | No verified country-specific refund rules/profile integration evidenced in the pilot; keep withholding, deductions and estimated liability manual. |
| `salary` | Salary Take-Home Calculator | Partial | Partial | Partial | Existing supported tax profiles are available, but full residency, credits, deductions and local payroll coverage are incomplete; user-selected profile remains essential. |
| `paycheck` | Paycheck Calculator | Partial | Missing | Complete | Country context can identify a profile family in the shared runtime, but no verified country-specific withholding pilot is wired here; withholding and deductions remain manual. |
| `payroll` | Payroll Calculator | Partial | Missing | Complete | No verified country-specific payroll rules/automatic withholding integration across supported countries; employer costs and deductions remain manual. |
| `overtime` | Overtime Pay Calculator | Partial | Missing | Complete | Currency presentation only; overtime law, eligibility, multipliers and jurisdiction rules are not auto-applied. |
| `discount` | Discount Calculator | Partial | Missing | Complete | Currency presentation only; tax inclusion and local pricing rules remain manual. |
| `exchange-fees` | Exchange Fee & Markup Calculator | Complete | Partial | Complete | Country suggests source currency; Frankfurter reference rate where supported and manual rate fallback. Provider charges/markup remain user-entered. |
| `transfer-compare` | International Money Transfer Cost Calculator | Complete | Partial | Complete | Country suggests source currency; destination, fees and markup remain explicit; Frankfurter reference rate/manual override, not a live transfer quote. |
| `freelance-project` | Freelance Project Pricing Calculator | Partial | Missing | Complete | Currency presentation only; local tax, platform fee and market pricing assumptions remain manual. |
| `freelancer-net-income` | Freelancer Net Income After Costs Calculator | Partial | Missing | Complete | Currency presentation only; tax, platform fees and statutory contributions remain manual. |
| `markup` | Markup Calculator | Partial | Missing | Complete | Currency presentation only; tax and jurisdiction-specific price rules remain manual. |
| `break-even` | Break-even Calculator | Partial | Missing | Complete | Currency presentation only; tax, fee and local cost assumptions remain manual. |
| `business-roi` | Business ROI Calculator | Partial | Missing | Complete | Currency presentation only; local tax, financing and regulatory assumptions remain manual. |
| `cash-flow` | Cash Flow Projection Calculator | Partial | Missing | Complete | Currency presentation only; rates, fees, tax and forecast assumptions remain manual. |
| `rental-yield` | Rental Yield Calculator | Partial | Missing | Complete | Currency presentation only; local rental tax, property tax, insurance and legal costs remain manual. |
| `emergency-fund` | Emergency Fund Calculator | Partial | Missing | Complete | Currency presentation only; local expense benchmarks and deposit-return assumptions remain manual. |
| `net-worth` | Net Worth Calculator | Partial | Missing | Complete | Currency presentation only; asset valuations, FX conversion and jurisdictional tax treatment are not automated. |

## Verified shared components and boundaries

1. `global-context.js` contains the 249-entry country/territory snapshot, primary/multi-currency mappings, currency preference, locale and independent financial-jurisdiction preference. Country selection does not silently change currency; “Use suggested currency” is explicit.
2. `country-data-runtime.js` supplies the existing country resolution, tax-profile lookup, manual override, reset, persistence and stale-response protection helpers. It is a shared runtime, not a second country registry.
3. Country-specific tax profile families in the runtime are US (4 federal filing profiles), UK (2 profiles), Canada (13 province/territory profiles) and Bangladesh (4 taxpayer-category profiles). The profile choice is not auto-selected.
4. The country pilot integrations evidenced in PR #79 cover Currency Converter, Income Tax, VAT/GST, Sales Tax, Exchange Fee & Markup, Transfer Compare and the separate Business/Working Days holiday calendar.
5. Existing VAT/GST and Sales Tax presets cover BD, GB and Canadian provinces/territories. The US zero entry is a local-rate-required placeholder, not a general zero tax rate.
6. Inflation presets are four country-tagged 2026 IMF estimates (BD, US, CA, GB) plus custom input. They are macroeconomic projections, not individual cost-of-living values.
7. Frankfurter remains an explicit reference-rate path for currency conversion/transfer-related tools. It is not a live provider quote and must not be used to rewrite ordinary calculator inputs.
8. The Finance currency display preference formats monetary tools but does not convert entered values. The 401(k) and IRA models remain explicitly USD/US-specific.

## Important limitations / blockers

- Country-to-currency is not yet an automatic per-calculator binding across all 45 tools; global settings and explicit currency application are separate from calculator inputs.
- The 2026 tax profile catalogue is not worldwide tax coverage. The tax-jurisdiction audit documents material limitations, including Canadian basic personal amount credits, incomplete US state source validation and Bangladesh special cases.
- Income Tax pilot filters profiles but requires the user to choose the correct filing status/region/taxpayer category; location is not proof of tax residency.
- Salary Take-Home retains profile-based tax outputs but is not a complete payroll/tax-return engine.
- Paycheck, Payroll, Tax Refund and general Tax Calculator must not be treated as having verified automatic country rules on the evidence reviewed.
- Sales Tax/VAT/GST presets are starting points only. Product/service treatment, place of supply, exemptions and date can change actual liability.
- Most interest, return, mortgage, lending, tariff, insurance, property and business fee assumptions remain manual. No country rate feed was verified for these tools.
- Business/Working Days holiday calendar coverage is a separate Date & Time workstream, not part of the 45 Finance IDs. It must be audited separately for country/provider coverage and source freshness.

## Recommended next implementation order (no duplicate engine)

1. **Pilot 1 — Country → Currency confirmation on the highest-impact manual-first tool group.** Reuse the global context suggestion and existing currency preference; never relabel or convert existing values without explicit user action.
2. **Pilot 2 — Paycheck/Payroll country coverage decision.** First define whether the calculators will remain manual assumption tools or consume supported tax profiles; do not add withholding rules until official country/year/source coverage is verified.
3. **Pilot 3 — Tax Refund profile parity.** Audit existing inputs and profile engine before adding any country selector; reuse existing tax profile engine only if the calculation model supports it.
4. Keep country rate feeds for lending, savings, mortgage and fees out of scope until named official sources, effective dates, licensing, freshness and failure fallback are validated.

## Source files inspected

- `docs/FINANCE_TOOL_MASTER_REGISTRY.md`
- `docs/FINANCIAL_INPUT_GLOBALIZATION_AUDIT.md`
- `docs/FINANCIAL_INPUT_GLOBALIZATION_PHASE_2A_2C.md`
- `docs/TAX_JURISDICTION_AUDIT_2026-11-22.md`
- `docs/GLOBAL_RUNTIME_PHASE_1_AUDIT.md`
- `global-context.js`
- `country-data-runtime.js`
- `app.js`, `smart-ui.js`, `tax-data.js`, `tax-engine.js`
- PR #79 browser tests for Currency, Income Tax, VAT/GST, Sales Tax, Exchange Fees, Transfer Compare and Holiday Calendar.

**Release boundary:** This is documentation-only. No calculation formula, runtime, calculator input, registry ID, route, sitemap, deployment or production branch is changed. PR #79 remains Draft; no merge or deployment is authorized.
