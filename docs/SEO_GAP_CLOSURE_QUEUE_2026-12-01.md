# FinPulse Hub — SEO Gap Closure Queue

> **Status authority:** The single current per-ID status is in [SEO_220_ID_CANONICAL_REGISTER_2026-12-01.md](SEO_220_ID_CANONICAL_REGISTER_2026-12-01.md). This document is only the verified gap/action queue. Earlier sections below are historical audit notes and are superseded wherever they conflict with the reconciliation dated 2026-12-01.

## Latest verified status — 2026-12-01

- Last code-tested PR head: `5796d6a580862c0d5d0bb885c69d28d470d03d62`; subsequent docs/workflow-only commit does not change tested application code.
- Mobile overflow source identified as the footer's single-row flex layout. Minimal mobile-only footer column/wrapping CSS is applied. Diagnostic #46603618344 PASS: both `/` and canonical Savings Goal route `?tool=savings` have document/body scrollWidth 375px at 375px visual viewport. `?tool=savings-goal` is not a stable route ID; the actual ID is `savings`.
- Finance CI #46603618304 PASS: 393/393 Node tests; 244/244 browser tests; rendered SEO + FAQPage JSON-LD checks across 220 routes; all 220 sitemap tool URLs passed metadata/canonical checks; 220 desktop + 220 mobile functional executions, zero failures and zero runtime errors.
- Lighthouse #46603618370 PASS on the same code head. Mobile Tool LCP 2.0s / TBT 80ms / CLS 0.028; Mobile Homepage 2.9s / 210ms / 0.000; Desktop Tool 0.5s / 0ms / 0.017; Desktop Homepage 0.7s / 0ms / 0.000. Compared with prior mobile tool baseline LCP 3.012s / TBT 89ms / CLS 0.028, LCP and TBT are lower; CLS unchanged. Do not attribute timing differences solely to the CSS change.
- Canonical register remains 220/220 IDs: 80 editorial-complete, 140 editorial-pending. Existing content evidence remains; Batch 5/6 (086–125) protected from redo.
- **Next work:** audit actual editorial gaps for the 140 pending IDs only; no new content batch until this reconciliation is complete. Then paired batches of 20, with existing work excluded.
- PR #80 remains Draft/unmerged; no merge/deploy, no AdSense application and no unrelated upgrade work.

---

## Current reconciliation — 2026-12-01 (supersedes conflicting earlier notes)

- Current PR #80 head at reconciliation: `98986c92ceff261a2f9b6afbb03562700038c5bd`; PR remains Open/Draft/unmerged.
- The detailed Scorecard has 220/220 stable-ID rows: 80 editorial-complete records and 140 editorial-pending records. “Pending” does not mean the content draft or technical work is absent.
- The old trust-page audit text below is stale: the PR branch contains `about.html`, `privacy.html`, `terms.html`, `disclaimer.html`, `contact.html`, `trust-pages.css`, homepage footer links and sitemap entries. Trust pages are present in source; public-host verification is still separate.
- Sitemap count distinction: 220 calculator query URLs + 5 trust-page URLs = 225 total URLs on this branch. Do not report 220 as the total URL count when trust pages are included.
- Current-head Finance CI #46592595959 did not complete Browser Regression; the job ended during browser steps after runner shutdown. No diagnostic output or 220-tool audit artifact was retrieved. It is not PASS.
- Current-head Lighthouse #46592596006 succeeded, but mobile tool LCP 3.275s / TBT 348ms / CLS 0.028; prior mobile tool baseline LCP 3.012s / TBT 89ms. This is not an optimization success and does not clear the mobile blocker.
- Mobile overflow source remains unidentified on `/` and `?tool=savings-goal`. No further CSS/`app.js` patch until diagnostic evidence identifies the actual element.
- Batch 5 and 6 work (IDs 086–125) is protected. No redo; reconcile only genuine missing editorial sign-off or evidence.
- `docs/KEYWORD_RESEARCH.md` has an obsolete 115-tool scope; update only after the Mobile blocker and portfolio reconciliation, without fabricated search volumes.
- Search Console/GA4 account verification remains unknown; no indexing/readiness claim without owner-side evidence.

## Authoritative work order

