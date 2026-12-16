"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const script = path.resolve(__dirname, "../scripts/configure-site-origin.cjs");
test("site origin updates canonical/social/internal absolute links across all public pages", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "finpulse-origin-"));
  try {
    const old = "https://apex-global-labs.github.io/FinPulse-Hub/";
    for (const file of ["index.html", "about.html", "contact.html", "privacy.html", "terms.html"]) {
      fs.writeFileSync(path.join(dir, file), '<link rel="canonical" href="' + old + '"><meta property="og:url" content="' + old + '"><a href="' + old + '">Home</a>');
    }
    fs.writeFileSync(path.join(dir, "robots.txt"), "User-agent: *\nAllow: /\nSitemap: " + old + "sitemap.xml\n");
    const custom = "https://www.finpulsehub.net/";
    const run = spawnSync(process.execPath, [script, dir], { encoding: "utf8", env: { ...process.env, SITE_URL: custom } });
    assert.equal(run.status, 0, run.stderr);
    for (const file of ["index.html", "about.html", "contact.html", "privacy.html", "terms.html"]) {
      const html = fs.readFileSync(path.join(dir, file), "utf8");
      assert.ok(html.includes('rel="canonical" href="' + custom + '"'));
      assert.ok(html.includes('property="og:url" content="' + custom + '"'));
      assert.ok(!html.includes(old));
    }
    assert.ok(fs.readFileSync(path.join(dir, "robots.txt"), "utf8").includes("Sitemap: " + custom + "sitemap.xml"));
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
test("site origin rejects non-HTTPS origins", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "finpulse-origin-invalid-"));
  try {
    for (const file of ["index.html", "about.html", "contact.html", "privacy.html", "terms.html"]) fs.writeFileSync(path.join(dir, file), "<html></html>");
    fs.writeFileSync(path.join(dir, "robots.txt"), "User-agent: *\nAllow: /\n");
    const run = spawnSync(process.execPath, [script, dir], { encoding: "utf8", env: { ...process.env, SITE_URL: "http://www.finpulsehub.net/" } });
    assert.notEqual(run.status, 0);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
