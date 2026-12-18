"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const { createServer } = require("node:http");
const { readFile } = require("node:fs/promises");
const { join } = require("node:path");

test("static tool pages expose embed code and preserve first-click navigation and hydration actions", async () => {
  const server = createServer(async (req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
    const relative = pathname.replace(/^\/+/, "") || "index.html";
    const file = relative.startsWith("tools/")
      ? join(process.cwd(), "_site", relative, "index.html")
      : join(process.cwd(), relative);
    try {
      const data = await readFile(file);
      res.writeHead(200, { "content-type": file.endsWith(".css") ? "text/css" : file.endsWith(".js") ? "text/javascript" : "text/html" });
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end("not found");
    }
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const browser = await chromium.launch({ headless: true });
  const base = "http://127.0.0.1:" + server.address().port;
  try {
    const navigationPage = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await navigationPage.goto(base + "/tools/mortgage/");
    const relatedLink = navigationPage.locator(".related-panel a").first();
    const href = await relatedLink.getAttribute("href");
    assert.ok(href, "A related tool link must be present in the prerendered DOM");
    await Promise.all([
      navigationPage.waitForURL(url => url.pathname === href),
      relatedLink.click(),
    ]);
    assert.equal(new URL(navigationPage.url()).pathname, href, "A single click must navigate to the related calculator");
    await navigationPage.close();

    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.route("**/finance-core.js", async route => {
      await new Promise(resolve => setTimeout(resolve, 500));
      await route.continue();
    });
    await page.goto(base + "/tools/mortgage/");
    await page.waitForFunction(() => typeof window.FinPulseHydrate === "function");
    const snippet = await page.locator("#embed-code").inputValue();
    assert.ok(snippet.includes("https://finpulsehub.net/tools/mortgage/?embed=1"), "The embed textarea must be populated on first render");
    await page.locator("#copy-embed").click();
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()), snippet, "Copy must work before calculator hydration");
    await page.waitForFunction(() => document.querySelector("#copy-embed")?.textContent === "Copied");

    const presets = page.locator("#app [data-preset]");
    assert.ok(await presets.count() >= 3, "Mortgage presets must be available in prerendered HTML");
    await presets.nth(0).click();
    await presets.nth(2).click();
    await page.locator('html[data-app-ready="true"]').waitFor({ timeout: 30000 });
    assert.equal(await page.locator("#f-extra").inputValue(), "250", "Queued first and second clicks must replay in order without dropping the latest action");
    await page.close();

    const noJs = await browser.newPage({ javaScriptEnabled: false });
    await noJs.goto(base + "/tools/mortgage/");
    assert.ok((await noJs.locator("#embed-code").inputValue()).includes("https://finpulsehub.net/tools/mortgage/?embed=1"), "Generated static HTML must contain the snippet without JavaScript");
    await noJs.close();

    const fallbackPage = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await fallbackPage.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined });
      document.addEventListener("DOMContentLoaded", () => {
        document.execCommand = command => {
          if (command !== "copy") return false;
          window.__finPulseFallbackCopied = document.activeElement?.value || "";
          return true;
        };
      }, { once: true });
    });
    await fallbackPage.goto(base + "/tools/mortgage/");
    await fallbackPage.waitForFunction(() => typeof window.FinPulseHydrate === "function");
    const fallbackSnippet = await fallbackPage.locator("#embed-code").inputValue();
    await fallbackPage.locator("#copy-embed").click();
    await fallbackPage.waitForFunction(() => window.__finPulseFallbackCopied);
    assert.equal(await fallbackPage.evaluate(() => window.__finPulseFallbackCopied), fallbackSnippet, "execCommand fallback must copy the already-rendered snippet");
    await fallbackPage.waitForFunction(() => document.querySelector("#copy-embed")?.textContent === "Copied");
    await fallbackPage.close();
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});
