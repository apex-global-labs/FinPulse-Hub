"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");

const ids = [
  "business-roi", "cash-flow", "rental-yield", "emergency-fund", "net-worth",
  "basic-arithmetic", "fraction", "mixed-number", "decimal-fraction", "ratio",
  "proportion", "average", "percentage-change", "percent-error", "rounding",
  "significant-figures", "scientific-notation", "exponent", "square-root", "cube-root",
  "nth-root", "factorial", "gcd", "lcm", "prime-checker", "prime-factorization",
  "modulo", "pythagorean", "circle", "triangle-area", "linear-equation",
  "quadratic-equation", "simultaneous-equations", "polynomial-calculator", "logarithm",
  "matrix-operations", "matrix-determinant", "matrix-inverse", "complex-number",
  "sequence-calculator"
];

test("SEO editorial Cycle 1 covers all 40 stable IDs in Batches 3 and 4", () => {
  const app = fs.readFileSync("app.js", "utf8");
  const match = app.match(/const FINANCE_SEO_CONTENT=(\{[\s\S]*?\n\});\nfunction buildToolMetadata/);
  assert.ok(match, "existing SEO content map must be present");
  const content = Function("return (" + match[1] + ")")();

  assert.equal(ids.length, 40);
  assert.equal(new Set(ids).size, 40, "stable IDs must not be duplicated");
  for (const id of ids) {
    const item = content[id];
    assert.ok(item, id + " must have a tool-specific SEO record");
    for (const key of ["title", "description", "intro", "formula", "example", "assumptions", "exclusions", "faqs"]) {
      assert.ok(item[key], id + " is missing " + key);
    }
    assert.ok(item.title.startsWith("Free ") && item.title.endsWith("| FinPulse Hub"), id + " title must identify the tool and site");
    assert.ok(item.description.length >= 80 && item.description.length <= 160, id + " meta description must be 80–160 characters");
    assert.ok(item.intro.length >= 40, id + " introduction must explain the task");
    assert.ok(item.formula.length >= 20, id + " formula/method must be substantive");
    assert.ok(item.example.length >= 30, id + " worked example must be present");
    assert.ok(item.assumptions.length >= 30, id + " assumptions must be disclosed");
    assert.ok(item.exclusions.length >= 30, id + " exclusions must be disclosed");
    assert.equal(item.faqs.length, 4, id + " must have four FAQs");
    const questions = item.faqs.map(faq => faq[0].trim().toLowerCase());
    assert.equal(new Set(questions).size, 4, id + " FAQ questions must be unique");
    assert.ok(item.faqs.every(faq => faq.length === 2 && faq[0].length > 12 && faq[1].length > 20), id + " FAQ answers must be useful");
  }
});
