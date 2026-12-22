"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { createServer } = require("node:http");
const { readFile } = require("node:fs/promises");
const { join, resolve } = require("node:path");
const { chromium } = require("playwright");
function attachPageDiagnostics(page, label) {
  const emit = (kind, data) => console.log("[BROWSER-DIAGNOSTIC] " + JSON.stringify({ label, kind, url: page.url(), ...data }));
  page.on("console", message => emit("console", { type: message.type(), text: message.text() }));
  page.on("pageerror", error => emit("pageerror", { message: error.message, stack: error.stack || null }));
  page.on("requestfailed", request => emit("requestfailed", { method: request.method(), requestUrl: request.url(), errorText: request.failure()?.errorText || null, resourceType: request.resourceType() }));
}

function serveSite() {
  const root = resolve(process.cwd(), "_site");
  return createServer(async (request, response) => {
    const pathname = new URL(request.url || "/", "http://127.0.0.1").pathname;
    const file = pathname.startsWith("/tools/") || pathname.startsWith("/categories/")
      ? join(root, pathname, "index.html")
      : join(root, pathname === "/" ? "index.html" : pathname);
    try {
      const body = await readFile(file);
      const ext = file.split(".").pop();
      response.writeHead(200, { "content-type": ext === "css" ? "text/css" : ext === "js" ? "text/javascript" : "text/html" });
      response.end(body);
    } catch { response.writeHead(404); response.end("not found"); }
  });
}
async function listen(server) {
  await new Promise(resolveListen => server.listen(0, "127.0.0.1", resolveListen));
  return "http://127.0.0.1:" + server.address().port;
}

test("theme persists across home, category, tool, privacy and about routes", async () => {
  const server = serveSite(), base = await listen(server), browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    attachPageDiagnostics(page, "theme-category-validation");
    await page.goto(base + "/");
    await page.locator("#theme-toggle").click();
    await page.waitForFunction(() => document.documentElement.dataset.theme === "dark");
    for (const route of ["/categories/math-statistics/", "/tools/age-calculator/", "/privacy.html", "/about.html", "/tools/age-calculator/?embed=1"]) {
      await page.goto(base + route);
      await page.waitForFunction(() => document.documentElement.dataset.theme === "dark");
      const toggles = page.locator("#theme-toggle");
      await toggles.first().waitFor({ state: "visible" });
      assert.equal(await toggles.count(), 1, route + " should render exactly one theme toggle");
      assert.equal(await toggles.getAttribute("aria-pressed"), "true");
      assert.equal(await page.evaluate(() => localStorage.getItem("finpulse-theme-v1")), "dark");
      await toggles.click();
      await page.waitForFunction(() => document.documentElement.dataset.theme === "light");
      assert.equal(await toggles.getAttribute("aria-pressed"), "false", route + " shared theme handler should toggle once");
      await toggles.click();
      await page.waitForFunction(() => document.documentElement.dataset.theme === "dark");
      assert.equal(await toggles.getAttribute("aria-pressed"), "true");
    }
    await page.reload();
    assert.equal(await page.locator("#theme-toggle").getAttribute("aria-pressed"), "true");
    await page.locator("#theme-toggle").click();
    await page.waitForFunction(() => document.documentElement.dataset.theme === "light");
    await page.close();

    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await mobile.goto(base + "/categories/math-statistics/");
    await mobile.evaluate(() => localStorage.setItem("finpulse-theme-v1", "dark"));
    await mobile.reload();
    await mobile.waitForFunction(() => document.documentElement.dataset.theme === "dark");
    assert.equal(await mobile.locator("#theme-toggle").getAttribute("aria-pressed"), "true");
    await mobile.goto(base + "/tools/age-calculator/");
    await mobile.waitForFunction(() => document.documentElement.dataset.theme === "dark");
    assert.equal(await mobile.locator("#theme-toggle").getAttribute("aria-pressed"), "true");
    await mobile.close();
  } finally { await browser.close(); await new Promise(resolveClose => server.close(resolveClose)); }
});

