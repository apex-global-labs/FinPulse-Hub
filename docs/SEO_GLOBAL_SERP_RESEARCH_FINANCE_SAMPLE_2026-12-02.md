# FinPulse Hub — Global SERP Research, Finance Sample

- Research date: 2026-12-02
- Repository: apex-global-labs/FinPulse-Hub
- PR #80 branch: `feat/seo-organic-growth-phase-1` (Draft / Unmerged)
- Markets requested: United States, United Kingdom, India, Canada, Australia
- Scope: initial evidence-backed SERP/competitor sample for the first 20 Finance & Money tool IDs (001–020)
- Status: **Initial sample only; not a completed 20 × 5 country SERP audit**
- No application code, titles, metadata, formulas, routes, or sitemap changed.

## 1. Method and evidence boundaries

1. Reused the existing 220-ID Global Search Intent Map; did not recreate its keyword seeds.
2. Sampled public search-result and competitor pages for the five target markets, plus third-party keyword reports with country splits where available.
3. Recorded a competitor only where a source page or reported organic result was actually observed.
4. Search-volume and SEO-difficulty figures below are third-party estimates, not official Google measurements. KWS Trends sometimes displays a separate Google Ads Keyword Planner range alongside its own estimate; those are different measures and must not be combined.
5. Search-engine result pages can vary by location, language, device, personalization and time. This sample is not a verified location-locked Google SERP capture for every market.
6. No exact rank, traffic forecast, conversion rate, or FinPulse ranking opportunity is inferred.

## 2. Country-level demand evidence (available sample)

| Query | Worldwide estimate | US | UK | India | Canada | Australia | Competition signal / source |
|---|---:|---:|---:|---:|---:|---:|---|
| currency converter | 4.3m/mo | 1.50m | 370k | 370k | 160k | 200k | US SEO difficulty 98/100; KWS Trends, 2026-10-28 |
| mortgage calculator | 4.8m/mo | 3.70m | 410k | 30k | 220k | 55k | US SEO difficulty 92/100; KWS Trends, 2026-10-28 |
| loan calculator | 1.9m/mo | 1.20m | 40k | 360k | 15k | 18k | US SEO difficulty 76/100; KWS Trends, 2026-10-28 |
| EMI calculator | 2.8m/mo | 6.5k | 2.4k | 2.70m | 1.9k | 1.9k | India SEO difficulty 73/100; KWS Trends, 2026-11-14 |
| compound interest calculator | 2.5m/mo | 1.40m | 130k | 230k | 57k | 46k | US SEO difficulty 82/100; KWS Trends, 2026-10-28 |
| personal loan calculator | 360k/mo | 67k | 13k | 220k | 3.9k | 20k | US SEO difficulty 68/100; KWS Trends, 2026-11-24 |
| mortgage payment calculator | 230k/mo | 170k | 15k | 270 | 34k | 3.7k | US SEO difficulty 85/100; KWS Trends, 2026-10-28 |
| amortized loan calculator | 32k/mo | 12k | Not supplied | Not supplied | Not supplied | Not supplied | US SEO difficulty 36/100; narrower phrase, KWS Trends, 2026-11-23 |

**Interpretation**
- Currency conversion has demand distributed across all five requested markets, but the sampled US difficulty is extremely high. The KWS report lists large established finance, payments and currency brands.
- Mortgage calculator demand is concentrated in the US and UK/Canada in this sample. The US head term is highly competitive; localized mortgage terminology and assumptions differ by country.
- EMI is strongly India-specific in the available estimate: 96% of the reported worldwide demand is attributed to India. The India-specific phrase should not be treated as a universal synonym in every market.
- Generic loan calculator demand spans the US and India; a single broad term overlaps with vehicle, personal, student and EMI tasks. Preserve the existing canonical boundaries.
- Personal-loan calculator demand in the sample is led by India, not the US. Country-specific lending rules and fee treatment must be explicit.
- Compound-interest calculator shows meaningful estimated demand across all five markets, with a large US share and smaller but material UK, India, Canada and Australia shares.
- These are third-party estimates. Validate priority terms with owner-authorized Google Search Console data after the live site has sufficient impressions.

## 3. Observed competitor landscape by market

