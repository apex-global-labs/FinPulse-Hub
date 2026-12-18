const test = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const { createServer } = require("node:http");
const { readFile } = require("node:fs/promises");
const { join } = require("node:path");

test("homepage search prevents native GET while its lazy bundle is loading", async () => {
  const server = createServer(async (req, res) => {
    const pathname = new URL(req.url || "/", "http://127.0.0.1").pathname;
    const path = decodeURIComponent(pathname.slice(1)) || "index.html";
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
    const page = await browser.newPage();
    let releaseSearchBundle;
    const bundleGate = new Promise(resolve => { releaseSearchBundle = resolve; });
    await page.route("**/home-directory-search.js", async route => {
      await bundleGate;
      await route.continue();
    });
    await page.goto("http://127.0.0.1:" + server.address().port);
    let mainFrameNavigations = 0;
    page.on("framenavigated", frame => {
      if (frame === page.mainFrame()) mainFrameNavigations += 1;
    });

    await page.locator("#search").fill("Mortgage Calculator");
    await page.waitForRequest(request => request.url().includes("home-directory-search.js"));
    await page.getByRole("button", { name: "Search" }).click();

    assert.equal(new URL(page.url()).search, "", "submitting must not append a bare ? or query string");
    assert.equal(mainFrameNavigations, 0, "submitting must not reload or navigate the homepage");
    releaseSearchBundle();
    await page.locator("#tool-links a").filter({ hasText: "Mortgage Calculator" }).waitFor({ state: "visible" });
    assert.equal(await page.locator("#search").inputValue(), "Mortgage Calculator");

    await page.locator("#search").fill("Savings Goal");
    await page.locator("#tool-search-bar").press("Enter");
    assert.equal(new URL(page.url()).search, "", "Enter submission must also preserve the clean homepage URL");
    assert.equal(mainFrameNavigations, 0, "Enter submission must not reload or navigate the homepage");
    await page.locator("#tool-links a").filter({ hasText: "Savings Goal Calculator" }).waitFor({ state: "visible" });
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});
