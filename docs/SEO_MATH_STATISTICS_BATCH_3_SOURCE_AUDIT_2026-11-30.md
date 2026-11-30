# Math & Statistics SEO Content — Batch 3 Source Audit

**Date:** 2026-11-30  
**Scope:** Tool IDs 064–071, 073 and 074 in the canonical 220-tool mapping: LCM, Prime Checker, Prime Factorization, Modulo, Pythagorean Theorem, Circle, Triangle Area, Linear Equation, Simultaneous Equations and Polynomial Calculator.  
**Source files reviewed:** `math-core.js`, `math-tools.js`, `advanced-math-core.js`, `advanced-math-tools.js`, `app.js` and existing test suites.  
**Policy:** Add tool-specific SEO content and tests only. Do not change calculation engines, formulas, input contracts, IDs or routes.

## Source-verified behavior and content constraints

| ID | Tool | Verified behavior and boundaries | Worked example |
|---:|---|---|---|
| 064 | LCM | Both inputs must be safe integers. Negative values are supported via absolute values. If either input is zero, output is zero. Results outside the safe-integer range are rejected. | lcm(12, 18) = 36 |
| 065 | Prime Checker | Safe integer input up to 1,000,000,000,000. Values below 2 are not prime. Even values are handled directly; odd divisors are tested through √n. | 97 is prime; 91 is not |
| 066 | Prime Factorization | Safe integer from 2 through 1,000,000,000,000. Repeated factors are grouped as prime powers. | 360 = 2³ × 3² × 5 |
| 067 | Modulo | Finite dividend and divisor; divisor cannot be zero. Result is normalized to a non-negative remainder using |divisor|. | −29 mod 6 = 1 |
| 068 | Pythagorean Theorem | Finite, non-negative perpendicular side lengths; not both zero. Uses a numerically stable hypotenuse calculation. | a = 3, b = 4 → c = 5 |
| 069 | Circle | Finite, non-negative radius. Returns diameter, circumference and area; non-finite measurements are rejected. | r = 5 → d = 10, C = 10π, A = 25π |
| 070 | Triangle Area | Finite, non-negative base and perpendicular height; non-finite area is rejected. | base = 10, height = 6 → area = 30 |
| 071 | Linear Equation | Finite coefficients for ax + b = 0. Unique finite solution only when a ≠ 0. a = 0 is rejected whether inconsistent or underdetermined. | 2x − 8 = 0 → x = 4 |
| 073 | Simultaneous Equations | Six finite values for two linear equations. A unique finite solution is returned only when determinant ae − bd is non-zero. Zero determinant is rejected without classifying the system. | 2x + y = 5; x − y = 1 → x = 2, y = 1 |
| 074 | Polynomial Calculator | Four finite coefficients and finite x. Evaluates a cubic-or-lower polynomial and its first derivative; all-zero coefficients and non-finite results are rejected. | P(x)=x³−2x²+3x+4 at x=2 → P=10, P′=7 |

*Registry IDs are verified against the current canonical mapping; the Polynomial Calculator is listed as ID 074 in the source mapping, while the ten-tool execution batch is defined by the named IDs in the PR scorecard. Confirm exact ID mapping before final scorecard edits.*

## Content decisions

- LCM wording explicitly covers zero and negative integer inputs.
- Prime-checker and factorization pages disclose the implementation's 10¹² upper limit.
- Modulo content states the non-negative remainder convention, including negative dividend/divisor cases.
- Geometry content distinguishes perpendicular sides and perpendicular height, and uses unit-neutral examples.
- Linear-equation content distinguishes no solution from infinitely many solutions but accurately states the implementation returns an error for either zero-coefficient case.
- Simultaneous-equation content does not claim to classify singular systems.
- Polynomial content states that the calculator evaluates a polynomial and derivative; it does not solve for roots.
- Examples are verified against the existing math engines by `tests/math-seo-batch-3.test.cjs`.

## Status

- Source review: complete for the ten named tools.
- SEO content: added to the existing `FINANCE_SEO_CONTENT` map in `app.js`; no duplicate registry or renderer.
- Engine/formula changes: none.
- Targeted example/domain and content-structure tests: added; CI pending.
- Rendered title/meta/canonical/visible FAQ/FAQPage checks: added to the existing browser suite; CI pending.
- Desktop/mobile 220-tool regression and Lighthouse/CLS: pending on the new PR head.
- Merge/deployment: not performed; PR #80 remains Draft-only.
