"use strict";
// Reads the live D registry and seoMarkup.faqRegistry from app.js in Chromium audit mode.
const fs = require("node:fs/promises");
const path = require("node:path");
const http = require("node:http");
const assert = require("node:assert/strict");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const MIME = { ".html":"text/html; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".css":"text/css; charset=utf-8", ".json":"application/json; charset=utf-8", ".svg":"image/svg+xml", ".png":"image/png" };
const inside = (base, target) => { const rel = path.relative(base, target); return !rel.startsWith("..") && !path.isAbsolute(rel); };

async function serve(req, res) {
  try {
    const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    const file = path.resolve(ROOT, "." + pathname);
    if (!inside(ROOT, file)) throw new Error("Path traversal");
    let target = file;
    try { if ((await fs.stat(target)).isDirectory()) target = path.join(target, "index.html"); } catch {}
    let body = await fs.readFile(target);
    // The production homepage intentionally lazy-loads route bundles through route-class.js.
    // For this isolated audit, execute the same declared bundles as ordered deferred scripts
    // so the runtime registry is available without user interaction or homepage selectors.
    if (pathname === "/" && new URL(req.url, "http://localhost").searchParams.has("audit-seo-coverage")) {
      let html = body.toString("utf8");
      html = html.replace('<script src="route-class.js" defer></script>', "");
      const manifest = html.match(/<script type="application\\/json" id="route-scripts">([\\s\\S]*?)<\\/script>/);
      assert.ok(manifest, "HTML5 route script manifest is required for the SEO audit");
      const sources = JSON.parse(manifest[1]);
      assert.ok(Array.isArray(sources) && sources.length > 0, "Route script manifest must contain runtime bundles");
      const deferredScripts = sources.map(src => {
        assert.match(src, /^[a-z0-9./_-]+$/i, "Route script path must be a safe local filename");
        return '<script src="' + src + '" defer></script>';
      }).join("");
      html = html.replace(manifest[0], deferredScripts);
      body = Buffer.from(html);
    }
    res.writeHead(200, { "content-type": MIME[path.extname(target)] || "application/octet-stream" });
    res.end(body);
  } catch { res.writeHead(404); res.end("Not found"); }
}

async function main() {
  const mapping = JSON.parse(await fs.readFile(path.join(ROOT, "tool-category-mapping.json"), "utf8"));
  assert.equal(mapping.tools?.length, 220, "Expected exactly 220 mapped tools");
  const ids = mapping.tools.map(tool => tool.id);
  assert.equal(new Set(ids).size, 220, "Mapped IDs must be unique");

  const server = http.createServer(serve);
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const origin = "http://127.0.0.1:" + server.address().port;
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    const runtimeErrors = [];
    page.on("pageerror", error => runtimeErrors.push(error.message));
    page.on("console", message => { if (message.type() === "error") runtimeErrors.push("console: " + message.text()); });
    await page.goto(origin + "/?audit-seo-coverage=1", { waitUntil: "load", timeout: 60000 });
    try {
      await page.waitForFunction(() => typeof window.__FINPULSE_SEO_AUDIT__ === "function", { timeout: 30000 });
    } catch (error) {
      const diagnostics = await page.evaluate(() => ({
        readyState: document.readyState,
        scripts: [...document.scripts].map(script => ({src: script.src, type: script.type, loaded: script.dataset.routeLoaded || null})),
        appReady: document.documentElement.dataset.appReady || null
      }));
      throw new Error("Runtime SEO audit hook unavailable: " + JSON.stringify({diagnostics, runtimeErrors, waitError:error.message}));
    }
    const snapshot = await page.evaluate(() => window.__FINPULSE_SEO_AUDIT__?.());
    assert.ok(snapshot && Array.isArray(snapshot.tools), "app.js did not expose its runtime SEO audit snapshot");
    assert.equal(snapshot.tools.length, 220, "Runtime D registry must contain exactly 220 tools");

    const runtimeById = new Map(snapshot.tools.map(tool => [tool.id, tool]));
    assert.equal(runtimeById.size, 220, "Runtime tool IDs must be unique");
    const missing = [], covered = [];
    for (const mapped of mapping.tools) {
      const runtime = runtimeById.get(mapped.id);
      assert.ok(runtime, "Mapped tool missing from runtime D registry: " + mapped.id);
      assert.equal(runtime.name, mapped.name, "Mapping/runtime name mismatch: " + mapped.id);
      const specificFaqs = runtime.faqSource !== "none" &&
        runtime.faqCount >= 3 &&
        Array.isArray(runtime.faqs) &&
        runtime.faqs.every(pair => Array.isArray(pair) && pair.length >= 2 && String(pair[0]).trim() && String(pair[1]).trim());
      const hasExplanation = Boolean(String(runtime.explanation || "").trim());
      const record = { id: runtime.id, name: runtime.name, faqSource: runtime.faqSource, faqCount: runtime.faqCount, hasExplanation };
      if (specificFaqs && hasExplanation) covered.push(record);
      else missing.push({ ...record, reason: !specificFaqs ? "missing-tool-specific-faq" : "missing-explanation" });
    }

    const report = {
      total: mapping.tools.length,
      runtimeToolCount: snapshot.tools.length,
      coveredCount: covered.length,
      missingCount: missing.length,
      coveredIds: covered.map(item => item.id),
      missingIds: missing.map(item => item.id),
      missing,
      runtimeErrors
    };
    console.log("SEO_COVERAGE_AUDIT_JSON_BEGIN");
    console.log(JSON.stringify(report, null, 2));
    console.log("SEO_COVERAGE_AUDIT_JSON_END");
    console.log("SEO_COVERAGE_SUMMARY " + covered.length + "/" + mapping.tools.length + " covered; " + missing.length + " missing");
    if (report.missingCount > 0 || report.coveredCount < 220) {
      console.error("SEO_COVERAGE_HARD_FAIL: expected 220/220 tool-specific FAQ coverage; got " + report.coveredCount + "/220 covered and " + report.missingCount + " missing.");
      process.exitCode = 1;
    }
    if (runtimeErrors.length) process.exitCode = 1;
    await page.close();
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
