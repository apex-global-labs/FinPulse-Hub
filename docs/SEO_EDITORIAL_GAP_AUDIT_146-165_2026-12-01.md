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
| 146 | Line Sorter | Assumptions imply blank-line behavior follows selected options, but there is no blank-line option. Blank lines remain as entries; numeric mode treats an empty string as numeric zero for comparison. | State exact blank-line behavior; add an edge-case assertion for blank lines in numeric and alphabetic modes. |
| 149 | URL Encoder / Decoder | The formula says `decodeURIComponent(input)`, while runtime replaces `+` with `%20` before decoding. This is form-style plus-to-space handling, not pure URI-component decoding. | Either document the plus-to-space behavior and distinguish form-style data, or remove the replacement if strict component semantics are intended. Keep encode/decode behavior and copy consistent. |
| 158 | Color Code Converter | Runtime accepts `rgba()` and `hsla()` forms with an optional alpha channel, but only RGB channels are converted and returned. Alpha is silently discarded although the page says opaque colors only. | Prefer rejecting alpha-bearing inputs if scope remains opaque-only; otherwise preserve alpha throughout output. Add RGBA/HSLA regression cases. |
| 161 | GPA Calculator | Worked example uses B+, which exists in the illustrative US 4.0 map but not in the Bangladesh 5.0 map. The selected profile is not named and no computed result is given. | Explicitly say “US 4.0 profile”; calculate `(4×3 + 3.3×3 + 3.7×2) / 8 = 3.6625 ≈ 3.66`. |
| 165 | Marks Required Calculator | SEO formula omits division by 100 even though target is entered as a percentage. The supplied example (320 earned, 200 remaining, 75% target) correctly yields 70, but the written formula does not. | Correct formula to `R = (T / 100) × (E + M) − E`; retain the example result of 70 marks. |

## Per-ID disposition

| ID | Tool | Result |
|---:|---|---|
| 146 | Line Sorter | Reopened — wording/edge case |
| 147 | Text-to-Slug Generator | Pass |
| 148 | HTML Entity Encoder / Decoder | Pass |
| 149 | URL Encoder / Decoder | Reopened — decode semantics |
| 150 | Base64 Encoder / Decoder | Pass |
| 151 | JSON Formatter & Validator | Pass |
| 152 | HTML Formatter | Pass |
| 153 | CSS Formatter | Pass |
| 154 | JavaScript Formatter | Pass |
| 155 | HTML/CSS/JS Minifier | Pass |
| 156 | UUID Generator | Pass |
| 157 | Regex Tester | Pass |
| 158 | Color Code Converter | Reopened — alpha behavior mismatch |
| 159 | Unix Timestamp Unit Helper | Pass |
| 160 | Markdown Previewer | Pass |
| 161 | GPA Calculator | Reopened — profile-specific example |
| 162 | CGPA Calculator | Pass |
| 163 | Grade Calculator | Pass |
| 164 | Exam Percentage Calculator | Pass |
| 165 | Marks Required Calculator | Reopened — formula wording |

## QA boundary

The current PR head is `a1672b1b07d046ac7166f613de440d197f8b01f4`. Current source blob for `app.js` is `8719bac6a7f44855184b052921ec8fd9ded85b1b`; the previously tested head's `app.js` blob was `83bba32f292ef3618a501541519a0709daabb54f`. Prior Cycle 2 CI/Lighthouse results therefore do not prove the current code head. Exact-head Finance CI, Browser Regression and Lighthouse must run after the five exceptions are resolved.

## Portfolio status and guardrails

- Editorial status: 215 complete / 5 reopened-pending.
- Do not repeat or rewrite the other 15 audited records.
- No application code or calculation logic was changed in this audit.
- PR #80 remains Draft; no merge or production deployment. AdSense remains deferred.