1. Reliable Mobile Regression diagnostic.
2. Minimal patch only if a specific overflow element is proven.
3. One consolidated exact-head Finance CI + Browser Regression/220-ID artifact + Lighthouse cycle.
4. Audit actual content gaps across editorial-pending IDs; preserve all existing drafts and Batch 5/6.
5. Continue in two batches of 20 only after blocker closure.
6. Update the canonical register first; then mirror summary status here and in `PROJECT_STATE.md`.

---


- Audit checkpoint: 2026-12-01
- Audited candidate head: 5091a7f0e0807dfdb258fc6d0572419c82d923e8
- Work branch: `feat/seo-organic-growth-phase-1`
- PR #80 remains Draft / unmerged. No production deployment.
- This is an evidence-reconciled queue, not a blanket SEO-ready declaration.

## Verified at this checkpoint

| Area | Evidence / status |
|---|---|
| Tool registry and sitemap scope | Previously reconciled as 220 unique tools / URLs; continue exact reconciliation in crawler audit |
| Latest candidate Finance CI | Run 46491136436 SUCCESS on head 5091a7f0; check, tests, browser regressions and audit upload succeeded |
| Functional audit | 220 desktop + 220 mobile executions (440 total); zero functional/layout failures and zero browser runtime/console errors |
| Latest candidate Lighthouse/CLS | Run 46491136437 SUCCESS; SEO 100 on all four audited pages; mobile Tool LCP 1,984 ms, TBT 79 ms, CLS 0.0278 |
| Latest patch vs baseline | Mobile Tool LCP 1,973 ms → 1,984 ms (+11 ms, no demonstrated LCP gain); TBT 340 ms → 79 ms (-261 ms); CLS stable at 0.0278 |
| Tool route rendering optimization | Patch removes hidden clone measurement and avoids loading directory mapping on direct tool routes; regression verified on latest candidate |
| Release | Draft only; no merge/deployment |

## Gap closure priorities

### P0 — Public trust / policy / contact pages: re-verify and close
- [ ] Verify whether About, Privacy Policy, Terms, Contact and relevant financial/health disclaimers exist and are linked from the public layout.
- [ ] Ensure wording reflects actual data processing, analytics, third-party APIs and limitations; do not invent contact details or practices.
- [ ] Verify on rendered site and mobile.

### P0 — Live crawlability and canonical validation
- [ ] Fetch/crawl all 220 sitemap entries; record HTTP status, robots directives, canonical, rendered title/description, visible content and redirect behavior.
- [ ] Confirm sitemap URLs correspond exactly to stable tool IDs; identify query-parameter/state variants.
- [ ] Check source HTML and rendered HTML for key metadata, content and JSON-LD parity.
- [ ] Validate no accidental noindex, broken route, canonical-to-homepage, or missing rendered content.
- [ ] Obtain Google Search Console URL Inspection evidence after owner verification; no indexing claim without evidence.

### P1 — Portfolio keyword research reconciliation
- [ ] Replace the obsolete 115-tool scope in docs/KEYWORD_RESEARCH.md with current 220-tool inventory and category-level research plan.
- [ ] Map one primary search intent/keyword cluster to each stable tool URL, with country/language, evidence source/date, and confidence.
- [ ] Identify overlapping intent/cannibalization and competitor gaps.
- [ ] Keep unverified volume estimates explicitly unverified; do not fabricate metrics.

### P1 — Editorial quality coverage
- [ ] Reconcile all editorial audit documents and source audit batches against exact 220 IDs.
- [ ] Establish per-page status for title, meta, introduction, formula/method, worked example, assumptions/limitations, FAQ, related links, intent/duplication and technical evidence.
- [ ] Confirm prior batches are not repeated; identify actual incomplete/failed items only.
- [ ] Editorial audit completion is not equivalent to Google ranking or AdSense eligibility.

### P1 — Search Console / GA4 setup evidence
- [ ] Owner verifies Search Console property and submits sitemap.
- [ ] Owner confirms GA4 property/measurement ID if analytics is desired.
- [ ] Test event/privacy behavior only after real IDs and consent/privacy requirements are confirmed.
- [ ] Track indexed/not-indexed, impressions, queries and clicks once data becomes available.

