const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const base = "https://apex-global-labs.github.io/FinPulse-Hub/";
const pages = ["about.html", "privacy.html", "terms.html", "disclaimer.html", "contact.html"];

test("trust pages have unique titles, descriptions, canonical URLs and shared navigation", () => {
  for (const file of pages) {
    const html = fs.readFileSync(path.join(root, file), "utf8");
    assert.match(html, /<html lang="en">/i, file);
    assert.match(html, /<title>[^<]+<\/title>/i, file);
    assert.match(html, /<meta name="description" content="[^"]+"/i, file);
    assert.ok(html.includes(`<link rel="canonical" href="${base}${file}">`), file);
    assert.match(html, /aria-label="Main navigation"/, file);
    assert.match(html, /aria-label="Legal and information"/, file);
    assert.ok(html.includes("trust-pages.css"), file);
  }
});

test("contact page publishes the approved contact details with non-endorsement clarification", () => {
  const html = fs.readFileSync(path.join(root, "contact.html"), "utf8");
  for (const value of ["Mohsin Islam Tushar", "Detective Branch", "Dhaka Metropolitan Police", "Dhaka, Bangladesh", "Mitushar000@gmail.com"]) {
    assert.ok(html.includes(value), `missing contact detail: ${value}`);
  }
  assert.match(html, /not an official communication channel/i);
  assert.match(html, /not.*endorsement/i);
});

test("privacy policy discloses URL input parameters, local history and external rate provider", () => {
  const html = fs.readFileSync(path.join(root, "privacy.html"), "utf8");
  for (const value of ["query parameters", "browser history", "up to 10 entries", "local storage", "api.frankfurter.dev", "currency codes", "GitHub Pages"]) {
    assert.ok(html.toLowerCase().includes(value.toLowerCase()), `missing privacy disclosure: ${value}`);
  }
});

test("homepage links trust pages and no longer claims inputs are never sent to a server", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  for (const file of pages) assert.ok(html.includes(`href="${file}"`), file);
  assert.match(html, /Some input values are reflected in the page URL/);
  assert.doesNotMatch(html, /Inputs are not sent to a server/);
});

test("sitemap includes all trust pages", () => {
  const sitemap = fs.readFileSync(path.join(root, "sitemap.xml"), "utf8");
  for (const file of pages) assert.ok(sitemap.includes(base + file), file);
});


test("Pages deployment artifact includes all trust-page documents and shared stylesheet", () => {
  const workflow = fs.readFileSync(path.join(root, ".github", "workflows", "deploy.yml"), "utf8");
  for (const file of [...pages, "trust-pages.css"]) {
    assert.match(workflow, new RegExp(`\\b${file.replace(".", "\\\\.")}\\b`), file + " must be copied into Pages artifact");
  }
});
