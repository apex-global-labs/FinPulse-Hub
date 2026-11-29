const test = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const { createServer } = require("node:http");
const { readFile } = require("node:fs/promises");
const { join } = require("node:path");
const axe = require("axe-core");

const TARGETS = [
  ["linear-equation", "tool-content-l1-71.json"],
  ["quadratic-equation", "tool-content-l1-72.json"],
  ["simultaneous-equations", "tool-content-l1-73.json"],
  ["polynomial-calculator", "tool-content-l1-74.json"],
  ["logarithm", "tool-content-l1-75.json"],
  ["matrix-operations", "tool-content-l1-76.json"],
  ["matrix-determinant", "tool-content-l1-77.json"],
  ["matrix-inverse", "tool-content-l3-78-80.json"],
  ["complex-number", "tool-content-l3-78-80.json"],
  ["sequence-calculator", "tool-content-l3-78-80.json"]
];
const LOCALES = ["en", "hi", "ar", "ur", "zh-CN", "ja", "ru"];
const RTL = new Set(["ar", "ur"]);
const SCRIPT = {
  hi: /[\u0900-\u097F]/,
  ar: /[\u0600-\u06FF]/,
  ur: /[\u0600-\u06FF]/,
  "zh-CN": /[\u4E00-\u9FFF]/,
  ja: /[\u3040-\u30FF\u4E00-\u9FFF]/,
  ru: /[\u0400-\u04FF]/
};
const normalize = value => String(value ?? "").replace(/\s+/g, " ").trim();
const keys = list => (list || []).map(item => item.key);
const tokens = value => Array.from(JSON.stringify(value).matchAll(/\{[A-Za-z][A-Za-z0-9_]*\}/g), match => match[0]).sort();

function assertLocaleRecord(source, record, id, locale) {
  const fields = record?.fields;
  assert.ok(fields, id + " / " + locale + " fields exist");
  assert.equal(record.status, "draft", id + " / " + locale + " remains draft");
  assert.equal(record.translationCoverage, "full-field-draft-native-review-required");
  assert.ok(fields.metadata?.title?.trim() && fields.metadata?.description?.trim(), "metadata complete");
  assert.deepEqual(keys(fields.inputs), keys(source.inputs), "input stable keys");
  assert.ok(fields.inputs.every(item => item.label?.trim() && item.helpText?.trim() && item.validationMessage?.trim()), "input labels/help/validation complete");
  assert.deepEqual(keys(fields.results?.metrics), keys(source.results.metrics), "metric keys");
  assert.deepEqual(keys(fields.results?.breakdown), keys(source.results.breakdown), "breakdown keys");
  assert.ok(fields.results.heading?.trim() && fields.results.summary?.trim(), "result labels");
  assert.deepEqual(keys(fields.results.chart?.series), keys(source.results.chart?.series), "chart series keys");
  assert.deepEqual(keys(fields.errors), keys(source.errors), "error keys");
  assert.ok(fields.errors.every(item => item.message?.trim() && item.recoveryHint?.trim()), "error messages and recovery hints");
  assert.equal(fields.explanations.steps.length, source.explanations.steps.length, "formula step count");
  for (const group of ["steps", "assumptions", "notes", "disclaimers", "limitations"]) {
    assert.ok(Array.isArray(fields.explanations[group]) && fields.explanations[group].length === source.explanations[group].length, "explanation group: " + group);
    assert.ok(fields.explanations[group].every(value => typeof value === "string" && value.trim()), "explanation text: " + group);
  }
  assert.deepEqual(keys(fields.faqs), keys(source.faqs), "FAQ keys");
  assert.deepEqual(keys(fields.seo?.faq), keys(source.seo?.faq), "SEO FAQ keys");
  assert.ok(fields.faqs.every(item => item.question?.trim() && item.answer?.trim()), "FAQ content");
  assert.deepEqual(keys(fields.guide?.steps), keys(source.guide.steps), "guide step keys");
  assert.deepEqual(keys(fields.guide?.sections), keys(source.guide.sections), "guide section keys");
  assert.ok(fields.guide.title?.trim() && fields.guide.introduction?.trim(), "guide heading/content");
  assert.ok(fields.guide.steps.every(item => item.title?.trim() && item.body?.trim()), "guide steps complete");
  assert.ok(fields.guide.sections.every(item => item.heading?.trim() && item.body?.trim()), "guide sections complete");
  assert.deepEqual(keys(fields.accessibility?.controlLabels), keys(source.inputs), "accessibility control keys");
  assert.ok(fields.accessibility.pageLabel?.trim() && fields.accessibility.formLabel?.trim() && fields.accessibility.resultAnnouncement?.trim() && fields.accessibility.chartLabel?.trim(), "accessibility labels");
  assert.ok(fields.seo?.title?.trim() && fields.seo?.metaDescription?.trim() && fields.seo?.h1?.trim() && fields.seo?.introduction?.trim(), "SEO fields");
  assert.equal(record.sourceIntegrity?.formula, source.explanations.formula, "exact formula preserved");
  assert.deepEqual(record.sourceIntegrity?.numericConstraints, source.numericConstraints, "numeric constraints preserved");
  for (let i = 0; i < source.inputs.length; i++) {
    assert.deepEqual(keys(fields.inputs[i].options), keys(source.inputs[i].options), "enum option keys: " + source.inputs[i].key);
    for (const prop of ["type", "min", "max", "step"]) {
      assert.equal(fields.inputs[i][prop] ?? null, source.inputs[i][prop] ?? null, "numeric/input contract: " + source.inputs[i].key + "." + prop);
    }
  }
  assert.deepEqual(tokens(fields.errors), tokens(source.errors), "error placeholders preserved");
  const strings = [
    fields.metadata.title, fields.metadata.description, ...fields.inputs.map(item => item.label),
    fields.results.heading, fields.results.summary, ...fields.results.metrics.map(item => item.label),
    ...fields.results.breakdown.map(item => item.label), fields.explanations.formulaTitle,
    ...fields.explanations.steps, ...fields.explanations.assumptions, ...fields.explanations.notes,
    ...fields.explanations.disclaimers, ...fields.explanations.limitations,
    ...fields.errors.flatMap(item => [item.message, item.recoveryHint]),
    ...fields.faqs.flatMap(item => [item.question, item.answer]), fields.guide.title,
    fields.guide.introduction, ...fields.guide.steps.flatMap(item => [item.title, item.body]),
    ...fields.guide.sections.flatMap(item => [item.heading, item.body]),
    fields.seo.title, fields.seo.metaDescription, fields.seo.h1, fields.seo.introduction,
    fields.accessibility.pageLabel, fields.accessibility.formLabel,
    fields.accessibility.resultAnnouncement, fields.accessibility.chartLabel,
    ...fields.accessibility.controlLabels.map(item => item.label)
  ].filter(value => typeof value === "string" && value.trim());
  assert.ok(SCRIPT[locale].test(strings.join(" ")), id + " / " + locale + " target script present");
}

