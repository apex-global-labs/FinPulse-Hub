const test = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const { createServer } = require("node:http");
const { readFile } = require("node:fs/promises");
const { join } = require("node:path");

test("homepage search filters after a delayed lazy bundle loads", async () => {
  const server = createServer(async (req, res) => {
    const pathname = new URL(req.url || "/", "http://127.0.0.1").pathname;
    const path = decodeURIComponent(pathname.slice(1)) || "index.html";
    try {
      const data = await readFile(join(process.cwd(), "_site", path));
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
    const consoleErrors = [];
    const pageErrors = [];
    page.on("console", message => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });
    page.on("pageerror", error => pageErrors.push(error.message));

    let searchRequestUrl = null;
    let searchResponse = null;
    page.on("response", response => {
      if (new URL(response.url()).pathname === "/home-directory-search.js") {
        searchResponse = response;
      }
    });
    await page.route("**/home-directory-search.js*", async route => {
      searchRequestUrl = route.request().url();
      await new Promise(resolve => setTimeout(resolve, 500));
      await route.continue();
    });
    await page.goto("http://127.0.0.1:" + server.address().port);

    let mainFrameNavigations = 0;
    page.on("framenavigated", frame => {
      if (frame === page.mainFrame()) mainFrameNavigations += 1;
    });

    const searchRequest = page.waitForRequest((request) =>
      request.url().includes("/home-directory-search.js"),
    );
    await page.locator("#search").fill("Mortgage Calculator");
    await searchRequest;
    const immediateResults = await page.locator("#tool-links li").evaluateAll(items =>
      items.filter(item => {
        const style = getComputedStyle(item);
        const box = item.getBoundingClientRect();
        return style.display !== "none" && style.visibility !== "hidden" && box.width > 0 && box.height > 0;
      }).map(item => item.textContent.trim())
    );
    assert.equal(immediateResults.length, 1, "the route script must filter before the delayed bundle loads");
    assert.match(immediateResults[0], /Mortgage Calculator/i);
    await page.getByRole("button", { name: "Search" }).click();

    assert.equal(new URL(page.url()).search, "", "submitting must not append a query string");
    assert.equal(mainFrameNavigations, 0, "submitting must not reload or navigate the homepage");
    assert.ok(searchRequestUrl, "the lazy directory-search bundle must be requested");
    assert.equal(new URL(searchRequestUrl).pathname, "/home-directory-search.js", "the lazy bundle must use a root-absolute URL");
    await page.locator("#tool-search-empty-state").waitFor({ state: "attached" });
    assert.ok(searchResponse, "the built directory-search bundle must respond");
    assert.equal(searchResponse.status(), 200, "the built directory-search bundle must not 404");
    assert.match(searchResponse.headers()["content-type"], /javascript/i, "the bundle must be served with a JavaScript MIME type");

    await page.waitForFunction(() => {
      const directory = document.querySelector("#tool-links");
      const visibleItems = [...(directory?.querySelectorAll("li") || [])]
        .filter(item => getComputedStyle(item).display !== "none");
      return directory?.dataset.searchReady === "true" && visibleItems.length === 1;
    }, null, { timeout: 10000 });

    const visibleItems = await page.locator("#tool-links li").evaluateAll(items =>
      items.filter(item => {
        const style = getComputedStyle(item);
        const box = item.getBoundingClientRect();
        return style.display !== "none" && style.visibility !== "hidden" && box.width > 0 && box.height > 0;
      }).map(item => ({ text: item.textContent.trim(), href: item.querySelector("a")?.getAttribute("href") }))
    );
    assert.equal(visibleItems.length, 1, "the delayed search must leave exactly one visible directory result");
    assert.match(visibleItems[0].text, /Mortgage Calculator/i);
    assert.equal(visibleItems[0].href, "/tools/mortgage/");
    assert.equal(await page.locator("#tool-count").textContent(), "1", "the result counter must reflect the filtered result");
    assert.equal(await page.locator("#search").inputValue(), "Mortgage Calculator");

    await page.locator("#search").fill("Savings Goal");
    await page.locator("#tool-search-bar").press("Enter");
    await page.waitForFunction(() =>
      [...document.querySelectorAll("#tool-links li")]
        .filter(item => getComputedStyle(item).display !== "none").length === 1
    );
    const secondResult = await page.locator("#tool-links li").evaluateAll(items =>
      items.filter(item => {
        const style = getComputedStyle(item);
        const box = item.getBoundingClientRect();
        return style.display !== "none" && style.visibility !== "hidden" && box.width > 0 && box.height > 0;
      }).map(item => item.textContent.trim())
    );
    assert.equal(secondResult.length, 1);
    assert.match(secondResult[0], /Savings Goal/i);
    assert.equal(new URL(page.url()).search, "");
    assert.equal(mainFrameNavigations, 0);

    await page.locator("#search").fill("");
    await page.waitForFunction(() =>
      [...document.querySelectorAll("#tool-links li")]
        .filter(item => {
          const style = getComputedStyle(item);
          const box = item.getBoundingClientRect();
          return style.display !== "none" && style.visibility !== "hidden" && box.width > 0 && box.height > 0;
        }).length === 221
    );
    assert.equal(await page.locator("#tool-count").textContent(), "221");
    assert.deepEqual(consoleErrors, [], "the page must not emit console errors");
    assert.deepEqual(pageErrors, [], "the page must not emit uncaught runtime errors");
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});
