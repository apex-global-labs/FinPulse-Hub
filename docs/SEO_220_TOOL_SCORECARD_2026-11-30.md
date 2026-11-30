# FinPulse Hub — 220-Tool SEO Page-Level Scorecard

- Audit date: 2026-11-30
- Source baseline: `main` at `240256f65f6cd69a154f1f81330d8f1002ef01d7`
- Scorecard branch: `feat/seo-organic-growth-phase-1`
- Scope: exact 220-tool production inventory from `tool-category-mapping.json`
- Purpose: evidence queue for individual page reviews; this is not a claim that every route is indexed or search-ready.

## How to read this scorecard

- **Tool-specific name/description = Present:** a name and description exist in the source inventory/runtime.
- **Title = Generated from tool data:** the runtime creates a title using the tool name plus a shared template. The final wording must be reviewed for accuracy, intent and boilerplate.
- **Canonical = Dynamic; test needed:** runtime sets the selected tool query URL as canonical and removes input-state parameters. This must be checked on rendered pages and against original HTML.
- **Structured data = Generated; validate rendered output:** SoftwareApplication and FAQPage JSON-LD are created at runtime from page content. The visible content and JSON-LD must match.
- **Content quality = Pending:** existence of an intro/FAQ does not prove it is sufficiently distinctive, accurate or useful. Each page needs a human content/intent review.
- Math & Statistics Batches 1–5 plus the Date & Time pages in Batch 5 now have tool-specific title/meta/content drafts and passing rendered SEO checks for 60 routes. They remain not Ready until editorial review and broader quality assessment.
- No row is marked Ready until actual page output, title/description, canonical, FAQ quality and mobile route have been checked.

## Source-family inventory

| Source file | Tool count |
|---|---:|
| `app.js` | 45 |
| `math-tools.js` | 25 |
| `advanced-math-tools.js` | 20 |
| `date-time-tools.js` | 25 |
| `unit-converter-tools.js` | 20 |
| `developer-tools.js` | 20 |
| `education-lifestyle-tools.js` | 20 |
| `lifestyle-tools.js` | 15 |
| `health-activity-tools.js` | 15 |
| `health-wellness-tools.js` | 15 |

## 220 individual page records

