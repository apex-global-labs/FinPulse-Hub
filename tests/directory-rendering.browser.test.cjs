const test = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const { createServer } = require("node:http");
const { readFile, mkdir } = require("node:fs/promises");
const { join } = require("node:path");
const axeSource = require("axe-core").source;

let server;
let browser;
let base;

test("directory rendering guard: geometry, 220-link DOM, keyboard, search and screenshots", async t => {
  server = createServer(async (req, res) => {
    const pathname = new URL(req.url, "http://127.0.0.1").pathname;
    const file = pathname.replace(/^\\//, "") || "index.html";
    try {
      const data = await readFile(join(process.cwd(), file));
      const type = file.endsWith(".css") ? "text/css" :
        file.endsWith(".js") ? "text/javascript" :
        file.endsWith(".json") ? "application/json" : "text/html";
      res.writeHead(200, { "content-type": type });
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end("not found");
    }
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  browser = await chromium.launch({ headless: true });
  base = "http://127.0.0.1:" + server.address().port;
  await mkdir("test-results/directory-rendering", { recursive: true });

  t.after(async () => {
    await browser?.close();
    await new Promise(resolve => server?.close(resolve));
  });

  for (const viewport of [
    { name: "desktop-1280", width: 1280, height: 900 },
    { name: "mobile-390", width: 390, height: 844, isMobile: true, hasTouch: true },
    { name: "mobile-375", width: 375, height: 812, isMobile: true, hasTouch: true }
  ]) {
    await t.test(viewport.name + ": directory geometry, DOM integrity and visual baseline", async () => {
      const page = await browser.newPage({
        viewport: { width: viewport.width, height: viewport.height },
        isMobile: Boolean(viewport.isMobile),
        hasTouch: Boolean(viewport.hasTouch),
        bypassCSP: true
      });
      await page.goto(base, { waitUntil: "networkidle" });
      await page.waitForFunction(() =>
        document.querySelectorAll("#tool-links a").length === 220 &&
        document.querySelector("#tool-links")?.getAttribute("aria-busy") === "false"
      );

      const snapshot = await page.evaluate(() => {
        const root = document.querySelector("#tool-links");
        const links = [...root.querySelectorAll("a")];
        const categories = [...root.querySelectorAll(":scope > .tool-category-group")];
        const geometry = categories.map((el, index) => {
          const rect = el.getBoundingClientRect();
          return {
            index,
            title: el.querySelector("h3")?.innerText.trim() || "",
            top: Number((rect.top + scrollY).toFixed(2)),
            height: Number(rect.height.toFixed(2)),
            offsetHeight: el.offsetHeight,
            scrollHeight: el.scrollHeight
          };
        });
        return {
          count: links.length,
          hrefs: links.map(a => a.getAttribute("href")),
          texts: links.map(a => a.innerText.trim()),
          categories: geometry,
          documentWidth: document.documentElement.scrollWidth,
          viewportWidth: document.documentElement.clientWidth,
          rootScrollHeight: root.scrollHeight,
          rootOffsetHeight: root.offsetHeight
        };
      });

      assert.equal(snapshot.count, 220, "all 220 directory links must remain in the DOM");
      assert.equal(new Set(snapshot.hrefs).size, 220, "all 220 hrefs must be unique");
      assert.ok(snapshot.hrefs.every(href => href && href.startsWith("?tool=")), "each href must retain its tool route");
      assert.ok(snapshot.texts.every(Boolean), "every directory link must retain visible text");
      assert.equal(snapshot.categories.length, 10, "all 10 category groups must remain");
      assert.ok(snapshot.categories.every(item => item.title && item.height > 0 && item.offsetHeight > 0));
      assert.ok(snapshot.documentWidth <= snapshot.viewportWidth + 1, "no horizontal document overflow");

      await page.screenshot({
        path: "test-results/directory-rendering/" + viewport.name + ".png",
        fullPage: true,
        animations: "disabled"
      });

      if (viewport.name === "desktop-1280") {
        await page.addScriptTag({ content: axeSource });
        const audit = await page.evaluate(async () => axe.run(document, {
          runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] }
        }));
        assert.deepEqual(audit.violations.map(v => ({ id: v.id, impact: v.impact, help: v.help })), [],
          "directory baseline must have no WCAG 2.1 A/AA axe violations");

        const expected = snapshot.hrefs;
        await page.locator("#search").focus();
        const tabbed = [];
        const seen = new Set();
        for (let step = 0; step < 600 && seen.size < 220; step++) {
          await page.keyboard.press("Tab");
          const focused = await page.evaluate(() => {
            const el = document.activeElement;
            return el?.matches("#tool-links a") ? el.getAttribute("href") : null;
          });
          if (focused && !seen.has(focused)) {
            seen.add(focused);
            tabbed.push(focused);
          }
        }
        assert.equal(seen.size, 220, "Tab navigation must reach all 220 links");
        assert.deepEqual(tabbed, expected, "Tab order must follow the directory DOM order");

        await page.locator("#search").fill("Hydration Log Tracker");
        await page.waitForFunction(() => {
          const links = [...document.querySelectorAll("#tool-links a")];
          return links.length === 1 && links[0].innerText.includes("Hydration Log Tracker");
        });
        await page.locator("#search").fill("");
        await page.waitForFunction(() => document.querySelectorAll("#tool-links a").length === 220);
      }

      await page.close();
    });
  }
});