| Market | Observed competitors / sources | What their pages visibly emphasize |
|---|---|---|
| United States | OANDA, XE, Wise, Yahoo Finance, Visa, US Treasury, Mastercard, Western Union; Bankrate, Zillow, Fannie Mae, NerdWallet, Calculator.net; Investor.gov | Currency pair conversion and recognizable authority brands; mortgage payment/loan estimates; compound-interest calculators with initial investment, recurring contributions, term, estimated rate and compounding frequency. |
| United Kingdom | MoneyHelper mortgage repayment and affordability calculators; GOV.UK-published MoneyHelper algorithm transparency record | Monthly repayment estimates, interest-only vs repayment context, affordability using income/expenses and money left over; clear lender-criteria caveats. |
| India | Paisabazaar personal-loan EMI calculator; KWS Trends India EMI query report | Reducing-balance EMI formula, monthly rate and tenure in months; page references RBI guidance, lender rate data and standard amortization method. |
| Canada | Ratehub mortgage payment calculator; WOWA mortgage calculator; CMHC mortgage calculator; Ratehub compound-interest calculator; GetSmarterAboutMoney compound-interest calculator | Canadian down-payment thresholds, CMHC default insurance, payment frequency, amortization schedule, cash-to-close and location; compound-interest tools include initial investment, recurring contributions and compounding frequency. |
| Australia | Moneysmart mortgage, compound-interest, savings-goals and personal-loan calculators | Local public-information authority; repayment frequency, fees, average rate context, assumptions, exclusions, inflation/tax caveats and estimate-not-prediction disclaimers. |

**Currency-brand signal (not total market share):** Brandwave's October 2026 comparison of four tracked currency-converter brands reports OANDA 43.4%, Wise 28.9%, XE 23.7% and OFX 3.9% of searches *among those four brands*. This is not share of all currency-converter searches and is not a country-by-country SERP ranking.

## 4. ID coverage register — first 20 tools

| ID | Stable ID | Primary intent retained from canonical map | Evidence status in this sample |
|---:|---|---|---|
| 001 | `currency` | currency converter | Multi-market demand estimate + US organic competitor sample; market-specific SERPs incomplete |
| 002 | `mortgage` | mortgage calculator | Multi-market demand estimate + US/UK/Canada/Australia competitors; India SERP incomplete |
| 003 | `loan` | loan calculator | Multi-market demand estimate + US competitor sample; other markets' exact SERPs incomplete |
| 004 | `emi` | EMI calculator | India demand estimate + India EMI competitor sample; other markets low relevance / not yet fully checked |
| 005 | `compound` | compound interest calculator | Multi-market demand estimate + US/Canada/Australia competitors; UK/India SERPs incomplete |
| 006 | `percentage` | percentage calculator | Not yet country-validated |
| 007 | `tip` | tip calculator | Not yet country-validated |
| 008 | `car` | auto / car loan calculator | Related query observed; dedicated five-market competitor sample incomplete |
| 009 | `amortization` | loan amortization calculator | US narrower-query estimate; Canada competitor feature evidence; other market data incomplete |
| 010 | `savings` | savings goal calculator | US and Australia public-authority competitors observed |
| 011 | `freelance` | freelance hourly rate calculator | Not yet country-validated |
| 012 | `margin` | profit margin calculator | Shopify competitor page observed; country-specific SERPs incomplete |
| 013 | `affordability` | mortgage affordability calculator | UK MoneyHelper/GOV.UK competitor evidence; other markets incomplete |
| 014 | `payoff` | mortgage payoff and extra payment calculator | Not yet country-validated |
| 015 | `refinance` | mortgage refinance comparison calculator | Related competitor capability observed on Canadian Ratehub; dedicated SERPs incomplete |
| 016 | `personal-loan` | personal loan calculator | Multi-market demand estimate + India/Australia/Canada competitor evidence; US/UK exact SERPs incomplete |
| 017 | `student-loan` | student loan repayment calculator | Not yet country-validated |
| 018 | `simple-interest` | simple interest calculator | Not yet country-validated |
| 019 | `retirement` | retirement savings calculator | Not yet country-validated |
| 020 | `401k` | 401k contribution calculator | US-only jurisdictional intent; dedicated US SERP sample incomplete |

## 5. Competitor content patterns worth testing against FinPulse

These are observations, not approved feature requests:

