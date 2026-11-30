"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const axe = require("axe-core");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const draft = JSON.parse(fs.readFileSync(path.join(ROOT, "translations/drafts/tool-content-l4-81-90.json"), "utf8"));
const source = JSON.parse(fs.readFileSync(path.join(ROOT, "translations/sources/tool-content-l4-81-90.json"), "utf8"));
const sourceById = new Map(source.records.map(record => [record.id, record.source]));
const RTL = new Set(["ar", "ur"]);
const SCRIPT = {
  hi: /[\u0900-\u097F]/, ar: /[\u0600-\u06FF]/, ur: /[\u0600-\u06FF]/,
  "zh-CN": /[\u4E00-\u9FFF]/, ja: /[\u3040-\u30FF\u4E00-\u9FFF]/, ru: /[\u0400-\u04FF]/
};
const FOREIGN = {
  hi: /[\u0600-\u06FF\u4E00-\u9FFF\u3040-\u30FF\u0400-\u04FF]/,
  ar: /[\u0900-\u097F\u4E00-\u9FFF\u3040-\u30FF\u0400-\u04FF]/,
  ur: /[\u0900-\u097F\u4E00-\u9FFF\u3040-\u30FF\u0400-\u04FF]/,
  "zh-CN": /[\u0900-\u097F\u0600-\u06FF\u0400-\u04FF]/,
  ja: /[\u0900-\u097F\u0600-\u06FF\u0400-\u04FF]/,
  ru: /[\u0900-\u097F\u0600-\u06FF\u4E00-\u9FFF\u3040-\u30FF]/
};
const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[ch]));
const flatten = fields => [
  fields.metadata.title, fields.metadata.description, fields.metadata.category, fields.metadata.subcategory,
  ...fields.inputs.flatMap(x => [x.label, x.helpText, x.placeholder, x.validationMessage, ...(x.options || []).map(o => o.label)]),
  ...Object.values(fields.actions), fields.results.heading, fields.results.summary,
  ...fields.results.metrics.map(x => x.label), ...fields.results.breakdown.map(x => x.label),
  ...(fields.results.chart ? [fields.results.chart.title, ...fields.results.chart.series.map(x => x.label)] : []),
  fields.explanations.formulaTitle, fields.explanations.formulaDescription,
  ...fields.explanations.steps, ...fields.explanations.assumptions, ...fields.explanations.notes,
  ...fields.explanations.disclaimers, ...fields.explanations.limitations,
  ...fields.errors.flatMap(x => [x.message, x.recoveryHint]),
  ...fields.faqs.flatMap(x => [x.question, x.answer]),
  fields.guide.title, fields.guide.introduction,
  ...fields.guide.steps.flatMap(x => [x.title, x.body]),
  ...fields.guide.sections.flatMap(x => [x.heading, x.body]),
  fields.seo.title, fields.seo.metaDescription, fields.seo.h1, fields.seo.introduction,
  ...fields.seo.faq.flatMap(x => [x.question, x.answer]),
  fields.accessibility.pageLabel, fields.accessibility.formLabel,
  fields.accessibility.resultAnnouncement, fields.accessibility.chartLabel,
  ...fields.accessibility.controlLabels.map(x => x.label)
].filter(x => typeof x === "string" && x.trim());

