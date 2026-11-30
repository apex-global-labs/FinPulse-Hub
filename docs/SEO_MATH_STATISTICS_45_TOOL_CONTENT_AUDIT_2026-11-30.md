# Math & Statistics — 45-Tool Search Intent & Content Audit

- **Audit date:** 2026-11-30
- **Branch:** `feat/seo-organic-growth-phase-1`
- **Source baseline:** canonical `tool-category-mapping.json`, `math-tools.js`, and `advanced-math-tools.js` on this branch.
- **Scope:** all 45 Math & Statistics stable IDs (12 basic math, 16 advanced math/number theory, 3 geometry, 7 algebra/linear algebra, 7 statistics/probability).
- **Status:** initial source/registry and search-intent hypothesis audit. This is not keyword-volume research, live Search Console evidence, complete formula verification, or rendered-page QA.
- **Release policy:** Draft-only; no merge or production deployment without explicit approval.

## Executive findings

1. The canonical mapping contains **45/45 Math & Statistics tools**. The source modules contain 45 matching registry records across `math-tools.js` and `advanced-math-tools.js`.
2. Both modules use a shared `mk(..., intro, faq)` registry helper that attaches per-tool SEO intro and FAQ data. Therefore these tools are not simply missing all SEO text. The quality issue is whether the intro and FAQs explain the real task, method, constraints, and likely user questions.
3. The source descriptions are generally concise and tool-specific. Many intros are short task statements or even result labels; these are not necessarily sufficient as useful explanatory page content.
4. FAQ coverage varies. Some tools have one or two questions, while multiple tools have no tool-specific FAQ questions in the source record. The page-level renderer may add fallback FAQ content; fallback presence must not be mistaken for unique, high-quality content.
5. Search intent below is a **semantic hypothesis based on tool names, descriptions, inputs, and behavior**, not measured demand. Validate query wording and country/language differences with Search Console and keyword research before final title/content decisions.
6. Formula explanations, examples, assumptions, edge cases, and result accuracy still require a separate comparison against the math engine implementation and test cases before publishing copy.

## 45-tool inventory and intent review

