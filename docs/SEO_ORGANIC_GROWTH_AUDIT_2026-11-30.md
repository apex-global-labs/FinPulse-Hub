# FinPulse Hub — SEO & Organic Growth Baseline Audit

- **Audit date:** 2026-11-30
- **Audit branch:** `feat/seo-organic-growth-phase-1`
- **Base / production source reviewed:** `main` at `240256f65f6cd69a154f1f81330d8f1002ef01d7`
- **Scope:** English-default public site; all 220 production tool routes
- **Release policy:** Draft-only; no merge or production deployment without explicit owner approval
- **Monetization decision:** No AdSense application in this phase. Prepare the site for future eligibility while prioritizing useful content and organic search visibility.

## 1. Executive result

The existing site has a useful SEO foundation, but it is **not yet signed off as fully SEO-ready**. The homepage, sitemap, robots rules, route metadata logic, calculator descriptions and FAQ rendering exist. Important gaps remain in policy/contact pages, social metadata, search-demand research for the complete 220-tool portfolio, content-depth review, live crawler validation, and Search Console / Analytics configuration.

This is a source-based baseline audit. It is not a claim that Google has indexed all URLs, that every tool ranks, or that the live website was independently browser-verified in this session.

## 2. Verified baseline

| Area | Evidence | Result |
|---|---|---|
| Default language | `index.html` begins with `<html lang="en">` | Present |
| Homepage title | `FinPulse Hub — Free Online Calculators & Tools` | Present |
| Homepage description | Broad description for finance, math, statistics, dates, units and utilities | Present; improve for search intent |
| Homepage canonical | Canonical points to the GitHub Pages homepage | Present |
| Robots | `robots.txt` allows crawling and names the sitemap | Present |
| Sitemap | `sitemap.xml` contains 220 `<url>` entries and 220 unique `<loc>` values | 220/220 unique |
| Registry alignment | `tool-category-mapping.json` contains 220 unique tools; runtime validates the count and IDs | 220/220 source inventory |
| Tool metadata | Runtime sets a tool-specific title, meta description and canonical URL on render | Present; client-rendered |
| Structured data | Runtime generates SoftwareApplication and FAQPage JSON-LD for tool views | Present; validate rendered output |
| On-page guide | Tool views render an About section, formula/steps and FAQs using tool metadata or fallbacks | Present; depth and uniqueness need per-tool review |
| Related links | Tool pages render related calculators from the directory mapping | Present |
| Privacy / Terms / Contact pages | Root repository listing contains no dedicated policy/contact pages | Missing from current main source |
| Open Graph / social cards | No `og:` or `twitter:` metadata found in `index.html` | Missing in static shell |
| Favicon | No favicon reference found in `index.html` | Not found |
| Search Console | No ownership verification or Search Console account evidence available in repository | Account/setup status unknown |
| Analytics | No GA4 measurement ID or gtag integration found in `index.html` | Not configured in source |
| AdSense | No AdSense application or ad code is part of this task | Intentionally deferred |

## 3. Technical observations and risks

1. **Client-rendered tool routes:** the sitemap lists query-parameter routes such as `?tool=mortgage`. The static HTML initially serves the shared app shell; `app.js` changes the title, description and canonical after rendering the selected tool. Google can render JavaScript, but this must be verified using URL Inspection / rendered HTML. A pre-rendered static route strategy may be evaluated if crawl/render evidence shows a problem; do not redesign routes before evidence.
2. **Canonical handling:** the runtime removes input-state parameters beginning with `v_` from canonical URLs and keeps the selected `tool` parameter. Validate all 220 canonical outputs, homepage-vs-tool canonical behavior, and query-state duplicates in a browser/crawler test.
3. **Metadata template:** current titles follow a common template, `Free [Tool Name] Online - Instant & Accurate | FinPulse Hub`; descriptions combine a generic sentence with the tool description and are truncated to 160 characters. The next audit should check accuracy, duplication, length, and search intent for every tool.
4. **Content quality:** tools have descriptions, formulas/steps where defined, and FAQ rendering. However, some content is short or generated from shared patterns/fallback FAQs. Presence of an FAQ block does not prove a page has enough distinctive, useful explanation. Review all 220 tools for original purpose-specific guidance, worked examples, assumptions, limitations and common mistakes; do not bulk-generate repetitive filler.
5. **Structured data:** validate the generated JSON-LD against the actual rendered page. Keep markup truthful and consistent with visible content; do not add unsupported ratings, reviews or claims.
6. **Portfolio keyword research:** `docs/KEYWORD_RESEARCH.md` is outdated and explicitly says its research scope covers 115 tools. It does not substantiate search demand for all 220 tools. Refresh keyword and intent research by category and country before choosing target terms.
7. **Trust and contact:** create accurate About, Privacy, Terms, Contact and relevant financial/health informational disclaimers. Contact details, analytics/cookie behavior and any third-party data disclosures must reflect real implementation; do not invent an email address or claim tools that are not installed.
8. **Analytics access:** Search Console property verification and GA4 property creation require account-owner action and identifiers. Repository work can prepare integration, but cannot truthfully claim the accounts are connected without that evidence.

