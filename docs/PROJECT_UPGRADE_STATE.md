# FinPulse Hub — Progress Dashboard

**Updated:** 2026-11-30  
**Repository:** apex-global-labs/FinPulse-Hub  
**Current working branch:** `feat/country-data-auto-manual-fallback-phase-1`  
**PR:** [#79](https://github.com/apex-global-labs/FinPulse-Hub/pull/79) — Draft / Open / Not merged  
**Head:** refreshed after sales-tax integration commits; see latest PR #79 head and CI runs.  
**Release guard:** Draft only. No merge or deployment without explicit approval.

## Completed / verified work

- `transfer-compare`: integration reported complete in the resume notes.
- `vat-gst`: country-context pilot integration is present on PR #79's branch. It uses the existing Global Context and SmartUI presets, including Canadian province/territory selection and manual fallback/override handling. The core VAT/GST formula was not changed.
- VAT/GST browser coverage file is included in the branch's browser-test suite. Finance CI and Lighthouse/CLS workflow runs were previously verified successful for the recorded head.


## Sales Tax Country Context Pilot — implementation in progress

- Audit confirmed that `sales-tax` already had a generic SmartUI country-preset selector, but lacked Global Context mapping and country-scoped manual override persistence.
- Reused the existing `FinPulseCountryData` runtime, Global Context, and `Smart.countryPresets`; no new Country Engine or preset registry was added.
- Added country-context initialization for BD and GB existing presets, US manual-only fallback (the zero placeholder is not applied), Canada province/territory selection, and blank manual fallback for unsupported countries or Canada without a selected region.
- Added country/jurisdiction-scoped manual override persistence, country/region switching, preset selection, and Reset-to-preset behavior.
- `Core.salesTax` and its calculation formula were not changed.
- Added `tests/country-sales-tax-pilot.browser.test.cjs` and included it in `npm run test:browser`. The suite covers BD/GB, US manual fallback, Canada country-only and province selection, unsupported country, manual persistence, country switching, and reset.
- Commits in this implementation sequence: `d92e84b` (UI/context integration), `b08b6fc` (manual override/preset behavior), `560d08c` (browser tests), `652dcce` (browser suite registration), `e88cb9d` (duplicate refresh guard).
- **Validation status:** GitHub Finance CI and Lighthouse/CLS workflows were triggered for head `652dcce978277651a09b939606320e55c9dc9a2a`; both were in progress when checked. They must be rechecked against the latest head after the final fix commit. Do not mark this pilot complete until the latest-head checks and targeted browser assertions pass.
- Existing preset rates are treated as indicative starting points, not current legal advice; verify jurisdiction and product-specific rules before relying on them.


- **Follow-up fix:** corrected the Global Context listener so a jurisdiction-only change refreshes the Sales Tax pilot once; country changes are handled by the existing country-change branch. Commit: `09a7da862f75ce605ef07c57f4047affe9677616`.
- **Latest-head QA:** the previous Finance CI browser-test step was still running when inspected; Lighthouse/CLS on head `40db8010a2b704c3cdc867af1aee7634e657afc3` passed, but the head advanced for the jurisdiction refresh fix. Fresh Finance CI run `46392078754` and Lighthouse/CLS run `46392078570` are now running for latest head `09a7da862f75ce605ef07c57f4047affe9677616`. Final QA is pending; no browser-test pass is claimed yet.

## PR #79 verification snapshot

- PR status: Draft, Open, mergeable, not merged.
- Finance Calculator CI: run `46384070303` — success.
- Candidate Lighthouse/CLS: run `46384070232` — success.
- Desktop/mobile browser suite and Lighthouse route audits reported successful workflow steps. Individual VAT/GST assertions/logs were not separately inspected in this snapshot.
- PR #79 description still describes shared runtime/state-machine foundation and follow-up integration work; review/refresh its scope description and evidence before any release decision.

## Remaining / next actions

1. Reconcile PR #79's description with the actual branch contents and test evidence.
2. Confirm the tracker/dashboard's source of truth and refresh PR head + CI evidence after any commits.
3. Select the next calculator only after checking the existing coverage matrix/registry to avoid duplicate work; then make a small integration using existing country data and manual fallback. Do not modify formula/core engines unless a separately approved issue requires it.
4. Draft-only validation: targeted tests, full Finance CI, browser regression, accessibility, and Lighthouse/CLS as applicable.

## Evidence limitations

- `docs/PROJECT_UPGRADE_STATE.md` was not found in the branch's docs directory at the time of this update; this file establishes a new central progress dashboard.
- Preset values are existing code snapshots and have not been independently verified against current jurisdictional law/rates here.
- No merge or deployment was performed.

## PR #79 — Sales Tax Country Context Pilot QA (2026-11-30)

- Latest implementation head verified: `86d735efdf8db08c41a9fe24aa8a7c48d3ccce1e`.
- Finance Calculator CI run `46393083001`: **PASS**. `npm run check`, `npm test` (331/331), Frankfurter API verification (1/1), and browser suite (70/70) passed.
- Sales Tax pilot browser coverage: 8/8 passed (BD/GB presets, US manual fallback, Canada province selection, unsupported-country fallback, per-scope persistence, country-switch isolation, reset).
- 220-tool functional audit: 440/440 desktop/mobile executions passed; zero failures and zero runtime errors.
- Lighthouse/CLS run `46393083054`: **PASS**. Mobile and desktop audits and CLS budget enforcement passed.
- Earlier failures on the prior head were fixed: missing Sales Tax state declarations and malformed test server-path regex. The legacy browser assertion now also passes against the existing preset behavior.
- `Core.salesTax` calculation formula was not changed. Existing Smart UI presets/runtime were reused; no duplicate Country Engine or preset registry introduced.
- QA status for this verified head: **PASS**. This does not constitute merge or deployment approval. PR #79 remains Draft/Open/Unmerged.
- Follow-up required: after this tracker commit creates a new PR head, rerun/verify CI on that exact head before treating the tracker commit itself as fully verified.

## PR #79 — Final Latest-Head Verification (2026-11-30)

This section supersedes earlier “in progress/pending” notes above for the exact head recorded here.

- Verified PR head: `b80af5b7e4151447665a68b93ce546a5f43235c0`.
- PR #79 state at verification: **Open / Draft / Unmerged**; mergeable. No merge or deployment performed.
- Finance Calculator CI run `46394530701`: **PASS**. All job steps passed, including `npm run check`, `npm test` (331/331; 0 failures), Frankfurter API verification (1/1), Playwright Desktop/Mobile browser suite (70/70; 0 failures), and 220-tool audit artifact upload.
- Sales Tax country-context pilot browser tests are included in that 70-test browser run; the eight pilot scenarios remain: BD/GB preset loading, US manual-only fallback, Canada region requirement and selection, unsupported-country fallback, manual override persistence, country-switch isolation, and reset to automatic preset.
- 220-tool functional audit summary: **440/440** executions passed (220 desktop + 220 mobile), with **zero failures** and **zero runtime errors**.
- Candidate Lighthouse/CLS run `46394530786`: **PASS**. Mobile and desktop homepage/final-tool-route audits, CLS budget enforcement, and report upload all passed.
- No failing jobs or failed steps were reported in either workflow.
- `Core.salesTax` calculation formula remains unchanged; existing Global Context, country-data runtime, and SmartUI presets are reused. No duplicate Country Engine or preset registry was introduced.
- Final QA for head `b80af5b`: **PASS**. This tracker update creates a new commit/head, so CI must be rechecked once more against that resulting head. Draft-only policy remains in force.

## PR #79 — 45 Finance Tool Country Data Coverage Audit (2026-11-30)

- Added `docs/COUNTRY_DATA_COVERAGE_MATRIX_2026-11-30.md` with a source-based first-pass matrix for all 45 Finance Calculator stable IDs from the master registry.
- The matrix distinguishes country-to-currency/context, country-specific tax/rate/fee data, and manual fallback; it does not treat a global currency selector as country-specific automatic pricing.
- Matrix totals:
  - Country → currency/context: **3 Complete / 39 Partial / 0 Missing / 3 N/A**.
  - Country-specific tax/rate/fee data: **0 Complete / 10 Partial / 34 Missing / 1 N/A**.
  - Manual fallback: **42 Complete / 2 Partial / 0 Missing / 1 N/A**.
- Existing country-aware tool pilots evidenced on this branch: Currency Converter, Income Tax profile filtering, Sales Tax, VAT/GST, Exchange Fee & Markup, Transfer Compare; the Business/Working Days holiday calendar is a separate Date & Time workstream, not one of the 45 Finance IDs.
- Key gaps: country-to-currency is not bound automatically across all calculators; supported tax profiles cover only US/UK/Canada/Bangladesh and require explicit profile choice; Tax Refund, Paycheck and Payroll lack verified tool-specific country rules in this audit; most lending/return/fee/tariff assumptions remain manual.
- Tax profile and preset datasets remain bounded estimates/starting points, not a complete tax engine or legal advice. US sales tax requires a local rate; Canada VAT/GST and Sales Tax require province/territory; product treatment/place-of-supply remain user decisions.
- Recommended next work: a small country-to-currency confirmation pilot on one high-impact manual-first calculator group, then separately decide whether Paycheck/Payroll should remain manual-first or receive official jurisdiction/year-specific rule profiles. No duplicate engine or registry is proposed.
- Audit scope is documentation-only; no formula, runtime, tool route, sitemap, deployment or production branch changed.
- **Draft-only release boundary remains in force.** The matrix commit(s) create a new PR head and require fresh Finance CI + Lighthouse/CLS verification before the updated head can be considered fully QA-verified.
