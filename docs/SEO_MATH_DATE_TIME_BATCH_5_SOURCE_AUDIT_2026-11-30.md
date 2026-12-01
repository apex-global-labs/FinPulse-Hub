# FinPulse Hub SEO — Batch 5 Source Audit

**Date:** 2026-11-30  
**Scope:** 20 consecutive stable IDs 086–105. IDs 086–090 cover Math & Statistics; IDs 091–105 cover Date & Time.  
**Sources reviewed:** `advanced-math-tools.js`, `advanced-math-core.js`, `date-time-tools.js`, `date-time-core.js`, existing test suites and current `FINANCE_SEO_CONTENT` renderer.  
**Implementation constraint:** Add page content to the existing SEO content map and use its existing renderer. Do not change calculation formulas, engines, inputs, stable IDs or routes.

## Source-verified behavior and constraints

| ID | Tool | Source-verified behavior and important limits | Worked example |
|---:|---|---|---|
| 086 | Variance & Standard Deviation | Supports population (divide by n) and sample (divide by n−1); sample mode requires at least two finite observations; data helper accepts up to 10,000 values. | Data 1,2,3,4,5: population variance 2, SD √2; sample variance 2.5, SD √2.5. |
| 087 | Z-Score | z = (x − mean) / SD; x and mean finite; SD must be positive. | x=85, mean=70, SD=10 → z=1.5. |
| 088 | Correlation | Pearson r on matched finite pairs; at least 2 and at most 10,000 pairs; both variables must vary; r is bounded to [−1,1]. Correlation does not establish causation. | X=[1,2,3,4,5], Y=[2,4,6,8,10] → r=1. |
| 089 | Linear Regression | Ordinary least-squares line from matched finite pairs; at least 2 and at most 10,000 pairs; all X values cannot be equal; returns slope, intercept and R². | X=[1,2,3,4,5], Y=[3,5,7,9,11] → y=2x+1, R²=1. |
| 090 | Confidence Interval | Two-sided z interval for a sample mean; SD positive; n integer ≥2; only 90%, 95%, 99% z critical levels. This is not a t interval. | Mean=50, SD=8, n=64, 95% → margin ≈1.96; interval ≈[48.04, 51.96]. |
| 091 | Age Calculator | Calendar years/months/days between valid Gregorian dates; reference date cannot precede birth date; leap-day/month anniversaries are clamped to valid month-end dates. | 2000-02-29 to 2021-02-28 → 21 years, 0 months, 0 days under the engine's anniversary rule. |
| 092 | Date Difference | Signed elapsed calendar days, weeks and direction; validates both YYYY-MM-DD dates; endpoints are not both counted inclusively. | 2026-11-30 to 2026-12-31 → 31 elapsed days. |
| 093 | Add Days | Adds a whole signed day offset; offset must be integer within ±1,000,000; Gregorian calendar range 0001–9999; UTC date arithmetic. | 2026-12-31 + 1 day → 2027-01-01. |
| 094 | Subtract Days | Subtracts a non-negative whole-day amount through the shared add-days engine; calendar arithmetic is UTC-based. | 2027-01-01 − 1 day → 2026-12-31. |
| 095 | Business Days | Counts dates after start through end in range direction; selectable weekend pattern and explicit holiday list; range ≤1,000,000 days. Public holidays are not fetched automatically. | 2026-11-30 to 2026-12-04, Sat/Sun weekend, no holidays → 4 business days. |
| 096 | Working Days | Counts using selectable Mon–Fri, Sun–Thu, Mon–Sat or Sun–Fri workweek; holidays are user supplied, not auto-fetched; start excluded, end included. | 2026-11-30 to 2026-12-04 with Mon–Fri → 4 working days. |
| 097 | ISO Week | ISO-8601 week number and week-year; weeks start Monday; week 1 contains the first Thursday; week-year may differ from calendar year. | 2021-01-01 → ISO week 53 of 2020. |
| 098 | Day of Year | Ordinal day counts Jan 1 as day 1; Gregorian leap-year length is 365 or 366. | 2024-03-01 → day 61 of 366. |
| 099 | Days in Month | Gregorian month length; year 1–9999 and month 1–12. | February 2024 → 29 days. |
| 100 | Leap Year | Gregorian rule: divisible by 4, except century years unless divisible by 400; year 1–9999. | 2000 is leap; 1900 is common. |
| 101 | Calendar Month | Builds a complete seven-column calendar; Monday-first or Sunday-first; blank cells fall outside the month. | November 2026 has 30 dates; Monday-first layout begins with six blank cells. |
| 102 | Recurring Date | Days/weeks/months/years; interval integer 1–1000; end ≥ start; at most 1,000 occurrences; month/year dates clamp to month-end from the original start date. | Monthly from 2024-01-31 through 2024-04-30 → Jan 31, Feb 29, Mar 31, Apr 30. |
| 103 | Term Duration | Elapsed calendar days between valid dates; end cannot precede start; optional inclusive-end adds one day; approximate months use 30.4375 days. | 2026-01-01 to 2026-01-07 inclusive → 7 days. |
| 104 | Time Duration | Difference between valid ISO date-time inputs; offset-free values use device local time; explicit UTC offsets supported; nonexistent local DST times rejected. | 2026-01-01 09:00 to 2026-01-02 10:30 → 25h 30m. |
| 105 | Time Difference | Strict HH:MM or HH:MM:SS clock inputs; optional next-day mode adds 24h only when end is earlier; otherwise earlier end is rejected. | 22:30 to 06:15 with next-day enabled → 7h 45m. |

