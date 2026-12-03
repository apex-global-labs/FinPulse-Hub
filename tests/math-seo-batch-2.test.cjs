"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const M = require("../math-core.js");

test("Math SEO Batch 2 worked examples match the calculation engine", async t => {
  await t.test("basic arithmetic", () => {
    assert.equal(M.arithmetic(12, 4, "+"), 16);
    assert.equal(M.arithmetic(12, 4, "-"), 8);
    assert.equal(M.arithmetic(12, 4, "×"), 48);
    assert.equal(M.arithmetic(12, 4, "÷"), 3);
    assert.throws(() => M.arithmetic(1, 0, "÷"), /zero/i);
  });

  await t.test("mixed number", () => {
    assert.deepEqual(M.mixed(2, 1, 3), { numerator: 7, denominator: 3, value: 7 / 3 });
    assert.deepEqual(M.mixed(-2, 1, 3), { numerator: -7, denominator: 3, value: -7 / 3 });
    assert.throws(() => M.mixed(2, 3, 3), /numerator/i);
    assert.throws(() => M.mixed(2, 1, 0), /denominator/i);
  });

  await t.test("proportion", () => {
    assert.equal(M.proportion(2, 3, 8).value, 12);
    assert.throws(() => M.proportion(0, 3, 8), /A/i);
    assert.throws(() => M.proportion(2, 0, 8), /B/i);
    assert.throws(() => M.proportion(2, 3, -1), /C/i);
  });

  await t.test("absolute percent error", () => {
    assert.equal(M.percentError(48, 50), 4);
    assert.equal(M.percentError(52, 50), 4);
    assert.throws(() => M.percentError(48, 0), /zero/i);
  });

  await t.test("rounding modes and precision bounds", () => {
    assert.equal(M.roundTo(123.4567, 2, "nearest"), 123.46);
    assert.equal(M.roundTo(123.4567, 2, "up"), 123.46);
    assert.equal(M.roundTo(123.4567, 2, "down"), 123.45);
    assert.equal(M.roundTo(-1.231, 2, "up"), -1.23);
    assert.equal(M.roundTo(-1.231, 2, "down"), -1.24);
    assert.throws(() => M.roundTo(1.2, 13, "nearest"), /0 to 12/i);
  });

  await t.test("scientific notation", () => {
    assert.equal(M.scientific(1250000, 6), "1.25000e+6");
    assert.equal(M.scientific(-1250000, 6), "-1.25000e+6");
    assert.throws(() => M.scientific(10, 16), /1 to 15/i);
  });

  await t.test("exponent", () => {
    assert.equal(M.power(2, 10), 1024);
    assert.equal(M.power(2, -2), 0.25);
    assert.throws(() => M.power(-2, 0.5), /numeric range/i);
    assert.throws(() => M.power(0, -1), /numeric range/i);
  });

  await t.test("cube root and nth root", () => {
    assert.ok(Math.abs(M.nthRoot(-125, 3) + 5) < 1e-12);
    assert.equal(M.nthRoot(256, 4), 4);
    assert.equal(M.nthRoot(-16, 1), -16);
    assert.throws(() => M.nthRoot(-16, 2), /even root/i);
    assert.throws(() => M.nthRoot(16, 100), /1 to 99/i);
  });

  await t.test("greatest common divisor", () => {
    assert.equal(M.gcd(48, 18), 6);
    assert.equal(M.gcd(-48, 18), 6);
    assert.equal(M.gcd(0, 0), 0);
    assert.throws(() => M.gcd(1.5, 3), /safe whole number/i);
  });
});
