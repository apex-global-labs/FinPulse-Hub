# Math & Statistics SEO Content — Batch 4 Source Audit

**Date:** 2026-11-30  
**Scope:** Stable tool IDs 075–084: Logarithm, Matrix Operations, Matrix Determinant, Matrix Inverse, Complex Number, Arithmetic & Geometric Sequence, Series Sum, Permutation, Combination and Probability.  
**Sources reviewed:** `advanced-math-core.js`, `advanced-math-tools.js`, existing `tests/advanced-math-batch-2.test.cjs` and current Math SEO renderer.  
**Policy:** Use the existing `FINANCE_SEO_CONTENT` map and renderer. Do not change formulas, calculation engines, input contracts, stable IDs or routes.

## Source-verified behavior and content constraints

| ID | Tool | Verified behavior and boundaries | Worked example |
|---:|---|---|---|
| 075 | Logarithm | Real logarithm; value and base must be finite and positive; base cannot equal 1. | log₂(8) = 3 |
| 076 | Matrix Operations | Addition, subtraction and A × B multiplication for two 2×2 matrices; all eight entries finite; result entries must remain finite. | [[1,2],[3,4]] × [[5,6],[7,8]] = [[19,22],[43,50]] |
| 077 | Matrix Determinant | 2×2 determinant ad − bc; finite entries and finite result. | det([[1,2],[3,4]]) = −2 |
| 078 | Matrix Inverse | 2×2 inverse only; rejects determinant zero and any non-finite inverse entry. | inverse([[4,7],[2,6]]) = [[0.6,−0.7],[−0.2,0.4]] |
| 079 | Complex Number | Add, subtract, multiply and divide two complex numbers; all components finite; division by 0+0i rejected. | (3+2i)(1−4i) = 11−10i |
| 080 | Sequence Calculator | Arithmetic/geometric nth term; finite first term and difference/ratio; integer n from 1 through 100,000; non-finite terms rejected. | Arithmetic: a₁=3, d=2, n=10 → 21; geometric: a₁=2, r=3, n=4 → 54 |
| 081 | Series Sum | Finite arithmetic/geometric sum; integer term count 1–100,000; sum and last term must remain finite; geometric ratio 1 handled separately. | Arithmetic 2,5,8,11 sums to 26; geometric 2,4,8,16 sums to 30 |
| 082 | Permutation | Safe-integer n and r; 0 ≤ r ≤ n ≤ 170; order matters. | P(5,2) = 20 |
| 083 | Combination | Safe-integer n and r; 0 ≤ r ≤ n ≤ 170; order does not matter. | C(5,2) = 10 |
| 084 | Probability | Inputs each in [0,1]; modes AND, inclusive OR and neither; all formulas assume independent events. | P(A)=0.4, P(B)=0.3 → AND 0.12; inclusive OR 0.58; neither 0.42 |

## Content decisions

- Logarithm copy explicitly states both domain constraints: positive value and positive base other than one.
- Matrix pages are limited to 2×2 matrices; matrix multiplication order is A × B and is explicitly disclosed.
- Inverse content distinguishes singular matrices (zero determinant) from invertible matrices.
- Complex arithmetic describes real and imaginary components and the zero-complex-divisor rejection.
- Sequence and series content distinguishes one selected term from a finite sum and documents the 100,000 input cap.
- Permutation and combination copy makes the order-matters distinction explicit and documents n ≤ 170.
- Probability copy labels OR as inclusive and states the independence assumption for all three modes.
- Examples are checked against the existing calculation engine in `tests/math-seo-batch-4.test.cjs`.

## Status

- Source review: complete for all ten named tools.
- SEO content: added to the existing `FINANCE_SEO_CONTENT` map; no duplicate registry or renderer.
- Formula/engine changes: none.
- Worked-example/domain tests: added and registered in `npm test`; CI pending.
- Rendered title, description, canonical, visible FAQ and FAQPage JSON-LD tests: added for all ten routes; CI pending.
- Desktop/mobile 220-tool regression and Lighthouse/CLS: pending on the new PR head.
- Merge/deployment: not performed; PR #80 remains Draft-only.


## Cycle 1 overlap and QA note (2026-11-30)

- IDs 075–080 overlap with Cycle 1 Batch 4 (canonical scorecard IDs 061–080) and passed the current source/domain, rendered SEO and 220-route browser suites in Finance CI #46484989953 (236/236 assertions).
- This does not advance editorial closure for IDs 081–084; those remain outside Cycle 1's 40-tool scope and retain their own tracker status.
