# Finance & Money — SEO Content Audit (45 tools)

- Date: 2026-11-30
- Source: `main` `app.js` and canonical `tool-category-mapping.json`
- Scope: all 45 Finance & Money tool IDs
- Status: source-level audit; not a rendered-page or ranking assessment.

## Findings

- All 45/45 tools have a tool-specific name and description in the registry.
- The title generator uses one shared pattern for all tools: `Free [Tool Name] Online - Instant & Accurate | FinPulse Hub`. Tool names make titles distinct, but every title still needs intent/accuracy review; the shared “Instant & Accurate” phrase may be generic or overclaim for some tools.
- 2/45 tools (`student-loan`, `transfer-compare`) have a directly declared registry-level `seo` object.
- 9/45 additional tools (`freelance-project`, `freelancer-net-income`, `markup`, `break-even`, `business-roi`, `cash-flow`, `rental-yield`, `emergency-fund`, `net-worth`) return SEO content from their calculator `run()` result; `ensureToolSeo()` copies that result onto the tool record at runtime.
- The remaining 34/45 tools have no dedicated per-tool SEO object or derived SEO payload; they rely on `seoMarkup()` batch-specific or generic fallback FAQs plus their description. The existence of an FAQ block therefore does not mean the FAQ is unique or sufficiently helpful.
- The meta description is generated from a shared sentence plus the tool description, then truncated to 160 characters. Some important qualifiers may be cut off; each rendered description needs review.
- Formula/steps and calculator behavior must be checked against the actual core implementation before adding explanatory copy. No content has been rewritten in this audit.

## Per-tool review queue

| # | Stable ID | Tool | Source SEO content | Page-level review |
|---:|---|---|---|---|
| 1 | `currency` | Currency Converter | Description + shared/batch FAQ fallback | Review required |
| 2 | `mortgage` | Mortgage Calculator | Description + shared/batch FAQ fallback | Review required |
| 3 | `loan` | Loan Calculator | Description + shared/batch FAQ fallback | Review required |
| 4 | `emi` | EMI Calculator | Description + shared/batch FAQ fallback | Review required |
| 5 | `compound` | Compound Interest Calculator | Description + shared/batch FAQ fallback | Review required |
| 6 | `percentage` | Percentage Calculator | Description + shared/batch FAQ fallback | Review required |
| 7 | `tip` | Tip Calculator | Description + shared/batch FAQ fallback | Review required |
| 8 | `car` | Auto / Car Loan Calculator | Description + shared/batch FAQ fallback | Review required |
| 9 | `amortization` | Loan Amortization Calculator | Description + shared/batch FAQ fallback | Review required |
| 10 | `savings` | Savings Goal Calculator | Description + shared/batch FAQ fallback | Review required |
| 11 | `freelance` | Freelance Hourly Rate Calculator | Description + shared/batch FAQ fallback | Review required |
| 12 | `margin` | Profit Margin Calculator | Description + shared/batch FAQ fallback | Review required |
| 13 | `affordability` | Mortgage Affordability Calculator | Description + shared/batch FAQ fallback | Review required |
| 14 | `payoff` | Mortgage Payoff & Extra Payment Calculator | Description + shared/batch FAQ fallback | Review required |
| 15 | `refinance` | Mortgage Refinance Comparison | Description + shared/batch FAQ fallback | Review required |
| 16 | `personal-loan` | Personal Loan Calculator | Description + shared/batch FAQ fallback | Review required |
| 17 | `student-loan` | Student Loan Repayment Calculator | Explicit tool-specific SEO object | Review required |
| 18 | `simple-interest` | Simple Interest Calculator | Description + shared/batch FAQ fallback | Review required |
| 19 | `retirement` | Retirement Savings Calculator | Description + shared/batch FAQ fallback | Review required |
| 20 | `401k` | 401k Contribution Calculator | Description + shared/batch FAQ fallback | Review required |
| 21 | `ira` | Roth vs Traditional IRA Comparison | Description + shared/batch FAQ fallback | Review required |
| 22 | `inflation` | Inflation Calculator | Description + shared/batch FAQ fallback | Review required |
| 23 | `cd` | CD Calculator | Description + shared/batch FAQ fallback | Review required |
| 24 | `apy` | APY Calculator | Description + shared/batch FAQ fallback | Review required |
| 25 | `tax` | Tax Calculator | Description + shared/batch FAQ fallback | Review required |
| 26 | `income-tax` | Income Tax Calculator | Description + shared/batch FAQ fallback | Review required |
| 27 | `sales-tax` | Sales Tax Calculator | Description + shared/batch FAQ fallback | Review required |
| 28 | `vat-gst` | VAT / GST Calculator | Description + shared/batch FAQ fallback | Review required |
| 29 | `tax-refund` | Tax Refund Estimator | Description + shared/batch FAQ fallback | Review required |
| 30 | `salary` | Salary Take-Home Calculator | Description + shared/batch FAQ fallback | Review required |
| 31 | `paycheck` | Paycheck Calculator | Description + shared/batch FAQ fallback | Review required |
| 32 | `payroll` | Payroll Calculator | Description + shared/batch FAQ fallback | Review required |
| 33 | `overtime` | Overtime Pay Calculator | Description + shared/batch FAQ fallback | Review required |
| 34 | `discount` | Discount Calculator | Description + shared/batch FAQ fallback | Review required |
| 35 | `exchange-fees` | Exchange Fee & Markup Calculator | Description + shared/batch FAQ fallback | Review required |
| 36 | `transfer-compare` | International Money Transfer Cost Calculator | Explicit tool-specific SEO object | Review required |
| 37 | `freelance-project` | Freelance Project Pricing Calculator | SEO returned by calculator `run()` (derived at runtime) | Review required |
| 38 | `freelancer-net-income` | Freelancer Net Income After Costs Calculator | SEO returned by calculator `run()` (derived at runtime) | Review required |
| 39 | `markup` | Markup Calculator | SEO returned by calculator `run()` (derived at runtime) | Review required |
| 40 | `break-even` | Break-even Calculator | SEO returned by calculator `run()` (derived at runtime) | Review required |
| 41 | `business-roi` | Business ROI Calculator | SEO returned by calculator `run()` (derived at runtime) | Review required |
| 42 | `cash-flow` | Cash Flow Projection Calculator | SEO returned by calculator `run()` (derived at runtime) | Review required |
| 43 | `rental-yield` | Rental Yield Calculator | SEO returned by calculator `run()` (derived at runtime) | Review required |
| 44 | `emergency-fund` | Emergency Fund Calculator | SEO returned by calculator `run()` (derived at runtime) | Review required |
| 45 | `net-worth` | Net Worth Calculator | SEO returned by calculator `run()` (derived at runtime) | Review required |

