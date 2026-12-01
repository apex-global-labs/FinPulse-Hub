"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const draft = JSON.parse(fs.readFileSync(path.join(ROOT, "translations/drafts/tool-content-l4-81-90.json"), "utf8"));
const registry = JSON.parse(fs.readFileSync(path.join(ROOT, "translations/sources/tool-content-l4-81-90.json"), "utf8"));
const schema = JSON.parse(fs.readFileSync(path.join(ROOT, "translations/content-schema.json"), "utf8"));
const LOCALES = ["hi", "ar", "ur", "zh-CN", "ja", "ru"];
const GROUPS = ["metadata", "inputs", "actions", "results", "explanations", "errors", "faqs", "guide", "seo", "accessibility"];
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
const keys = list => (list || []).map(item => item.key);
const tokens = value => Array.from(JSON.stringify(value ?? "").matchAll(/\{[A-Za-z][A-Za-z0-9_]*\}/g), match => match[0]).sort();
const noBlanks = value => {
  if (typeof value === "string") return Boolean(value.trim());
  if (Array.isArray(value)) return value.every(noBlanks);
  if (value && typeof value === "object") return Object.values(value).every(noBlanks);
  return true;
};
const same = (a, b, message) => assert.deepEqual(a, b, message);

test("L4 registry has exactly ten source records and 60 unique six-locale Draft slots", () => {
  assert.equal(registry.records.length, 10);
  assert.deepEqual(schema.supportedLocales, ["en", ...LOCALES]);
  assert.deepEqual(Object.keys(schema.fieldGroups).sort(), ["accessibility","actions","errors","explanations","faq","guide","inputs","metadata","results","seo"]);
  assert.equal(draft.records.length, 60);
  const slots = draft.records.map(record => record.toolId + "|" + record.locale);
  assert.equal(new Set(slots).size, 60, "duplicate tool/locale slot");
  assert.deepEqual(new Set(draft.records.map(record => record.toolId)), new Set(registry.records.map(record => record.id)));
  for (const locale of LOCALES) assert.equal(draft.records.filter(record => record.locale === locale).length, 10, locale + " record count");
  assert.equal(draft.completion.expectedRecords, 60);
  assert.equal(draft.completion.completedRecords, 60);
  assert.equal(draft.completion.remainingRecords, 0);
  assert.equal(draft.completion.percentage, 100);
});

