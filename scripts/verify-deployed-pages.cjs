"use strict";
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");

const base = new URL((process.argv[2] || "https://apex-global-labs.github.io/FinPulse-Hub/").replace(/\/?$/, "/"));
const mapping = JSON.parse(fs.readFileSync(path.join(process.cwd(), "tool-category-mapping.json"), "utf8"));
const tools = mapping.tools;
assert.equal(tools.length, 220, "Expected exactly 220 registered tools");
assert.equal(new Set(tools.map(t => t.id)).size, 220, "Tool IDs must be unique");

async function get(url, attempts = 5) {
  let last;
  for (let i = 0; i < attempts; i++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(30000), redirect: "follow" });
      if (response.ok) return response;
      last = new Error(url + " returned HTTP " + response.status);
    } catch (error) { last = error; }
    await new Promise(resolve => setTimeout(resolve, 1500 * (i + 1)));
  }
  throw last;
}
async function mapLimit(items, limit, fn) {
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const index = next++;
      await fn(items[index], index);
    }
  }));
}
const htmlAttr = (html, pattern) => (html.match(pattern) || [])[1] || "";
const routeUrls = tools.map(tool => new URL("tools/" + tool.id + "/", base).href);

async function main() {
  const [sitemapResponse, robotsResponse] = await Promise.all([
    get(new URL("sitemap.xml", base)), get(new URL("robots.txt", base))
  ]);
  const sitemap = await sitemapResponse.text();
  const robots = await robotsResponse.text();
  assert.match(robots, /^User-agent:\s*\*\s*\nAllow:\s*\/\s*$/m, "robots.txt must allow crawling");
  assert.ok(robots.includes("Sitemap: " + new URL("sitemap.xml", base).href), "robots.txt must declare sitemap URL");
  const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.equal(sitemapUrls.length, new Set(sitemapUrls).size, "Sitemap must not contain duplicate URLs");
  for (const url of routeUrls) assert.ok(sitemapUrls.includes(url), "Sitemap missing " + url);
  assert.equal(routeUrls.filter(url => sitemapUrls.includes(url)).length, 220, "All 220 routes must be in sitemap");

  const titles = new Set(), descriptions = new Set(), internalLinks = new Set();
  let checked = 0;
  await mapLimit(tools, 8, async tool => {
    const url = new URL("tools/" + tool.id + "/", base);
    const response = await get(url);
    const html = await response.text();
    const title = htmlAttr(html, /<title>([\s\S]*?)<\/title>/i).trim();
    const description = htmlAttr(html, /<meta\s+name="description"\s+content="([^"]+)"/i).trim();
    const canonical = htmlAttr(html, /<link\s+rel="canonical"\s+href="([^"]+)"/i);
    const ogUrl = htmlAttr(html, /<meta\s+property="og:url"\s+content="([^"]+)"/i);
    assert.ok(title, "Missing title: " + tool.id);
    assert.ok(description, "Missing meta description: " + tool.id);
    assert.equal(canonical, url.href, "Wrong canonical: " + tool.id);
    assert.equal(ogUrl, url.href, "Wrong Open Graph URL: " + tool.id);
    assert.match(html, /<h1\b[\s\S]*?<\/h1>/i, "Missing H1: " + tool.id);
    assert.match(html, /<script\s+id="tool-structured-data"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i, "Missing JSON-LD: " + tool.id);
    assert.ok(!titles.has(title), "Duplicate title: " + title); titles.add(title);
    assert.ok(!descriptions.has(description), "Duplicate description: " + tool.id); descriptions.add(description);

    for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/gi)) {
      const raw = match[1].replace(/&amp;/g, "&");
      if (!raw || /^(?:#|mailto:|tel:|javascript:|data:)/i.test(raw)) continue;
      const target = new URL(raw, url);
      if (target.origin === base.origin && target.pathname.startsWith(base.pathname)) {
        internalLinks.add(target.href);
      }
    }
    checked++;
  });

  // Check each distinct same-site link found in the 220 rendered pages.
  await mapLimit([...internalLinks], 8, async link => {
    const response = await get(link);
    assert.ok(response.ok, "Broken internal link: " + link);
  });

  // Preserve and verify the legacy query-string route for every calculator.
  await mapLimit(tools, 8, async tool => {
    const legacy = new URL(base.href);
    legacy.searchParams.set("tool", tool.id);
    const response = await get(legacy);
    assert.ok(response.ok, "Legacy calculator URL failed: " + legacy.href);
  });

  const home = await get(base);
  assert.ok((await home.text()).includes("FinPulse"), "Homepage did not return expected site content");
  console.log("LIVE_PAGES_VERIFICATION_PASS", JSON.stringify({
    staticRoutes: checked, uniqueTitles: titles.size, uniqueDescriptions: descriptions.size,
    sitemapCalculatorRoutes: routeUrls.length, internalLinks: internalLinks.size,
    legacyQueryRoutes: tools.length, robotsTxt: true
  }));
}
main().catch(error => { console.error(error); process.exitCode = 1; });
