"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const count = (value, token) => value.split(token).length - 1;

test("homepage uses valid inert route manifest and a single primary heading", () => {
  const html = read("index.html");
  const match = html.match(/<script type="application\/json" id="route-scripts">([\s\S]*?)<\/script>/);
  assert.ok(match, "route-scripts JSON manifest must exist");
  const sources = JSON.parse(match[1]);
  assert.ok(sources.length >= 15, "expected the calculator runtime bundle list");
  assert.ok(sources.every(src => typeof src === "string" && src.endsWith(".js")));
  assert.equal(count(html, "application/finpulse-route"), 0, "custom script MIME declarations are invalid HTML");
  assert.equal(count(html, "<h1"), 1, "homepage must contain exactly one H1");
  assert.ok(html.includes('<div id="app" role="region" aria-label="Calculator workspace"'));
  assert.ok(!html.includes('<section id="app"'), "empty app wrapper must not be an unnamed section");
  assert.ok(html.includes('<div id="about" class="about"'), "about summary is a non-section wrapper");
  assert.ok(!html.includes("Reserved advertising space"), "empty reserved ad placeholder must be removed");
  assert.ok(!html.includes("Content-Security-Policy"), "CSP belongs in response headers, not the page meta");
});

test("information pages have one H1, valid heading progression and no stale CSP meta", () => {
  for (const file of ["about.html", "contact.html", "privacy.html", "terms.html"]) {
    const html = read(file);
    assert.equal(count(html, "<h1"), 1, file + " must have exactly one H1");
    assert.equal(count(html, "<h3"), 0, file + " must not skip from H1 to H3");
    assert.ok(!html.includes("Content-Security-Policy"), file + " must use edge response headers");
    assert.ok(!html.includes("apex-global-labs.github.io/FinPulse-Hub"), file + " contains a stale canonical origin");
  }
});

test("route loader feature-detects optional browser APIs", () => {
  const loader = read("route-class.js");
  assert.ok(loader.includes('getElementById("route-scripts")'));
  assert.ok(loader.includes('window.CSS.supports("content-visibility", "auto")'));
  assert.ok(loader.includes("query && supportsContentVisibility"));
  assert.ok(loader.includes('typeof window.requestIdleCallback === "function"'));
});
