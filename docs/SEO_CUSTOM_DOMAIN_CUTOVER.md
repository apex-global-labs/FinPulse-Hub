# FinPulse Hub SEO domain canonicalization

## Current canonical host

Use `https://www.finpulsehub.net/` as the canonical origin for the current release. The repository CNAME already names `www.finpulsehub.net`, and the site owner reports that the HTTPS www host is live. The apex host `https://finpulsehub.net/` is not yet reachable, so it must not be emitted as a canonical URL.

The GitHub Pages deployment accepts an optional repository Actions variable named `SITE_URL`. It defaults to `https://www.finpulsehub.net/`. If the apex domain later becomes fully reachable over HTTPS and is deliberately selected as canonical, set `SITE_URL` to `https://finpulsehub.net/` before deploying. Do not change the DNS nameservers as part of this code change.

## Build guarantees

- Homepage, About, Contact, Privacy and Terms pages receive the same selected origin for canonical URLs, Open Graph URLs, JSON-LD URLs and absolute internal brand links.
- All 220 calculator pages are generated at `/tools/<tool-id>/` with unique title, description, canonical, social metadata, SoftwareApplication schema and FAQ schema.
- The generated sitemap contains exactly 225 URLs: homepage, four information/legal pages and 220 calculator pages. Legacy `?tool=` URLs remain supported by the application but are not listed in the sitemap.
- `robots.txt` allows public crawling and points to the selected-origin sitemap.
- The live verifier checks all 220 calculator pages, four information pages, canonical URLs, unique metadata, schema, internal links, sitemap and legacy routes.
- Calculator formulas, tool IDs and calculation behavior are unchanged.

## Google Search Console cutover

After the www host and HTTPS are stable:

1. Add a Domain property for `finpulsehub.net` in Google Search Console.
2. Verify it with the DNS TXT record Google supplies. Add the TXT record at the registrar/DNS provider; do not replace existing NS or other records.
3. Submit `https://www.finpulsehub.net/sitemap.xml` to the new property.
4. Inspect the homepage and representative `/tools/<tool-id>/` URLs. Request indexing for a small set of important pages; do not submit hundreds of requests repeatedly.
5. Keep the old GitHub Pages property temporarily to monitor migration signals. The current OpenSEO connection is still attached to that old property and must be reconnected to the new Search Console property before new-domain performance reporting is treated as first-party data.

Google controls crawling, indexing and ranking; successful technical validation does not guarantee index inclusion, rankings, traffic or AdSense approval.
