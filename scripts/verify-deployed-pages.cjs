"use strict";
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const base = new URL((process.argv[2] || "https://finpulsehub.net/").replace(/\/?$/, "/"));
if (base.protocol !== "https:") base.protocol = "https:";
const tools = JSON.parse(fs.readFileSync(path.join(process.cwd(), "tool-category-mapping.json"), "utf8")).tools;
assert.equal(tools.length, 220, "Expected exactly 220 registered tools");
assert.equal(new Set(tools.map(t => t.id)).size, 220, "Tool IDs must be unique");
async function get(url, attempts = 5) {
  let last;
  for (let i = 0; i < attempts; i++) {
    try { const response = await fetch(url, { signal: AbortSignal.timeout(30000), redirect: "follow" }); if (response.ok) return response; last = new Error(url + " returned HTTP " + response.status); }
    catch (error) { last = error; }
    await new Promise(resolve => setTimeout(resolve, 1500 * (i + 1)));
  }
  throw last;
}
async function mapLimit(items, limit, fn) {
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => { while (next < items.length) { const i = next++; await fn(items[i], i); } }));
}
const attr = (html, regex) => (html.match(regex) || [])[1] || "";
async function main() {
  const [sm, rb, ads] = await Promise.all([get(new URL("sitemap.xml", base)), get(new URL("robots.txt", base)), get(new URL("ads.txt", base))]);
  const sitemap = await sm.text(), robots = await rb.text(), adsTxt = await ads.text();
  assert.ok(adsTxt.startsWith("# FinPulse Hub ads.txt"), "ads.txt is missing or not the expected publisher template");
  assert.match(robots, /^User-agent:\s*\*\s*\nAllow:\s*\/\s*$/m, "robots.txt must allow crawling");
  assert.ok(robots.includes("Sitemap: " + new URL("sitemap.xml", base).href), "robots.txt sitemap declaration missing");
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.equal(locs.length, new Set(locs).size, "Duplicate sitemap URLs");
  assert.equal(locs.length, 241, "Sitemap must contain homepage, four information pages, 220 calculator pages, 10 category pages, the guide index and five guides");
  assert.ok(!locs.some(url => url.includes("?tool=")), "Sitemap must not contain legacy query-string calculator URLs");
  const routes = tools.map(t => new URL("tools/" + t.id + "/", base).href);
  const categorySlugs = ["finance-money","math-statistics","date-time","unit-data-conversion","developer-text-tools","education-study","home-construction","everyday-life","health-wellness","health-activity"];
  const guideSlugs = ["loan-amortization-explained","compound-interest-guide","percentage-change-formula","international-transfer-costs","mean-median-mode-guide"];
  const categoryRoutes = categorySlugs.map(s => new URL("categories/" + s + "/", base).href);
  const guideRoutes = [new URL("guides/", base).href, ...guideSlugs.map(s => new URL("guides/" + s + "/", base).href)];
  const infoPages = ["about.html", "contact.html", "privacy.html", "terms.html"].map(p => new URL(p, base).href);
  assert.ok(locs.includes(base.href), "Sitemap missing homepage");
  for (const url of infoPages) assert.ok(locs.includes(url), "Sitemap missing information page " + url);
  for (const url of routes) assert.ok(locs.includes(url), "Sitemap missing " + url);
  for (const url of categoryRoutes.concat(guideRoutes)) assert.ok(locs.includes(url), "Sitemap missing category/guide " + url);
  const titles = new Set(), descriptions = new Set(), links = new Set();
  await mapLimit(infoPages, 4, async url => {
    const response = await get(url), html = await response.text();
    assert.equal(attr(html, /<link\s+rel="canonical"\s+href="([^"]+)"/i), url.href, "Information-page canonical mismatch: " + url.href);
    assert.match(html, /<h1\b[\s\S]*?<\/h1>/i, "Information page missing H1: " + url.href);
    assert.ok(attr(html, /<meta\s+name="description"\s+content="([^"]+)"/i), "Information page missing description: " + url.href);
  });
  await mapLimit(tools, 8, async tool => {
    const url = new URL("tools/" + tool.id + "/", base), response = await get(url), html = await response.text();
    const title = attr(html, /<title>([\s\S]*?)<\/title>/i).trim();
    const desc = attr(html, /<meta\s+name="description"\s+content="([^"]+)"/i).trim();
    assert.ok(title && desc, "Missing title/description: " + tool.id);
    assert.equal(attr(html, /<link\s+rel="canonical"\s+href="([^"]+)"/i), url.href, "Canonical mismatch: " + tool.id);
    assert.equal(attr(html, /<meta\s+property="og:url"\s+content="([^"]+)"/i), url.href, "OG URL mismatch: " + tool.id);
    assert.match(html, /<h1\b[\s\S]*?<\/h1>/i, "Missing H1: " + tool.id);
    assert.match(html, /<script\s+id="tool-structured-data"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i, "Missing JSON-LD: " + tool.id);
    assert.ok(!titles.has(title), "Duplicate title: " + title); titles.add(title);
    assert.ok(!descriptions.has(desc), "Duplicate description: " + tool.id); descriptions.add(desc);
    const docBase = new URL(attr(html, /<base\s+href="([^"]+)"/i) || url.href, url);
    for (const m of html.matchAll(/\b(?:href|src)="([^"]+)"/gi)) {
      const raw = m[1].replace(/&amp;/g, "&");
      if (!raw || /^(?:#|mailto:|tel:|javascript:|data:)/i.test(raw)) continue;
      const target = new URL(raw, docBase);
      if (target.origin === base.origin && target.pathname.startsWith(base.pathname)) links.add(target.href);
    }
  });
  await mapLimit([...links], 8, async link => { await get(link); });
  await mapLimit(tools, 8, async tool => {
    const legacy = new URL(base.href); legacy.searchParams.set("tool", tool.id); await get(legacy);
  });
  await mapLimit(categoryRoutes.concat(guideRoutes), 8, async url => {
    const response = await get(url), html = await response.text();
    assert.equal(attr(html, /<link\s+rel="canonical"\s+href="([^"]+)"/i), url.href, "Category/guide canonical mismatch: " + url.href);
    assert.match(html, /<h1\b[\s\S]*?<\/h1>/i, "Category/guide page missing H1: " + url.href);
    assert.ok(attr(html, /<meta\s+name="description"\s+content="([^"]+)"/i), "Category/guide description missing: " + url.href);
    assert.match(html, /application\/ld\+json/, "Category/guide structured data missing: " + url.href);
  });
  const home = await get(base), homeHtml = await home.text(); assert.ok(homeHtml.includes("FinPulse"), "Homepage content missing");
  for (const slug of categorySlugs) assert.ok(homeHtml.includes("/categories/" + slug + "/"), "Homepage missing category link " + slug);
  for (const slug of guideSlugs) assert.ok(homeHtml.includes("/guides/" + slug + "/"), "Homepage missing guide link " + slug);
  const homeToolLinks = [...homeHtml.matchAll(/href="\/tools\/([^/]+)\//g)].map(m => m[1]);
  assert.equal(homeToolLinks.length, 220, "Homepage must link directly to all 220 static calculator pages");
  assert.equal(new Set(homeToolLinks).size, 220, "Homepage static calculator links must be unique");
  for (const tool of tools) assert.ok(homeToolLinks.includes(tool.id), "Homepage is missing static link for " + tool.id);
  console.log("LIVE_PAGES_VERIFICATION_PASS", JSON.stringify({ staticRoutes: routes.length, uniqueTitles: titles.size, uniqueDescriptions: descriptions.size, sitemapCalculatorRoutes: routes.length, sitemapInformationPages: infoPages.length, sitemapTotal: locs.length, internalLinks: links.size, legacyQueryRoutes: tools.length, robotsTxt: true }));
}
main().catch(error => { console.error(error); process.exitCode = 1; });
