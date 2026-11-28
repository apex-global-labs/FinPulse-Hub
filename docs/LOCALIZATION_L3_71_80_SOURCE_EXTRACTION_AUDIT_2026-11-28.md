# Localization L3 (#71–80) Source Extraction Audit — 2026-11-28

**Repository:** apex-global-labs/FinPulse-Hub  
**PR:** #73 (open, Draft; no merge/deployment)  
**Current source/test head:** 44c3f51fb31453468af12f369973cf9aab4dd0b0  
**Scope:** tools #71–80, six target locales

## Findings

- #71–77 source records already existed and were retained; no duplicate extraction was performed.
- Full English source records are now present for #78 `matrix-inverse`, #79 `complex-number`, and #80 `sequence-calculator` in `translations/tool-content.json`.
- Added #78–80 source/runtime parity, default-result, guide, stable input key, accessibility control, enum/domain and numeric-boundary tests to `tests/advanced-math-batch-71-77-source-parity.test.cjs`.
- Added that test file to the Finance CI `npm test` command in `package.json`; previously it was not included in the standard test script.
- Runtime calculation files were not changed. Source formula and guide-step strings were corrected to match the authoritative runtime strings after CI exposed three initial parity failures.

## Commits

- Source extraction: `b2a8ea947b5ada363e842a60e12b3bec29ad6c3e`
- Initial parity tests: `12b1a5013d43f50b9582c12df0de553bc545dc8f`
- Finance CI test inclusion: `4725349a966be6d352b41a843f540573305cc6fa`
- Runtime formula parity correction: `d9f3224befaf57cebf764af33b56471c0e01b2a5`
- Runtime guide-step parity correction: `44c3f51fb31453468af12f369973cf9aab4dd0b0`

## CI evidence and gate

- Finance CI run `46175077234` on `4725349...`: failed at `npm test`; **463 passed / 3 failed**. All three failures were exact formula/guide text mismatches for #78–80. Those source strings were corrected in later commits.
- Finance CI run for `44c3f51...`: pending verification at the time of this note. Do not infer a pass from the earlier failed run or from syntax check alone.
- The #78–80 source fields exist, but **the ten-tool Source Integrity Gate remains pending until Finance CI passes on the corrected head and the exact test output is inspected**.
- All six locale slots for each of #71–80 remain `not-started`; no L3 locale Draft has been created.

## Next actions

1. Verify Finance CI on corrected head `44c3f51...`; inspect exact pass/fail totals and fix any remaining parity failures.
2. Run source schema, stable-key, formula, placeholder and numeric integrity checks across all ten tools.
3. Only after all integrity checks pass, prepare 60 target-locale Draft records (10 tools × 6 locales).
4. Run seven-locale browser, RTL/LTR, accessibility and regression checks; record exact run IDs and counts.
5. Update `PROJECT_UPGRADE_STATE.md` and keep PR #73 and tracker PR #78 Draft.

**Release policy:** Draft only. No merge, approval/publishing, activation or deployment.