function fixture(record) {
  const f = record.fields, locale = record.locale, dir = RTL.has(locale) ? "rtl" : "ltr";
  const controls = f.inputs.map(input => {
    const id = "field-" + input.key;
    const control = input.options?.length
      ? '<select id="' + id + '" name="' + escapeHtml(input.key) + '" aria-describedby="' + id + '-help">' +
        input.options.map(option => '<option value="' + escapeHtml(option.key) + '">' + escapeHtml(option.label) + '</option>').join("") + "</select>"
      : '<input id="' + id + '" name="' + escapeHtml(input.key) + '" type="number" inputmode="decimal" placeholder="' + escapeHtml(input.placeholder) + '" aria-describedby="' + id + '-help">';
    return '<div class="field"><label for="' + id + '">' + escapeHtml(input.label) + '</label>' + control +
      '<p id="' + id + '-help">' + escapeHtml(input.helpText) + "</p></div>";
  }).join("");
  const actions = Object.entries(f.actions).map(([key, label]) =>
    '<button type="button" data-action="' + escapeHtml(key) + '">' + escapeHtml(label) + "</button>").join("");
  const metrics = f.results.metrics.map(x => "<li>" + escapeHtml(x.label) + "</li>").join("");
  const breakdown = f.results.breakdown.map(x => "<li>" + escapeHtml(x.label) + "</li>").join("");
  const steps = f.guide.steps.map(x => "<li><h3>" + escapeHtml(x.title) + "</h3><p>" + escapeHtml(x.body) + "</p></li>").join("");
  const sections = f.guide.sections.map(x => "<section><h3>" + escapeHtml(x.heading) + "</h3><p>" + escapeHtml(x.body) + "</p></section>").join("");
  const faqs = f.faqs.map(x => "<details><summary>" + escapeHtml(x.question) + "</summary><p>" + escapeHtml(x.answer) + "</p></details>").join("");
  const chart = f.results.chart ? '<div role="img" aria-label="' + escapeHtml(f.accessibility.chartLabel) + '">' +
    escapeHtml(f.results.chart.title) + " — " + f.results.chart.series.map(x => escapeHtml(x.label)).join(", ") + "</div>" : "";
  return '<!doctype html><html lang="' + escapeHtml(locale) + '" dir="' + dir + '"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1"><title>' + escapeHtml(f.seo.title) + "</title>" +
    '<meta name="description" content="' + escapeHtml(f.seo.metaDescription) + '">' +
    '<style>*{box-sizing:border-box}body{margin:0;padding:16px;font:16px/1.5 Arial,sans-serif;color:#111;background:#fff}main{max-width:900px;margin:auto;overflow-wrap:anywhere}.field{margin:12px 0}input,select{display:block;width:100%;max-width:100%;padding:10px;border:1px solid #555;border-radius:4px;font:inherit}button{margin:4px;padding:9px 12px;border:1px solid #444;border-radius:4px;background:#fff;color:#111;font:inherit}.formula{padding:12px;border:1px solid #777;overflow-wrap:anywhere}bdi{unicode-bidi:isolate}details{padding:8px 0;border-bottom:1px solid #aaa}</style></head>' +
    '<body><main><header><h1>' + escapeHtml(f.metadata.title) + "</h1><p>" + escapeHtml(f.metadata.description) + "</p></header>" +
    '<section aria-labelledby="form-heading"><h2 id="form-heading">' + escapeHtml(f.accessibility.formLabel) + '</h2>' +
    '<form id="draft-form">' + controls + '<div class="actions">' + actions + "</div></form></section>" +
    '<section aria-labelledby="result-heading"><h2 id="result-heading">' + escapeHtml(f.results.heading) + '</h2>' +
    '<div role="status" aria-live="polite" aria-atomic="true" aria-label="' + escapeHtml(f.accessibility.resultAnnouncement) + '">' +
    "<p>" + escapeHtml(f.results.summary) + "</p><ul>" + metrics + breakdown + "</ul></div>" + chart + "</section>" +
    '<section aria-labelledby="formula-heading"><h2 id="formula-heading">' + escapeHtml(f.explanations.formulaTitle) + '</h2>' +
    '<p class="formula"><bdi dir="ltr">' + escapeHtml(f.explanations.formulaDescription) + "</bdi></p>" +
    "<ul>" + f.explanations.steps.map(x => "<li>" + escapeHtml(x) + "</li>").join("") + "</ul>" +
    "<ul>" + f.explanations.assumptions.map(x => "<li>" + escapeHtml(x) + "</li>").join("") + "</ul>" +
    "<ul>" + f.explanations.notes.map(x => "<li>" + escapeHtml(x) + "</li>").join("") + "</ul>" +
    "<ul>" + f.explanations.limitations.map(x => "<li>" + escapeHtml(x) + "</li>").join("") + "</ul>" +
    "<ul>" + f.explanations.disclaimers.map(x => "<li>" + escapeHtml(x) + "</li>").join("") + "</ul></section>" +
    "<section><h2>" + escapeHtml(f.guide.title) + "</h2><p>" + escapeHtml(f.guide.introduction) + "</p><ol>" + steps + "</ol>" + sections + "</section>" +
    "<section><h2>" + escapeHtml(f.seo.h1) + "</h2><p>" + escapeHtml(f.seo.introduction) + "</p>" + faqs + "</section>" +
    "<section><h2>" + escapeHtml(f.errors[0]?.message || f.results.heading) + "</h2><ul>" + f.errors.map(x => "<li>" + escapeHtml(x.message) + " — " + escapeHtml(x.recoveryHint) + "</li>").join("") + "</ul></section>" +
    "</main></body></html>";
}