for (const sourceRecord of registry.records) {
  const source = sourceRecord.source;
  for (const locale of LOCALES) {
    const record = draft.records.find(item => item.toolId === sourceRecord.id && item.locale === locale);
    test(sourceRecord.id + " / " + locale + " / complete source-integrity Draft contract", () => {
      assert.ok(record, "locale record exists");
      assert.equal(record.status, "draft");
      assert.equal(record.translationCoverage, "full-field-draft-native-review-required");
      const fields = record.fields;
      same(Object.keys(fields).sort(), GROUPS.slice().sort(), "ten schema field groups");
      for (const key of ["title", "description", "category", "subcategory"]) assert.ok(fields.metadata[key]?.trim(), "metadata." + key);
      same(keys(fields.inputs), keys(source.inputs), "stable input keys");
      for (let i = 0; i < source.inputs.length; i++) {
        const src = source.inputs[i], translated = fields.inputs[i];
        for (const key of ["label", "helpText", "placeholder", "validationMessage"]) assert.ok(translated[key]?.trim(), src.key + "." + key);
        for (const key of Object.keys(src).filter(key => !["key","label","helpText","placeholder","validationMessage","options"].includes(key))) {
          assert.deepEqual(translated[key], src[key], "input contract " + src.key + "." + key);
        }
        same(keys(translated.options), keys(src.options), "option keys " + src.key);
        for (let j = 0; j < (src.options || []).length; j++) {
          for (const [key, value] of Object.entries(src.options[j]).filter(([key]) => key !== "label")) {
            assert.deepEqual(translated.options[j][key], value, "option contract " + src.key + "." + key);
          }
          assert.ok(translated.options[j].label?.trim(), "option label " + src.key);
        }
      }
      for (const key of ["calculate","recalculate","clear","reset","copy","download","print"]) assert.ok(fields.actions[key]?.trim(), "action " + key);
      assert.ok(fields.results.heading?.trim() && fields.results.summary?.trim(), "result heading and summary");
      same(keys(fields.results.metrics), keys(source.results.metrics), "metric keys");
      same(keys(fields.results.breakdown), keys(source.results.breakdown), "breakdown keys");
      assert.ok(fields.results.metrics.every(item => item.label?.trim()), "metric labels");
      assert.ok(fields.results.breakdown.every(item => item.label?.trim()), "breakdown labels");
      assert.equal(Boolean(fields.results.chart), Boolean(source.results.chart), "chart presence");
      if (source.results.chart) {
        assert.ok(fields.results.chart.title?.trim(), "chart title");
        same(keys(fields.results.chart.series), keys(source.results.chart.series), "chart series keys");
        assert.ok(fields.results.chart.series.every(item => item.label?.trim()), "chart series labels");
      }
      assert.ok(fields.explanations.formulaTitle?.trim(), "formula title");
      assert.ok(fields.explanations.formulaDescription?.trim(), "localized formula explanation");
      assert.equal(record.sourceIntegrity.formula, source.explanations.formula, "exact source formula retained in integrity metadata");
      assert.deepEqual(record.sourceIntegrity.numericConstraints, source.numericConstraints, "exact source numeric constraints retained");
      for (const group of ["steps","assumptions","notes","disclaimers","limitations"]) {
        assert.equal(fields.explanations[group].length, source.explanations[group].length, "explanation count " + group);
        assert.ok(fields.explanations[group].every(value => typeof value === "string" && value.trim()), "explanation text " + group);
      }
      same(keys(fields.errors), keys(source.errors), "error keys");
      assert.ok(fields.errors.every(item => item.message?.trim() && item.recoveryHint?.trim()), "error messages and recovery hints");
      same(tokens(fields.errors), tokens(source.errors), "error placeholders");
      same(keys(fields.faqs), keys(source.faqs), "FAQ keys");
      assert.ok(fields.faqs.every(item => item.question?.trim() && item.answer?.trim()), "FAQ text");
      assert.ok(fields.guide.title?.trim() && fields.guide.introduction?.trim(), "guide title and introduction");
      same(keys(fields.guide.steps), keys(source.guide.steps), "guide step keys");
      same(keys(fields.guide.sections), keys(source.guide.sections), "guide section keys");
      assert.ok(fields.guide.steps.every(item => item.title?.trim() && item.body?.trim()), "guide steps");
      assert.ok(fields.guide.sections.every(item => item.heading?.trim() && item.body?.trim()), "guide sections");
      for (const key of ["title","metaDescription","h1","introduction"]) assert.ok(fields.seo[key]?.trim(), "SEO " + key);
      same(keys(fields.seo.faq), keys(source.seo.faq), "SEO FAQ keys");
      assert.ok(fields.seo.faq.every(item => item.question?.trim() && item.answer?.trim()), "SEO FAQ text");
      for (const key of ["pageLabel","formLabel","resultAnnouncement","chartLabel"]) assert.ok(fields.accessibility[key]?.trim(), "accessibility " + key);
      same(keys(fields.accessibility.controlLabels), keys(source.inputs), "accessibility stable control keys");
      assert.ok(fields.accessibility.controlLabels.every(item => item.label?.trim()), "accessibility control labels");
      assert.equal(record.sourceIntegrity.formula, source.explanations.formula, "source-integrity formula");
      assert.deepEqual(record.sourceIntegrity.numericConstraints, source.numericConstraints, "source-integrity numeric constraints");
      same(record.sourceIntegrity.stableInputKeys, keys(source.inputs), "source-integrity input keys");
      same(record.sourceIntegrity.metricKeys, keys(source.results.metrics), "source-integrity metric keys");
      same(record.sourceIntegrity.breakdownKeys, keys(source.results.breakdown), "source-integrity breakdown keys");
      same(record.sourceIntegrity.errorKeys, keys(source.errors), "source-integrity error keys");
      same(record.sourceIntegrity.faqKeys, keys(source.faqs), "source-integrity FAQ keys");
      same(record.sourceIntegrity.guideStepKeys, keys(source.guide.steps), "source-integrity guide step keys");
      same(record.sourceIntegrity.guideSectionKeys, keys(source.guide.sections), "source-integrity guide section keys");
      const allText = JSON.stringify(fields);
      assert.ok(SCRIPT[locale].test(allText), "expected locale script present");
      assert.equal(FOREIGN[locale].test(allText), false, "foreign locale script contamination");
      assert.equal(noBlanks(fields), true, "no blank strings or empty arrays");
    });
  }
}