test("category click survives static tool-page hydration and keeps Back/Forward state in sync", async () => {
  const server = serveSite(), base = await listen(server), browser = await chromium.launch({ headless: true });
  try {
    for (const viewport of [
      { width: 1440, height: 900, isMobile: false, hasTouch: false },
      { width: 390, height: 844, isMobile: true, hasTouch: true }
    ]) {
      const page = await browser.newPage({ viewport, isMobile: viewport.isMobile, hasTouch: viewport.hasTouch, bypassCSP: true });
    attachPageDiagnostics(page, "theme-category-validation");
      await page.goto(base + "/tools/age-calculator/", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Age Calculator", exact: true }).waitFor();
      const chip = page.locator('#categories .cat[data-cat="Math & Statistics"]');
      await chip.waitFor({ state: "visible" });
      await chip.click();
      await page.locator('html[data-app-ready="true"]').waitFor({ timeout: 30000 });
      await page.waitForFunction(() => location.pathname !== "/tools/age-calculator/");
      assert.equal(await page.locator('#categories .cat[data-cat="Math & Statistics"]').getAttribute("aria-pressed"), "true");
      assert.notEqual((await page.locator("#app .heading h1").textContent()).trim(), "Age Calculator");
      const related = await page.locator("#related-tools a").first().getAttribute("href");
      assert.ok(related && related.startsWith("/tools/"), "related group should be rebuilt for the selected category");
      await page.goBack();
      await page.waitForURL(url => url.pathname === "/tools/age-calculator/");
      await page.getByRole("heading", { name: "Age Calculator", exact: true }).waitFor();
      await page.goForward();
      await page.waitForFunction(() => location.pathname !== "/tools/age-calculator/");
      assert.equal(await page.locator('#categories .cat[data-cat="Math & Statistics"]').getAttribute("aria-pressed"), "true");
      await page.close();
    }
  } finally { await browser.close(); await new Promise(resolveClose => server.close(resolveClose)); }
});

test("390px search keeps the input usable and Search CTA intrinsic-width", async () => {
  const server = serveSite(), base = await listen(server), browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    attachPageDiagnostics(page, "theme-category-validation");
    await page.goto(base + "/");
    const input = page.locator("#search");
    const sizes = await page.evaluate(() => {
      const input = document.querySelector("#search").getBoundingClientRect();
      const button = document.querySelector(".tool-search-submit").getBoundingClientRect();
      return { input: input.width, button: button.width, viewport: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth };
    });
    assert.ok(sizes.input >= 170, "search input should retain at least 170px at 390px: " + JSON.stringify(sizes));
    assert.ok(sizes.button >= 55 && sizes.button <= 100, "Search CTA should use intrinsic width: " + JSON.stringify(sizes));
    assert.ok(sizes.scroll <= sizes.viewport + 1, "search layout must not overflow horizontally");
    await input.fill("Find a calculator");
    assert.equal(await input.inputValue(), "Find a calculator");
    await page.close();
  } finally { await browser.close(); await new Promise(resolveClose => server.close(resolveClose)); }
});

