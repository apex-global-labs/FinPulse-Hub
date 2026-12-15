# FinPulse Hub — SEO Master Plan

**Plan date:** 15 December 2026  
**Primary goal:** Grow qualified organic Google Search traffic across the 220 calculators and prepare the site for a compliant AdSense review.  
**Execution constraint:** Use the existing GitHub Pages setup and free tools. No paid SEO credits, ads, backlink packages or services are authorized unless the owner separately approves spending.

## Verified baseline

- The repository contains 220 registered calculators/tools.
- The existing main branch already contains a build-time generator for 220 individual `/tools/<tool-id>/` HTML landing pages, each with a unique title and description, canonical URL, social metadata, SoftwareApplication/FAQ structured data, formula content and FAQs.
- The custom-domain candidate in PR #91 now sets the GitHub Pages CNAME and canonical origin to `finpulsehub.net`; the production cutover remains gated on successful apex DNS/HTTPS and live-route verification.
- About, Contact, Privacy and Terms pages exist.
- The OpenSEO Search Console connection is still attached to the previous GitHub Pages property. A new domain property and sitemap submission are required for the custom domain.
- The OpenSEO crawler received HTTP 526 when it tried to audit the apex host. This is an external-crawler result, not proof that Googlebot is blocked; Google Search Console URL Inspection must confirm Google access after the domain cutover.
- Candidate Lighthouse audit on the SEO branch passed its CLS budget. Mobile homepage: performance 82, accessibility 96, SEO 100, CLS 0, LCP 2.43 s. Mobile tool route: performance 93, accessibility 100, SEO 100, CLS 0.028, LCP 2.81 s. Desktop homepage/tool: performance 100, accessibility 100, SEO 100; CLS 0 / 0.009. These are local candidate measurements, not field Core Web Vitals.

## Phase 1 — Technical foundation and crawlability

