# Hindi localization — Math & Statistics (45 tools)

## Scope
This batch covers the 25 tools in `math-tools.js` and 20 tools in `advanced-math-tools.js`, for 45 stable tool IDs in the Math & Statistics category.

## Implemented on this branch
- Added `math-statistics-hi.js` with Hindi names, short descriptions, and input-field labels for all 45 tool IDs.
- Loaded the localization layer after the global locale context and before `app.js`.
- The layer applies Hindi labels only when the selected locale is `hi`; English labels are restored for other locales and the global-context change event is observed.
- No calculation engine, formula, numeric constant, validation rule, or jurisdiction setting was changed.

## Remaining before this batch is complete
- Translate select-option display labels, placeholders, and input help text.
- Translate formula explanations and step-by-step guides while preserving every formula and mathematical symbol.
- Translate result headings, metric labels, breakdown labels, result notes, and validation/error messages.
- Translate the per-tool SEO introductions and every FAQ question and answer.
- Localize the canonical directory names/subcategory labels where they appear for Hindi.
- Add automated coverage checks for all 45 IDs and run the existing unit, smoke, browser, and accessibility checks.
- Verify Hindi and English switching on representative basic arithmetic, matrix, probability, and statistics tools.

## Status
- Tool inventory: 45/45 identified.
- Names and short descriptions: 45/45 translated and wired.\n- Input-field labels: 45/45 translated and wired.
- Full tool-content localization: not complete.
- Calculation regression: not run.
- Browser/live verification: not run.
- Merge/deployment: intentionally not performed; keep this work on the feature branch until the full batch passes.

## Preservation requirements
Do not alter formulas, calculation logic, supported input ranges, numeric values, rounding/precision, error conditions, or mathematical jurisdiction assumptions during translation.