- Competitors commonly state the calculation inputs and assumptions before or beside results.
- Public-authority tools make estimate limitations, fees, tax/inflation exclusions and lender criteria visible.
- Mortgage competitors distinguish repayment from affordability, amortization and refinance/renewal tasks.
- EMI competitors explain the reducing-balance method and monthly-rate conversion.
- Compound-interest competitors disclose contribution timing and compounding frequency.
- Currency brands distinguish a reference conversion from provider fees or an executable customer quote.

Do not implement any feature or change titles from this sample alone. The next Search Intent Gap Analysis must compare these observed competitor capabilities with the actual FinPulse runtime fields and formulas, then classify each item as supported, partial, unsupported or not applicable.

## 6. Remaining SERP work

- Complete country-specific competitor capture for IDs 001–020 across all five markets; this sample is intentionally partial.
- Extend demand/competitor validation to IDs 021–220 using the existing canonical intent map; do not recreate or rewrite the map.
- Record a date, market, exact query, observed result/competitor, page type, intent fit and source URL for each SERP sample.
- Use a dedicated keyword-data provider or owner-controlled Google Ads Keyword Planner for more reliable country-level volume ranges; do not treat third-party estimates as exact.
- Keep all unmeasured metrics as **Not verified**.
- PR #80 remains Draft. No merge or production deployment.
  
## 7. Sources

### Third-party demand / organic-result datasets
- KWS Trends, currency converter (US report with five-country distribution and top organic results): https://www.kwstrends.com/keywords/us/currency-converter
- KWS Trends, mortgage calculator (US report with five-country distribution and top organic results): https://www.kwstrends.com/keywords/us/mortgage-calculator
- KWS Trends, loan calculator (US report with country distribution and organic results): https://www.kwstrends.com/keywords/us/loan-calculator
- KWS Trends, EMI calculator (India report): https://www.kwstrends.com/keywords/in/emi-calculator
- KWS Trends, compound interest calculator (US report with five-country distribution and organic results): https://www.kwstrends.com/keywords/us/compound-interest-calculator
- KWS Trends, personal loan calculator (US report with country distribution): https://www.kwstrends.com/keywords/us/personal-loan-calculator
- KWS Trends, mortgage payment calculator (US report with country distribution): https://www.kwstrends.com/keywords/us/mortgage-payment-calculator
- KWS Trends, amortized loan calculator (US report): https://www.kwstrends.com/keywords/us/amortized-loan-calculator
- Brandwave, currency-converter brand search share (October 2026): https://gobrandwave.com/demand/global-en/categories/currency-converter-software

### Competitor / public-authority pages
- Investor.gov compound-interest calculator: https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator
- Investor.gov savings-goal calculator: https://www.investor.gov/financial-tools-calculators/calculators/savings-goal-calculator
- MoneyHelper mortgage repayment calculator: https://www.moneyhelper.org.uk/en/homes/buying-a-home/mortgage-repayment-calculator
- MoneyHelper mortgage affordability calculator: https://www.moneyhelper.org.uk/en/homes/buying-a-home/mortgage-affordability-calculator
- GOV.UK algorithmic transparency record for MoneyHelper mortgage affordability calculator: https://www.gov.uk/algorithmic-transparency-records/money-and-pensions-service-mortgage-affordability-calculator
- Paisabazaar personal-loan EMI calculator: https://www.paisabazaar.com/personal-loan-emi-calculator/
- Ratehub Canada mortgage payment calculator: https://www.ratehub.ca/mortgage-payment-calculator
- WOWA Canada mortgage payment calculator: https://wowa.ca/calculators/mortgage-calculator
- CMHC Canada mortgage calculator: https://www.cmhc-schl.gc.ca/consumers/home-buying/calculators/mortgage-calculator
- Ratehub Canada compound-interest calculator: https://www.ratehub.ca/investing/compound-interest-calculator
- Moneysmart Australia mortgage calculator: https://moneysmart.gov.au/home-loans/mortgage-calculator
- Moneysmart Australia compound-interest calculator: https://moneysmart.gov.au/saving/compound-interest-calculator
- Moneysmart Australia savings-goals calculator: https://moneysmart.gov.au/saving/savings-goals-calculator
- Moneysmart Australia personal-loan calculator: https://moneysmart.gov.au/loans/Personal-loan-calculator
- Shopify profit-margin calculator: https://www.shopify.com/tools/profit-margin-calculator


## 8. Additional query-family observations — 2026-12-02

