# FinPulse Hub edge headers and caching

GitHub Pages does not read a Netlify-style `_headers` file and does not let this repository set arbitrary HTTP response headers. The following Worker is therefore an **external Cloudflare configuration**; it is not active until deployed and routed at Cloudflare.

## Apply the Worker

1. Add the domain `finpulsehub.net` to Cloudflare and use Cloudflare's assigned nameservers at the registrar.
2. Proxy the apex and `www` DNS records (orange cloud). Keep GitHub Pages as the origin; do not change the repository's CNAME.
3. Create a Worker from [cloudflare-edge-worker.js](./cloudflare-edge-worker.js).
4. Bind routes `finpulsehub.net/*` and `www.finpulsehub.net/*` to the Worker.
5. In Cloudflare SSL/TLS, use **Full (strict)** when the GitHub Pages origin certificate is active. Enable Always Use HTTPS only if it does not create a second redirect hop; the Worker already canonicalizes HTTP and www directly to the apex HTTPS URL.
6. Verify the public response headers and redirect chain with `curl -sSI http://finpulsehub.net/`, `curl -sSI https://www.finpulsehub.net/`, and `curl -sSI https://finpulsehub.net/`.

## What the Worker applies

- Versioned local `.css` and `.js` files (a `?v=<12-character SHA-256 prefix>` is generated during both CI and deployment) receive `Cache-Control: public, max-age=31536000, immutable`.
- HTML receives `Cache-Control: public, max-age=0, must-revalidate`.
- HSTS, nosniff, Referrer-Policy, COOP, a restrictive Permissions-Policy and a response-header CSP are applied. Normal pages use `frame-ancestors 'self'` plus `X-Frame-Options: SAMEORIGIN`; only the explicit `?embed=1` calculator route opts into `frame-ancestors *` and omits X-Frame-Options so third-party blog embeds keep working.
- HTTP and www requests redirect directly to `https://finpulsehub.net/` while preserving path and query.

## CSP hardening notes

The repository removes its conflicting per-page CSP meta elements. The Worker sends CSP as a response header, which supports `frame-ancestors` (unlike a meta policy). The current script policy uses a same-origin plus explicit Google/AdSense allowlist. No executable inline scripts remain; the JSON-LD and route manifest are inert data blocks, so no nonce/hash exception or blanket inline-script allowance is needed. It intentionally does **not** enable `'strict-dynamic'`, nonces or Trusted Types: GitHub Pages cannot mint per-response nonces, and the calculator UI still uses dynamic DOM/HTML construction that must be audited before enforcing Trusted Types. The inline JSON-LD blocks are structured data, not executable JavaScript; they do not require an inline-script exception. The current `style-src 'unsafe-inline'` is retained because existing pages and calculator components contain inline style rules; remove it only after a separate style-CSP migration.

## Re-test after deployment

- Confirm all canonical pages load over HTTPS without an HTTP-to-HTTPS-to-www/apex redirect chain.
- Confirm versioned CSS/JS responses return the immutable cache header and HTML is revalidated.
- Check CSP reports/console for blocked first-party calculator bundles, holiday/exchange-rate requests and AdSense resources before considering a stricter policy.
- Do not enable HSTS preload until every subdomain is guaranteed HTTPS.
