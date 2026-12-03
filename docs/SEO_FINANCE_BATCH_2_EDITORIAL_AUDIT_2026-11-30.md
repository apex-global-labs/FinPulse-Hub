# FinPulse Hub — Finance Batch 2 Editorial Audit (Tool IDs 021–040)

- Audit date: 2026-11-30
- PR #80: `feat/seo-organic-growth-phase-1` — Open, Draft-only, Unmerged
- Batch 1 technical QA was finalized before this batch began: Finance CI #46474278437 PASS; Lighthouse/CLS #46474278345 PASS.
- Source files reviewed: `app.js` SEO content records and `finance-core.js` calculation implementations.
- Editorial correction commits: `f230d40c2f35916feb00de589a1fe65959db6a9e`, `bceafd64cd656f206fe2d14cf4f5d49f52569c1e`.
- Status: first-pass editorial review and copy corrections complete; post-edit technical revalidation pending.

## Scope

| ID | Stable ID | Tool |
|---:|---|---|
| 021 | `ira` | Roth vs Traditional IRA Comparison |
| 022 | `inflation` | Inflation Calculator |
| 023 | `cd` | CD Calculator |
| 024 | `apy` | APY Calculator |
| 025 | `tax` | Tax Calculator |
| 026 | `income-tax` | Income Tax Calculator |
| 027 | `sales-tax` | Sales Tax Calculator |
| 028 | `vat-gst` | VAT / GST Calculator |
| 029 | `tax-refund` | Tax Refund Estimator |
| 030 | `salary` | Salary Take-Home Calculator |
| 031 | `paycheck` | Paycheck Calculator |
| 032 | `payroll` | Payroll Calculator |
| 033 | `overtime` | Overtime Pay Calculator |
| 034 | `discount` | Discount Calculator |
| 035 | `exchange-fees` | Exchange Fee & Markup Calculator |
| 036 | `transfer-compare` | International Money Transfer Cost Calculator |
| 037 | `freelance-project` | Freelance Project Pricing Calculator |
| 038 | `freelancer-net-income` | Freelancer Net Income After Costs Calculator |
| 039 | `markup` | Markup Calculator |
| 040 | `break-even` | Break-even Calculator |

## Editorial review

- Reviewed tool-specific title, description, intro, formula/method, worked example, assumptions, exclusions and four FAQ records for each tool.
- All 20 titles are unique. Meta descriptions range from 102 to 138 characters.
- The batch covers distinct intents: retirement-account comparison, inflation purchasing power, deposit maturity/APY, flat and progressive tax estimates, sales tax/VAT, tax refund arithmetic, salary and paycheck planning, employer payroll cost, overtime pay, checkout discounts, foreign-exchange fees, transfer-provider comparison, freelance pricing/net income, markup and break-even volume.
- Actual search volume, competition and CTR have not been validated; this requires keyword/Search Console data.
- Scope/limitations are clearly stated for tax estimates, tax profile assumptions, deposit products, transfers, payroll, freelance pricing and business estimates. Outputs are estimates, not official tax determinations, provider quotes or guaranteed returns.

## Source-aligned formula corrections

The existing calculation engine already applied percentage-to-decimal conversions. The editorial text was clarified so readers can see those conversions explicitly:

1. IRA: annual return (%) ÷ 1,200 for monthly growth; current and future tax rates (%) ÷ 100.
2. Inflation: annual inflation rate (%) ÷ 100.
3. APY: nominal annual rate (%) ÷ 100 ÷ compounding periods.
4. Progressive income tax: each bracket rate (%) ÷ 100.
5. Sales tax: discount and tax rates (%) ÷ 100, including tax-inclusive input handling.
6. VAT/GST: entered rate (%) ÷ 100 in add and remove modes.
7. Paycheck: withholding and retirement rates (%) ÷ 100.
8. Payroll: employer tax rate (%) ÷ 100.
9. Discount: first discount, coupon and tax rates (%) ÷ 100.
10. Exchange fees and transfer comparison: fee and exchange-rate markup percentages (%) ÷ 100.
11. Freelance project pricing: contingency and target gross margin (%) ÷ 100.
12. Freelancer net income: tax-reserve rate (%) ÷ 100.

FAQ formula answers were kept in sync with the corresponding formula text. No calculation engine, formula implementation, route, stable ID or input contract was changed.

## Representative example checks

- Inflation: 1,000 at 3% for 10 years ≈ 1,343.92.
- CD: 10,000 at 4.5% APY for 12 months ≈ 10,450.
- APY: 4.25% nominal compounded monthly yields an effective APY slightly above 4.25%.
- Tax: 50,000 × 20% = 10,000 gross tax; 1,000 credits gives 9,000 modeled tax.
- Sales tax: 120 less 10% = 108; 8.25% tax = 8.91; total 116.91.
- VAT: 1,000 plus 15% = 1,150; extracting 15% from 1,150 yields a 1,000 base and 150 tax.
- Paycheck: 30/hour × 80 regular hours + 5 overtime hours × 1.5 = 2,625 gross.
- Payroll: 8 employees × 4,000 average monthly gross = 32,000 gross payroll before employer costs.
- Overtime: 25/hour × 40 regular hours + 8 overtime hours × 1.5 = 1,300 gross.
- Discount: 120 after 20% discount and 5% sequential coupon = 91.20 before tax/shipping.
- Exchange fee: 1,000 send, 1% fee plus 5 fixed fee, and 2% markup at 1.08 reference rate yields 985 × 1.0584 = 1,042.524 estimated recipient amount.
- Freelance project: 40 hours × 60 + 500 expenses + 10% contingency = 3,190 cost; 25% target margin gives ≈ 4,253.33 quote.
- Freelancer net: 60,000 revenue − 12,000 expenses = 48,000 profit; 20% reserve = 9,600; net = 38,400.
- Markup: 80 cost at 40% markup = 112 selling price and 28.57% gross margin.
- Break-even: 12,000 fixed costs ÷ 30 contribution = 400 units.

## Technical QA status

- Batch 2 code corrections are new; post-edit Finance CI, rendered SEO/browser regression, functional audit and Lighthouse/CLS must run on the new correction head before this batch is marked technically validated.
- Batch 1 technical QA remains PASS on CI #46474278437 and Lighthouse/CLS #46474278345.
- PR #80 remains Open + Draft + Unmerged. No merge or production deployment.


## Final post-edit QA and FAQ uniqueness follow-up — 2026-12-01

- Current code head `9dad06f3cdda1e939c7e34aadfcc6195ea8a7c70` passes Finance CI #46621380221; `npm test` 244/244. The Finance FAQ uniqueness test passes for 34 pages / 136 unique questions.
- The correction replaces generic shared FAQ prompts with tool-specific questions/answers in the existing SEO content map. Calculation engine, formulas, routes and input contracts were not changed.
- Functional artifact #15473480675 confirms 440/440 desktop/mobile executions, zero failures and zero runtime errors. Lighthouse #46621380234 and mobile overflow #46621380201 succeeded; mobile Tool TBT 1,238ms remains a performance follow-up, not a pass against an optimization target.
