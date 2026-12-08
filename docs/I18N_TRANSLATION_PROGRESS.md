# Multi-language (7-locale) translation — status & continuation notes

_Last updated: 2026-12-07 by an AI assistant (Claude), at the owner's request. If you are
picking this up — human or AI — read this whole file before changing anything._

## Where things stood before this update

The site has a **locale preference** selector (`global-context.js`, `LOCALES` array) for:

| code | language |
|---|---|
| en | English |
| hi | Hindi |
| ar | Arabic (rtl) |
| ur | Urdu (rtl) |
| zh-CN | Simplified Chinese |
| ja | Japanese |
| ru | Russian |

This selector **saves the user's choice and drives number formatting** (`ar-u-nu-arab`,
`ur-u-nu-arabext` in `app.js`), and sets the HTML `dir` attribute. That is **all** it did.
No UI text and no tool content was actually translated — `global-context.js` and `app.js`
contain zero translation strings, and the on-page copy says so explicitly: *"Language
preference is saved; translated tool content is not yet enabled."*

So: **0% of the 220 tools' content was translated, in any language.** The 7-language
project was, until now, only a settings dropdown.

## What this update adds

`i18n-strings.json` (repo root) — a translated dictionary for the **~44 pieces of
"chrome" copy** that are shared across every page (nav, global-settings panel, the
homepage quick calculator, homepage hero/about/footer, the privacy note, search
placeholder, and the homepage `<meta name="description">`). It is translated into
all 7 locales above, keyed by the same string-id in every locale, e.g.:

```json
{
  "en": { "nav_calculators": "Calculators", "...": "..." },
  "hi": { "nav_calculators": "कैलकुलेटर", "...": "..." },
  "ar": { "nav_calculators": "الحاسبات", "...": "..." },
  ...
}
```

**This file is not wired into the site yet.** It is intentionally just data — adding it
could not break anything, because nothing currently reads it. Wiring it in means editing
render logic in a site that has a Playwright/axe/Lighthouse test suite (`docs/
IMPLEMENTATION_STATUS.md` mentions 275 passing tests); that should be done carefully and
verified against those tests, which this session could not run. That is the main reason
this was left as a clean handoff rather than pushed half-integrated.

**Translation quality note:** these 44×7 strings were machine/AI-translated in one pass.
They are a reasonable starting point but have **not** been checked by a native speaker of
each language. Before relying on them for a public multi-language launch, get at least the
Arabic and Urdu (RTL, and the ones most different structurally from English) reviewed by a
fluent speaker.

## How to wire this in (recommended plan, not yet done)

1. In `global-context.js`, on `finpulse:global-context-change` (already dispatched), add a
   lookup `t(key)` that reads `i18n-strings.json[state.locale][key]`, falling back to `en`
   if a key or locale is missing (every locale currently has the same 44 keys, so this
   should rarely trigger — but new chrome strings added later may only exist in `en` for a
   while).
2. Replace the **static English text** in `index.html`'s chrome (not the tool directory
   links, not tool content — see below) with elements the JS can target and re-render on
   locale change: either `data-i18n="nav_calculators"` attributes that a small loader
   replaces with `t(key)` text, or move the chrome strings into template literals in
   `app.js`'s existing render path.
3. `tool_directory_heading` and `footer_copyright_template` contain `{count}` / `{year}`
   placeholders — do simple `.replace("{count}", String(n))` substitution, don't template-
   string them directly.
4. Arabic and Urdu are `direction: "rtl"` in `LOCALES` already — confirm the existing
   `dir` attribute toggle (check `global-context.js` for where `direction` is applied) also
   flips layout-sensitive CSS (the calculator keypad, nav, settings panel) correctly in RTL.
   This probably needs manual visual testing, not just the dictionary.
5. Run the existing test suite (`docs/IMPLEMENTATION_STATUS.md` / `docs/
   PRODUCT_REQUIREMENTS.md` describe it) before merging — this is a production site with
   225+ passing tests and a Lighthouse SEO score of 100; a careless render change could
   regress both.
6. Only **after** chrome text works end-to-end in all 7 locales should per-tool content
   translation start (next section) — it's the same pattern repeated 220 times, so get the
   pattern right once first.

## The big remaining task: 220 tools × 6 languages

The chrome text above is maybe 2% of the total words on this site. The other 98% is the
220 tools themselves — each tool has its own title, short description, input labels,
(per `docs/PRODUCT_REQUIREMENTS.md`) explanation steps and FAQ content. That is roughly
**220 tools × ~300–500 words of source copy × 6 target languages ≈ 500,000–650,000 words**
of translation — this is a multi-week project on its own, not something completable in a
single session by any one assistant. It needs to be done in batches.

**Suggested approach for whoever continues this:**
- Don't translate all 220 tools at once. Pick a defensible batch order (see priority note
  below) and do ~10–15 tools at a time, end-to-end (translate + wire + spot-check render)
  before moving to the next batch, so mistakes in the pattern get caught early, not after
  220 tools are already done wrong.
- Keep the same "one JSON dictionary per locale, keyed by stable string-id" pattern as
  `i18n-strings.json`, just namespaced per tool (e.g. `tool.mortgage.title`,
  `tool.mortgage.faq_1_q`) so it's mechanical to extend.
- Financial/tax/legal terminology (interest, principal, amortization, withholding, VAT,
  etc.) needs more care in translation than generic UI chrome — a wrong term in a finance
  calculator is worse than a wrong term in a nav label. Get native-speaker review on these
  before publishing, especially for Arabic/Urdu/Chinese financial vocabulary, which has
  multiple competing conventions.

**RESUME HERE:** the next concrete step is wiring `i18n-strings.json` into
`global-context.js` + `app.js` per the plan above, verified against the existing test
suite, for **just the chrome text** — before starting on any of the 220 tools' content.

## Before investing more time in translation: a prioritization note

The site owner's stated goal for this project is **ad revenue (Google AdSense)**, not
language reach for its own sake. Worth knowing before continuing translation work:

- There is **no `privacy.html`, `terms.html`, `about.html`, `contact.html`, or `ads.txt`**
  in this repo. AdSense approval generally requires a privacy policy at minimum, and
  `ads.txt` is required once an AdSense account exists (to prevent revenue being
  withheld/flagged as unauthorized inventory).
- The current CSP (`index.html` `<meta http-equiv="Content-Security-Policy">`) is
  `script-src 'self' https://cdn.jsdelivr.net` and `frame-src 'none'` — this **will block
  Google AdSense's script and ad iframes outright** once added. The CSP needs AdSense's
  domains allow-listed (and `frame-src` opened for ad iframes) before ads can load at all.
- AdSense also generally wants to see some original, substantive content and a bit of
  traffic/site history before approving a new site — a 1-day-old site with ~220 thin
  calculator pages (each largely the same JS workspace with a different `?tool=` value)
  may need the content-depth / crawl-indexing work (see `docs/` for the SEO/sitemap
  situation handled in a separate session) more urgently than 6 more languages, since none
  of the 220 pages earn anything until they're both indexed **and** AdSense is actually
  live on the site.

None of this blocks continuing the translation work — it's a parallel track — but if
the next session only has time for one thing, the AdSense-readiness gaps above are more
directly tied to "make money" than finishing languages 2–7.
