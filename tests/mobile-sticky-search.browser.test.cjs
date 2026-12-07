const test = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const { createServer } = require("node:http");
const { readFile } = require("node:fs/promises");
const { join } = require("node:path");

test("mobile search stays directly below the sticky header with Global Settings visible", async () => {
  const server = createServer(async (req, res) => {
    const path = decodeURIComponent((req.url || "/").split("?")[0]).slice(1) || "index.html";
    try {
      const data = await readFile(join(process.cwd(), path));
      const type = path.endsWith(".css") ? "text/css" : path.endsWith(".js") ? "text/javascript" : "text/html";
      res.writeHead(200, { "content-type": type });
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end("not found");
    }
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const browser = await chromium.launch({ headless: true });
  try {
    for (const width of [320, 375]) {
      const page = await browser.newPage({ viewport: { width, height: 812 }, isMobile: true, hasTouch: true });
      await page.goto("http://127.0.0.1:" + server.address().port);
      await page.locator("#tool-search-bar").waitFor();
      await page.locator("#global-context-panel > summary").waitFor();
      await page.locator("#tool-links a").nth(219).waitFor();

      const initial = await page.evaluate(() => {
        const header = document.querySelector("header").getBoundingClientRect();
        const search = document.querySelector("#tool-search-bar").getBoundingClientRect();
        const settings = document.querySelector("#global-context-panel").getBoundingClientRect();
        return {
          headerTop: header.top,
          headerBottom: header.bottom,
          headerHeight: header.height,
          searchTop: search.top,
          searchBottom: search.bottom,
          settingsTop: settings.top,
          settingsBottom: settings.bottom,
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth
        };
      });
      assert.ok(initial.headerTop >= 0, "header should remain in normal document flow before the first scroll");
      assert.ok(initial.headerHeight <= 90, "mobile header should remain compact instead of pushing Global Settings down");
      assert.ok(initial.settingsTop >= initial.headerTop && initial.settingsBottom <= initial.headerBottom,
        "Global Settings should remain in the first header row");
      assert.ok(Math.abs(initial.searchTop - initial.headerBottom) <= 1,
        "search bar should sit immediately below the header");
      assert.ok(initial.scrollWidth <= initial.clientWidth + 1, "mobile layout must not overflow horizontally");

      const searchForm = page.locator("#tool-search-form");
      const searchInput = page.locator("#search");
      const searchButton = page.locator(".tool-search-submit");
      await searchButton.waitFor();
      assert.equal(await searchButton.innerText(), "Search");
      assert.equal(await searchButton.isVisible(), true, "a visible Search button should be available");
      await searchInput.fill("Mortgage Calculator");
      await searchButton.click();
      await page.waitForFunction(() => [...document.querySelectorAll("#tool-links a")].some(a => a.textContent.trim() === "Mortgage Calculator"));
      assert.equal(await searchInput.inputValue(), "Mortgage Calculator");
      assert.ok(await page.locator("#tool-links a").filter({ hasText: "Mortgage Calculator" }).count() > 0,
        "clicking Search should show matching calculator links");
      await searchInput.fill("Savings Goal");
      await searchForm.press("Enter");
      await page.waitForFunction(() => [...document.querySelectorAll("#tool-links a")].some(a => a.textContent.toLowerCase().includes("savings goal")));
      await page.evaluate(() => window.scrollTo(0, 900));
      await page.waitForFunction(() => window.scrollY > 100);
      const scrolled = await page.evaluate(() => {
        const header = document.querySelector("header").getBoundingClientRect();
        const search = document.querySelector("#tool-search-bar").getBoundingClientRect();
        return { headerTop: header.top, headerBottom: header.bottom, searchTop: search.top };
      });
      assert.ok(Math.abs(scrolled.headerTop) <= 1, "header must remain fixed at the viewport top while scrolling");
      assert.ok(Math.abs(scrolled.searchTop - scrolled.headerBottom) <= 1,
        "search bar must remain pinned immediately below the header while scrolling");
      await page.close();
    }
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});