### P2 — Social / branding
- [ ] Verify Open Graph and social metadata, share-image assets, favicon and mobile share previews.
- [ ] These are presentation/brand gaps, not assumed direct ranking blockers.

### P2 — Performance observation
- [ ] Mobile Tool TBT improvement is verified; LCP remains essentially unchanged.
- [ ] CSS remains render-blocking; fetchpriority is not a non-blocking stylesheet technique.
- [ ] Further optimization should be targeted and regression-tested; do not claim LCP improvement from current patch.

## Work sequence (audit-first)
1. Source reconciliation of trust/policy pages and social metadata.
2. Full 220-URL rendered crawl/canonical/indexability audit.
3. Reconcile editorial batches and create a gap-only queue.
4. Update keyword research to current inventory and evidence.
5. Close critical/high-priority gaps and run exact-head CI/browser/Lighthouse.
6. Search Console verification requires owner action; assess crawl/index evidence once available.
7. Resume two SEO editorial batches at a time only after critical audit blockers are closed.

## Explicitly not claimed
- Google has indexed all 220 URLs.
- The site is fully SEO-ready or AdSense-approved.
- Keyword demand is verified for all 220 tools.
- Current performance patch improved LCP.
- Search Console or GA4 is connected without account evidence.


## Source Audit Update — Trust Pages and Social Metadata (2026-12-01)

- Rechecked the current PR branch source at the latest documentation head; `index.html` is unchanged in this audit area.
- Repository tree contains no standalone files matching About, Privacy, Terms, Contact, Disclaimer, Cookie/Policy, favicon or social/share-image naming patterns.
- `index.html` contains an About navigation anchor (`#about`) and a compact `#about` summary block only; this is not a dedicated About page.
- Footer currently contains the brand and copyright year only. No Privacy, Terms or Contact navigation links were found.
- The page includes a brief educational-estimates notice and browser-side privacy statement, but these do not replace accurate, complete Privacy Policy, Terms, Contact or topic-specific disclaimers. Wording must be reconciled with actual third-party API/network behavior before publication.
- `index.html` has no Open Graph or Twitter card metadata and no favicon link. Repository tree search also found no favicon or social/share-image asset.
- This is a source-level finding; rendered mobile verification and public-host verification remain open. Do not invent a contact address, privacy practice, analytics behavior or legal claims.
- **Priority decision:** create accurate trust/policy content only after confirming actual data flows and ownership/contact details; then add crawlable footer links and social metadata/favicon using verified assets.
- No application code or public content changed in this audit update.



## Portfolio Reconciliation and Privacy/Data-Flow Notes (2026-12-01)

- Reconciled the current 220-row scorecard: 220/220 stable-ID records are present. 80 records (IDs 001–080) have explicit editorial completion / Cycle 1 Editorial QA PASS evidence in the scorecard; 140 records (IDs 081–220) still state editorial review pending. Do not describe the editorial work as only 40 pages or as 220/220 complete.
- Technical SEO evidence is unevenly recorded: rows 001–080 cite the 220-route/236-assertion suite; several later rows cite 175-route evidence or only source/rendered QA. Reconcile these row-level references against the latest exact-head test run before calling 220/220 rendered SEO current.
- Sitemap source check: exactly 220 loc entries, 220 unique URLs and 220 unique tool IDs; no missing tool IDs. URLs currently use the homepage query pattern ?tool=stable-id. robots.txt allows crawling and declares the sitemap.
- Runtime data-flow source check: calculator history is stored in browser localStorage; the Currency Converter may call Frankfurter's public reference-rate endpoint with currency pair codes; no GA/gtag, Google Analytics, or sendBeacon integration was found in app.js. Privacy copy must explain local storage and third-party requests accurately. The broad statement that inputs never leave the browser must be checked against URL/share-state behavior before policy publication.
- The 220 query-parameter URLs are valid candidates, but URL clarity and Google-selected canonical behavior require rendered/live validation. Google states sitemap inclusion is a discovery/canonical hint, not an indexing guarantee; JavaScript-rendered metadata/canonical must be checked after rendering.
- Global SEO quality gate: unique intent-matched content, original user value, formula/method accuracy, worked examples, assumptions, exclusions, jurisdiction scope, useful internal links, crawlable links, mobile UX and measured Search Console performance. Do not create mass-produced near-duplicate pages to fill the 220 inventory.
- No application code, formulas, route IDs or production deployment changed in this audit update.


