# FinPulse Hub SEO — Batch 7 Source Audit

**Date:** 2026-11-30  
**Scope:** Stable IDs 126–145: ten remaining Unit & Data Conversion tools and ten Developer & Text Utilities.  
**Files reviewed:** `unit-converter-tools.js`, `unit-converter-core.js`, `developer-tools.js`, existing unit/developer tests and existing `FINANCE_SEO_CONTENT` renderer.  
**Constraint:** Reuse current registries, engines, routes and SEO renderer. No formula, factor, stable-ID, route or input-contract changes.

| ID | Tool | Source-verified behavior and limits | Example |
|---:|---|---|---|
| 126 | Angle Converter | rad, deg, grad, turn, arcmin, arcsec through radians; finite signed input. | 180° = π rad |
| 127 | Fuel Economy Converter | km/L, L/100 km, US mpg, Imperial mpg; positive input; reciprocal relation; regional gallon factors differ. | 10 km/L = 10 L/100 km |
| 128 | Density Converter | kg/m³, g/cm³, g/mL, kg/L, lb/ft³, lb/US gal through kg/m³; no material identification. | 1 g/cm³ = 1,000 kg/m³ |
| 129 | Cooking Measurement Converter | US and metric kitchen volume units through mL; does not infer ingredient mass. | 1 US cup ≈ 236.588 mL; metric cup = 250 mL |
| 130 | Data Storage Converter | Bytes, decimal SI and binary IEC units; KB=1,000 B, KiB=1,024 B. | 1 GB=1e9 B; 1 GiB=1,073,741,824 B |
| 131 | Data Transfer Speed Converter | bps/Kbps/Mbps/Gbps and Bps/KBps/MBps/GBps; byte units factor 8; decimal prefixes. | 100 Mbps = 12.5 MB/s |
| 132 | Download Time Estimator | Decimal MB/GB/TB and Kbps/Mbps/Gbps/MBps; ideal seconds=bytes×8/bits/s; positive inputs; maximum 10 years. | 1 GB at 100 Mbps = 80 ideal seconds |
| 133 | Number Base Converter | BigInt exact conversion between bases 2, 8, 10, 16; 1–128 valid digits; non-negative integers only. | 101101₂ = 45₁₀ = 2D₁₆ |
| 134 | Roman Numeral Converter | Canonical subtractive notation; range 1–3,999; non-canonical strings rejected. | 2026 = MMXXVI |
| 135 | Paper Size Converter | ISO A0–A10, B0–B10, Letter, Legal, Tabloid, Executive; portrait/landscape; mm/inches/area. | A4 portrait = 210×297 mm |
| 136 | Word Counter | Unicode letter/number tokens; unique count case-normalized; internal apostrophes retained; 50,000-character input limit. | “Don't stop—keep going; 123 items.” = 5 tokens |
| 137 | Character Counter | Graphemes, code points, UTF-16 units, UTF-8 bytes; Intl.Segmenter where available; 50,000-character limit. | Joined family emoji may be one grapheme and multiple code points |
| 138 | Sentence Counter | Punctuation-based heuristic including Unicode punctuation such as Bangla danda; abbreviations can affect results; 50,000-character limit. | “One. Two! Three?” = 3 |
| 139 | Paragraph Counter | Non-empty blocks separated by one or more blank lines; a single newline does not split paragraphs; 50,000-character limit. | Two blocks separated by blank line = 2 |
| 140 | Reading Time Calculator | Word count divided by WPM; range 30–1,500; default 200; estimate only. | 6 words at 200 WPM ≈ 2 seconds |
| 141 | Case Converter | upper/lower/title/sentence/camel/snake/kebab; identifier modes extract Unicode letter/number tokens and omit punctuation. | “FinPulse Hub” → “finpulseHub” |
| 142 | Text Reverser | Reverse grapheme clusters where supported or whitespace-separated words; word mode joins with single spaces. | “Hello world” → “world Hello” |
| 143 | Duplicate Line Remover | Keep first occurrence and source order; exact, case-insensitive or trimmed matching. | “Apple” and “apple” duplicate in case-insensitive mode |
| 144 | Text Compare / Diff Tool | Line-based longest common subsequence; O(n×m); max 200 lines per input; added/removed/unchanged output. | One replaced line = one removed + one added |
| 145 | Whitespace Cleaner | trim-lines, collapse-spaces, remove-blank-lines, normalize-line-endings, trim-all; 50,000-character limit. | “  alpha  ” → “alpha” in trim-lines mode |

## Content decisions
- Fuel economy, SI/IEC storage, bit/byte throughput, US/Imperial volume and horsepower distinctions remain explicit.
- Download duration is idealized, not a live speed test.
- Number base and Roman numeral limits are disclosed.
- Sentence counts and reading time are estimates; paragraph counting follows blank-line separation.
- Character counts distinguish graphemes, code points, UTF-16 units and UTF-8 bytes.
- Diff is line-based and bounded; formatters are lightweight transformations, not full standards validators.
- No external API, new engine or new registry is introduced.

## Status
- Source audit: complete for all 20 stable IDs.
- SEO records: 20 added to existing `FINANCE_SEO_CONTENT`.
- Rendered browser assertions: 20 added for title, description, canonical, visible FAQs and FAQPage parity.
- Dedicated content integrity test: `tests/seo-batch-7.test.cjs` is present and validates all 20 stable IDs, required content fields, description length and four unique FAQs.
- `npm test` registration: confirmed in `package.json`; no duplicate registration or extra script change is needed.
- Source-level integrity check on Batch 7 code snapshot 453934b93b6d4114cbe9374eca3ca9b89c74666a: PASS (subsequent commits in this tracker update changed documentation only) (20/20 records present; all eight required content fields present; descriptions 80–160 characters; four unique FAQs per tool).
- Rendered browser test source: 20/20 Batch 7 cases are present in the 100-route suite, asserting rendered title, meta description, canonical, four visible FAQs, SoftwareApplication JSON-LD and exact FAQPage parity. Execution on the current head is not yet verified.
- QA COMPLETE on PR head 5a21805b9ac39efd1744ae39f840509c44f2e611. Finance Calculator CI #46452183973 and Candidate Lighthouse/CLS #46452183861 both passed on this exact head. npm check passed; npm test passed 382/382; live Frankfurter API verification passed; Desktop/Mobile browser regression passed; rendered SEO suite passed 116/116 and covers 100 routes across Batches 1–7 (including all 20 Batch 7 routes). Full 220-tool audit passed 220/220 desktop + 220/220 mobile = 440/440, with zero failures and zero runtime errors. Candidate Lighthouse/CLS passed for mobile/desktop homepage and final tool route; CLS values: mobile home 0.000, mobile tool 0.0303, desktop home 0.000, desktop tool 0.0087 (all below 0.10). SEO scores 100 on all four routes; mobile homepage Performance 73 / Accessibility 92, mobile tool Performance 92 / Accessibility 100, desktop routes Performance 100 / Accessibility 100. QA artifacts: [functional audit](https://github.com/apex-global-labs/FinPulse-Hub/actions/runs/46452183973/artifacts/15394458190), [Lighthouse reports](https://github.com/apex-global-labs/FinPulse-Hub/actions/runs/46452183861/artifacts/15394846583).
- Merge/deployment: not performed; PR #80 remains Draft-only.
