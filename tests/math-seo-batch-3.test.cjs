"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const M = require("../math-core.js");
const A = require("../advanced-math-core.js");

const near = (actual, expected, tolerance = 1e-10) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, String(actual) + " != " + String(expected));

test("Math SEO Batch 3 worked examples match the calculation engines", async t => {
  await t.test("least common multiple", () => {
    assert.equal(M.lcm(12, 18), 36);
    assert.equal(M.lcm(-12, 18), 36);
    assert.equal(M.lcm(0, 18), 0);
    assert.throws(() => M.lcm(1.5, 3));
    assert.throws(() => M.lcm(Number.MAX_SAFE_INTEGER, 2));
  });

  await t.test("prime checker", () => {
    assert.equal(M.isPrime(97), true);
    assert.equal(M.isPrime(91), false);
    assert.equal(M.isPrime(2), true);
    assert.equal(M.isPrime(1), false);
    assert.equal(M.isPrime(-7), false);
    assert.throws(() => M.isPrime(1e12 + 1));
  });

  await t.test("prime factorization", () => {
    assert.deepEqual(M.primeFactors(360), [[2, 3], [3, 2], [5, 1]]);
    assert.deepEqual(M.primeFactors(97), [[97, 1]]);
    assert.throws(() => M.primeFactors(1));
    assert.throws(() => M.primeFactors(1e12 + 1));
  });

  await t.test("non-negative modulo convention", () => {
    assert.equal(M.modulo(29, 6), 5);
    assert.equal(M.modulo(-29, 6), 1);
    assert.equal(M.modulo(29, -6), 5);
    assert.equal(M.modulo(-29, -6), 1);
    assert.throws(() => M.modulo(29, 0));
  });

  await t.test("Pythagorean hypotenuse", () => {
    assert.equal(M.pythagorean(3, 4), 5);
    assert.equal(M.pythagorean(0, 5), 5);
    assert.throws(() => M.pythagorean(0, 0));
    assert.throws(() => M.pythagorean(-3, 4));
  });

  await t.test("circle measurements", () => {
    const result = M.circle(5);
    assert.equal(result.diameter, 10);
    near(result.circumference, 10 * Math.PI);
    near(result.area, 25 * Math.PI);
    assert.deepEqual(M.circle(0), { diameter: 0, circumference: 0, area: 0 });
    assert.throws(() => M.circle(-1));
    assert.throws(() => M.circle(1e308));
  });

  await t.test("triangle area", () => {
    assert.equal(M.triangleArea(10, 6), 30);
    assert.equal(M.triangleArea(0, 6), 0);
    assert.throws(() => M.triangleArea(-1, 6));
    assert.throws(() => M.triangleArea(1e308, 1e308));
  });

  await t.test("linear equation", () => {
    assert.equal(A.linear(2, -8).x, 4);
    assert.equal(A.linear(-3, 9).x, 3);
    assert.throws(() => A.linear(0, 0));
    assert.throws(() => A.linear(0, 1));
  });

  await t.test("simultaneous equations", () => {
    const result = A.simultaneous(2, 1, 5, 1, -1, 1);
    near(result.x, 2);
    near(result.y, 1);
    assert.throws(() => A.simultaneous(1, 2, 3, 2, 4, 6));
  });

  await t.test("polynomial value and derivative", () => {
    const result = A.polynomial(1, -2, 3, 4, 2);
    assert.equal(result.value, 10);
    assert.equal(result.derivative, 7);
    assert.throws(() => A.polynomial(0, 0, 0, 0, 2));
    assert.throws(() => A.polynomial(1e308, 0, 0, 0, 1e308));
  });
});

test("Math SEO Batch 3 content records are complete, unique and tool-specific", () => {
  const app = fs.readFileSync("app.js", "utf8");
  const match = app.match(/const FINANCE_SEO_CONTENT=(\{[\s\S]*?\n\});\nfunction buildToolMetadata/);
  assert.ok(match, "SEO content map can be located");
  const content = Function("return (" + match[1] + ")")();
  const expected = [
    "lcm", "prime-checker", "prime-factorization", "modulo", "pythagorean",
    "circle", "triangle-area", "linear-equation", "simultaneous-equations",
    "polynomial-calculator"
  ];
  assert.equal(expected.filter(id => content[id]).length, expected.length);
  for (const id of expected) {
    const item = content[id];
    for (const key of ["title", "description", "intro", "formula", "example", "assumptions", "exclusions", "faqs"]) {
      assert.ok(item[key], id + " missing " + key);
    }
    assert.ok(item.title.startsWith("Free "), id + " title should identify a free calculator");
    assert.ok(item.description.length >= 80 && item.description.length <= 160, id + " meta description length");
    assert.equal(item.faqs.length, 4, id + " should have four FAQs");
    const questions = item.faqs.map(faq => faq[0].trim().toLowerCase());
    assert.equal(new Set(questions).size, 4, id + " FAQ questions must be unique");
    assert.ok(item.faqs.every(faq => faq.length === 2 && faq[0].length > 12 && faq[1].length > 20), id + " FAQ answers must be useful");
  }
});
