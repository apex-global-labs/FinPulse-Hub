# FinPulse Hub — Initial Search Console Keyword Map

**Data window:** 15 November–12 December 2026  
**Source property:** `https://apex-global-labs.github.io/FinPulse-Hub/` (legacy GitHub Pages property, not the new .net domain).  
**Important:** The dataset is small (16 query rows, mostly 1 impression each). Positions are early signals, not stable ranking guarantees. Do not infer search volume from these rows.

## First opportunities from actual queries

| Priority | Search query | Impressions | Average position | Target page | Action |
|---|---|---:|---:|---|---|
| High | percentage change calculator | 1 | 6.0 | `/tools/percentage-change/` | Strengthen title, description, formula explanation, worked example and FAQ. |
| High | percent change calculator | 1 | 9.0 | `/tools/percentage-change/` | Use naturally as a close variant; do not create a duplicate page. |
| Medium | transfer fee calculator | 7 | 52.3 | `/tools/transfer-compare/` | Clarify fees, exchange-rate markup, amount received and provider comparison. |
| Medium | remittance cost estimator | 5 | 55.0 | `/tools/transfer-compare/` | Explain total transfer cost and recipient amount. |
| Medium | estimated transfer fees | 1 | 52.0 | `/tools/transfer-compare/` | Add a clear worked example and fee breakdown. |
| Brand | finpulse loan | 2 | 5.5 | `/tools/loan/` | Keep brand and tool naming consistent; add links from the loan category hub. |

## Supporting query clusters

### Percentage change
- calculate the change
- change over time formula
- pct change formula
- percent change finder
- percentage finder
- relative change calculator
- target vs actual percentage calculator

Map these to the existing percentage-change calculator only where the calculation intent matches. A percentage-point change, percent error, and percentage change are not interchangeable; use the correct dedicated calculator when the user's intent differs.

### Transfers and exchange costs
- estimated transfer fees
- remittance cost estimator
- transfer fee calculator
- FX fee / exchange markup concepts

Map generic transfer-cost queries to `/tools/transfer-compare/` and exchange markup queries to `/tools/exchange-fees/`. Avoid targeting provider-branded queries such as a bank's proprietary transfer calculator unless the page clearly states it is an independent generic estimate and does not imply affiliation or access to that provider's rates.

## Page-level recommendations

### `/tools/percentage-change/`
- Primary intent: calculate percentage increase or decrease between an original and new value.
- Suggested title: **Percentage Change Calculator — Percent Increase & Decrease | FinPulse Hub**
- Suggested description: **Calculate percentage increase or decrease from an original value to a new value. See the difference, formula, worked example and step-by-step method.**
- Required distinctions: original value is the denominator; zero original value makes the percentage change undefined; negative results indicate a decrease. Do not confuse percentage change with percentage-point change.

### `/tools/transfer-compare/`
- Primary intent: compare the total cost of two international money-transfer scenarios.
- Suggested title: **International Money Transfer Cost Calculator — Compare Fees & Exchange Rates | FinPulse Hub**
- Suggested description: **Compare transfer fees and exchange-rate markups to estimate how much the recipient receives. Enter two provider scenarios and compare the total cost.**
- Required distinctions: show fixed fees, percentage fees, exchange-rate markup and recipient amount separately. State that outputs are estimates based on user-entered assumptions, not live quotes from named providers.

### `/tools/loan/`
- Primary intent: estimate fixed-rate loan payment, total interest and repayment cost.
- Suggested title: **Loan Calculator — Monthly Payment, Interest & Total Cost | FinPulse Hub**
- Suggested description: **Estimate a fixed-rate loan's monthly payment, total interest and repayment cost using the amount, annual rate and term. Adjust inputs to compare scenarios.**
- Required distinctions: disclose the fixed-rate and payment-frequency assumptions; distinguish principal-and-interest from taxes, insurance and lender fees where relevant.

## Research and measurement rules

1. Re-run query and page reports after the new Domain property is verified and the custom-domain sitemap is accepted.
2. Compare clicks, impressions, CTR and position by target landing page; prioritize pages with impressions and positions near page one.
3. Use live SERP research before writing new guides or changing page intent. Search Console query rows are evidence of existing impressions, not a complete keyword universe.
4. Do not create separate pages for near-identical keyword variants. Keep one strong page per distinct calculation intent.
5. Do not buy links or use keyword stuffing. Prioritize accurate formulas, useful examples, clear assumptions and crawlable internal links.

## Free SERP observations (15 December 2026)

These are qualitative observations from public search results, not a complete competitor audit or search-volume study.

- Percentage-change calculator results commonly explain the formula, give old/new-value examples, distinguish increase from decrease, and answer FAQs about zero starting values and browser privacy. FinPulse should match this useful baseline and add a clear explanation that percentage change is not the same as percentage-point change.
- International transfer comparison sites often advertise live provider rates, destination corridors and provider rankings. FinPulse's current calculator compares two user-entered scenarios; it must not imply live provider quotes, real-time rates, or affiliation with a bank or remittance company. Its differentiator should be a transparent breakdown of fixed fee, percentage fee, exchange-rate markup and estimated recipient amount.
- Loan calculator results commonly show the amortization formula, principal/interest split and worked examples. FinPulse should explain its fixed-rate assumptions and state clearly whether taxes, insurance, lender fees or other costs are excluded.

Examples reviewed: public pages from Jellykit, CalculatorSprint, ToolsFYI, FX Skipper, RateDoo and the U.S. Consumer Financial Protection Bureau. Their wording and page layouts must not be copied; use them only to identify user questions and content gaps.
