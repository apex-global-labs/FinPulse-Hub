# FinPulse Hub — SEO Source Audit: Batch 9 (2026-11-30)

- Scope: stable IDs 166–185 (7 Education & Study, 11 Home & Construction and 2 Everyday Lifestyle tools).
- Branch: `feat/seo-organic-growth-phase-1`; PR #80 remains Draft-only.
- Source files reviewed: `education-lifestyle-tools.js`, `lifestyle-tools.js`, existing tests, `app.js` metadata renderer and current input contracts.
- Integration rule: reuse existing tool definitions, formulas, `FINANCE_SEO_CONTENT`, rendered SEO test and JSON-LD generation. No new engine or duplicate registry.
- Calculation rule: no formulas, material/unit factors, stable IDs, routes or input contracts were changed.

## Source-grounded tool inventory

| ID | Tool | Source behavior and boundaries |
|---:|---|---|
| 166 | Weighted Grade Calculator | Four component scores and weights; weighted percentage; weights must total 100%. |
| 167 | Final Exam Grade Calculator | Solves required final score from current grade, final weight and target; identifies scores over 100% as unattainable. |
| 168 | Semester GPA Planner | Solves required future GPA from current CGPA, completed/upcoming credits and target; same scale required. |
| 169 | Attendance Percentage Calculator | Current attended/held rate and ceiling of future classes needed; equal class weighting; checks schedule attainability. |
| 170 | Study Time Planner | Divides total hours across whole days and sessions; reports breaks separately; time allocation only. |
| 171 | Reading Schedule Planner | Pages/day, pages/session and estimated time from pages/hour; constant pace assumption. |
| 172 | Assignment Grade Tracker | Parses unique NAME,EARNED,MAXIMUM rows, up to 50; pools raw points, so larger maximums carry more weight. |
| 173 | Concrete Volume Calculator | Rectangular length×width×thickness with user waste allowance and metric/imperial dimension conversion; no structural design. |
| 174 | Brick Quantity Estimator | Net wall area after openings; brick module includes mortar joint; rounds up with waste; no mortar quantity. |
| 175 | Cement / Sand / Aggregate Estimator | Wet volume multiplied by dry-volume factor, split by user ratio; cement mass uses assumed 1,440 kg/m³ and bag mass; not structural mix design. |
| 176 | Paint Quantity Calculator | Net area×coats÷coverage, with waste percentage; coverage is user-entered and product-dependent. |
| 177 | Tile Quantity Calculator | Converts tile dimensions cm→m²; estimates count and rounds up after cutting/breakage allowance; pack rounding excluded. |
| 178 | Flooring Material Estimator | Net area adjusted for waste divided by pack coverage, rounded up; material type is a label, not a separate physical model. |
| 179 | Roofing Area Calculator | Rectangular footprint, rise/run slope factor, overhang and material allowance; complex hips/valleys are excluded. |
| 180 | Room Area Calculator | Rectangular area and perimeter from consistent metre or foot dimensions; irregular rooms require decomposition. |
| 181 | Wall Area Calculator | Gross wall area from length×height×runs less measured door/window openings; no structural assessment. |
| 182 | Gravel Volume Calculator | Rectangular layer volume from length×width×depth(cm), allowance and editable bulk density for estimated tonnes. |
| 183 | Fence Material Estimator | Straight-run fence length after gate openings; estimates sections/posts, rail length and pickets from spacing and dimensions; no structural design. |
| 184 | Fuel Cost Calculator | Fuel use and cost for L/100 km, km/L or US mpg; price is manually entered with matching per-litre or per-US-gallon unit. |
| 185 | Electricity Bill Estimator | kWh×manual tariff plus fixed charge and tax/surcharge; one tariff only, no official tariff fetch or tiered slab model. |

## Content and SEO implementation

- Added 20 distinct tool-specific records to the existing `FINANCE_SEO_CONTENT` map.
- Every record contains title, meta description, introduction, formula, worked example, assumptions, exclusions and four distinct FAQs.
- Meta descriptions are 80–160 characters; concise titles include the exact visible H2 tool name and brand.
- Educational calculators disclose illustrative grade scales, equal-credit assumptions and institution-specific variation.
- Construction estimators disclose geometric/material assumptions and avoid structural, safety or engineering claims.
- Fuel and electricity estimators require user-entered prices; no live tariff or fuel-price source is implied.
- All examples are explanatory arithmetic, not guaranteed procurement, academic or bill outcomes.

## QA gates

- Source/content integrity tests: `tests/seo-batch-9.test.cjs`, registered in `npm test`.
- Rendered assertions: 20 Batch 9 cases added to `tests/seo-rendered.browser.test.cjs`; title, visible H2 parity, meta description, canonical, four visible FAQs, SoftwareApplication JSON-LD and exact FAQPage/visible-FAQ parity.
- At draft time these gates were pending; they subsequently passed on candidate head 7c15d9f566d9554f3078b8700f5d3f341ec3bb67. See the QA results section below for run IDs and artifacts.
- Editorial content/intent review remains separate from automated technical QA.
- No merge or production deployment.

## QA results — verified together with Batch 9

- Candidate code/test head: 7c15d9f566d9554f3078b8700f5d3f341ec3bb67.
- Finance CI #46455335845: SUCCESS; npm check passed, npm test 384/384, API verification passed, Desktop/Mobile Browser Regression passed.
- Rendered SEO suite: 156/156 passed across 140 routes (Batches 1–9); all 20 Batch 9 cases passed individually with visible H2/title parity and exact visible FAQ/FAQPage parity.
- 220-tool functional audit: 440/440 desktop/mobile executions passed with zero runtime errors. Artifact: https://github.com/apex-global-labs/FinPulse-Hub/actions/runs/46455335845/artifacts/15395977474.
- Candidate Lighthouse/CLS #46455335794: SUCCESS; four route/device audits passed, all CLS below 0.10 and SEO 100. Artifact: https://github.com/apex-global-labs/FinPulse-Hub/actions/runs/46455335794/artifacts/15395601886.
- Batch 9 QA complete. Editorial review remains pending; not globally SEO Ready.


## Editorial Cycle 2 — current-head verification

- Worked examples were checked against the source formulas; the Electricity Bill total was corrected from 36.05 to 36.75 currency units.
- Finance CI #46616425728 SUCCESS: npm test 244/244, Browser Regression PASS, rendered SEO 220/220 routes, 220-tool functional audit 440/440 with zero failures/runtime errors (artifact 15470811953).
- Lighthouse/CLS #46616425809 SUCCESS. Batch 9 editorial audit and corrections are complete; this is not a claim of live indexing or ranking.
