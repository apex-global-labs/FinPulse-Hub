"use strict";

const assert = require("node:assert/strict");
const { createServer } = require("node:http");
const { readFile } = require("node:fs/promises");
const { join } = require("node:path");
const test = require("node:test");
const { chromium } = require("playwright");

test("the default theme avoids a late root style-mode mutation", async () => {
  const server = createServer(async (request, response) => {
    const pathname = new URL(request.url, "http://127.0.0.1").pathname;
    const file = join(
      process.cwd(),
      pathname === "/" ? "index.html" : pathname.slice(1),
    );
    try {
      const content = await readFile(file);
      const contentType = file.endsWith(".css")
        ? "text/css"
        : file.endsWith(".js")
          ? "text/javascript"
          : "text/html";
      response.writeHead(200, { "content-type": contentType });
      response.end(content);
    } catch {
      response.writeHead(404);
      response.end("not found");
    }
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await browser.newPage();
    await page.goto(`http://127.0.0.1:${server.address().port}`);
    await page.locator('#tool-links[data-search-ready="true"]').waitFor({ state: "attached" });
    assert.equal(await page.locator("html").getAttribute("data-theme"), "light");

    await page.locator("#theme-toggle").click();
    await page.waitForFunction(
      () => document.documentElement.dataset.theme === "dark",
    );
    assert.equal(
      await page.evaluate(() => localStorage.getItem("finpulse-theme-v1")),
      "dark",
    );

    await page.locator("#theme-toggle").click();
    await page.waitForFunction(
      () => document.documentElement.dataset.theme === "light",
    );
    assert.equal(
      await page.evaluate(() => localStorage.getItem("finpulse-theme-v1")),
      "light",
    );
    await page.close();
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
});
