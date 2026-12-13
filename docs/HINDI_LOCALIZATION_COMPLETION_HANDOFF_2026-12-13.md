# Hindi localization completion — continuation handoff

Date: 2026-12-13  
Continuation branch: `feat/hindi-localization-completion-phase-2`  
Parent: PR #73 head `9ee224531ea17b658d1fc387c1dbac51d04ee437`

## Why this continuation exists

Preserve the existing seven-language work and complete one target language end-to-end before beginning another. The source registry, stable IDs, runtime, schema, English fallback, and existing locale drafts are retained. No existing Claude-authored branch or PR is overwritten.

## Verified starting inventory

A direct parse of `translations/tool-content.json` at the PR #73 head found:

- 220 canonical tools.
- Six target locales: Hindi (`hi`), Arabic (`ar`), Urdu (`ur`), Simplified Chinese (`zh-CN`), Japanese (`ja`), Russian (`ru`).
- Each locale currently has 64 tool records marked `draft` and 156 marked `not-started`.
- No target-locale records are marked `approved` or `published`.
- The 64 existing draft tool IDs are identical across all six locales. Therefore, no locale is objectively ahead by tool count or status.
- The current 64 drafts include the original pilot and subsequent calculator batches; the remaining 156 records begin with Tax Calculator, Income Tax Calculator, Sales Tax Calculator, VAT/GST Calculator and Tax Refund Estimator.

Hindi is selected as the first completion lane as a practical prioritization choice, not because it has more completed records than the other locales.

## Existing implementation and validation preserved

- Existing `translation-engine.js` and `tool-content-runtime.js` are reused.
- Missing, incomplete, draft, or unapproved translations continue to fall back to English.
- Arabic and Urdu remain RTL; the other locales remain LTR.
- Calculation formulas, numeric constants, tool IDs, API identifiers, currency codes, jurisdiction keys, and stable field keys must not be translated or changed.
- PR #73 remains draft-only; no translation is activated by this handoff.

At PR #73 head `9ee2245`, the three associated GitHub Actions workflows were checked and all completed successfully:
- Finance Calculator CI: success.
- Candidate Lighthouse and CLS Audit: success.
- Math Batch 71–77 Mobile Lighthouse: success.

These workflow results validate that head only; every subsequent content commit must receive fresh validation.

## Ordered completion policy

1. Complete Hindi across all 220 tools before starting Arabic, Urdu, Simplified Chinese, Japanese, or Russian.
2. For every tool, translate all applicable content groups in the existing schema: metadata, inputs and selector options, actions, results, explanations, FAQs, errors, guide, SEO, and accessibility.
3. Preserve stable keys, placeholder tokens, source-aligned step counts, and all protected technical/formula content.
4. Run the repository translation audit, schema/status validator, calculation registry validator, full unit suite, browser locale suite, RTL/LTR checks, and mobile/desktop regression.
5. Keep Hindi records in `draft` until the documented review and release gates pass. Do not mark a record approved or published merely because automated structural checks pass.
6. Only after Hindi is complete and validated should the next language begin.

## Current status

This is a continuation handoff and branch-preservation checkpoint. It does not claim that Hindi is complete. The remaining Hindi workload at this checkpoint is 156 of 220 tools. No production merge or deployment is included.
