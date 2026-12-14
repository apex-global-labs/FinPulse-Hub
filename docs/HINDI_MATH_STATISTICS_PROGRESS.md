# Hindi localization — Math & Statistics (45 tools)

## Scope
This batch covers the 25 tools in `math-tools.js` and 20 tools in `advanced-math-tools.js`, for 45 stable tool IDs in the Math & Statistics category.

## Implemented on this branch
- Added `math-statistics-hi.js` with Hindi names, short descriptions, and input-field labels for all 45 tool IDs.
- Loaded the localization layer after the global locale context and before `app.js`.
- The layer applies Hindi labels only when the selected locale is `hi`; English labels are restored for other locales and the global-context change event is observed.
- No calculation engine, formula, numeric constant, validation rule, or jurisdiction setting was changed.

## Remaining before this batch is complete
- Hindi select-option display labels are wired without changing option values; general placeholders and supplemental UI strings still need review.
- Added Hindi formula explanations and calculation steps for all 45 tool IDs, plus a standalone Hindi Math & Statistics guide.
- Review remaining result/metric labels, breakdown labels, result notes, placeholders, and broader app-shell strings.
- Added individual Hindi SEO introductions and two tool-specific FAQs for all 45 tools; translated the SEO guide structure and added a Hindi guide URL to navigation and sitemap.
- Math tool names plus category/subcategory filters are localized in the directory; broader app-shell strings still need review.
- Added automated localization regression tests for all 45 IDs, locale switching, select values, formulas, FAQs and result labels; CI/browser/accessibility execution is pending.
- Verify Hindi and English switching on representative basic arithmetic, matrix, probability, and statistics tools.

## Status
- Tool inventory: 45/45 identified.
- Hindi tool names/descriptions/field labels: 45/45 wired.
- Hindi formulas and calculation steps: 45/45 authored.
- Hindi per-tool SEO intro and FAQ: 45/45 wired.
- Hindi guide page: created, linked in navigation, and added to sitemap.
- Names and short descriptions: 45/45 translated and wired.
- Input-field labels: 45/45 translated and wired.
- Tool-specific Hindi content: implemented across all 45 tools; shared app-shell strings and some specialized result/breakdown labels remain to be reviewed.
- Calculation regression: not run.
- Browser/live verification: not run.
- Merge/deployment: intentionally not performed; keep this work on the feature branch until the full batch passes.

## Preservation requirements
Do not alter formulas, calculation logic, supported input ranges, numeric values, rounding/precision, error conditions, or mathematical jurisdiction assumptions during translation.
