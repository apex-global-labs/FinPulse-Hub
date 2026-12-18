"use strict";
// Audits the actual rendered app.js SEO output for every mapped tool.
// A page is covered only when its FAQ is not the five-question generic fallback.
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
    const body = await fs.readFile(target);
    res.writeHead(200, { "content-type": MIME[path.extname(target)] || "application/octet-stream" });
    res.end(body);
  } catch { res.writeHead(404); res.end("Not found"); }
}

async function main() {
  const mapping = JSON.parse(await fs.readFile(path.join(ROOT, "tool-category-mapping.json"), "utf8"));
  assert.ok(Array.isArray(mapping.tools), "tool-category-mapping.json must contain tools[]");
  assert.equal(mapping.tools.length, 220, "Expected exactly 220 mapped tools");
  const ids = mapping.tools.map(t => t.id);
  assert.equal(new Set(ids).size, 220, "Mapped tool IDs must be unique");

  const server = http.createServer(serve);
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const origin = "http://127.0.0.1:" + server.address().port;
  const browser = await chromium.launch({ headless: true });
  const missing = [], covered = [], errors = [];

  try {
    for (const tool of mapping.tools) {
      const page = await browser.newPage();
      const pageErrors = [];
      page.on("pageerror", error => pageErrors.push(error.message));
      try {
        await page.goto(origin + "/?tool=" + encodeURIComponent(tool.id), { waitUntil: "domcontentloaded" });
        await page.locator("#app .heading h2").waitFor({ timeout: 30000 });
        const renderedName = (await page.locator("#app .heading h2").innerText()).trim();
        assert.equal(renderedName, tool.name, "Runtime tool mismatch for " + tool.id);
        await page.locator("#app .seo-content").waitFor({ timeout: 30000 });
        const result = await page.locator("#app .seo-content").evaluate(section => {
          const questions = [...section.querySelectorAll("details > summary")].map(node => node.textContent.trim());
          const answers = [...section.querySelectorAll("details > p")].map(node => node.textContent.trim());
          const intro = section.querySelector(":scope > p")?.textContent.trim() || "";
          const headingTexts = [...section.querySelectorAll("h2")].map(node => node.textContent.trim());
          return { questions, answers, intro, headingTexts };
        });
        const genericLead = "What does " + tool.name + " calculate, and when is it useful?";
        const genericFallback = result.questions[0] === genericLead &&
          result.questions[1] === "Which details should I enter in " + tool.name + "?";
        const validSpecificFaq = !genericFallback &&
          result.questions.length >= 3 &&
          result.questions.length === result.answers.length &&
          result.questions.every(Boolean) && result.answers.every(Boolean);
        const hasExplanation = result.intro.length > 0 &&
          result.headingTexts.some(h => /formula|calculation method|understanding your result/i.test(h));
        const item = { id: tool.id, name: tool.name, faqCount: result.questions.length, hasExplanation };
        if (validSpecificFaq && hasExplanation) covered.push(item);
        else missing.push({ ...item, reason: genericFallback ? "generic-fallback-faq" : (!validSpecificFaq ? "missing-or-insufficient-tool-specific-faq" : "missing-explanation") });
        if (pageErrors.length) errors.push({ id: tool.id, errors: pageErrors });
      } catch (error) {
        missing.push({ id: tool.id, name: tool.name, faqCount: 0, hasExplanation: false, reason: "runtime-audit-error: " + error.message });
      } finally { await page.close(); }
    }
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }

  const report = {
    total: mapping.tools.length,
    coveredCount: covered.length,
    missingCount: missing.length,
    coveredIds: covered.map(item => item.id),
    missingIds: missing.map(item => item.id),
    missing,
    runtimeErrors: errors
  };
  console.log("SEO_COVERAGE_AUDIT_JSON_BEGIN");
  console.log(JSON.stringify(report, null, 2));
  console.log("SEO_COVERAGE_AUDIT_JSON_END");
  console.log("SEO_COVERAGE_SUMMARY " + covered.length + "/" + mapping.tools.length + " covered; " + missing.length + " missing");
  if (errors.length) process.exitCode = 1;
}

main().catch(error => { console.error(error); process.exitCode = 1; });