### Additional privacy wording risk confirmed in app.js

- `updateShareParams()` writes calculator input values into URL query parameters named `v_<field>` using `history.replaceState()`; the Share action copies the current URL. Therefore, the current blanket UI phrase “Inputs are not sent to a server” is too broad without qualification: a shared/reloaded URL can carry those values in the request URL, browser history and other URL-handling contexts. This must be accurately disclosed and reviewed; consider a user-controlled share-with-inputs design or avoid placing input values in URLs.
- This does not establish that FinPulse sends entered values to an analytics provider; no Google Analytics/gtag or sendBeacon code was found in `app.js`.



## Calculator URL Input-State / Privacy Audit — 2026-12-01

### Confirmed runtime behavior
- In `render(d)`, the app reads `v_<field>` query parameters and assigns them back into matching calculator fields. These values are not merely decorative URL fragments: a shared URL can pre-populate the recipient's calculator.
- On numeric, text, date/time and textarea input changes, `calculate(d)` runs; successful calculations call `updateShareParams(d, v)`, which writes every defined field value (up to 299 characters per field) into the page URL via `history.replaceState()`.
- The Share button copies the current URL. Therefore calculator inputs can be included in a link that the user shares. A subsequent page request for that URL sends those query values to the hosting origin as part of the request URL.
- `saveRecentCalculation()` stores up to 10 recent entries, including tool ID, input values, UI context and result, in browser `localStorage` under `finpulse-history-v1`. The data persists on that browser profile until cleared; the history UI has a Clear history action.
- Currency Converter's rate refresh sends the selected base/quote currency codes to `api.frankfurter.dev` to obtain a reference rate. The amount entered by the user is calculated locally; the inspected rate request URL contains currency codes, not the amount field.
- The inspected `app.js` contains no Google Analytics/gtag, Google Tag Manager, `sendBeacon` or other identified analytics event integration. This source check does not rule out host-level logs or integrations outside this file.
- `index.html`'s blanket “Inputs are not sent to a server” notice is inaccurate without qualification. It must be revised after the product decision on shareable input URLs and data retention.
  
### Privacy decision required before policy publication
- Recommended: do not put calculator input values into the default page URL. Keep the clean canonical tool URL; make input-sharing an explicit user action with a clear warning/confirmation, or provide a share link that contains no input values by default.
- If share-with-inputs remains available, clearly disclose that values are encoded in the URL and may be visible to recipients, browser history and hosting request logs when opened. Avoid sensitive personal/financial data in shared links.
- Add clear controls/explanation for local recent-history storage, including how to clear it. Do not claim no data is stored.
- Verify the final behavior with Playwright before writing the final Privacy Policy.

### 220-route rendered audit test
- Added `tests/seo-rendered.browser.test.cjs` coverage that reads the sitemap and asserts all 220 unique tool URLs return HTTP 200 in the local PR-branch static server, render tool-specific title/description/heading, are not `noindex`, have self-referencing tool canonical without `v_` state, visible FAQ content, and SoftwareApplication + FAQPage structured data.
- New test commit: `a38f6da62a15874916fbe21afe8556c451cb5763`.
- Finance CI run `46572553279` and Lighthouse run `46572553519` were triggered for prior commit `fbf724a51162fe866e76770de6dbd2636970a458`; final result pending. The regex correction is the latest test commit, so these runs do not yet validate the corrected test source. Await a new exact-head CI run before claiming results.
- This is branch-local rendered testing, not a live-host crawl and not Google Search Console indexing evidence. Live-host validation remains separate because PR #80 is not deployed.

### Status
- Privacy/Data-flow source audit: findings confirmed; product behavior change not yet implemented.
- 220 URL rendered crawlability/canonical test: added; exact-head execution pending.
- Trust/Policy pages: deliberately not drafted until URL sharing and data-retention behavior are decided and verified.
- No production code, formulas, route IDs or deployment changed in this audit step.