| Tool ID | Query evidence | Competitor evidence | Limitation |
|---|---|---|---|
| 006 Percentage | KWS Trends estimates 1.9m worldwide monthly searches; US 1.0m, India 370k, UK 130k, Australia 40k, Canada 22k; US SEO difficulty 65/100 (2026-10-28). | Search-result evidence in this sample did not establish a reliable country-specific top-10 competitor set. | Demand estimate available; SERP competitor list still incomplete. |
| 007 Tip | No reliable country-specific query volume captured. | Wise tip guide, TaxAndTip and other sampled tools support multi-currency or multi-country tip calculation; visible options include country/currency, bill split, tax, pre-tax vs post-tax, service charge. | Competitor pages are not evidence of local tipping norms; avoid universal default percentages. |
| 008 Car loan | KWS Trends related-keyword table reports 74k monthly searches for “car loan payment calculator” and 67k for “car auto loan calculator” in its US dataset; related terms show high difficulty (79–81). | Bankrate US Auto Loan Calculator; Canstar Australia car-loan comparison (60+ providers) observed. | Comparison pages and calculators serve overlapping but not identical intents; five-market query capture incomplete. |
| 011 Freelance hourly rate | No reliable country-level volume captured. | Sampled independent tools/guides publish country/currency-specific rate inputs or benchmark context. | Some observed sources are low-authority; do not reuse their rate claims as factual benchmarks without primary data. |
| 014 Mortgage payoff | No reliable country-level volume captured. | Even Figures and ESL credit-union examples show extra monthly payments, payoff date, interest saved and amortization schedules. | Feature comparisons must be checked against FinPulse's actual supported inputs before identifying gaps. |
| 015 Mortgage refinance | No reliable country-level volume captured. | Bankrate US refinance calculator uses remaining balance/term, property value and ZIP-based tax/insurance context. | US lender assumptions should not be presented as globally applicable. |
| 017 Student loan | No reliable country-level volume captured. | Federal Student Aid's US repayment calculator compares eligible repayment plans, monthly payments, total paid, principal/interest and forgiveness-related outputs. | This is jurisdiction-specific federal program functionality, not a generic student-loan payment calculator. |
| 018 Simple interest | KWS Trends lists “simple interest calculator” as a related US query at 22k monthly searches and SEO difficulty 46/100 in the broader interest-calculator report. | No dependable five-market top-result set captured in this pass. | Related-keyword estimate, not a direct standalone report. |
| 019 Retirement savings | No reliable country-level volume captured. | FINRA US Retirement Calculator; public and private country-specific retirement/pension calculators were observed. | Retirement rules differ materially by country; a US-only 401(k)/Social Security model cannot be represented as global. |
| 020 401(k) contribution | No reliable country-level volume captured. | Fidelity contribution calculator documentation and US 401(k) calculators were observed. | US-only intent; annual limits and employer-match assumptions require tax-year-specific source verification. |

### Additional sources
- KWS Trends, percentage calculator (US report with five-country distribution): https://www.kwstrends.com/keywords/us/percentage-calculator
- KWS Trends, car loan calculator (US report and related query set): https://www.kwstrends.com/keywords/us/car-loan-calculator
- KWS Trends, interest calculator (simple-interest related query): https://www.kwstrends.com/keywords/us/interest-calculator
- TaxAndTip multi-currency tip calculator: https://www.taxandtip.com/
- Wise tip calculator and tip-chart guide: https://wise.com/us/travel-money/tip-calculator/
- Bankrate US auto-loan calculator: https://www.bankrate.com/loans/auto-loans/auto-loan-calculator/
- Canstar Australia car-loan comparison: https://www.canstar.com.au/car-loans/
- Even Figures mortgage payoff and extra-payment calculator: https://evenfigures.com/extra-payments/
- Bankrate US refinance calculator: https://www.bankrate.com/mortgages/refinance-calculator/
- Federal Student Aid repayment calculator article: https://studentaid.gov/articles/repayment-calculator/
- FINRA retirement calculator: https://retirementcalculator.nga.finra.org/
- Fidelity contribution calculator help: https://workplaceservices.fidelity.com/static/common/html/Calculators/contribution_help.htm

**Updated boundary:** The first-20 finance research now has more query/competitor evidence, but it is still not a complete 20-keyword × 5-market SERP capture. IDs 001–020 remain the only scope in this finance sample; no new demand claims are made for the other 200 tools.