## Editorial and SEO decisions

- Variance page must distinguish population and sample denominators and avoid presenting one as universally correct.
- Z-score page must state that standard deviation must be positive and explain positive/negative/zero interpretation.
- Correlation and regression pages must distinguish association from causation; regression is limited to simple linear least squares in the current tool.
- Confidence interval copy must explicitly say z-based, list supported confidence levels and avoid suggesting a t method.
- Business/working day pages must clearly disclose that holidays are manual inputs and not automatically sourced; no country-holiday automation is implied.
- Date/time pages must explain endpoint inclusion, local-time interpretation, UTC date arithmetic, DST behavior, leap-year and ISO week-year edge cases where relevant.
- Examples above are source-derived and will be verified in targeted tests before SEO content is considered complete.

## Status

- Source review: complete for all 20 stable IDs.
- SEO content: implemented for all 20 IDs in the existing `FINANCE_SEO_CONTENT` map; 20 rendered route assertions added.
- Source/domain tests: added and registered in `npm test`; all passed on code head `748b11a38212f6121432bff0bfdce2724b8a3a1e`.
- Finance Calculator CI [run #46437799708](https://github.com/apex-global-labs/FinPulse-Hub/actions/runs/46437799708): SUCCESS; `npm run check`, `npm test`, API verification and Desktop/Mobile Browser Regression passed; 76 browser tests passed, 0 failed.
- Rendered SEO coverage: 60 route cases across Batches 1–5 passed, including title, description, canonical, visible FAQs and FAQPage JSON-LD parity.
- 220-tool representative Desktop/Mobile functional audit passed; [artifact](https://github.com/apex-global-labs/FinPulse-Hub/actions/runs/46437799708/artifacts/15387917112).
- Candidate Lighthouse/CLS [run #46437799719](https://github.com/apex-global-labs/FinPulse-Hub/actions/runs/46437799719): SUCCESS; desktop/mobile audits and CLS budget passed; [report artifact](https://github.com/apex-global-labs/FinPulse-Hub/actions/runs/46437799719/artifacts/15387687401).
- Formula/engine changes: none made.
- Merge/deployment: not performed; PR #80 remains Draft-only.


## Protected editorial evidence reconciliation — 2026-12-01

- Batch 5 IDs 086–105 were reviewed without modifying existing content or code. Current-head Finance CI #46616425728 passed 244/244 tests and rendered SEO 220/220 routes; functional audit artifact 15470811953 passed 220 desktop + 220 mobile executions with zero failures/runtime errors. Lighthouse/CLS #46616425809 passed.
- Editorial status: complete by evidence reconciliation. Existing source-grounded formulas, examples, assumptions and exclusions remain unchanged.