## 4. Required 220-tool page-level audit queue

The exact production inventory below is sourced from `tool-category-mapping.json`. “Pending” means the page-specific keyword, title, description, content quality, canonical, rendered HTML and mobile checks still need to be scored individually; it does not mean the calculator is broken.

| # | Stable ID | Tool | Category | Page audit |
|---:|---|---|---|---|
| 1 | `currency` | Currency Converter | Finance & Money | Pending |
| 2 | `mortgage` | Mortgage Calculator | Finance & Money | Pending |
| 3 | `loan` | Loan Calculator | Finance & Money | Pending |
| 4 | `emi` | EMI Calculator | Finance & Money | Pending |
| 5 | `compound` | Compound Interest Calculator | Finance & Money | Pending |
| 6 | `percentage` | Percentage Calculator | Finance & Money | Pending |
| 7 | `tip` | Tip Calculator | Finance & Money | Pending |
| 8 | `car` | Auto / Car Loan Calculator | Finance & Money | Pending |
| 9 | `amortization` | Loan Amortization Calculator | Finance & Money | Pending |
| 10 | `savings` | Savings Goal Calculator | Finance & Money | Pending |
| 11 | `freelance` | Freelance Hourly Rate Calculator | Finance & Money | Pending |
| 12 | `margin` | Profit Margin Calculator | Finance & Money | Pending |
| 13 | `affordability` | Mortgage Affordability Calculator | Finance & Money | Pending |
| 14 | `payoff` | Mortgage Payoff & Extra Payment Calculator | Finance & Money | Pending |
| 15 | `refinance` | Mortgage Refinance Comparison | Finance & Money | Pending |
| 16 | `personal-loan` | Personal Loan Calculator | Finance & Money | Pending |
| 17 | `student-loan` | Student Loan Repayment Calculator | Finance & Money | Pending |
| 18 | `simple-interest` | Simple Interest Calculator | Finance & Money | Pending |
| 19 | `retirement` | Retirement Savings Calculator | Finance & Money | Pending |
| 20 | `401k` | 401k Contribution Calculator | Finance & Money | Pending |
| 21 | `ira` | Roth vs Traditional IRA Comparison | Finance & Money | Pending |
| 22 | `inflation` | Inflation Calculator | Finance & Money | Pending |
| 23 | `cd` | CD Calculator | Finance & Money | Pending |
| 24 | `apy` | APY Calculator | Finance & Money | Pending |
| 25 | `tax` | Tax Calculator | Finance & Money | Pending |
| 26 | `income-tax` | Income Tax Calculator | Finance & Money | Pending |
| 27 | `sales-tax` | Sales Tax Calculator | Finance & Money | Pending |
| 28 | `vat-gst` | VAT / GST Calculator | Finance & Money | Pending |
| 29 | `tax-refund` | Tax Refund Estimator | Finance & Money | Pending |
| 30 | `salary` | Salary Take-Home Calculator | Finance & Money | Pending |
| 31 | `paycheck` | Paycheck Calculator | Finance & Money | Pending |
| 32 | `payroll` | Payroll Calculator | Finance & Money | Pending |
| 33 | `overtime` | Overtime Pay Calculator | Finance & Money | Pending |
| 34 | `discount` | Discount Calculator | Finance & Money | Pending |
| 35 | `exchange-fees` | Exchange Fee & Markup Calculator | Finance & Money | Pending |
| 36 | `transfer-compare` | International Money Transfer Cost Calculator | Finance & Money | Pending |
| 37 | `freelance-project` | Freelance Project Pricing Calculator | Finance & Money | Pending |
| 38 | `freelancer-net-income` | Freelancer Net Income After Costs Calculator | Finance & Money | Pending |
| 39 | `markup` | Markup Calculator | Finance & Money | Pending |
| 40 | `break-even` | Break-even Calculator | Finance & Money | Pending |
| 41 | `business-roi` | Business ROI Calculator | Finance & Money | Pending |
| 42 | `cash-flow` | Cash Flow Projection Calculator | Finance & Money | Pending |
| 43 | `rental-yield` | Rental Yield Calculator | Finance & Money | Pending |
| 44 | `emergency-fund` | Emergency Fund Calculator | Finance & Money | Pending |
| 45 | `net-worth` | Net Worth Calculator | Finance & Money | Pending |
| 46 | `basic-arithmetic` | Basic Arithmetic Calculator | Math & Statistics | Pending |
| 47 | `fraction` | Fraction Calculator | Math & Statistics | Pending |
| 48 | `mixed-number` | Mixed Number Calculator | Math & Statistics | Pending |
| 49 | `decimal-fraction` | Decimal to Fraction Converter | Math & Statistics | Pending |
| 50 | `ratio` | Ratio Calculator | Math & Statistics | Pending |
| 51 | `proportion` | Proportion Calculator | Math & Statistics | Pending |
| 52 | `average` | Average Calculator | Math & Statistics | Pending |
| 53 | `percentage-change` | Percentage Change Calculator | Math & Statistics | Pending |
| 54 | `percent-error` | Percent Error Calculator | Math & Statistics | Pending |
| 55 | `rounding` | Rounding Calculator | Math & Statistics | Pending |
| 56 | `significant-figures` | Significant Figures Calculator | Math & Statistics | Pending |
| 57 | `scientific-notation` | Scientific Notation Converter | Math & Statistics | Pending |
| 58 | `exponent` | Exponent Calculator | Math & Statistics | Pending |
| 59 | `square-root` | Square Root Calculator | Math & Statistics | Pending |
| 60 | `cube-root` | Cube Root Calculator | Math & Statistics | Pending |
| 61 | `nth-root` | Nth Root Calculator | Math & Statistics | Pending |
| 62 | `factorial` | Factorial Calculator | Math & Statistics | Pending |
| 63 | `gcd` | GCD Calculator | Math & Statistics | Pending |
| 64 | `lcm` | LCM Calculator | Math & Statistics | Pending |
| 65 | `prime-checker` | Prime Number Checker | Math & Statistics | Pending |
| 66 | `prime-factorization` | Prime Factorization Calculator | Math & Statistics | Pending |
| 67 | `modulo` | Modulo / Remainder Calculator | Math & Statistics | Pending |
| 68 | `pythagorean` | Pythagorean Theorem Calculator | Math & Statistics | Pending |
| 69 | `circle` | Circle Calculator | Math & Statistics | Pending |
| 70 | `triangle-area` | Triangle Area Calculator | Math & Statistics | Pending |
| 71 | `linear-equation` | Linear Equation Solver | Math & Statistics | Pending |
| 72 | `quadratic-equation` | Quadratic Equation Solver | Math & Statistics | Pending |
| 73 | `simultaneous-equations` | Simultaneous Equations Solver | Math & Statistics | Pending |
| 74 | `polynomial-calculator` | Polynomial Calculator | Math & Statistics | Pending |
| 75 | `logarithm` | Logarithm Calculator | Math & Statistics | Pending |
| 76 | `matrix-operations` | Matrix Operations Calculator | Math & Statistics | Pending |
| 77 | `matrix-determinant` | Matrix Determinant Calculator | Math & Statistics | Pending |
| 78 | `matrix-inverse` | Matrix Inverse Calculator | Math & Statistics | Pending |
| 79 | `complex-number` | Complex Number Calculator | Math & Statistics | Pending |
| 80 | `sequence-calculator` | Arithmetic & Geometric Sequence Calculator | Math & Statistics | Pending |
| 81 | `series-sum` | Series Sum Calculator | Math & Statistics | Pending |
| 82 | `permutation` | Permutation Calculator | Math & Statistics | Pending |
| 83 | `combination` | Combination Calculator | Math & Statistics | Pending |
| 84 | `probability` | Probability Calculator | Math & Statistics | Pending |
| 85 | `mean-median-mode` | Mean Median Mode Calculator | Math & Statistics | Pending |
| 86 | `variance-standard-deviation` | Variance & Standard Deviation Calculator | Math & Statistics | Pending |
| 87 | `z-score` | Z-Score Calculator | Math & Statistics | Pending |
| 88 | `correlation` | Correlation Calculator | Math & Statistics | Pending |
| 89 | `linear-regression` | Linear Regression Calculator | Math & Statistics | Pending |
| 90 | `confidence-interval` | Confidence Interval Calculator | Math & Statistics | Pending |
| 91 | `age-calculator` | Age Calculator | Date & Time | Pending |
| 92 | `date-difference` | Date Difference Calculator | Date & Time | Pending |
| 93 | `add-days` | Add Days Calculator | Date & Time | Pending |
| 94 | `subtract-days` | Subtract Days Calculator | Date & Time | Pending |
| 95 | `business-days` | Business Days Calculator | Date & Time | Pending |
| 96 | `working-days` | Working Days Calculator | Date & Time | Pending |
| 97 | `iso-week` | ISO Week Number Calculator | Date & Time | Pending |
| 98 | `day-of-year` | Day of Year Calculator | Date & Time | Pending |
| 99 | `days-in-month` | Days in Month Calculator | Date & Time | Pending |
| 100 | `leap-year` | Leap Year Checker | Date & Time | Pending |
| 101 | `calendar-month` | Calendar Month View | Date & Time | Pending |
| 102 | `recurring-date` | Recurring Date Calculator | Date & Time | Pending |
| 103 | `term-duration` | Term Duration Calculator | Date & Time | Pending |
| 104 | `time-duration` | Time Duration Calculator | Date & Time | Pending |
| 105 | `time-difference` | Time Difference Calculator | Date & Time | Pending |
| 106 | `add-time` | Add Time Calculator | Date & Time | Pending |
| 107 | `subtract-time` | Subtract Time Calculator | Date & Time | Pending |
| 108 | `countdown-timer` | Countdown Timer | Date & Time | Pending |
| 109 | `event-countdown` | Event Date Countdown | Date & Time | Pending |
| 110 | `date-to-unix` | Date to Unix Timestamp | Date & Time | Pending |
| 111 | `unix-to-date` | Unix Timestamp to Date | Date & Time | Pending |
| 112 | `world-clock` | World Clock | Date & Time | Pending |
| 113 | `timezone-converter` | Time Zone Converter | Date & Time | Pending |
| 114 | `utc-offset` | UTC Offset Calculator | Date & Time | Pending |
| 115 | `meeting-time-planner` | Meeting Time Planner | Date & Time | Pending |
| 116 | `length-converter` | Length Converter | Unit & Data Conversion | Pending |
| 117 | `mass-converter` | Weight / Mass Converter | Unit & Data Conversion | Pending |
| 118 | `temperature-converter` | Temperature Converter | Unit & Data Conversion | Pending |
| 119 | `area-converter` | Area Unit Converter | Unit & Data Conversion | Pending |
| 120 | `volume-converter` | Volume Unit Converter | Unit & Data Conversion | Pending |
| 121 | `speed-converter` | Speed Converter | Unit & Data Conversion | Pending |
| 122 | `pressure-converter` | Pressure Converter | Unit & Data Conversion | Pending |
| 123 | `energy-converter` | Energy Converter | Unit & Data Conversion | Pending |
| 124 | `power-converter` | Power Converter | Unit & Data Conversion | Pending |
| 125 | `frequency-converter` | Frequency Converter | Unit & Data Conversion | Pending |
| 126 | `angle-converter` | Angle Converter | Unit & Data Conversion | Pending |
| 127 | `fuel-economy-converter` | Fuel Economy Converter | Unit & Data Conversion | Pending |
| 128 | `density-converter` | Density Converter | Unit & Data Conversion | Pending |
| 129 | `cooking-measurement-converter` | Cooking Measurement Converter | Unit & Data Conversion | Pending |
| 130 | `data-storage-converter` | Data Storage Converter | Unit & Data Conversion | Pending |
| 131 | `data-transfer-speed-converter` | Data Transfer Speed Converter | Unit & Data Conversion | Pending |
| 132 | `download-time-estimator` | Download Time Estimator | Unit & Data Conversion | Pending |
| 133 | `number-base-converter` | Number Base Converter | Unit & Data Conversion | Pending |
| 134 | `roman-numeral-converter` | Roman Numeral Converter | Unit & Data Conversion | Pending |
| 135 | `paper-size-converter` | Paper Size Converter | Unit & Data Conversion | Pending |
| 136 | `word-counter` | Word Counter | Developer & Text Tools | Pending |
| 137 | `character-counter` | Character Counter | Developer & Text Tools | Pending |
| 138 | `sentence-counter` | Sentence Counter | Developer & Text Tools | Pending |
| 139 | `paragraph-counter` | Paragraph Counter | Developer & Text Tools | Pending |
| 140 | `reading-time-calculator` | Reading Time Calculator | Developer & Text Tools | Pending |
| 141 | `case-converter` | Case Converter | Developer & Text Tools | Pending |
| 142 | `text-reverser` | Text Reverser | Developer & Text Tools | Pending |
| 143 | `duplicate-line-remover` | Duplicate Line Remover | Developer & Text Tools | Pending |
| 144 | `text-compare-diff` | Text Compare / Diff Tool | Developer & Text Tools | Pending |
| 145 | `whitespace-cleaner` | Whitespace Cleaner | Developer & Text Tools | Pending |
| 146 | `line-sorter` | Line Sorter | Developer & Text Tools | Pending |
| 147 | `text-to-slug-generator` | Text-to-Slug Generator | Developer & Text Tools | Pending |
| 148 | `html-entity-encoder-decoder` | HTML Entity Encoder / Decoder | Developer & Text Tools | Pending |
| 149 | `url-encoder-decoder` | URL Encoder / Decoder | Developer & Text Tools | Pending |
| 150 | `base64-encoder-decoder` | Base64 Encoder / Decoder | Developer & Text Tools | Pending |
| 151 | `json-formatter-validator` | JSON Formatter & Validator | Developer & Text Tools | Pending |
| 152 | `html-formatter` | HTML Formatter | Developer & Text Tools | Pending |
| 153 | `css-formatter` | CSS Formatter | Developer & Text Tools | Pending |
| 154 | `javascript-formatter` | JavaScript Formatter | Developer & Text Tools | Pending |
| 155 | `html-css-js-minifier` | HTML/CSS/JS Minifier | Developer & Text Tools | Pending |
| 156 | `uuid-generator` | UUID Generator | Developer & Text Tools | Pending |
| 157 | `regex-tester` | Regex Tester (safe local matching) | Developer & Text Tools | Pending |
| 158 | `color-code-converter` | Color Code Converter (HEX/RGB/HSL) | Developer & Text Tools | Pending |
| 159 | `unix-timestamp-unit-helper` | Unix Timestamp Unit Helper | Developer & Text Tools | Pending |
| 160 | `markdown-previewer` | Markdown Previewer | Developer & Text Tools | Pending |
| 161 | `gpa-calculator` | GPA Calculator | Education & Study | Pending |
| 162 | `cgpa-calculator` | CGPA Calculator | Education & Study | Pending |
| 163 | `grade-calculator` | Grade Calculator | Education & Study | Pending |
| 164 | `exam-percentage-calculator` | Exam Percentage Calculator | Education & Study | Pending |
| 165 | `marks-required-calculator` | Marks Required Calculator | Education & Study | Pending |
| 166 | `weighted-grade-calculator` | Weighted Grade Calculator | Education & Study | Pending |
| 167 | `final-exam-grade-calculator` | Final Exam Grade Calculator | Education & Study | Pending |
| 168 | `semester-gpa-planner` | Semester GPA Planner | Education & Study | Pending |
| 169 | `attendance-percentage-calculator` | Attendance Percentage Calculator | Education & Study | Pending |
| 170 | `study-time-planner` | Study Time Planner | Education & Study | Pending |
| 171 | `reading-schedule-planner` | Reading Schedule Planner | Education & Study | Pending |
| 172 | `assignment-grade-tracker` | Assignment Grade Tracker | Education & Study | Pending |
| 173 | `concrete-volume-calculator` | Concrete Volume Calculator | Home & Construction | Pending |
| 174 | `brick-quantity-estimator` | Brick Quantity Estimator | Home & Construction | Pending |
| 175 | `cement-sand-aggregate-estimator` | Cement / Sand / Aggregate Estimator | Home & Construction | Pending |
| 176 | `paint-quantity-calculator` | Paint Quantity Calculator | Home & Construction | Pending |
| 177 | `tile-quantity-calculator` | Tile Quantity Calculator | Home & Construction | Pending |
| 178 | `flooring-material-estimator` | Flooring Material Estimator | Home & Construction | Pending |
| 179 | `roofing-area-calculator` | Roofing Area Calculator | Home & Construction | Pending |
| 180 | `room-area-calculator` | Room Area Calculator | Home & Construction | Pending |
| 181 | `wall-area-calculator` | Wall Area Calculator | Home & Construction | Pending |
| 182 | `gravel-volume-calculator` | Gravel Volume Calculator | Home & Construction | Pending |
| 183 | `fence-material-estimator` | Fence Material Estimator | Home & Construction | Pending |
| 184 | `fuel-cost-calculator` | Fuel Cost Calculator | Everyday Life | Pending |
| 185 | `electricity-bill-estimator` | Electricity Bill Estimator | Everyday Life | Pending |
| 186 | `bill-split-calculator` | Bill Split Calculator | Everyday Life | Pending |
| 187 | `unit-price-comparator` | Unit Price Comparator | Everyday Life | Pending |
| 188 | `sales-commission-calculator` | Sales Commission Calculator | Everyday Life | Pending |
| 189 | `study-topic-organizer` | Study Topic Organizer | Education & Study | Pending |
| 190 | `qr-code-generator` | QR Code Generator | Developer & Text Tools | Pending |
| 191 | `sleep-duration-calculator` | Sleep Duration Calculator | Health & Wellness | Pending |
| 192 | `bedtime-planner` | Bedtime Planner | Health & Wellness | Pending |
| 193 | `wake-up-time-planner` | Wake-up Time Planner | Health & Wellness | Pending |
| 194 | `sleep-schedule-consistency-tracker` | Sleep Schedule Consistency Tracker | Health & Wellness | Pending |
| 195 | `sleep-log-summary` | Sleep Log Summary | Health & Wellness | Pending |
| 196 | `running-pace-calculator` | Running Pace Calculator | Health & Activity | Pending |
| 197 | `running-speed-calculator` | Running Speed Calculator | Health & Activity | Pending |
| 198 | `distance-time-pace-calculator` | Distance-Time-Pace Calculator | Health & Activity | Pending |
| 199 | `race-finish-time-predictor` | Race Finish Time Predictor | Health & Activity | Pending |
| 200 | `race-split-calculator` | Race Split Calculator | Health & Activity | Pending |
| 201 | `walking-pace-calculator` | Walking Pace Calculator | Health & Activity | Pending |
| 202 | `hiking-time-estimator` | Hiking Time Estimator | Health & Activity | Pending |
| 203 | `cycling-speed-calculator` | Cycling Speed Calculator | Health & Activity | Pending |
| 204 | `cycling-time-distance-calculator` | Cycling Time & Distance Calculator | Health & Activity | Pending |
| 205 | `swimming-pace-calculator` | Swimming Pace Calculator | Health & Activity | Pending |
| 206 | `swimming-interval-planner` | Swimming Split Calculator | Health & Activity | Pending |
| 207 | `rowing-pace-calculator` | Rowing Pace Calculator | Health & Activity | Pending |
| 208 | `exercise-session-duration-calculator` | Session Duration Calculator | Health & Wellness | Pending |
| 209 | `interval-training-timer` | Interval Schedule Calculator | Health & Wellness | Pending |
| 210 | `rest-interval-planner` | Gap Duration Calculator | Health & Wellness | Pending |
| 211 | `workout-session-planner-time-only` | Time Block Planner | Health & Wellness | Pending |
| 212 | `weekly-activity-minutes-tracker` | Weekly Time Log Summary | Health & Wellness | Pending |
| 213 | `activity-goal-progress-tracker` | User-Defined Progress Calculator | Health & Wellness | Pending |
| 214 | `step-to-distance-converter` | Step-to-Distance Converter | Health & Activity | Pending |
| 215 | `distance-to-step-estimator` | Distance-to-Step Estimator | Health & Activity | Pending |
| 216 | `elevation-gain-rate-calculator` | Elevation Gain Rate Calculator | Health & Activity | Pending |
| 217 | `hiking-elevation-pace-calculator` | Hiking Elevation Pace Calculator | Health & Activity | Pending |
| 218 | `breathing-exercise-timer` | Pattern Duration Calculator | Health & Wellness | Pending |
| 219 | `meditation-session-planner` | Meditation Session Planner | Health & Wellness | Pending |
| 220 | `hydration-log-tracker` | Hydration Log Tracker | Health & Wellness | Pending |

