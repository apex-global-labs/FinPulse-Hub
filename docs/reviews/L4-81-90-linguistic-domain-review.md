# L4 #81–90 Linguistic & Statistics-Domain Review — Preliminary AI Pass

**Date:** 2026-11-29  
**Repository:** apex-global-labs/FinPulse-Hub  
**PR:** #73 (Draft; do not merge)  
**Scope:** 60 target-locale Draft records across hi, ar, ur, zh-CN, ja, ru.  
**Source:** `translations/sources/tool-content-l4-81-90.json`  
**Draft:** `translations/drafts/tool-content-l4-81-90.json`

## Review status

This document records a preliminary AI-assisted editorial/domain screening pass. It is **not** native-speaker certification and does not replace a qualified statistics reviewer. No translation was approved or activated. The 60 records remain Draft.

## Findings requiring correction or human adjudication

### L4-REV-001 — Untranslated guide formula explanation in all six locales
- **Severity:** High — visible content completeness
- **Tool:** #85 `mean-median-mode`
- **Location:** `guide.sections[0].body` in all six locale records
- **Evidence:** Every locale contains the exact English sentence: `Mean = Σx/n; median = middle ordered value(s); mode = most frequent value(s)`.
- **Why it matters:** The section heading is translated but its explanatory body is not. A user viewing any target locale will encounter a fully English explanation.
- **Action:** Translate the explanatory labels/phrase for each locale while preserving the mathematical symbols and meaning. Confirm whether the source formula contract requires exact English preservation here; the canonical schema treats guide section body as translatable content.

### L4-REV-002 — Probability operation terminology is inconsistently localized
- **Severity:** Medium — terminology consistency
- **Tool:** #84 `probability`
- **Locations:** input option labels, explanations, error recovery, FAQs, guide and SEO text across all six locales.
- **Evidence:** AND and OR remain in English in all locales; “neither” remains in English in explanatory text and FAQ questions, although the corresponding option label is translated in each locale (e.g. Hindi `कोई नहीं`, Arabic `لا أحد`, Urdu `کوئی نہیں`, Chinese `两者均不发生`, Japanese `どちらも発生しない`, Russian `Ни одно`).
- **Why it matters:** The same operation is named differently across the control and explanatory content; “neither” is visibly untranslated in several fields.
- **Action:** Have each locale reviewer choose a consistent convention: retain AND/OR as familiar operator labels if appropriate, but localize or consistently explain “neither/both events do not occur” in all prose and FAQs. Preserve option enum keys `and`, `or`, `neither`.

### L4-REV-003 — Urdu Combination terminology needs a subject specialist
- **Severity:** Medium — mathematical terminology
- **Tool:** #83 `combination`
- **Locale:** `ur`
- **Location:** `metadata.title`
- **Evidence:** Current title is `امتزاجی انتخاب کا کیلکولیٹر`.
- **Why it matters:** “امتزاج” can read as mixture/blending; confirm that the phrase is the accepted Urdu combinatorics term for an unordered selection, distinct from permutation.
- **Action:** Urdu mathematics reviewer to select a standard term (e.g. a form based on “ترکیب/ترکیبات” if appropriate) and check the title, description, guide, FAQ and SEO consistently. Do not apply an unreviewed automatic replacement.

### L4-REV-004 — “Finite” terminology should be checked in Hindi, Urdu and Arabic
- **Severity:** Medium — mathematical precision
- **Tools:** Multiple L4 tools; notably #81, #85, #88, #89, #90
- **Evidence:** Drafts use terms such as Hindi `सीमित`, Urdu `محدود`, and Arabic `محدود` for “finite”. These can be understood as “limited/bounded” in ordinary usage; reviewers should verify they unambiguously mean a finite real number (not merely a bounded quantity) in the relevant mathematical register.
- **Action:** Native mathematics reviewers to standardize the accepted finite-number terminology and update validation, assumptions, guide and error messages consistently.

### L4-REV-005 — Confidence-interval method needs statistical-domain approval
- **Severity:** High — methodological correctness
- **Tool:** #90 `confidence-interval`
- **Location:** source formula and translated explanations/assumptions
- **Evidence:** Source uses `CI = x̄ ± z*·s/√n`, labels the method z-based, and states that the supplied standard deviation is used. The records offer 90%, 95% and 99% z critical values.
- **Why it matters:** A reviewer must confirm the intended statistical assumptions and whether the supplied `s` is an appropriate standard deviation for this z interval, or whether the UI must explicitly state the known-population-standard-deviation/approximation assumption. This is a source-methodology question, not a translation-only issue.
- **Action:** Statistics reviewer to approve the source method and its assumptions before any locale is approved. Do not silently change the formula or numeric behavior in a localization-only patch.

### L4-REV-006 — Locale-specific statistical nomenclature review
- **Severity:** Medium — human review required
- **Tools:** #85–90
- **Action:** Review standard local terms for mean, median, mode, variance, standard deviation, z-score, correlation, least-squares linear regression, residual, coefficient of determination (R²), confidence level and margin of error. Confirm each term is used consistently in metadata, labels, guide, FAQs, SEO and accessibility text.

## What this pass did not establish

- It did not certify fluency, naturalness, regional usage, or accessibility terminology with native speakers.
- It did not establish that all mathematical explanations are pedagogically equivalent in all six locales.
- It did not approve the source statistical methodology for #90.
- It did not alter any translation Draft, source formula, numeric constraint, runtime file, or locale activation state.

## Required review workflow

1. Assign a native-language reviewer for each of the six locales.
2. Assign a statistics reviewer for #81–90, with explicit review of #90 methodology and #88–89 interpretation.
3. Resolve L4-REV-001 through L4-REV-006 and record reviewer identity/role, date, decision and changed fields in a review ledger.
4. Re-run the existing 1,560-check integrity gate and 253-test browser suite after any Draft edits.
5. Keep all records Draft until linguistic and domain reviews are both complete; only then seek separate release authorization.

**Decision:** HOLD. All 60 records remain `draft`; no locale approval, activation, publication, merge or deployment.


## Draft-only correction log — 2026-11-29

### L4-REV-001 — corrected in the Draft data; human review still required
- **Status:** AI-assisted Draft correction applied; not native-speaker approved.
- **Tool:** #85 `mean-median-mode`; locales: hi, ar, ur, zh-CN, ja, ru.
- **Change:** Replaced the untranslated English explanatory sentence in both `explanations.formulaDescription` and `guide.sections[0].body` with locale-specific explanatory text.
- **Preserved:** `Σx/n` and the mean/median/mode mathematical meaning; no formula implementation, numeric constraint, stable key, enum, placeholder or runtime code was changed.
- **Validation:** Exact-string replacement count was 12 (two fields × six locales); all six locale records were present. A fresh full-file re-fetch and exact-head CI are still required before treating the correction as technically validated.
- **Remaining:** Native reviewers must confirm terminology, mathematical naturalness and the median wording for odd/even observation counts. L4-REV-002 through L4-REV-006 remain open for human/domain adjudication.

**Release decision remains HOLD.** This correction does not approve any locale or replace native-speaker/statistics review.