test("L4 draft inventory is exactly 10 tools × 6 non-English locales", () => {
  assert.equal(draft.records.length, 60);
  assert.equal(new Set(draft.records.map(x => x.toolId + "|" + x.locale)).size, 60);
  assert.equal(new Set(draft.records.map(x => x.toolId)).size, 10);
  for (const record of draft.records) {
    assert.ok(sourceById.has(record.toolId), "source exists for " + record.toolId);
    assert.ok(["hi", "ar", "ur", "zh-CN", "ja", "ru"].includes(record.locale));
    assert.equal(record.status, "draft");
    assert.equal(record.translationCoverage, "full-field-draft-native-review-required");
  }
});

let browser;
test.before(async () => { browser = await chromium.launch({ headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] }); });
test.after(async () => { if (browser) await browser.close(); });

for (const record of draft.records) {
  const fields = record.fields;
  const text = flatten(fields).join(" ");
  test(record.toolId + " / " + record.locale + " / locale script and direction contract", () => {
    assert.ok(SCRIPT[record.locale].test(text), "expected locale script is present");
    assert.equal(FOREIGN[record.locale].test(text), false, "unexpected foreign script contamination");
    assert.equal(record.locale === "ar" || record.locale === "ur", RTL.has(record.locale));
    const sourceRecord = sourceById.get(record.toolId);
    assert.ok(fields.explanations.formulaDescription?.trim(), "localized formula explanation is present");
    assert.equal(record.sourceIntegrity.formula, sourceRecord.explanations.formula, "exact source formula retained in integrity metadata");
    assert.deepEqual(fields.inputs.map(x => x.key), sourceRecord.inputs.map(x => x.key));
    assert.deepEqual(record.sourceIntegrity.numericConstraints, sourceRecord.numericConstraints);
  });

  for (const viewport of [{ name: "mobile", width: 390, height: 844 }, { name: "desktop", width: 1365, height: 900 }]) {
    test(record.toolId + " / " + record.locale + " / " + viewport.name + " browser, RTL/LTR, keyboard and WCAG 2.1 AA", async () => {
      const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
      try {
        await page.setContent(fixture(record), { waitUntil: "domcontentloaded" });
        await page.addScriptTag({ content: axe.source });
        const direction = RTL.has(record.locale) ? "rtl" : "ltr";
        assert.equal(await page.locator("html").getAttribute("dir"), direction);
        assert.equal(await page.locator("main").evaluate(el => getComputedStyle(el).direction), direction);
        assert.equal(await page.locator(".formula bdi").evaluate(el => getComputedStyle(el).direction), "ltr");
        assert.equal(await page.locator("#draft-form label").count(), fields.inputs.length);
        assert.equal(await page.locator("#draft-form button").count(), 7);
        assert.equal(await page.locator("h1").innerText(), fields.metadata.title);
        await page.keyboard.press("Tab");
        assert.ok(await page.evaluate(() => document.activeElement?.matches("input,select,button")));
        const firstInput = page.locator("#draft-form input, #draft-form select").first();
        if (await firstInput.evaluate(el => el.tagName.toLowerCase()) === "select") {
          await firstInput.selectOption({ index: 0 });
        } else {
          await firstInput.fill("2");
          assert.equal(await firstInput.inputValue(), "2");
        }
        await page.locator("#draft-form button").first().focus();
        await page.keyboard.press("Enter");
        assert.equal(await page.evaluate(() => document.activeElement?.tagName), "BUTTON");
        const dimensions = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
        assert.ok(dimensions.scroll <= dimensions.width + 1, "horizontal overflow: " + JSON.stringify(dimensions));
        const audit = await page.evaluate(async () => {
          const result = await window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] } });
          return result.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => n.target.join(" ")) }));
        });
        assert.deepEqual(audit, [], "axe-core WCAG 2.1 AA violations");
      } finally {
        await page.close();
      }
    });
  }
}