| # | Stable ID | Tool | Primary search intent hypothesis | Initial content gap / validation focus | Priority |
|---:|---|---|---|---|---|
| 1 | `basic-arithmetic` | Basic Arithmetic Calculator | Calculate addition, subtraction, multiplication or division | Explain operation selection, input order, division-by-zero handling and signed values; distinguish from expression solvers | P2 |
| 2 | `fraction` | Fraction Calculator | Simplify a fraction and convert it to decimal | Explain numerator/denominator, GCD reduction, negative signs, zero denominator and repeating decimals | P1 |
| 3 | `mixed-number` | Mixed Number Calculator | Convert mixed numbers to improper fractions/decimals | Explain conversion steps, sign conventions and valid proper-fraction input constraints | P2 |
| 4 | `decimal-fraction` | Decimal to Fraction Converter | Convert decimal to a simplified fraction | Explain maximum denominator/approximation behavior; distinguish exact terminating decimals from approximations | P1 |
| 5 | `ratio` | Ratio Calculator | Simplify a two-term ratio | Explain common-factor reduction, equivalent ratios, zero/negative inputs and ratio order | P1 |
| 6 | `proportion` | Proportion Calculator | Solve a:b = c:x for a missing value | Explain cross multiplication and zero-denominator/undefined cases; clarify which value is solved | P2 |
| 7 | `average` | Average Calculator | Calculate arithmetic mean | Source says three entered values; explain mean vs median, included values and sensitivity to outliers | P1 |
| 8 | `percentage-change` | Percentage Change Calculator | Calculate percentage increase/decrease between values | Explain original vs new value, signed change and zero baseline; add directional examples | P1 |
| 9 | `percent-error` | Percent Error Calculator | Calculate percent error against a reference/expected value | Clarify absolute vs signed error and expected-value-zero limitation; avoid confusing error with percentage change | P2 |
| 10 | `rounding` | Rounding Calculator | Round a number to decimal places/direction | Document supported rounding modes, tie-breaking behavior, negative numbers and decimal-place limits | P2 |
| 11 | `significant-figures` | Significant Figures Calculator | Round a value to significant figures | Explain significant-digit counting, leading/trailing zeros, scientific notation and zero edge cases | P1 |
| 12 | `scientific-notation` | Scientific Notation Converter | Convert a number to normalized scientific notation | Explain coefficient/exponent normalization, small/large/negative values and zero representation | P2 |
| 13 | `exponent` | Exponent Calculator | Calculate a base raised to a power | Explain integer/fractional/negative exponents and real-domain restrictions supported by the engine | P1 |
| 14 | `square-root` | Square Root Calculator | Find the principal square root | Explain principal non-negative root and domain restrictions; distinguish from solving x²=a | P1 |
| 15 | `cube-root` | Cube Root Calculator | Find a real cube root | Explain negative-input support and difference from square root | P2 |
| 16 | `nth-root` | Nth Root Calculator | Find a selected-index real root | Explain odd/even index behavior, negative radicands and valid index constraints | P2 |
| 17 | `factorial` | Factorial Calculator | Calculate n! | Explain product definition, 0! = 1, non-negative integer domain and supported input limit | P1 |
| 18 | `gcd` | GCD Calculator | Find greatest common divisor of two integers | Explain greatest positive common divisor, zero/negative input handling and Euclidean method if implemented | P1 |
| 19 | `lcm` | LCM Calculator | Find least common multiple | Explain smallest positive common multiple, zero inputs and relation to GCD | P1 |
| 20 | `prime-checker` | Prime Number Checker | Check whether an integer is prime | Define prime numbers and clarify 0, 1, negative values and integer-only input | P1 |
| 21 | `prime-factorization` | Prime Factorization Calculator | Express an integer as prime factors/powers | Explain uniqueness, factor multiplicity, sign and minimum valid integer | P1 |
| 22 | `modulo` | Modulo / Remainder Calculator | Find remainder after division | Explain non-negative remainder convention and how it differs from language-specific signed remainder; verify divisor-zero handling | P2 |
| 23 | `logarithm` | Logarithm Calculator | Calculate log base b of x | Explain log definition, valid positive argument/base constraints, base 1 exclusion and common/natural log distinction | P1 |
| 24 | `complex-number` | Complex Number Calculator | Perform arithmetic with two complex numbers | Explain real/imaginary parts, supported operations, division-by-zero and output notation | P1 |
| 25 | `sequence-calculator` | Arithmetic & Geometric Sequence Calculator | Find nth term of arithmetic/geometric sequence | Explain separate formulas, first term/common difference or ratio, and sequence-index convention | P1 |
| 26 | `series-sum` | Series Sum Calculator | Sum first n terms of arithmetic/geometric series | Distinguish sequence term from finite series sum; explain n and geometric ratio edge cases | P1 |
| 27 | `permutation` | Permutation Calculator | Count ordered selections of r from n | Explain order matters, nPr formula, integer constraints and r≤n | P1 |
| 28 | `combination` | Combination Calculator | Count unordered selections of r from n | Explain order does not matter, nCr formula, relation to permutations and r≤n | P1 |
| 29 | `pythagorean` | Pythagorean Theorem Calculator | Find hypotenuse from perpendicular sides | Clarify right-triangle-only assumption, input sides and units; distinguish solving a missing leg if unsupported | P1 |
| 30 | `circle` | Circle Calculator | Calculate circle area/circumference/diameter from radius | Explain radius as required input and formulas; keep units squared for area | P1 |
| 31 | `triangle-area` | Triangle Area Calculator | Calculate triangle area from base and perpendicular height | Emphasize perpendicular height, unit-squared output and distinction from Heron's formula | P2 |
| 32 | `linear-equation` | Linear Equation Solver | Solve ax+b=0 | Explain isolate-x method and special cases when a=0 (no solution vs infinitely many) | P1 |
| 33 | `quadratic-equation` | Quadratic Equation Solver | Solve ax²+bx+c=0 | Explain discriminant and real/complex roots; clarify a=0 fallback to linear solving | P1 |
| 34 | `simultaneous-equations` | Simultaneous Equations Solver | Solve two linear equations in two unknowns | Explain determinant/unique-solution condition and dependent/inconsistent-system limitations | P1 |
| 35 | `polynomial-calculator` | Polynomial Calculator | Evaluate polynomial and derivative | Source description says cubic-or-lower; explain coefficient order, x input, derivative meaning and supported degree | P2 |
| 36 | `matrix-operations` | Matrix Operations Calculator | Add/subtract/multiply two 2×2 matrices | State 2×2-only scope, operation compatibility, multiplication order and non-commutativity | P1 |
| 37 | `matrix-determinant` | Matrix Determinant Calculator | Calculate determinant of 2×2 matrix | Explain ad−bc and singular-matrix implication; do not imply arbitrary matrix sizes | P2 |
| 38 | `matrix-inverse` | Matrix Inverse Calculator | Find inverse of non-singular 2×2 matrix | Explain determinant≠0 condition and 2×2-only scope; show inverse verification concept | P2 |
| 39 | `probability` | Probability Calculator | Calculate AND/OR/neither for independent events | Independence assumption is material; explain mutually exclusive vs independent and valid probability inputs | P1 |
| 40 | `mean-median-mode` | Mean Median Mode Calculator | Find measures of central tendency | Source says five entered values; explain even/odd median and multiple/no-mode cases | P1 |
| 41 | `variance-standard-deviation` | Variance & Standard Deviation Calculator | Calculate population/sample spread | Clearly distinguish n vs n−1 denominator, sample vs population and squared units for variance | P1 |
| 42 | `z-score` | Z-Score Calculator | Standardize a value relative to mean and SD | Explain formula, sign/direction, SD=0 limitation and interpretation without implying normality automatically | P1 |
| 43 | `correlation` | Correlation Calculator | Calculate Pearson correlation from paired observations | Source says five pairs; explain r range, linear association vs causation and constant-data limitation | P1 |
| 44 | `linear-regression` | Linear Regression Calculator | Fit least-squares line to paired observations | Source says five pairs; explain slope/intercept, residual/fit limitations and prediction vs causation | P1 |
| 45 | `confidence-interval` | Confidence Interval Calculator | Estimate z-based interval for a sample mean | Explicitly disclose z-based method and assumptions; clarify SD/SE input, confidence level and unknown population-SD caveat | P1 |

