const test = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const { createServer } = require("node:http");
const { readFile } = require("node:fs/promises");
const { join } = require("node:path");
const axeSource = require("axe-core").source;

const pages = ["about.html", "privacy.html", "terms.html", "disclaimer.html", "contact.html"];
let server, browser, base;

test("trust pages render on desktop and mobile with accessible navigation", async t => {
  server = createServer(async (req, res) => {
    const file = (req.url.split("?")[0].replace(/^\//, "") || "index.html");
    try {
      const data = await readFile(join(process.cwd(), file));
      res.writeHead(200, { "content-type": file.endsWith(".css") ? "text/css" : "text/html" });
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end("not found");
    }
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  browser = await chromium.launch({ headless: true });
  base = "http://127.0.0.1:" + server.address().port;

  for (const file of pages) {
    await t.test(file, async () => {
      for (const viewport of [{ width: 1365, height: 900 }, { width: 390, height: 844 }]) {
        const page = await browser.newPage({ viewport });
        await page.goto(base + "/" + file);
        assert.equal(await page.locator("h1").count(), 1, file);
        assert.ok((await page.title()).includes("FinPulse Hub"), file);
        assert.ok(await page.locator('meta[name="description"]').getAttribute("content"), file);
        assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://apex-global-labs.github.io/FinPulse-Hub/" + file);
        assert.equal(await page.locator('nav[aria-label="Legal and information"] a').count(), 5);
        assert.equal(await page.locator('nav[aria-label="Main navigation"]').isVisible(), true);
        if (file === "contact.html") {
          assert.equal(await page.getByRole("link", { name: "Mitushar000@gmail.com" }).count(), 1);
        }
        await page.addScriptTag({ content: axeSource });
        const audit = await page.evaluate(async () => axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] } }));
        assert.deepEqual(audit.violations.map(v => v.id), [], file + " accessibility at " + viewport.width);
        await page.close();
      }
    });
  }
});

test.after(async () => {
  if (browser) await browser.close();
  if (server) await new Promise(resolve => server.close(resolve));
});