| # | Stable ID | Calculator | Category | Name/description | Title | Canonical | Structured data | Content quality |
|---:|---|---|---|---|---|---|---|---|
| 001 | `currency` | Currency Converter | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 002 | `mortgage` | Mortgage Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 003 | `loan` | Loan Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 004 | `emi` | EMI Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 005 | `compound` | Compound Interest Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 006 | `percentage` | Percentage Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 007 | `tip` | Tip Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 008 | `car` | Auto / Car Loan Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 009 | `amortization` | Loan Amortization Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 010 | `savings` | Savings Goal Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 011 | `freelance` | Freelance Hourly Rate Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 012 | `margin` | Profit Margin Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 013 | `affordability` | Mortgage Affordability Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 014 | `payoff` | Mortgage Payoff & Extra Payment Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 015 | `refinance` | Mortgage Refinance Comparison | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 016 | `personal-loan` | Personal Loan Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 017 | `student-loan` | Student Loan Repayment Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 018 | `simple-interest` | Simple Interest Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 019 | `retirement` | Retirement Savings Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 020 | `401k` | 401k Contribution Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 021 | `ira` | Roth vs Traditional IRA Comparison | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 022 | `inflation` | Inflation Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 023 | `cd` | CD Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 024 | `apy` | APY Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 025 | `tax` | Tax Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 026 | `income-tax` | Income Tax Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 027 | `sales-tax` | Sales Tax Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 028 | `vat-gst` | VAT / GST Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 029 | `tax-refund` | Tax Refund Estimator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 030 | `salary` | Salary Take-Home Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 031 | `paycheck` | Paycheck Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 032 | `payroll` | Payroll Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 033 | `overtime` | Overtime Pay Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 034 | `discount` | Discount Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 035 | `exchange-fees` | Exchange Fee & Markup Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 036 | `transfer-compare` | International Money Transfer Cost Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 037 | `freelance-project` | Freelance Project Pricing Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 038 | `freelancer-net-income` | Freelancer Net Income After Costs Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 039 | `markup` | Markup Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 040 | `break-even` | Break-even Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 041 | `business-roi` | Business ROI Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 042 | `cash-flow` | Cash Flow Projection Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 043 | `rental-yield` | Rental Yield Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 044 | `emergency-fund` | Emergency Fund Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 045 | `net-worth` | Net Worth Calculator | Finance & Money | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Pending |
| 046 | `basic-arithmetic` | Basic Arithmetic Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 2 content draft; worked examples and browser checks passed; editorial review pending |
| 047 | `fraction` | Fraction Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 1 content draft; worked examples and browser checks passed; editorial review pending |
| 048 | `mixed-number` | Mixed Number Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 2 content draft; worked examples and browser checks passed; editorial review pending |
| 049 | `decimal-fraction` | Decimal to Fraction Converter | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 1 content draft; worked examples and browser checks passed; editorial review pending |
| 050 | `ratio` | Ratio Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 1 content draft; worked examples and browser checks passed; editorial review pending |
| 051 | `proportion` | Proportion Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 2 content draft; worked examples and browser checks passed; editorial review pending |
| 052 | `average` | Average Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 1 content draft; worked examples and browser checks passed; editorial review pending |
| 053 | `percentage-change` | Percentage Change Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 1 content draft; worked examples and browser checks passed; editorial review pending |
| 054 | `percent-error` | Percent Error Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 2 content draft; worked examples and browser checks passed; editorial review pending |
| 055 | `rounding` | Rounding Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 2 content draft; worked examples and browser checks passed; editorial review pending |
| 056 | `significant-figures` | Significant Figures Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 1 content draft; worked examples and browser checks passed; editorial review pending |
| 057 | `scientific-notation` | Scientific Notation Converter | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 2 content draft; worked examples and browser checks passed; editorial review pending |
| 058 | `exponent` | Exponent Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 2 content draft; worked examples and browser checks passed; editorial review pending |
| 059 | `square-root` | Square Root Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 1 content draft; worked examples and browser checks passed; editorial review pending |
| 060 | `cube-root` | Cube Root Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 2 content draft; worked examples and browser checks passed; editorial review pending |
| 061 | `nth-root` | Nth Root Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 2 content draft; worked examples and browser checks passed; editorial review pending |
| 062 | `factorial` | Factorial Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 1 content draft; worked examples and browser checks passed; editorial review pending |
| 063 | `gcd` | GCD Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 2 content draft; worked examples and browser checks passed; editorial review pending |
| 064 | `lcm` | LCM Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA pending CI | Dynamic; rendered canonical test added | SoftwareApplication + FAQPage; visible/schema parity test added | Batch 3 content draft; worked examples and domain tests added; CI pending |
| 065 | `prime-checker` | Prime Number Checker | Math & Statistics | Present | Tool-specific title override; rendered QA pending CI | Dynamic; rendered canonical test added | SoftwareApplication + FAQPage; visible/schema parity test added | Batch 3 content draft; worked examples and domain tests added; CI pending |
| 066 | `prime-factorization` | Prime Factorization Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA pending CI | Dynamic; rendered canonical test added | SoftwareApplication + FAQPage; visible/schema parity test added | Batch 3 content draft; worked examples and domain tests added; CI pending |
| 067 | `modulo` | Modulo / Remainder Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA pending CI | Dynamic; rendered canonical test added | SoftwareApplication + FAQPage; visible/schema parity test added | Batch 3 content draft; worked examples and domain tests added; CI pending |
| 068 | `pythagorean` | Pythagorean Theorem Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA pending CI | Dynamic; rendered canonical test added | SoftwareApplication + FAQPage; visible/schema parity test added | Batch 3 content draft; worked examples and domain tests added; CI pending |
| 069 | `circle` | Circle Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA pending CI | Dynamic; rendered canonical test added | SoftwareApplication + FAQPage; visible/schema parity test added | Batch 3 content draft; worked examples and domain tests added; CI pending |
| 070 | `triangle-area` | Triangle Area Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA pending CI | Dynamic; rendered canonical test added | SoftwareApplication + FAQPage; visible/schema parity test added | Batch 3 content draft; worked examples and domain tests added; CI pending |
| 071 | `linear-equation` | Linear Equation Solver | Math & Statistics | Present | Tool-specific title override; rendered QA pending CI | Dynamic; rendered canonical test added | SoftwareApplication + FAQPage; visible/schema parity test added | Batch 3 content draft; worked examples and domain tests added; CI pending |
| 072 | `quadratic-equation` | Quadratic Equation Solver | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 1 content draft; worked examples and browser checks passed; editorial review pending |
| 073 | `simultaneous-equations` | Simultaneous Equations Solver | Math & Statistics | Present | Tool-specific title override; rendered QA pending CI | Dynamic; rendered canonical test added | SoftwareApplication + FAQPage; visible/schema parity test added | Batch 3 content draft; worked examples and domain tests added; CI pending |
| 074 | `polynomial-calculator` | Polynomial Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA pending CI | Dynamic; rendered canonical test added | SoftwareApplication + FAQPage; visible/schema parity test added | Batch 3 content draft; worked examples and domain tests added; CI pending |
| 075 | `logarithm` | Logarithm Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 4 content draft; worked examples and domain tests passed; editorial review pending |
| 076 | `matrix-operations` | Matrix Operations Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 4 content draft; worked examples and domain tests passed; editorial review pending |
| 077 | `matrix-determinant` | Matrix Determinant Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 4 content draft; worked examples and domain tests passed; editorial review pending |
| 078 | `matrix-inverse` | Matrix Inverse Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 4 content draft; worked examples and domain tests passed; editorial review pending |
| 079 | `complex-number` | Complex Number Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 4 content draft; worked examples and domain tests passed; editorial review pending |
| 080 | `sequence-calculator` | Arithmetic & Geometric Sequence Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 4 content draft; worked examples and domain tests passed; editorial review pending |
| 081 | `series-sum` | Series Sum Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 4 content draft; worked examples and domain tests passed; editorial review pending |
| 082 | `permutation` | Permutation Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 4 content draft; worked examples and domain tests passed; editorial review pending |
| 083 | `combination` | Combination Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 4 content draft; worked examples and domain tests passed; editorial review pending |
| 084 | `probability` | Probability Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 4 content draft; worked examples and domain tests passed; editorial review pending |
| 085 | `mean-median-mode` | Mean Median Mode Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 1 content draft; worked examples and browser checks passed; editorial review pending |
| 086 | `variance-standard-deviation` | Variance & Standard Deviation Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 5 content draft; source/domain and rendered checks passed; editorial review pending |
| 087 | `z-score` | Z-Score Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 5 content draft; source/domain and rendered checks passed; editorial review pending |
| 088 | `correlation` | Correlation Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 5 content draft; source/domain and rendered checks passed; editorial review pending |
| 089 | `linear-regression` | Linear Regression Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 5 content draft; source/domain and rendered checks passed; editorial review pending |
| 090 | `confidence-interval` | Confidence Interval Calculator | Math & Statistics | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 5 content draft; source/domain and rendered checks passed; editorial review pending |
| 091 | `age-calculator` | Age Calculator | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 5 content draft; source/domain and rendered checks passed; editorial review pending |
| 092 | `date-difference` | Date Difference Calculator | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 5 content draft; source/domain and rendered checks passed; editorial review pending |
| 093 | `add-days` | Add Days Calculator | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 5 content draft; source/domain and rendered checks passed; editorial review pending |
| 094 | `subtract-days` | Subtract Days Calculator | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 5 content draft; source/domain and rendered checks passed; editorial review pending |
| 095 | `business-days` | Business Days Calculator | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 5 content draft; source/domain and rendered checks passed; editorial review pending |
| 096 | `working-days` | Working Days Calculator | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 5 content draft; source/domain and rendered checks passed; editorial review pending |
| 097 | `iso-week` | ISO Week Number Calculator | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 5 content draft; source/domain and rendered checks passed; editorial review pending |
| 098 | `day-of-year` | Day of Year Calculator | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 5 content draft; source/domain and rendered checks passed; editorial review pending |
| 099 | `days-in-month` | Days in Month Calculator | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 5 content draft; source/domain and rendered checks passed; editorial review pending |
| 100 | `leap-year` | Leap Year Checker | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 5 content draft; source/domain and rendered checks passed; editorial review pending |
| 101 | `calendar-month` | Calendar Month View | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 5 content draft; source/domain and rendered checks passed; editorial review pending |
| 102 | `recurring-date` | Recurring Date Calculator | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 5 content draft; source/domain and rendered checks passed; editorial review pending |
| 103 | `term-duration` | Term Duration Calculator | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 5 content draft; source/domain and rendered checks passed; editorial review pending |
| 104 | `time-duration` | Time Duration Calculator | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 5 content draft; source/domain and rendered checks passed; editorial review pending |
| 105 | `time-difference` | Time Difference Calculator | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 5 content draft; source/domain and rendered checks passed; editorial review pending |
| 106 | `add-time` | Add Time Calculator | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 6 content draft; source/domain and rendered browser QA passed; editorial review pending |
| 107 | `subtract-time` | Subtract Time Calculator | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 6 content draft; source/domain and rendered browser QA passed; editorial review pending |
| 108 | `countdown-timer` | Countdown Timer | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 6 content draft; source/domain and rendered browser QA passed; editorial review pending |
| 109 | `event-countdown` | Event Date Countdown | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 6 content draft; source/domain and rendered browser QA passed; editorial review pending |
| 110 | `date-to-unix` | Date to Unix Timestamp | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 6 content draft; source/domain and rendered browser QA passed; editorial review pending |
| 111 | `unix-to-date` | Unix Timestamp to Date | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 6 content draft; source/domain and rendered browser QA passed; editorial review pending |
| 112 | `world-clock` | World Clock | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 6 content draft; source/domain and rendered browser QA passed; editorial review pending |
| 113 | `timezone-converter` | Time Zone Converter | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 6 content draft; source/domain and rendered browser QA passed; editorial review pending |
| 114 | `utc-offset` | UTC Offset Calculator | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 6 content draft; source/domain and rendered browser QA passed; editorial review pending |
| 115 | `meeting-time-planner` | Meeting Time Planner | Date & Time | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 6 content draft; source/domain and rendered browser QA passed; editorial review pending |
| 116 | `length-converter` | Length Converter | Unit & Data Conversion | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 6 content draft; source/domain and rendered browser QA passed; editorial review pending |
| 117 | `mass-converter` | Weight / Mass Converter | Unit & Data Conversion | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 6 content draft; source/domain and rendered browser QA passed; editorial review pending |
| 118 | `temperature-converter` | Temperature Converter | Unit & Data Conversion | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 6 content draft; source/domain and rendered browser QA passed; editorial review pending |
| 119 | `area-converter` | Area Unit Converter | Unit & Data Conversion | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 6 content draft; source/domain and rendered browser QA passed; editorial review pending |
| 120 | `volume-converter` | Volume Unit Converter | Unit & Data Conversion | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 6 content draft; source/domain and rendered browser QA passed; editorial review pending |
| 121 | `speed-converter` | Speed Converter | Unit & Data Conversion | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 6 content draft; source/domain and rendered browser QA passed; editorial review pending |
| 122 | `pressure-converter` | Pressure Converter | Unit & Data Conversion | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 6 content draft; source/domain and rendered browser QA passed; editorial review pending |
| 123 | `energy-converter` | Energy Converter | Unit & Data Conversion | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 6 content draft; source/domain and rendered browser QA passed; editorial review pending |
| 124 | `power-converter` | Power Converter | Unit & Data Conversion | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 6 content draft; source/domain and rendered browser QA passed; editorial review pending |
| 125 | `frequency-converter` | Frequency Converter | Unit & Data Conversion | Present | Tool-specific title override; rendered QA passed | Dynamic; rendered canonical check passed | SoftwareApplication + FAQPage; visible/schema parity passed | Batch 6 content draft; source/domain and rendered browser QA passed; editorial review pending |
| 126 | `angle-converter` | Angle Converter | Unit & Data Conversion | Present | Tool-specific title; rendered QA passed | Dynamic; rendered canonical passed | SoftwareApplication + FAQPage parity passed | Batch 7 QA passed; editorial review pending |
| 127 | `fuel-economy-converter` | Fuel Economy Converter | Unit & Data Conversion | Present | Tool-specific title; rendered QA passed | Dynamic; rendered canonical passed | SoftwareApplication + FAQPage parity passed | Batch 7 QA passed; editorial review pending |
| 128 | `density-converter` | Density Converter | Unit & Data Conversion | Present | Tool-specific title; rendered QA passed | Dynamic; rendered canonical passed | SoftwareApplication + FAQPage parity passed | Batch 7 QA passed; editorial review pending |
| 129 | `cooking-measurement-converter` | Cooking Measurement Converter | Unit & Data Conversion | Present | Tool-specific title; rendered QA passed | Dynamic; rendered canonical passed | SoftwareApplication + FAQPage parity passed | Batch 7 QA passed; editorial review pending |
| 130 | `data-storage-converter` | Data Storage Converter | Unit & Data Conversion | Present | Tool-specific title; rendered QA passed | Dynamic; rendered canonical passed | SoftwareApplication + FAQPage parity passed | Batch 7 QA passed; editorial review pending |
| 131 | `data-transfer-speed-converter` | Data Transfer Speed Converter | Unit & Data Conversion | Present | Tool-specific title; rendered QA passed | Dynamic; rendered canonical passed | SoftwareApplication + FAQPage parity passed | Batch 7 QA passed; editorial review pending |
| 132 | `download-time-estimator` | Download Time Estimator | Unit & Data Conversion | Present | Tool-specific title; rendered QA passed | Dynamic; rendered canonical passed | SoftwareApplication + FAQPage parity passed | Batch 7 QA passed; editorial review pending |
| 133 | `number-base-converter` | Number Base Converter | Unit & Data Conversion | Present | Tool-specific title; rendered QA passed | Dynamic; rendered canonical passed | SoftwareApplication + FAQPage parity passed | Batch 7 QA passed; editorial review pending |
| 134 | `roman-numeral-converter` | Roman Numeral Converter | Unit & Data Conversion | Present | Tool-specific title; rendered QA passed | Dynamic; rendered canonical passed | SoftwareApplication + FAQPage parity passed | Batch 7 QA passed; editorial review pending |
| 135 | `paper-size-converter` | Paper Size Converter | Unit & Data Conversion | Present | Tool-specific title; rendered QA passed | Dynamic; rendered canonical passed | SoftwareApplication + FAQPage parity passed | Batch 7 QA passed; editorial review pending |
| 136 | `word-counter` | Word Counter | Developer & Text Tools | Present | Tool-specific title; rendered QA passed | Dynamic; rendered canonical passed | SoftwareApplication + FAQPage parity passed | Batch 7 QA passed; editorial review pending |
| 137 | `character-counter` | Character Counter | Developer & Text Tools | Present | Tool-specific title; rendered QA passed | Dynamic; rendered canonical passed | SoftwareApplication + FAQPage parity passed | Batch 7 QA passed; editorial review pending |
| 138 | `sentence-counter` | Sentence Counter | Developer & Text Tools | Present | Tool-specific title; rendered QA passed | Dynamic; rendered canonical passed | SoftwareApplication + FAQPage parity passed | Batch 7 QA passed; editorial review pending |
| 139 | `paragraph-counter` | Paragraph Counter | Developer & Text Tools | Present | Tool-specific title; rendered QA passed | Dynamic; rendered canonical passed | SoftwareApplication + FAQPage parity passed | Batch 7 QA passed; editorial review pending |
| 140 | `reading-time-calculator` | Reading Time Calculator | Developer & Text Tools | Present | Tool-specific title; rendered QA passed | Dynamic; rendered canonical passed | SoftwareApplication + FAQPage parity passed | Batch 7 QA passed; editorial review pending |
| 141 | `case-converter` | Case Converter | Developer & Text Tools | Present | Tool-specific title; rendered QA passed | Dynamic; rendered canonical passed | SoftwareApplication + FAQPage parity passed | Batch 7 QA passed; editorial review pending |
| 142 | `text-reverser` | Text Reverser | Developer & Text Tools | Present | Tool-specific title; rendered QA passed | Dynamic; rendered canonical passed | SoftwareApplication + FAQPage parity passed | Batch 7 QA passed; editorial review pending |
| 143 | `duplicate-line-remover` | Duplicate Line Remover | Developer & Text Tools | Present | Tool-specific title; rendered QA passed | Dynamic; rendered canonical passed | SoftwareApplication + FAQPage parity passed | Batch 7 QA passed; editorial review pending |
| 144 | `text-compare-diff` | Text Compare / Diff Tool | Developer & Text Tools | Present | Tool-specific title; rendered QA passed | Dynamic; rendered canonical passed | SoftwareApplication + FAQPage parity passed | Batch 7 QA passed; editorial review pending |
| 145 | `whitespace-cleaner` | Whitespace Cleaner | Developer & Text Tools | Present | Tool-specific title; rendered QA passed | Dynamic; rendered canonical passed | SoftwareApplication + FAQPage parity passed | Batch 7 QA passed; editorial review pending |
| 146 | `line-sorter` | Line Sorter | Developer & Text Tools | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 8 rendered QA passed; editorial review pending |
| 147 | `text-to-slug-generator` | Text-to-Slug Generator | Developer & Text Tools | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 8 rendered QA passed; editorial review pending |
| 148 | `html-entity-encoder-decoder` | HTML Entity Encoder / Decoder | Developer & Text Tools | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 8 rendered QA passed; editorial review pending |
| 149 | `url-encoder-decoder` | URL Encoder / Decoder | Developer & Text Tools | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 8 rendered QA passed; editorial review pending |
| 150 | `base64-encoder-decoder` | Base64 Encoder / Decoder | Developer & Text Tools | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 8 rendered QA passed; editorial review pending |
| 151 | `json-formatter-validator` | JSON Formatter & Validator | Developer & Text Tools | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 8 rendered QA passed; editorial review pending |
| 152 | `html-formatter` | HTML Formatter | Developer & Text Tools | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 8 rendered QA passed; editorial review pending |
| 153 | `css-formatter` | CSS Formatter | Developer & Text Tools | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 8 rendered QA passed; editorial review pending |
| 154 | `javascript-formatter` | JavaScript Formatter | Developer & Text Tools | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 8 rendered QA passed; editorial review pending |
| 155 | `html-css-js-minifier` | HTML/CSS/JS Minifier | Developer & Text Tools | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 8 rendered QA passed; editorial review pending |
| 156 | `uuid-generator` | UUID Generator | Developer & Text Tools | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 8 rendered QA passed; editorial review pending |
| 157 | `regex-tester` | Regex Tester (safe local matching) | Developer & Text Tools | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 8 rendered QA passed; editorial review pending |
| 158 | `color-code-converter` | Color Code Converter (HEX/RGB/HSL) | Developer & Text Tools | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 8 rendered QA passed; editorial review pending |
| 159 | `unix-timestamp-unit-helper` | Unix Timestamp Unit Helper | Developer & Text Tools | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 8 rendered QA passed; editorial review pending |
| 160 | `markdown-previewer` | Markdown Previewer | Developer & Text Tools | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 8 rendered QA passed; editorial review pending |
| 161 | `gpa-calculator` | GPA Calculator | Education & Study | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 8 rendered QA passed; editorial review pending |
| 162 | `cgpa-calculator` | CGPA Calculator | Education & Study | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 8 rendered QA passed; editorial review pending |
| 163 | `grade-calculator` | Grade Calculator | Education & Study | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 8 rendered QA passed; editorial review pending |
| 164 | `exam-percentage-calculator` | Exam Percentage Calculator | Education & Study | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 8 rendered QA passed; editorial review pending |
| 165 | `marks-required-calculator` | Marks Required Calculator | Education & Study | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 8 rendered QA passed; editorial review pending |
| 166 | `weighted-grade-calculator` | Weighted Grade Calculator | Education & Study | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 9 rendered QA passed; editorial review pending |
| 167 | `final-exam-grade-calculator` | Final Exam Grade Calculator | Education & Study | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 9 rendered QA passed; editorial review pending |
| 168 | `semester-gpa-planner` | Semester GPA Planner | Education & Study | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 9 rendered QA passed; editorial review pending |
| 169 | `attendance-percentage-calculator` | Attendance Percentage Calculator | Education & Study | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 9 rendered QA passed; editorial review pending |
| 170 | `study-time-planner` | Study Time Planner | Education & Study | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 9 rendered QA passed; editorial review pending |
| 171 | `reading-schedule-planner` | Reading Schedule Planner | Education & Study | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 9 rendered QA passed; editorial review pending |
| 172 | `assignment-grade-tracker` | Assignment Grade Tracker | Education & Study | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 9 rendered QA passed; editorial review pending |
| 173 | `concrete-volume-calculator` | Concrete Volume Calculator | Home & Construction | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 9 rendered QA passed; editorial review pending |
| 174 | `brick-quantity-estimator` | Brick Quantity Estimator | Home & Construction | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 9 rendered QA passed; editorial review pending |
| 175 | `cement-sand-aggregate-estimator` | Cement / Sand / Aggregate Estimator | Home & Construction | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 9 rendered QA passed; editorial review pending |
| 176 | `paint-quantity-calculator` | Paint Quantity Calculator | Home & Construction | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 9 rendered QA passed; editorial review pending |
| 177 | `tile-quantity-calculator` | Tile Quantity Calculator | Home & Construction | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 9 rendered QA passed; editorial review pending |
| 178 | `flooring-material-estimator` | Flooring Material Estimator | Home & Construction | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 9 rendered QA passed; editorial review pending |
| 179 | `roofing-area-calculator` | Roofing Area Calculator | Home & Construction | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 9 rendered QA passed; editorial review pending |
| 180 | `room-area-calculator` | Room Area Calculator | Home & Construction | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 9 rendered QA passed; editorial review pending |
| 181 | `wall-area-calculator` | Wall Area Calculator | Home & Construction | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 9 rendered QA passed; editorial review pending |
| 182 | `gravel-volume-calculator` | Gravel Volume Calculator | Home & Construction | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 9 rendered QA passed; editorial review pending |
| 183 | `fence-material-estimator` | Fence Material Estimator | Home & Construction | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 9 rendered QA passed; editorial review pending |
| 184 | `fuel-cost-calculator` | Fuel Cost Calculator | Everyday Life | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 9 rendered QA passed; editorial review pending |
| 185 | `electricity-bill-estimator` | Electricity Bill Estimator | Everyday Life | Present | Tool-specific title; includes visible H2 | Dynamic; rendered canonical assertion added | SoftwareApplication + FAQPage; parity assertion added | Batch 9 rendered QA passed; editorial review pending |
| 186 | `bill-split-calculator` | Bill Split Calculator | Everyday Life | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 187 | `unit-price-comparator` | Unit Price Comparator | Everyday Life | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 188 | `sales-commission-calculator` | Sales Commission Calculator | Everyday Life | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 189 | `study-topic-organizer` | Study Topic Organizer | Education & Study | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 190 | `qr-code-generator` | QR Code Generator | Developer & Text Tools | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 191 | `sleep-duration-calculator` | Sleep Duration Calculator | Health & Wellness | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 192 | `bedtime-planner` | Bedtime Planner | Health & Wellness | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 193 | `wake-up-time-planner` | Wake-up Time Planner | Health & Wellness | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 194 | `sleep-schedule-consistency-tracker` | Sleep Schedule Consistency Tracker | Health & Wellness | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 195 | `sleep-log-summary` | Sleep Log Summary | Health & Wellness | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 196 | `running-pace-calculator` | Running Pace Calculator | Health & Activity | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 197 | `running-speed-calculator` | Running Speed Calculator | Health & Activity | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 198 | `distance-time-pace-calculator` | Distance-Time-Pace Calculator | Health & Activity | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 199 | `race-finish-time-predictor` | Race Finish Time Predictor | Health & Activity | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 200 | `race-split-calculator` | Race Split Calculator | Health & Activity | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 201 | `walking-pace-calculator` | Walking Pace Calculator | Health & Activity | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 202 | `hiking-time-estimator` | Hiking Time Estimator | Health & Activity | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 203 | `cycling-speed-calculator` | Cycling Speed Calculator | Health & Activity | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 204 | `cycling-time-distance-calculator` | Cycling Time & Distance Calculator | Health & Activity | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 205 | `swimming-pace-calculator` | Swimming Pace Calculator | Health & Activity | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 206 | `swimming-interval-planner` | Swimming Split Calculator | Health & Activity | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 207 | `rowing-pace-calculator` | Rowing Pace Calculator | Health & Activity | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 208 | `exercise-session-duration-calculator` | Session Duration Calculator | Health & Wellness | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 209 | `interval-training-timer` | Interval Schedule Calculator | Health & Wellness | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 210 | `rest-interval-planner` | Gap Duration Calculator | Health & Wellness | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 211 | `workout-session-planner-time-only` | Time Block Planner | Health & Wellness | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 212 | `weekly-activity-minutes-tracker` | Weekly Time Log Summary | Health & Wellness | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 213 | `activity-goal-progress-tracker` | User-Defined Progress Calculator | Health & Wellness | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 214 | `step-to-distance-converter` | Step-to-Distance Converter | Health & Activity | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 215 | `distance-to-step-estimator` | Distance-to-Step Estimator | Health & Activity | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 216 | `elevation-gain-rate-calculator` | Elevation Gain Rate Calculator | Health & Activity | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 217 | `hiking-elevation-pace-calculator` | Hiking Elevation Pace Calculator | Health & Activity | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 218 | `breathing-exercise-timer` | Pattern Duration Calculator | Health & Wellness | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 219 | `meditation-session-planner` | Meditation Session Planner | Health & Wellness | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |
| 220 | `hydration-log-tracker` | Hydration Log Tracker | Health & Wellness | Present | Generated from tool data | Dynamic; test needed | Generated; validate rendered output | Source-backed content draft added; rendered QA pending |