## Content architecture and quality requirements

For each tool, final content should answer only what is supported by its actual implementation:

1. **Search-facing title:** clear calculator/task name, with no empty superlatives such as “instant and accurate” unless demonstrably useful.
2. **Meta description:** concise task-specific summary; retain material scope limits rather than truncating them.
3. **Intro:** describe the exact user problem and the output, not a generic “use this calculator” sentence.
4. **Method/formula:** state the exact implemented formula and define each symbol.
5. **Worked example:** choose transparent values, calculate independently, and match the calculator's rounding/output.
6. **Assumptions and limitations:** identify fixed input count, supported dimension, independence, sample/population choice, real/complex domain and edge cases as applicable.
7. **FAQs:** answer distinct real questions. Do not pad a page with generic questions or repeat the intro.
8. **Structured data:** only mirror visible, accurate content; do not add unsupported ratings/reviews.

## Recommended first content batch

After formula/behavior verification and query-demand validation, start with these 10 broad, distinct intents:

- `fraction`
- `decimal-fraction`
- `ratio`
- `average`
- `percentage-change`
- `significant-figures`
- `square-root`
- `factorial`
- `quadratic-equation`
- `mean-median-mode`

This is a workflow priority, not a claim that these have the highest search volume. Reorder if Search Console query data or credible keyword research shows a better opportunity.

## Remaining validation before any Math page is marked SEO Ready

- Inspect the exact implementation in `math-core.js` / advanced math engine and corresponding automated tests for every formula and edge case.
- Validate title, description, visible intro/FAQ, canonical and JSON-LD in rendered browser routes.
- Check internal links, mobile usability, accessibility and console/runtime errors.
- Validate search demand and query wording using Search Console once owner access is available.
- Do not infer ranking, indexing, traffic, or keyword volume from this source audit.

## Next step

Complete formula/edge-case verification for the proposed first batch against the calculation engine and tests. Then draft the first 10 pages' unique content in the existing SEO rendering architecture, run focused tests plus the full required CI/browser checks, and update the project tracker with exact evidence.