## 5. Priority execution plan

### P0 — Measurement and crawl baseline
- Obtain Search Console ownership and inspect indexing, sitemap processing, query/page impressions, and URL Inspection for representative routes from every family.
- Confirm live HTTP status, rendered HTML, canonical tags, title/description, robots directives, and mobile rendering.
- Establish baseline GA4 only after the owner supplies the correct measurement ID and confirms the intended privacy/consent behavior.
- Preserve the English-only production experience; do not expose unfinished locale choices.

### P1 — Trust and technical foundations
- Draft and verify About, Privacy, Terms, Contact and relevant disclaimers based on actual site behavior.
- Add social preview metadata and a valid favicon.
- Validate all 220 sitemap URLs against the registry; test for duplicates, broken routes, and query-state canonical behavior.
- Add automated SEO checks for title/description presence and uniqueness, canonical correctness, indexability, and structured-data consistency.

### P2 — 220-page content and keyword audit
- Score each tool for primary intent, keyword fit, unique title, useful meta description, introduction, formula explanation, worked example, assumptions/limitations, FAQs and related links.
- Prioritize high-intent tools with realistic competition and strong user value; do not target only the highest-volume head terms.
- Improve content in small, testable batches and preserve formulas, stable IDs and calculation behavior.
- Refresh `docs/KEYWORD_RESEARCH.md` for the current 220-tool portfolio.