- [x] 220-tool registry and static landing-page generation already merged to main.
- [ ] Align homepage, all informational pages, calculator canonicals, Open Graph URLs and JSON-LD to one canonical host (implemented in PR #91; exact-head verification pending).
- [ ] Link all 220 calculators from the homepage using crawlable static `/tools/<id>/` links (implemented in PR #91; exact-head verification pending).
- [ ] Publish a sitemap containing only canonical URLs: homepage, four information/legal pages, 220 calculator pages, 10 category hubs, guide index and five supporting guides (241 URLs total).
- [ ] Keep `robots.txt` open to public crawling and point it to the canonical sitemap (implemented in PR #91; exact-head verification pending).
- [ ] Verify all 220 tool pages, four information pages, canonical URLs, metadata, schema, internal links and legacy query routes in CI and after deployment.
- [ ] Confirm apex HTTPS/DNS and Googlebot access before merging the apex canonical cutover; retain `www` only as a secondary alias if it redirects cleanly.
- [ ] Add a Domain property for `finpulsehub.net` in Search Console and verify with Google's DNS TXT record. Current connected account only exposes the legacy GitHub Pages property; the new domain property is not yet visible.
- [ ] Submit `https://finpulsehub.net/sitemap.xml` and inspect representative URLs.

**Current implementation:** Pull request #91 contains the apex canonical cutover, static internal links, a 241-URL sitemap, 10 category hubs, a guide index, five supporting guides, stronger live verification, and CI coverage for the 220 calculator pages plus category/guide routes. The latest exact-head CI is being repaired after the route format changed from legacy query links to canonical static paths. Do not release unless all CI and live verification pass.

## Phase 2 — Keyword mapping and useful page content

- [ ] Build a keyword-to-page map for all 220 tools. One primary intent per landing page; group close variants naturally.
- [x] Generate tool-specific, unique title and meta description values from each calculator's exact name and purpose; the exact-head browser/SEO test is pending.\n- [ ] Complete evidence-based primary/secondary keyword mapping and review H1s for all 220 pages; avoid keyword stuffing.
- [ ] Audit each tool page for a clear purpose, formula/method, assumptions, worked example, input/output explanation, steps, FAQs and related tools.
- [x] Implement 10 category hub pages with category-specific introductions, subcategory grouping, crawlable links to all 220 tools, FAQs, canonical metadata and structured data. Pending exact-head CI and production verification in PR #91.
- [x] Draft five supporting guides: loan amortization, compound interest, percentage change, international transfer costs and mean/median/mode. Each links to its matching calculator and explains assumptions. Pending editorial QA, exact-head CI and production verification in PR #91.
- [ ] Cite primary sources for jurisdiction-specific tax, financial, health or other changing claims. Do not invent rates or present estimates as professional advice.
- [ ] Avoid publishing thin, near-duplicate pages just to increase URL count.

## Phase 3 — Authority and ethical promotion

- [ ] Identify relevant education, finance-literacy, developer and calculator-resource sites for genuine outreach. Use editorial value and relevance; do not buy links or use mass directory submissions.
- [ ] Publish useful guides and reference material that others may naturally cite.
- [ ] Seek relevant editorial mentions and partnerships; do not buy bulk links, use link farms or exchange links at scale.
- [ ] Track referring domains and broken/lost links only when free evidence or an approved tool budget is available.

## Phase 4 — Measurement and iteration

- [ ] Connect the new Search Console Domain property to the SEO reporting project.
- [ ] Create or select a GA4 property, connect the Google account in OpenSEO, and provide the Measurement ID for site tagging. Current OpenSEO connection has no GA4 account/property.
- [ ] Monitor indexed pages, sitemap status, queries, clicks, impressions, CTR and average position by landing page.
- [ ] Review mobile Core Web Vitals and fix field issues using real CrUX/Search Console data.
- [ ] Revisit low-impression pages and improve the content based on actual queries, not guesses.

## Phase 5 — AdSense readiness

- [x] About, Contact, Privacy and Terms pages exist and link to the apex domain.\n- [x] Advertising/cookie disclosures are covered by Privacy and Terms, with About/Contact directing users to the relevant information.\n- [x] A comment-only `ads.txt` template is included; no seller authorization or publisher ID is fabricated.
- [ ] Review the full 220-page content set for original, useful material and avoid pages that are mostly a tool template with little explanation.
- [ ] Confirm the privacy policy matches the actual data flows and advertising setup.
- [ ] Before serving ads to users in regions requiring consent, configure an eligible Google-certified consent management platform as required by Google's policies.
- [ ] Apply only when the site is fully live, navigable and has sufficient original content. Google may still decline approval.
- [ ] Add the real publisher ID to `ads.txt` only after AdSense supplies it; never invent a publisher ID.
- [ ] Place ads so they do not obstruct calculator controls, results or content, and do not encourage accidental clicks.

## Release and reporting rules

- A green CI result is not proof that Google indexed a page.
- A submitted sitemap is not a guarantee of crawling or indexing.
- Lighthouse lab scores are not field Core Web Vitals.
- Search ranking, traffic growth and AdSense approval cannot be guaranteed.
- Report only completed work backed by a merged commit, passing workflow, live check or Search Console evidence.

## Current execution update — 15 December 2026

- PR #91 branch now includes a build-time generator for 10 category hubs, a guide index and five supporting guides. The generated sitemap target is 241 canonical URLs: homepage + four information/legal pages + 220 calculators + 10 categories + guide index + five guides.
- CI and Pages deployment workflows now run the category/guide generator after the 220 calculator-page generator. The live verifier checks category and guide canonical URLs, H1s, descriptions, structured data, sitemap inclusion and homepage discovery links.
- The 220-tool scorecard records 220/220 editorial reviews complete as of 1 December; exact-head release revalidation remains required.
- OpenSEO Search Console connection currently exposes only `https://apex-global-labs.github.io/FinPulse-Hub/`; the custom-domain property `sc-domain:finpulsehub.net` is not yet visible. The owner must add/verify the domain property in Search Console using the DNS TXT value Google provides, then it can be selected here.
- OpenSEO currently lists no connected Google Analytics accounts. GA4 property creation/selection and its Measurement ID are required before analytics can be configured.
- No paid credits, ads, backlink packages or services have been used or authorized.

- [x] Documented a no-cost, ethical authority outreach approach in `docs/SEO_AUTHORITY_OUTREACH.md`. No outreach emails or paid placements have been sent.
- [x] Completed a repository-evidence AdSense/privacy readiness review in `docs/ADSENSE_READINESS_AUDIT.md`; verdict is not yet ready to apply.
