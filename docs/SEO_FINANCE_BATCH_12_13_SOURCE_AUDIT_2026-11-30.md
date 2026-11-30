# Finance SEO — Batches 12 and 13 source audit

- Audit date: 2026-11-30
- PR: #80, `feat/seo-organic-growth-phase-1` (Draft-only)
- Source baseline: PR head `48d1d1e4462fdda91104905d4536fa5526048c25`
- Scope: Finance tool IDs 001–040 from the canonical 220-tool inventory.
- Batch 12: IDs 001–020 (20 tools).
- Batch 13: IDs 021–040 (20 tools).
- Batch 14 remains IDs 041–045 (5 tools); no new tool IDs are introduced.

## Coverage and source alignment

The existing `FINANCE_SEO_CONTENT` map and renderer are reused. Six pre-existing Finance records (mortgage, loan, emi, compound, percentage and savings) are retained and added to the rendered-route assertions. Thirty-four missing tool-specific records are added for the other IDs in this scope.

Each of the 40 routes has a tool-specific title, 80–160 character description, explanatory intro, formula or explicit calculation rule, worked example, assumptions, exclusions and four FAQs. Tax, transfer, loan, retirement and freelance pages explicitly state simplified-model boundaries and avoid presenting estimates as official quotes or guarantees.

No new SEO registry, renderer or route is introduced. No calculation formulas, algorithms, unit factors, stable IDs, routes or input contracts are intentionally changed. Existing calculation behavior remains the source of truth.

## Automated gates added

- Source integrity test: 40 unique IDs and required content fields.
- Rendered browser test: 40 routes with title/H2 parity, description, canonical URL, four visible FAQs, SoftwareApplication JSON-LD and exact FAQPage/visible FAQ parity.
- Expected rendered-route suite after this work: 215 routes across Batches 1–13.
- Full 220-tool desktop/mobile functional audit and Lighthouse/CLS remain mandatory CI gates.

## Editorial status

Technical QA is pending until the new candidate head's Finance CI, browser regression, full functional audit and Lighthouse/CLS workflows finish. Editorial/content-intent review remains separate; no page is declared globally SEO Ready.
