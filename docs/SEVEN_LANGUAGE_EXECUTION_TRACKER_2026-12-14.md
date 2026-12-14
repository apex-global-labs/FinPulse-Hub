# Seven-language localization execution tracker — 2026-12-14

## Execution decision
Complete one target language end-to-end before starting the next. Hindi is the first lane, as established by PR #84. Existing PR #73 and PR #84 are preserved; this branch continues from PR #84 head without rewriting either branch.

## Verified baseline
Source: `translations/tool-content.json` at PR #73 head `9ee224531ea17b658d1fc387c1dbac51d04ee437`.

- 220 canonical tools.
- English is the authoritative source locale.
- Six target locales: `hi`, `ar`, `ur`, `zh-CN`, `ja`, `ru`.
- Every target locale currently has 64 `draft` records and 156 `not-started` records.
- No target-locale records are `approved` or `published`.
- The 64 draft IDs are identical across all six locales.
- Hindi therefore has 156 not-started records to draft before its review/approval gates; the existing 64 drafts also require completion/review as required by the schema.

## Work order
1. Hindi: reconcile all 220 records against the English source; complete every applicable schema field for the 156 not-started records and review the existing 64 drafts for completeness.
2. Hindi validation: stable keys, placeholders, protected formulas/numeric constants/API identifiers, schema completeness, status audit, English fallback, and Hindi LTR rendering. Keep content in `draft` until native/domain review is actually evidenced.
3. Only after Hindi reaches its documented completion gate, repeat the same process for Arabic, Urdu, Simplified Chinese, Japanese, and Russian, one locale at a time.
4. After all six locales pass, perform one consolidated cross-locale browser, RTL/LTR, mobile/desktop, accessibility, calculation-regression, and candidate Lighthouse/CLS run.
5. Do not merge or deploy until the consolidated gate passes and release authorization is confirmed.

## Preservation rules
- Preserve PR #73, PR #84, all existing branches, and their history.
- Preserve 220 tool IDs, route/query URLs, calculation logic, formulas, numeric defaults, currency codes, jurisdiction keys, API identifiers, and stable field keys.
- Reuse the existing translation engine, schema, source registry, and English fallback.
- Never mark AI-generated content as native-reviewed, domain-reviewed, approved, or published without evidence.
- Do not start country/data automation work until the language phase is complete.

## Batch and reporting policy
Work in sizeable inventory-ordered batches on this continuation branch. Run structural checks at batch boundaries only where needed to catch data corruption; defer the full unit/browser/Lighthouse regression to the consolidated language gate to avoid repeated full test cycles. Report only material blockers or the completed phase gate, not routine micro-updates.

## Current execution state
- Continuation branch created from PR #84 head: `ae65b7b6f2c561290704a61b91b333d8d2bac667`.
- This commit records the verified baseline and execution controls only. Translation content has not yet been added on this branch.
- No merge, production deployment, or locale activation has occurred.

## Math & Statistics category status audit (2026-12-14)

A category-scoped parse of the Hindi status records in `translations/tool-content.json`, cross-checked against `translations/tool-catalogue.json`, confirms the project plan's exact split:
- Math & Statistics: 45 tools total.
- Hindi `draft`: 25 tools.
- Hindi `not-started`: 20 tools.

The stable-ID inventory and quality finding are recorded in `docs/MATH_STATISTICS_HINDI_STATUS_2026-12-14.md`. The 25 draft records contain existing Hindi fields, but they are not yet complete: the audit found 91 non-key source-identical English text occurrences (some are protected formulas/technical expressions; the rest require Hindi completion). Do not begin the 20 not-started Math & Statistics records until the first 25 pass the field-completeness gate.