### P3 — Mobile performance and UX
- Re-run mobile/desktop Lighthouse on the production baseline and representative calculator routes.
- Measure Core Web Vitals from field data when available; lab scores alone do not establish real-user performance.
- Check layout stability, keyboard access, tap targets, form labels, navigation, content hierarchy and ad-safe spacing.
- Keep ads absent during this growth phase; do not let future ad slots impair calculator usability.

### P4 — Organic growth monitoring
- Monitor Search Console impressions, clicks, CTR, average position and indexed pages.
- Use observed query data to refine titles/content; avoid guaranteed-ranking or guaranteed-traffic claims.
- Publish genuinely useful supporting guides only where they add information beyond the calculator itself.

## 6. Acceptance gates

- [ ] 220/220 inventory and sitemap alignment revalidated.
- [ ] 220/220 page-level SEO scorecards completed.
- [ ] No unintended noindex, robots block, broken canonical or duplicate route-state issue.
- [ ] Policy/contact pages are accurate and accessible.
- [ ] Search Console sitemap accepted and indexing exceptions reviewed.
- [ ] GA4 connected only with owner-supplied property ID and verified privacy behavior.
- [ ] Desktop/mobile route checks and Lighthouse/CLS reports reviewed.
- [ ] All code/content changes pass Finance CI, 220-tool functional audit, accessibility and candidate Lighthouse.
- [ ] Changes remain in a Draft PR until explicit approval; no automatic merge or deployment.

## 7. Official guidance consulted

- Google Search Essentials: https://developers.google.com/search/docs/essentials
- Google SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Search Console overview: https://developers.google.com/search/docs/monitor-debug/search-console-start

Google does not guarantee indexing or ranking. Helpful, original, reliable content and a good user experience take priority over keyword stuffing or repetitive template text.