test("invalid Mortgage inputs clear result, schedule, breakdown, chart and stale formula explanation", async () => {
  const server = serveSite(), base = await listen(server), browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, bypassCSP: true });
    attachPageDiagnostics(page, "mortgage-ready-trace");
    const trace = { frames: [], workers: [], errors: [], events: [] };
    const emitTrace = (kind, data = {}) => {
      const entry = { at: Date.now(), kind, pageUrl: page.url(), ...data };
      trace.events.push(entry);
      console.log("[MORTGAGE-READY-TRACE] " + JSON.stringify(entry));
    };
    page.on("frameattached", frame => { trace.frames.push({ event: "attached", url: frame.url() }); emitTrace("frameattached", { frameUrl: frame.url() }); });
    page.on("framenavigated", frame => { trace.frames.push({ event: "navigated", url: frame.url() }); emitTrace("framenavigated", { frameUrl: frame.url() }); });
    page.on("framedetached", frame => emitTrace("framedetached", { frameUrl: frame.url() }));
    page.on("worker", worker => {
      const item = { url: worker.url(), createdAt: Date.now() };
      trace.workers.push(item);
      emitTrace("worker", item);
      worker.evaluate(() => ({ href: self.location.href, readyState: typeof document === "undefined" ? null : document.readyState }))
        .then(state => emitTrace("worker-state", { workerUrl: worker.url(), state }))
        .catch(error => { trace.errors.push({ source: "worker-evaluate", message: error.message, stack: error.stack || null }); emitTrace("worker-error", { workerUrl: worker.url(), message: error.message }); });
    });
    page.on("pageerror", error => { trace.errors.push({ source: "pageerror", message: error.message, stack: error.stack || null }); });
    await page.addInitScript(() => {
      window.__FINPULSE_RUNTIME_ERRORS__ = [];
      window.addEventListener("error", event => window.__FINPULSE_RUNTIME_ERRORS__.push({
        source: "window.error", message: event.message, filename: event.filename,
        line: event.lineno, column: event.colno, stack: event.error?.stack || null
      }));
      window.addEventListener("unhandledrejection", event => window.__FINPULSE_RUNTIME_ERRORS__.push({
        source: "unhandledrejection", reason: String(event.reason?.message || event.reason),
        stack: event.reason?.stack || null
      }));
    });
    page.on("crash", () => emitTrace("page-crash"));
    await page.goto(base + "/tools/mortgage/", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Mortgage Calculator", exact: true }).waitFor();
    // Static tool pages hydrate on first interaction; focus starts the normal route loader.
    await page.locator("#f-principal").focus();
    try {
      await page.locator('html[data-app-ready="true"]').waitFor({ timeout: 30000 });
      emitTrace("app-ready-resolved", { readyState: await page.evaluate(() => document.readyState) });
    } catch (error) {
      const snapshot = await page.evaluate(() => ({
        url: location.href, readyState: document.readyState,
        appReady: document.documentElement.dataset.appReady || null,
        appReadyTrace: window.__FINPULSE_APP_READY__ || null,
        activePromises: window.__FINPULSE_APP_READY__ ? [{ label: window.__FINPULSE_APP_READY__.promise, status: window.__FINPULSE_APP_READY__.status }] : [],
        errors: window.__FINPULSE_RUNTIME_ERRORS__ || [],
        scripts: performance.getEntriesByType("resource").filter(entry => entry.initiatorType === "script").map(entry => ({ name: entry.name, duration: entry.duration, transferSize: entry.transferSize }))
      })).catch(e => ({ snapshotError: e.message }));
      emitTrace("app-ready-timeout", { message: error.message, snapshot, frames: trace.frames, workers: trace.workers, errors: trace.errors });
      throw error;
    }
    await page.locator("#f-principal").fill("100000");
    await page.locator("#f-down").fill("150000");
    await page.waitForFunction(() => document.querySelector("#app .result .sub")?.textContent.includes("Down payment cannot exceed"));
    assert.equal(await page.locator("#app .result .value").textContent(), "—");
    assert.equal(await page.locator("#metrics").textContent(), "");
    assert.equal(await page.locator("#schedule-table").textContent(), "");
    assert.equal(await page.locator("#breakdown-panel").isVisible(), false);
    assert.equal(await page.locator("#graph svg, #graph canvas").count(), 0);
    const formula = await page.locator("#formula-panel").textContent();
    assert.match(formula, /hidden until all inputs pass validation/i);
    assert.doesNotMatch(formula, /1,264\.14|100,000|150,000/);
    await page.close();
  } finally { await browser.close(); await new Promise(resolveClose => server.close(resolveClose)); }
});

test("other calculator invalid or empty numeric input cannot retain stale values or NaN charts", async () => {
  const server = serveSite(), base = await listen(server), browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, bypassCSP: true });
    attachPageDiagnostics(page, "theme-category-validation");
    await page.goto(base + "/tools/basic-arithmetic/");
    await page.getByRole("heading", { name: "Basic Arithmetic Calculator", exact: true }).waitFor();
    await page.locator("#f-a").fill("");
    await page.waitForFunction(() => document.querySelector("#app .result .sub")?.textContent.includes("finite value"));
    assert.equal(await page.locator("#app .result .value").textContent(), "—");
    assert.equal(await page.locator("#metrics").textContent(), "");
    assert.equal(await page.locator("#schedule-table").textContent(), "");
    assert.equal(await page.locator("#graph svg, #graph canvas").count(), 0);
    assert.match(await page.locator("#formula-panel").textContent(), /hidden until all inputs pass validation/i);
    assert.doesNotMatch(await page.locator("#graph").textContent(), /NaN|Infinity/i);
    await page.close();
  } finally { await browser.close(); await new Promise(resolveClose => server.close(resolveClose)); }
});
