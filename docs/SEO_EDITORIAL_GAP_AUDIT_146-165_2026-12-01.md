# FinPulse Hub — Supplemental Editorial Source Audit: IDs 146–165

- Date: 2026-12-01
- Repository: `apex-global-labs/FinPulse-Hub`
- PR: #80 — Open / Draft / Unmerged
- Audited ref: `a1672b1b07d046ac7166f613de440d197f8b01f4`
- Scope: gap-only source re-audit; no broad rewrite and no calculation changes

## Method

Compared the current PR source in `app.js`, `developer-tools.js` and `education-lifestyle-tools.js`. Checked page-specific title, meta description, introduction, formula/method, worked example, assumptions, exclusions, four FAQs, and whether descriptions match the actual local algorithm and validation behavior. Existing Cycle 2 work and QA evidence were preserved; this is a supplemental correction pass, not a reimplementation.

## Portfolio result

- 20/20 records contain a dedicated title, description, introduction, method/formula, worked example, assumptions, exclusions and four tool-specific FAQs.
- Titles are unique in this group (31–54 characters); descriptions are unique (101–136 characters).
- 15 records pass this supplemental check without edits: 147, 148, 150–157, 159, 160, 162–164.
- 5 records are reopened for specific, evidence-backed corrections: 146, 149, 158, 161, 165.

## Findings

| ID | Tool | Finding | Required minimal resolution |
|---:|---|---|---|
| 146 | Line Sorter | The previous assumptions wording implied a blank-line option that does not exist. Blank lines remain as entries; numeric mode compares an empty string as zero. | Corrected the assumptions/FAQ wording and added blank-line regression assertions. Exact-head execution pending. |
| 149 | URL Encoder / Decoder | Runtime replaces `+` with `%20` before `decodeURIComponent`, so plus decodes to a space. | Updated formula, introduction and FAQ to disclose this behavior and `%2B` for a literal plus; added regression assertions. Exact-head execution pending. |
| 158 | Color Code Converter | Runtime previously accepted alpha-bearing RGBA/HSLA forms but discarded alpha. | Narrowed the parser to opaque `rgb()` and `hsl()` syntax; alpha-bearing forms are now rejected. Added regression cases. Exact-head execution pending. |
| 161 | GPA Calculator | Initial audit concern was not valid on the current source: the example already explicitly identifies the illustrative US 4.0 profile and calculates 3.66. | False positive closed. Existing content retained; no rewrite. |
| 165 | Marks Required Calculator | SEO formula omitted division by 100 although target is entered as a percentage; example (320 earned, 200 remaining, 75% target) correctly yields 70. | Corrected formula to `R = (T / 100) × (E + M) − E`; added SEO regression assertion. Exact-head execution pending. |

## Per-ID disposition

| ID | Tool | Result |
|---:|---|---|
| 146 | Line Sorter | Correction implemented — regression validation pending |
| 147 | Text-to-Slug Generator | Pass |
| 148 | HTML Entity Encoder / Decoder | Pass |
| 149 | URL Encoder / Decoder | Correction implemented — regression validation pending |
| 150 | Base64 Encoder / Decoder | Pass |
| 151 | JSON Formatter & Validator | Pass |
| 152 | HTML Formatter | Pass |
| 153 | CSS Formatter | Pass |
| 154 | JavaScript Formatter | Pass |
| 155 | HTML/CSS/JS Minifier | Pass |
| 156 | UUID Generator | Pass |
| 157 | Regex Tester | Pass |
| 158 | Color Code Converter | Runtime correction implemented — regression validation pending |
| 159 | Unix Timestamp Unit Helper | Pass |
| 160 | Markdown Previewer | Pass |
| 161 | GPA Calculator | Pass — prior concern closed as false positive |
| 162 | CGPA Calculator | Pass |
| 163 | Grade Calculator | Pass |
| 164 | Exam Percentage Calculator | Pass |
| 165 | Marks Required Calculator | Correction implemented — regression validation pending |

## QA boundary

The correction implementation is at PR #80 head `6d1e203c3f0be1a1d5d6ba4caae1f3c2982f6a3c`. Targeted tests have been added, but GitHub Actions lookup for this exact head returned no runs. The latest available successful Finance CI #46622522391, Lighthouse #46622522380 and Mobile Overflow #46622522463 tested prior code head `624adf3`; these results do not prove the current code head.

## Portfolio status and guardrails

- Editorial status: 216 complete / 4 correction validations pending (146, 149, 158, 165).
- Do not repeat or rewrite the other 15 audited records.
- Only the color parser was changed to reject unsupported alpha-bearing inputs; the core RGB/HSL conversion math was not changed. SEO metadata and regression tests were updated.
- PR #80 remains Draft; no merge or production deployment. AdSense remains deferred.


## Implemented corrections and validation boundary — 2026-12-01

- Current PR #80 head: `6d1e203c3f0be1a1d5d6ba4caae1f3c2982f6a3c` (Open / Draft / Unmerged).
- ID 146: content now says blank lines remain and numeric mode compares an empty line as zero; there is no blank-line removal option. Added alphabetic/numeric regression assertions.
- ID 149: content now documents plus-to-space decoding and `%2B` for a literal plus. Added regression assertions.
- ID 158: parser now accepts opaque `rgb()` / `hsl()` only; alpha-bearing `rgba()` / `hsla()` are rejected. Added regression assertions.
- ID 161: false-positive closed; existing example already explicitly states the illustrative US 4.0 profile and correct 3.66 weighted result.
- ID 165: formula corrected to `R=(T/100)×(E+M)−E`; added a content regression assertion.
- Portfolio status: 216 complete / 4 awaiting execution of targeted regression tests and exact-head QA.
- GitHub Actions query for current head returned zero runs. Latest available successful CI/Lighthouse/Mobile Overflow evidence remains on prior code head `624adf3`; current-head PASS is not claimed.
- No merge or production deployment; PR #80 remains Draft.