## Initial portfolio-level findings

1. All 220 tools are represented in the canonical source mapping.
2. The runtime uses a common title template: `Free [Tool Name] Online - Instant & Accurate | FinPulse Hub`. Google advises concise, descriptive and distinct titles and warns against repetitive boilerplate; every title needs page-specific review.
3. The runtime builds meta descriptions from a shared template plus the tool description and truncates to 160 characters. Every description needs a check for truncation, duplication and alignment with actual function.
4. The calculator page body includes the tool name, category, description, calculator controls and an About/FAQ content block. The FAQ may come from tool-specific data, category/batch defaults or generic fallback; confirm each page's FAQ is genuinely useful.
5. The current client-side renderer updates title, description, canonical and JSON-LD after selecting a tool. Confirm Google can render and index the final content; compare initial response HTML with rendered DOM.
6. This scorecard is a source inventory and audit queue, not a search-ranking prediction.

## Next review order

1. Finance & Money (high commercial/search intent; check assumptions and financial disclaimers).
2. Math & Statistics (verify explanations, formulas, examples and edge cases).
3. Unit & Data Conversion (verify supported units and conversion precision).
4. Date & Time (verify timezone, daylight-saving and date-boundary assumptions).
5. Developer & Text Tools (verify browser-local processing claims and privacy accuracy).
6. Education, Home & Construction, Everyday Life, Health & Activity, Health & Wellness (verify safety/limitations and avoid unsupported claims).

