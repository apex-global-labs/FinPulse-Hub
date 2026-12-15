# FinPulse Hub SEO domain canonicalization

## Current canonical host

Use `https://finpulsehub.net/` as the canonical origin for the current release. The repository CNAME names the apex domain. Keep `www.finpulsehub.net` as a secondary alias only if its DNS and HTTPS redirect are configured.

The GitHub Pages production workflow explicitly builds and verifies against `https://finpulsehub.net/`; it does not rely on an optional repository variable that could silently select another host. Keep DNS nameservers and existing TXT/MX records unchanged; the apex A/AAAA records and HTTPS must already point to GitHub Pages before production release.

## Build guarantees

- Homepage, About, Contact, Privacy and Terms pages receive the same selected origin for canonical URLs, Open Graph URLs, JSON-LD URLs and absolute internal brand links.
- All 220 calculator pages are generated at `/tools/<tool-id>/` with unique title, description, canonical, social metadata, SoftwareApplication schema and FAQ schema.
- The generated sitemap contains exactly 241 URLs: homepage, four information/legal pages, 220 calculator pages, 10 category pages, the guide index and five supporting guides. Legacy `?tool=` URLs remain supported by the application but are not listed in the sitemap.
- `robots.txt` allows public crawling and points to the selected-origin sitemap.
- The live verifier checks all 220 calculator pages, four information pages, canonical URLs, unique metadata, schema, internal links, sitemap and legacy routes.
- Calculator formulas, tool IDs and calculation behavior are unchanged.

## Google Search Console cutover

After the apex host and HTTPS are stable:

1. Add a Domain property for `finpulsehub.net` in Google Search Console.
2. Verify it with the DNS TXT record Google supplies. Add the TXT record at the registrar/DNS provider; do not replace existing NS or other records.
3. Submit `https://finpulsehub.net/sitemap.xml` to the new property.
4. Inspect the homepage and representative `/tools/<tool-id>/` URLs. Request indexing for a small set of important pages; do not submit hundreds of requests repeatedly.
5. Keep the old GitHub Pages property temporarily to monitor migration signals. The current OpenSEO connection is still attached to that old property and must be reconnected to the new Search Console property before new-domain performance reporting is treated as first-party data.

Google controls crawling, indexing and ranking; successful technical validation does not guarantee index inclusion, rankings, traffic or AdSense approval.
