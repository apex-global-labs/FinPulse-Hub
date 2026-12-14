# Static SEO release verification

This release validates the 220-tool static landing-page build after the heading normalization fix.

## Required release gates

- [ ] Generate exactly 220 static tool routes.
- [ ] Ensure one primary H1 per route.
- [ ] Ensure unique title and meta description per route.
- [ ] Ensure canonical, Open Graph URL, SoftwareApplication and FAQPage schema are present.
- [ ] Generate a sitemap containing all 220 static tool routes and the existing information pages.
- [ ] Verify representative pages with JavaScript disabled.
- [ ] Deploy to GitHub Pages.
- [ ] Verify all 220 live routes, internal links, legacy query routes, sitemap and robots.txt.

A merge or successful unit-test run alone does not satisfy the production release gates.