## Priority issues to fix

1. Replace generic claims such as “Instant & Accurate” where they do not add useful information or could imply unsupported certainty.
2. Write a concise, intent-matched title and meta description for each calculator; ensure critical scope limitations survive truncation.
3. For each tool, provide a useful explanation of what it calculates, required inputs, method/formula, a worked example, assumptions, exclusions and FAQs where these materially help.
4. Remove generic fallback FAQs when they merely repeat the same answer across unrelated calculators. Keep FAQs only when they answer real tool-specific user questions.
5. Financial calculators must clearly state that results are estimates and identify the assumptions that materially affect results; avoid personalized financial advice claims.
6. Review US-specific tools such as 401(k) and IRA as jurisdiction-specific, not universal global calculators. Ensure other tools do not imply country-specific legal/tax coverage unless implemented.
7. Validate the generated title, description, visible content, canonical and structured data in a real browser-rendered route.

## Proposed first content batch

Start with the 10 high-intent, general-purpose calculators below, subject to search-query validation:
- Mortgage Calculator
- Loan Calculator
- EMI Calculator
- Compound Interest Calculator
- Percentage Calculator
- Savings Goal Calculator
- Simple Interest Calculator
- Income Tax Calculator
- Sales Tax Calculator
- VAT / GST Calculator

This is a provisional product-priority list, not a claim about keyword volume or competition. Confirm query demand and geographic intent in Search Console / keyword research before writing final copy.

## Acceptance gate

Do not mark any Finance tool Ready until its actual output passes content accuracy, title/meta uniqueness, visible FAQ relevance, canonical/structured-data checks, and desktop/mobile interaction checks.

## FAQ uniqueness follow-up — 2026-12-01

- The source audit's 34 generic/shared FAQ fallback gap has been addressed in the existing `FINANCE_SEO_CONTENT` records for the 34 IDs asserted in `tests/seo-finance-faq-uniqueness.test.cjs`.
- Each of the 34 pages now has four tool-specific questions; the test verifies 136 questions are unique across the 34 pages and rejects the former generic stems.
- Exact-head Finance CI #46621380221 passed: new FAQ uniqueness test PASS; `npm test` 244/244. Functional audit artifact #15473480675 independently confirms 220 IDs in each viewport (440 executions, no failures/runtime errors).
- No formula, calculation implementation, route or stable ID was changed by this FAQ correction. The other 11 Finance records were not rewritten by this follow-up.
- This closes the shared-FAQ wording gap only. Search-demand validation, canonical-source consistency, mobile TBT and live indexing remain separate gates; do not label all Finance pages globally SEO Ready.