## Per-page acceptance criteria

A page may be marked **Ready** only when all are evidenced:
- Accurate, unique title and concise meta description matching the actual calculator.
- Distinct, helpful visible explanation written for the user's task, not keyword-stuffed filler.
- Correct formula or method, worked example where useful, assumptions, limitations and common errors.
- FAQ answers are tool-specific, correct and visible; structured data mirrors visible content.
- Correct canonical, crawlable internal links and no unintended noindex/robots restriction.
- Rendered route returns successfully and its text is visible to Googlebot.
- Mobile layout, accessibility and calculator interaction work without console/runtime errors.

## Sources and guidance

Google Search Essentials: https://developers.google.com/search/docs/essentials
Google JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
Google title link guidance: https://developers.google.com/search/docs/appearance/title-link

No keyword stuffing, copied content, fabricated reviews/ratings, or guaranteed ranking claims.

## Math & Statistics — Batch 4 QA update (2026-11-30)

- Batch 4 covers stable IDs 075–084: `logarithm`, `matrix-operations`, `matrix-determinant`, `matrix-inverse`, `complex-number`, `sequence-calculator`, `series-sum`, `permutation`, `combination`, and `probability`.
- All 10 records use the existing `FINANCE_SEO_CONTENT` map and renderer. Each has tool-specific title/meta, explanation/method, worked example, assumptions, exclusions and four FAQs. No duplicate content engine or registry was added; calculation formulas/engines and stable routes were not changed.
- Source/domain tests passed for all 10 records, including worked-example checks and documented domain boundaries.
- Rendered SEO browser suite passed 40/40 Math route cases across Batches 1–4. Assertions cover rendered title, meta description, canonical, visible FAQ content, SoftwareApplication JSON-LD, FAQPage JSON-LD and visible/schema parity. The full browser job reported 56 passed, 0 failed.
- Finance Calculator CI [run #46435222771](https://github.com/apex-global-labs/FinPulse-Hub/actions/runs/46435222771): SUCCESS on candidate PR head `37a014a7cbafe4f23e833b8b16d0cd9524488706`. `npm run check`, `npm test`, Frankfurter API verification, Desktop/Mobile Browser Regression and 220-tool functional audit artifact upload all passed.
- 220-tool functional audit artifact: [download from CI run](https://github.com/apex-global-labs/FinPulse-Hub/actions/runs/46435222771/artifacts/15386664318). The browser test executed representative interactions for all 220 registered tools in desktop and mobile Chromium.
- Candidate Lighthouse/CLS [run #46435222839](https://github.com/apex-global-labs/FinPulse-Hub/actions/runs/46435222839): SUCCESS on the same candidate head; mobile and desktop homepage/final-tool-route audits and CLS budget enforcement passed. [Lighthouse report artifact](https://github.com/apex-global-labs/FinPulse-Hub/actions/runs/46435222839/artifacts/15386159033).
- These 10 pages are rendered-QA verified, not globally SEO Ready; editorial/content quality review, live indexing, search demand and Search Console performance remain separate work.
- PR #80 remains Open, Draft and Unmerged. No production merge/deployment; AdSense application remains deferred.


## SEO Batch 5 — 20-tool QA update (2026-11-30)

- Batch 5 covers stable IDs 086–105: variance-standard-deviation, z-score, correlation, linear-regression, confidence-interval, age-calculator, date-difference, add-days, subtract-days, business-days, working-days, iso-week, day-of-year, days-in-month, leap-year, calendar-month, recurring-date, term-duration, time-duration and time-difference.
- All 20 content records use the existing `FINANCE_SEO_CONTENT` map and current renderer. Each record has a specific title, meta description, intro, formula, worked example, assumptions, exclusions and four FAQs.
- Added source/domain tests for statistics formulas, date edge cases, leap-day handling, ISO week-year, manual holiday exclusions, recurrence month-end clamping, and UTC/local date-time behavior.
- Rendered SEO assertions now cover 60 routes across Batches 1–5. Assertions verify rendered title, description, canonical, four visible FAQs, SoftwareApplication JSON-LD, FAQPage JSON-LD and exact visible/schema FAQ parity.
- Finance Calculator CI [run #46437799708](https://github.com/apex-global-labs/FinPulse-Hub/actions/runs/46437799708): SUCCESS on code head `748b11a38212f6121432bff0bfdce2724b8a3a1e`; 76 browser tests passed, 0 failed. `npm run check`, `npm test`, Frankfurter API verification, Desktop/Mobile Browser Regression and 220-tool functional audit artifact upload passed.
- 220-tool functional audit: [artifact](https://github.com/apex-global-labs/FinPulse-Hub/actions/runs/46437799708/artifacts/15387917112).
- Candidate Lighthouse/CLS [run #46437799719](https://github.com/apex-global-labs/FinPulse-Hub/actions/runs/46437799719): SUCCESS; mobile/desktop homepage and final tool route audits and CLS budget passed. [Lighthouse reports](https://github.com/apex-global-labs/FinPulse-Hub/actions/runs/46437799719/artifacts/15387687401).
- A follow-up commit `ed4082b` only corrected the rendered test suite's descriptive label to reflect all 60 routes; no application logic, expected values or test assertions changed after the passing run.
- These 20 pages are rendered-QA verified, not globally SEO Ready; editorial review, indexing and search performance remain separate.
- PR #80 remains Open, Draft and Unmerged. No merge or production deployment; AdSense application remains deferred.


## SEO Batch 6 — implementation in progress (2026-11-30)

- Batch 6 covers stable IDs 106–125: add-time, subtract-time, countdown-timer, event-countdown, date-to-unix, unix-to-date, world-clock, timezone-converter, utc-offset, meeting-time-planner, length-converter, mass-converter, temperature-converter, area-converter, volume-converter, speed-converter, pressure-converter, energy-converter, power-converter and frequency-converter.
- Source audit is documented in `docs/SEO_DATE_TIME_UNIT_CONVERSION_BATCH_6_SOURCE_AUDIT_2026-11-30.md`.
- Added 20 page-specific SEO content records to the existing `FINANCE_SEO_CONTENT` map, 20 rendered route assertions and `tests/seo-batch-6.test.cjs`; the new test is registered in `npm test`.
- No calculation engine, formula, unit factor, input contract or route changes.
- CI, Desktop/Mobile Browser Regression, 220-tool audit and Lighthouse/CLS are pending on the latest Batch 6 head. Do not mark the 20 pages rendered-QA passed until those gates finish.
- PR #80 remains Open, Draft and Unmerged. No merge or production deployment.

## Batch 7 — Unit & Data Conversion + Developer & Text (IDs 126–145)

- Source-backed SEO content: 20/20 records present in the existing FINANCE_SEO_CONTENT map. The current-head source integrity check confirms all required fields, 80–160 character descriptions and four unique FAQs per record.
- Rendered route assertions: 20/20 Batch 7 cases are included in the shared 100-route browser suite. Assertions cover title, description, canonical, four visible FAQs, SoftwareApplication JSON-LD and visible-FAQ/FAQPage parity.
- Execution status: current-head browser execution, Desktop/Mobile regression, 220-tool functional audit and Lighthouse/CLS are still pending. The previous successful CI/Lighthouse runs were on the Batch 6 head, not Batch 7.
- Content/editorial quality remains pending; none of these 20 pages is marked globally SEO Ready.

## Batch 7 — QA verified (IDs 126–145)

- Finance CI #46452183973: SUCCESS on PR head 5a21805b9ac39efd1744ae39f840509c44f2e611. npm check passed; npm test 382/382; Frankfurter API verification passed.
- Browser regression: Desktop/Mobile passed. Rendered SEO suite 116/116 passed, covering 100 routes across Batches 1–7, including Batch 7's 20 routes.
- 220-tool audit: 220/220 desktop + 220/220 mobile = 440/440, zero failures and zero runtime errors. [Artifact](https://github.com/apex-global-labs/FinPulse-Hub/actions/runs/46452183973/artifacts/15394458190).
- Candidate Lighthouse/CLS #46452183861: SUCCESS on the same PR head. Mobile/desktop homepage and final-tool-route checks passed; CLS: mobile home 0.000, mobile tool 0.0303, desktop home 0.000, desktop tool 0.0087 (all below 0.10). SEO 100 on all four routes. [Reports](https://github.com/apex-global-labs/FinPulse-Hub/actions/runs/46452183861/artifacts/15394846583).
- Lighthouse note: mobile homepage Performance 73 and Accessibility 92; mobile tool Performance 92 / Accessibility 100; desktop Performance and Accessibility 100. Mobile homepage optimization remains a separate quality improvement, not a Batch 7 QA failure.
- Batch 7 source/editorial review is still not equivalent to independent editorial approval; no pages marked globally SEO Ready. PR #80 remains Draft, unmerged and undeployed.

## Batch 8 — Developer & Text + Education (IDs 146–165)

- 20/20 source-backed SEO records added to the existing FINANCE_SEO_CONTENT map. Titles include the visible H2 and are concise; descriptions are 80–160 characters.
- 20 content integrity assertions registered in npm test; 20 rendered SEO route cases added. Shared rendered suite now contains 140 routes across Batches 1–9.
- Current QA execution is pending; do not mark pages rendered-QA passed until CI, browser regression, full 220-tool audit and Lighthouse/CLS complete.

## Batch 9 — Education + Construction + Everyday Lifestyle (IDs 166–185)

- 20/20 source-backed SEO records added to the existing FINANCE_SEO_CONTENT map. Academic assumptions, construction quantity limits and manual energy/fuel prices are disclosed.
- 20 content integrity assertions registered in npm test; 20 rendered SEO route cases added. Shared rendered suite now contains 140 routes across Batches 1–9.
- Current QA execution is pending; no page is marked globally SEO Ready.

## Batch 8 — QA verified (IDs 146–165)

- Finance Calculator CI #46455335845: SUCCESS on candidate code/test head 7c15d9f566d9554f3078b8700f5d3f341ec3bb67. npm check passed; npm test 384/384; Frankfurter API verification passed.
- Desktop/Mobile Browser Regression passed. The rendered SEO suite passed 156/156 and contains 140 individual route cases across Batches 1–9; Batch 8's 20 routes passed title, visible H2 parity, description, canonical, four visible FAQs, SoftwareApplication JSON-LD and exact FAQPage parity.
- Full 220-tool audit passed 220/220 desktop + 220/220 mobile = 440/440, zero failures and zero runtime errors. [Audit artifact](https://github.com/apex-global-labs/FinPulse-Hub/actions/runs/46455335845/artifacts/15395977474).
- Candidate Lighthouse/CLS #46455335794: SUCCESS on the same head. CLS: mobile home 0.000, mobile tool 0.0303, desktop home 0.000, desktop tool 0.0087; all below 0.10. SEO 100 on all four routes. [Reports](https://github.com/apex-global-labs/FinPulse-Hub/actions/runs/46455335794/artifacts/15395601886).
- Editorial content/intent review remains separate; no pages are marked globally SEO Ready.

## Batch 9 — QA verified (IDs 166–185)

- Same CI, browser, 220-tool and Lighthouse evidence as Batch 8 because both batches were tested together on the same candidate head 7c15d9f566d9554f3078b8700f5d3f341ec3bb67.
- Batch 9's 20 rendered SEO cases passed individually (route assertions 121–140); content integrity tests passed and the full rendered suite passed 156/156.
- Editorial content/intent review remains separate; no pages are marked globally SEO Ready.


## Batch 10 — source-backed content drafted; QA pending (IDs 186–205)

- Scope: 20 stable IDs 186–205, verified against the canonical scorecard and live source registry: 3 Everyday Life, 1 Education & Study, 1 Developer & Text, 5 Health & Wellness (sleep/schedule) and 10 Health & Activity (pace, distance and split calculations).
- Added 20 tool-specific records to the existing `FINANCE_SEO_CONTENT` map. Each has title, 80–160 character meta description, introduction, source-aligned formula/rule, worked example, assumptions, exclusions and four FAQs.
- Content follows actual source behavior: weighted bill allocation, normalized unit-price comparison, fixed threshold commission bonus, deterministic topic grouping, local QR generation and sleep/time arithmetic. Pace and route estimates disclose that they are descriptive estimates, not training or health recommendations.
- Added a dedicated integrity test and 20 rendered route cases. Browser assertions include visible H2/title parity, meta description, canonical, four visible FAQs and JSON-LD parity.
- Automated CI, browser, 220-tool audit and Lighthouse/CLS execution are pending on the latest PR head. No page is marked SEO Ready.

## Batch 11 — source-backed content drafted; QA pending (IDs 206–220)

- Scope: 15 remaining stable IDs 206–220, verified against the canonical scorecard and source registry: 6 Health & Activity and 9 Health & Wellness.
- Added 15 tool-specific SEO records to the same existing content map, with the same content and integrity requirements as Batch 10.
- Health-related pages explicitly avoid prescribing exercise, sleep, breathing, meditation or hydration targets. They summarize user-entered durations, distances, pace, ascent, timing patterns or beverage logs only. No medical claims or personalized recommendations are made.
- Added 15 rendered route cases; combined rendered suite now has 175 route cases across Batches 1–11. Full QA remains pending.
- Editorial review remains separate from automated technical QA; no page is marked globally SEO Ready.