function numericTokens(value, locale) {
  const formatLocale = locale === "ar" ? "ar-u-nu-arab" : locale === "ur" ? "ur-u-nu-arabext" : locale;
  const formatter = new Intl.NumberFormat(formatLocale, { useGrouping: false });
  const digitMap = new Map(Array.from({ length: 10 }, (_, n) => [formatter.format(n), String(n)]));
  const parts = new Intl.NumberFormat(formatLocale).formatToParts(12345.6);
  const group = parts.find(part => part.type === "group")?.value;
  const decimal = parts.find(part => part.type === "decimal")?.value;
  let normalized = Array.from(String(value ?? "")).map(char => digitMap.get(char) ?? char).join("");
  if (group) normalized = normalized.split(group).join("");
  if (decimal && decimal !== ".") normalized = normalized.split(decimal).join(".");
  return Array.from(normalized.matchAll(/[-+]?\d+(?:\.\d+)?/g), match => Number(match[0]));
}

async function renderedSnapshot(page, locale) {
  return page.evaluate(locale => {
    const values = [
      document.querySelector(".result .value")?.textContent || "",
      ...Array.from(document.querySelectorAll("#metrics .metric strong"), node => node.textContent || "")
    ];
    return {
      inputs: Array.from(document.querySelectorAll("#form [name]"), node => [node.name, node.value]),
      numeric: values.map(value => {
        const formatLocale = locale === "ar" ? "ar-u-nu-arab" : locale === "ur" ? "ur-u-nu-arabext" : locale;
        const formatter = new Intl.NumberFormat(formatLocale, { useGrouping: false });
        const digits = Array.from({ length: 10 }, (_, n) => formatter.format(n));
        let normalized = Array.from(String(value)).map(char => {
          const index = digits.indexOf(char);
          return index < 0 ? char : String(index);
        }).join("");
        const parts = new Intl.NumberFormat(formatLocale).formatToParts(12345.6);
        const group = parts.find(part => part.type === "group")?.value;
        const decimal = parts.find(part => part.type === "decimal")?.value;
        if (group) normalized = normalized.split(group).join("");
        if (decimal && decimal !== ".") normalized = normalized.split(decimal).join(".");
        return Array.from(normalized.matchAll(/[-+]?\d+(?:\.\d+)?/g), match => Number(match[0]));
      })
    };
  }, locale);
}

