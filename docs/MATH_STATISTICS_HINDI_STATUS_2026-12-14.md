# Math & Statistics — Hindi localization status audit

- Date: 2026-12-14
- Repository: `apex-global-labs/FinPulse-Hub`
- Source branch: `feat/hindi-localization-completion-batch-work`
- Audited file: `translations/tool-content.json`
- Scope: canonical category `Math & Statistics` (45 tools)
- Status source: each tool's `locales.hi.status` in the translation catalogue.

## Verified status totals

| Hindi status | Count |
|---|---:|
| `draft` | 25 |
| `not-started` | 20 |
| **Total** | **45** |

The 25/20 split supplied in the project plan is confirmed by the repository's actual per-tool Hindi status records. This is not an inferred category mapping.

## First batch — 25 draft tools

1. `basic-arithmetic` — Basic Arithmetic Calculator
2. `fraction` — Fraction Calculator
3. `mixed-number` — Mixed Number Calculator
4. `decimal-fraction` — Decimal to Fraction Converter
5. `ratio` — Ratio Calculator
6. `proportion` — Proportion Calculator
7. `average` — Average Calculator
8. `percentage-change` — Percentage Change Calculator
9. `percent-error` — Percent Error Calculator
10. `rounding` — Rounding Calculator
11. `significant-figures` — Significant Figures Calculator
12. `scientific-notation` — Scientific Notation Converter
13. `exponent` — Exponent Calculator
14. `square-root` — Square Root Calculator
15. `cube-root` — Cube Root Calculator
16. `nth-root` — Nth Root Calculator
17. `factorial` — Factorial Calculator
18. `gcd` — GCD Calculator
19. `lcm` — LCM Calculator
20. `prime-checker` — Prime Number Checker
21. `prime-factorization` — Prime Factorization Calculator
22. `modulo` — Modulo / Remainder Calculator
23. `pythagorean` — Pythagorean Theorem Calculator
24. `circle` — Circle Calculator
25. `triangle-area` — Triangle Area Calculator

## Second batch — 20 not-started tools

1. `linear-equation` — Linear Equation Solver
2. `quadratic-equation` — Quadratic Equation Solver
3. `simultaneous-equations` — Simultaneous Equations Solver
4. `polynomial-calculator` — Polynomial Calculator
5. `logarithm` — Logarithm Calculator
6. `matrix-operations` — Matrix Operations Calculator
7. `matrix-determinant` — Matrix Determinant Calculator
8. `matrix-inverse` — Matrix Inverse Calculator
9. `complex-number` — Complex Number Calculator
10. `sequence-calculator` — Arithmetic & Geometric Sequence Calculator
11. `series-sum` — Series Sum Calculator
12. `permutation` — Permutation Calculator
13. `combination` — Combination Calculator
14. `probability` — Probability Calculator
15. `mean-median-mode` — Mean Median Mode Calculator
16. `variance-standard-deviation` — Variance & Standard Deviation Calculator
17. `z-score` — Z-Score Calculator
18. `correlation` — Correlation Calculator
19. `linear-regression` — Linear Regression Calculator
20. `confidence-interval` — Confidence Interval Calculator

## Quality finding before completion

The 25 first-batch records already contain Hindi draft fields, but `draft` does not mean translation-complete. A source-vs-Hindi comparison found 91 non-key source-identical English text occurrences across these draft records. Examples include formula descriptions and guide-section bodies; some records also retain English FAQ answers, assumptions, limitations, or error text. Stable keys/IDs are intentionally unchanged and are not counted as translation gaps.

Therefore:
- The first 25 are correctly identified and remain the first batch.
- They must be completed and reviewed field-by-field before moving to the 20 not-started records.
- Do not change calculation formulas, numeric constants, stable keys, tool IDs, or status to `approved`/ `published` during AI drafting.
- The 20 not-started records remain untouched until the first batch passes its content-completeness gate.

## Validation boundary

This is a source-data status audit only. It does not claim rendered-page, native-speaker, formula-regression, browser, accessibility, or production-deployment validation. Hindi draft content remains unpublished and the English fallback remains authoritative until approval.
