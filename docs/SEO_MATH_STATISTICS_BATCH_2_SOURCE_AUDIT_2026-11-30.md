# Math & Statistics SEO Content — Batch 2 Source Audit

**Date:** 2026-11-30  
**Scope:** Tool IDs 046, 048, 051, 054, 055, 057, 058, 060, 061 and 063 in the canonical 220-tool mapping.  
**Source files reviewed:** math-tools.js, math-core.js, app.js and the existing Math browser/unit tests.  
**Policy:** Content-only SEO changes. Do not change calculation engines, input contracts, IDs, routes or formulas.

## Source-verified behavior and content constraints

| ID | Tool | Verified behavior and boundaries | Example used in content |
|---|---|---|---|
| 046 | Basic Arithmetic | Two finite numeric inputs; one of addition, subtraction, multiplication or division. Division by zero is rejected. | 12 + 4 = 16 |
| 048 | Mixed Number | Whole part and numerator are safe integers; denominator is a positive safe integer; numerator is from 0 inclusive to denominator exclusive. Negative whole parts are supported and the fractional part follows the negative sign. | 2 1/3 = 7/3 |
| 051 | Proportion | Solves a:b = c:x. A and B must be positive; C must be non-negative; result must be finite. | 2:3 = 8:x, so x = 12 |
| 054 | Percent Error | Absolute error percentage: abs(observed − expected) / abs(expected) × 100. Expected value cannot be zero. Direction is not retained. | observed 48, expected 50 → 4% |
| 055 | Rounding | Finite input; integer decimal places 0–12; modes nearest/up/down. Implementation uses Math.round, Math.ceil and Math.floor on the scaled number. Up/down are toward positive/negative infinity, not away from zero. | 123.4567 to 2 places, nearest → 123.46 |
| 057 | Scientific Notation | Finite input; significant figures integer 1–15; output uses Number.toExponential(figures − 1). Signed values and zero are supported. | 1,250,000 to 6 significant figures → 1.25000e+6 |
| 058 | Exponent | Finite base and exponent; result must be finite. Non-real results and overflow/underflow to non-finite values are rejected. | 2^10 = 1,024 |
| 060 | Cube Root | Uses the nth-root engine with fixed index 3. Finite negative, zero and positive inputs are supported; real result only. | cube root of −125 = −5 |
| 061 | Nth Root | Finite input; integer index 1–99. Even roots of negative values are rejected; odd roots of negative values are supported. Real result only. | fourth root of 256 = 4 |
| 063 | GCD | Inputs must be safe integers. Negative values are converted to absolute values. Euclidean algorithm; implementation returns 0 for gcd(0, 0). | gcd(48, 18) = 6 |

## Content-quality decisions

- Wording distinguishes percent error from signed percentage change.
- Rounding copy explains the implementation's actual ceiling/floor direction for negative values and the JavaScript nearest-rounding tie behavior.
- Scientific notation content avoids claiming arbitrary precision; output precision remains constrained by JavaScript numbers.
- Exponent content does not claim symbolic or complex exponent support.
- Root tools explicitly describe real-root behavior and the even/odd negative-input distinction.
- GCD content records the implementation's gcd(0, 0) = 0 edge case rather than claiming every output is a positive divisor.
- Worked examples are matched by the new math-seo-batch-2.test.cjs engine tests.
- Rendered titles, descriptions, canonical URLs, visible FAQs and matching FAQPage JSON-LD are checked by tests/seo-rendered.browser.test.cjs.

## Status

- Source behavior audit: complete for these 10 tools.
- SEO content draft: added to the existing FINANCE_SEO_CONTENT map in app.js (shared content architecture; no duplicate registry).
- Engine/formula changes: none.
- Unit tests: Passed in Finance CI #46413585307 (worked examples, domain boundaries and floating-point tolerance).
- Rendered SEO regression: Passed in Finance CI #46413585307 for 20 Math routes, including title, meta description, canonical URL, four visible FAQs and exact FAQPage JSON-LD parity.
- Desktop/mobile 220-tool browser regression: Passed in Finance CI #46413585307.
- Lighthouse/CLS: Passed in run #46413585188.
- Merge/deployment: not performed; PR #80 remains Draft-only.