test("Localization L3 #71-80: seven-locale desktop/mobile rendering, RTL/LTR, accessibility and calculation invariance", async t => {
  const sourceContent = JSON.parse(await readFile(join(process.cwd(), "translations/tool-content.json"), "utf8"));
  assert.equal(sourceContent.tools.length, 220, "source catalogue inventory");
  const sourceById = new Map(sourceContent.tools.map(tool => [tool.id, tool]));
  const draftFiles = new Map();
  for (const [, file] of TARGETS) {
    if (!draftFiles.has(file)) draftFiles.set(file, JSON.parse(await readFile(join(process.cwd(), "translations/drafts", file), "utf8")));
  }
  const records = new Map();
  for (const file of new Set(TARGETS.map(([, file]) => file))) {
    for (const record of draftFiles.get(file).records) {
      const key = record.toolId + "|" + record.locale;
      assert.ok(!records.has(key), "no duplicate draft slot: " + key);
      records.set(key, record);
    }
  }
  for (const [id] of TARGETS) {
    const tool = sourceById.get(id);
    assert.ok(tool, "English source exists: " + id);
    for (const locale of LOCALES.slice(1)) {
      const record = records.get(id + "|" + locale);
      assertLocaleRecord(tool.source, record, id, locale);
      tool.locales ||= {};
      tool.locales[locale] = { ...record, status: "approved" };
    }
  }
  assert.equal(TARGETS.length * 6, TARGETS.reduce((n, [id]) => n + LOCALES.slice(1).filter(locale => records.has(id + "|" + locale)).length, 0), "all 60 draft slots loaded");

  const approved = {};
  for (const tool of sourceContent.tools) {
    const list = Object.entries(tool.locales || {}).filter(([, record]) => ["approved", "published"].includes(record.status)).map(([locale]) => locale).sort();
    if (list.length) approved[tool.id] = list;
  }
  const server = createServer(async (req, res) => {
    const path = decodeURIComponent(req.url.split("?")[0]).replace(/^\/+/, "") || "index.html";
    if (path === "translations/tool-content.json") {
      res.writeHead(200, { "content-type": "application/json; charset=utf-8" });
      res.end(JSON.stringify(sourceContent));
      return;
    }
    if (path === "translations/tool-content-status.json") {
      res.writeHead(200, { "content-type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ schemaVersion: 1, approved }));
      return;
    }
    if (path === "__axe.js") {
      res.writeHead(200, { "content-type": "text/javascript; charset=utf-8" });
      res.end(axe.source);
      return;
    }
    try {
      const data = await readFile(join(process.cwd(), path));
      const type = path.endsWith(".css") ? "text/css" : path.endsWith(".js") ? "text/javascript" : path.endsWith(".json") ? "application/json" : "text/html";
      res.writeHead(200, { "content-type": type });
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end("not found");
    }
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const base = "http://127.0.0.1:" + server.address().port;
  const browser = await chromium.launch({ headless: true });
  try {
    for (const [id] of TARGETS) {
      await t.test(id + " renders all seven locales on desktop and mobile", async () => {
        const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
        try {
          await page.goto(base + "/?tool=" + id);
          await page.locator("#app .heading h2").waitFor({ state: "visible" });
          await page.locator("#form").waitFor({ state: "visible" });
          await page.locator("#form").evaluate(form => form.requestSubmit());
          await page.waitForFunction(() => {
            const value = document.querySelector(".result .value")?.textContent?.trim();
            return value && value !== "—";
          });
          const english = await renderedSnapshot(page, "en");
          const englishTitle = await page.locator("#app .heading h2").innerText();
          assert.ok(english.numeric.some(values => values.length), id + " English calculation baseline");
          for (const locale of LOCALES) {
            const fields = locale === "en" ? null : records.get(id + "|" + locale).fields;
            if (locale !== "en") {
              await page.evaluate(locale => window.FinPulseGlobalContext.setLocale(locale), locale);
              await page.waitForFunction(locale => document.documentElement.lang === locale, locale);
              await page.waitForFunction(() => window.FinPulseToolRuntime?.loaded === true);
              assert.equal(normalize(await page.locator("#app .heading h2").innerText()), normalize(fields.metadata.title), id + " / " + locale + " title");
              assert.equal(normalize(await page.locator("#app .heading p").innerText()), normalize(fields.metadata.description), id + " / " + locale + " description");
              assert.equal(await page.locator("#app").getAttribute("aria-label"), fields.accessibility.pageLabel, id + " / " + locale + " page label");
              assert.equal(await page.locator("#form").getAttribute("aria-label"), fields.accessibility.formLabel, id + " / " + locale + " form label");
              assert.equal(await page.locator(".result").getAttribute("aria-label"), fields.accessibility.resultAnnouncement, id + " / " + locale + " result label");
              assert.equal(normalize(await page.locator(".result .label").innerText()), normalize(fields.results.summary), id + " / " + locale + " result summary");
              assert.equal(normalize(await page.locator("#formula-panel h3").innerText()), normalize(fields.explanations.formulaTitle), id + " / " + locale + " formula heading");
              const formulaText = await page.locator("#formula-panel p").first().innerText();
              assert.ok(normalize(formulaText).includes(normalize(fields.explanations.formulaDescription)), id + " / " + locale + " exact formula text");
              const actualSteps = await page.locator("#formula-panel ol li").allInnerTexts();
              assert.deepEqual(actualSteps.map(normalize), fields.explanations.steps.map(normalize), id + " / " + locale + " explanation steps");
              const actualLabels = await page.locator("#form label[for^='f-']").evaluateAll(nodes => nodes.map(node => [node.htmlFor, node.textContent.trim()]));
              for (const input of fields.inputs) {
                const found = actualLabels.find(([forId]) => forId === "f-" + input.key);
                assert.equal(normalize(found?.[1]), normalize(input.label), id + " / " + locale + " input label " + input.key);
              }
              for (const input of fields.inputs.filter(item => Array.isArray(item.options) && item.options.length)) {
                const actualOptions = await page.locator("#f-" + input.key + " option").evaluateAll(nodes => nodes.map(node => [node.value, node.textContent.trim()]));
                assert.deepEqual(actualOptions.map(([value, label]) => [value, normalize(label)]), input.options.map(option => [option.key, normalize(option.label)]), id + " / " + locale + " translated option labels " + input.key);
              }
              assert.equal(await page.locator("html").getAttribute("dir"), RTL.has(locale) ? "rtl" : "ltr", id + " / " + locale + " document direction");
              assert.equal(await page.locator("#form").evaluate(node => getComputedStyle(node).direction), RTL.has(locale) ? "rtl" : "ltr", id + " / " + locale + " form direction");
              const actualMetrics = await page.locator("#metrics .metric span").allInnerTexts();
              assert.deepEqual(actualMetrics.map(normalize), fields.results.metrics.slice(0, actualMetrics.length).map(item => normalize(item.label)), id + " / " + locale + " result metric labels");
              const actualFaq = await page.locator(".seo-content details").evaluateAll(nodes => nodes.map(node => [node.querySelector("summary")?.textContent || "", node.querySelector("p")?.textContent || ""]));
              assert.deepEqual(actualFaq.map(pair => pair.map(normalize)), fields.seo.faq.map(item => [normalize(item.question), normalize(item.answer)]), id + " / " + locale + " FAQ");
              assert.equal(await page.title(), fields.seo.title, id + " / " + locale + " SEO title");
              assert.equal(await page.locator('meta[name="description"]').getAttribute("content"), fields.seo.metaDescription, id + " / " + locale + " SEO description");
              const after = await renderedSnapshot(page, locale);
              assert.deepEqual(after.inputs, english.inputs, id + " / " + locale + " input values unchanged");
              assert.deepEqual(after.numeric, english.numeric.map(values => values.map(number => number)), id + " / " + locale + " numeric calculation unchanged");
              await page.addScriptTag({ url: base + "/__axe.js" });
              const violations = await page.evaluate(async () => {
                const result = await window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] } });
                return result.violations.map(item => ({ id: item.id, impact: item.impact, nodes: item.nodes.map(node => node.target.join(" ")) }));
              });
              assert.deepEqual(violations, [], id + " / " + locale + " axe WCAG 2.1 A/AA");
            } else {
              assert.equal(normalize(await page.locator("#app .heading h2").innerText()), normalize(englishTitle), id + " English title stable");
            }
            for (const viewport of [{ width: 1365, height: 900 }, { width: 390, height: 844 }]) {
              await page.setViewportSize(viewport);
              const layout = await page.evaluate(() => ({
                width: document.querySelector(".tool-page-layout")?.clientWidth || 0,
                scrollWidth: document.querySelector(".tool-page-layout")?.scrollWidth || 0,
                formWidth: document.querySelector("#form")?.clientWidth || 0,
                direction: getComputedStyle(document.querySelector("#form")).direction
              }));
              assert.ok(layout.width > 0 && layout.formWidth > 0, id + " / " + locale + " visible layout");
              assert.ok(layout.scrollWidth <= layout.width + 2, id + " / " + locale + " no tool-layout horizontal overflow");
              assert.equal(layout.direction, RTL.has(locale) ? "rtl" : "ltr", id + " / " + locale + " viewport direction");
            }
          }
          await page.close();
        } finally {
          if (!page.isClosed()) await page.close();
        }
      });
    }
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});
