/**
 * Cloudflare Worker for finpulsehub.net.
 * Bind routes for both finpulsehub.net/* and www.finpulsehub.net/*.
 * Keep the DNS records proxied through Cloudflare for this Worker to run.
 */
export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.protocol !== "https:") {
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    if (url.hostname === "www.finpulsehub.net") {
      url.hostname = "finpulsehub.net";
      return Response.redirect(url.toString(), 301);
    }

    const isEmbedPage = url.pathname.startsWith("/tools/") && url.searchParams.get("embed") === "1";
    const isVersionedAsset = /\.(?:css|js)$/i.test(url.pathname) && url.searchParams.has("v");
    const isHtml = /\.html?$/i.test(url.pathname) || url.pathname.endsWith("/");
    const response = await fetch(request, {
      cf: isVersionedAsset
        ? { cacheEverything: true, cacheTtl: 31536000 }
        : { cacheEverything: false, cacheTtl: 0 }
    });
    const headers = new Headers(response.headers);

    if (isVersionedAsset) {
      headers.set("Cache-Control", "public, max-age=31536000, immutable");
    } else if (isHtml) {
      headers.set("Cache-Control", "public, max-age=0, must-revalidate");
    }

    headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
    headers.set("X-Content-Type-Options", "nosniff");
    if (isEmbedPage) headers.delete("X-Frame-Options");
    else headers.set("X-Frame-Options", "SAMEORIGIN");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("Cross-Origin-Opener-Policy", "same-origin");
    headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    headers.set(
      "Content-Security-Policy",
      [
        "default-src 'self'",
        "base-uri 'self'",
        "object-src 'none'",
        "frame-ancestors " + (isEmbedPage ? "*" : "'self'"),
        "form-action 'self'",
        "upgrade-insecure-requests",
        "script-src 'self' 'sha256-gOrW+3sWClyIzx3ezJ2N4ItBTT9at93iiMV1mQUZBpA=' https://cdn.jsdelivr.net https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://www.googletagservices.com https://partner.googleadservices.com",
        "style-src 'self' 'unsafe-inline'",
        "font-src 'self'",
        "connect-src 'self' https://api.frankfurter.dev https://nagerholidays.com https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net",
        "img-src 'self' data: https://*.googlesyndication.com https://*.doubleclick.net https://*.gstatic.com https://*.google.com",
        "frame-src 'self' https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://*.safeframe.googlesyndication.com"
      ].join("; ")
    );

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    });
  }
};
