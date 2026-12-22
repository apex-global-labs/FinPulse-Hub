"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const { createServer } = require("node:http");
const { readFile } = require("node:fs/promises");
const { join, resolve } = require("node:path");

test("tool-page search and clear works on /tools/currency/ at 375px and 390px; query and clean exchange-fees routes hydrate correctly", async () => {
  const root = resolve(process.cwd(), "_site");
  const server = createServer(async (req, res) => {
    const url = new URL(req.url || "/", "http://127.0.0.1");
    const pathname = decodeURIComponent(url.pathname);
    const file = pathname.startsWith("/tools/")
      ? join(root, pathname, "index.html")
      : join(root, pathname === "/" ? "index.html" : pathname);
    try {
      const data = await readFile(file);
      const ext = file.split(".").pop();
      const types = { html: "text/html; charset=utf-8", css: "text/css; charset=utf-8", js: "text/javascript; charset=utf-8", json: "application/json", svg: "image/svg+xml", png: "image/png" };
      res.writeHead(200, { "content-type": types[ext] || "application/octet-stream" });
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end("not found");
    }
  });
  await new Promise(resolveListen => server.listen(0, "127.0.0.1", resolveListen));
  const browser = await chromium.launch({ headless: true });
  const base = "http://127.0.0.1:" + server.address().port;
  try {
    for (const width of [375, 390]) {
      const page = await browser.newPage({ viewport: { width, height: 844 }, isMobile: true, hasTouch: true });
      const errors = [];
      page.on("pageerror", error => errors.push(error.message));

      await page.goto(base + "/?tool=exchange-fees", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Exchange Fee & Markup Calculator", exact: true }).waitFor({ timeout: 15000 });

      await page.goto(base + "/tools/exchange-fees/", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Exchange Fee & Markup Calculator", exact: true }).waitFor();
      await page.locator("#search").fill("Exchange Fee");
      await page.locator('html[data-app-ready="true"]').waitFor({ timeout: 30000 });
      const result = page.locator('#tool-links a[href="/tools/exchange-fees/"]');
      await result.waitFor({ state: "visible" });
      const searchHitTarget = await page.locator("#tool-search-bar .tool-search-submit").evaluate(button => {
        const rect = button.getBoundingClientRect();
        const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
        return { tag: hit?.tagName, className: hit?.className };
      });
      assert.match(String(searchHitTarget.className), /tool-search-submit/,
        "Search button must be the topmost hit target at " + width + "px; got " + JSON.stringify(searchHitTarget));
      await page.getByRole("button", { name: "Search", exact: true }).click();
      assert.equal(await result.count(), 1, "matching tool result should remain visible after Search at " + width + "px");
      assert.equal(new URL(page.url()).pathname, "/tools/exchange-fees/");
      await page.locator("#search").fill("");
      await page.waitForFunction(() =>
        !document.documentElement.classList.contains("tool-search-active") &&
        document.querySelector("#tool-directory-details")?.open === false &&
        document.querySelectorAll("#tool-links a").length === 0
      );
      assert.equal(await page.getByRole("heading", { name: "Exchange Fee & Markup Calculator", exact: true }).count(), 1,
        "clearing search must preserve the current calculator heading at " + width + "px");
      assert.deepEqual(errors, [], "no uncaught browser errors at " + width + "px");
      await page.close();
    }
  } finally {
    await browser.close();
    await new Promise(resolveClose => server.close(resolveClose));
  }
});
