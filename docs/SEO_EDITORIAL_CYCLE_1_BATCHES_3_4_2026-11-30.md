# FinPulse Hub — SEO Editorial Cycle 1: Batches 3 and 4

- Date: 2026-11-30
- Branch: `feat/seo-organic-growth-phase-1`
- Cycle scope: exactly 40 existing tool IDs, two consecutive 20-tool batches.
- Batch 3: IDs 041–060.
- Batch 4: IDs 061–080.
- Release policy: PR #80 remains Open + Draft + Unmerged; no production merge or deployment.

## Editorial integrity review

The existing `FINANCE_SEO_CONTENT` map was parsed and checked for all 40 stable IDs. Every record is present and includes a title, meta description, introduction, formula/method, worked example, assumptions, exclusions and four FAQs. All 40 descriptions are within the 80–160 character target; all four FAQ questions are unique within each record. No parallel registry or renderer was introduced.

The scope uses the canonical scorecard IDs, not the separate source-audit document numbering. In particular, the pre-existing Math Statistics source audit named "Batch 4" covers IDs 075–084; this Cycle 1 editorial Batch 4 is IDs 061–080. Keep these labels distinct in future tracking.

## Source and calculation safeguards

- IDs 041–045 reuse the source-backed Finance content added in the existing SEO map.
- IDs 046–074 use the existing basic/advanced Math tool definitions and math calculation engines.
- IDs 075–080 reuse the existing advanced Math content and source audit.
- Existing worked-example/domain suites cover the Finance examples, basic Math cases, IDs 064–074, and advanced Math examples. The new integrity test aggregates the 40 SEO content records.
- No formula, algorithm, numeric constant, stable ID, route, input contract, calculation engine, locale behavior or country integration is changed by this cycle's editorial integrity test.

## QA evidence already available before the aggregate gate

- Finance IDs 041–045: rendered SEO QA previously passed in Finance CI #46465000606.
- Math IDs 046–063 and 072: existing rendered SEO/browser assertions are included in `tests/seo-rendered.browser.test.cjs`.
- Math IDs 064–074: rendered assertions and source/domain tests are included in the same browser and Math SEO test suites.
- Math IDs 075–080: rendered assertions and source/domain examples are covered by the existing advanced Math SEO suites.
- Finance CI #46477946780 and Candidate Lighthouse #46477946836 passed on prior PR head `096fe79c61ec2fb30b963023c2d8068e58b2b281`; these results predate the aggregate 40-record integrity test and must not be treated as its execution evidence.

## New aggregate gate

Added `tests/seo-editorial-batches-3-4.test.cjs` and registered it in `npm test`. It asserts:
- exactly 40 unique stable IDs in scope;
- a complete SEO content record for each ID;
- tool/site title format;
- 80–160 character meta descriptions;
- substantive introduction, formula, example, assumptions and exclusions;
- exactly four distinct FAQs with useful answers.

## Pending closure gates

- Finance CI on the latest PR head must pass, including the new aggregate test, all existing formula/domain tests, rendered SEO browser tests and the 220-tool desktop/mobile functional audit.
- Candidate Lighthouse/CLS must pass on the same latest PR head.
- Inspect the final artifacts and confirm the latest runs reference the exact same PR head.
- Update scorecard rows 041–080 and the project tracker only after the latest evidence is confirmed.
- Record mobile Lighthouse follow-up findings separately; passing the CLS budget does not mean all accessibility or LCP issues are fixed.

Cycle 1 is not complete until both latest workflow gates and artifact checks pass.