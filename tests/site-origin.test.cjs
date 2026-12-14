"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const script = path.resolve(__dirname, "../scripts/configure-site-origin.cjs");
const legacy = "https://apex-global-labs.github.io/FinPulse-Hub/";
test("site-origin configuration updates homepage metadata and robots while preserving legacy tool query paths", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "finpulse-origin-"));
  try {
    fs.writeFileSync(path.join(dir, "index.html"), '<link rel="canonical" href="' + legacy + '"><meta property="og:url" content="' + legacy + '"><script type="application/ld+json">{"url":"' + legacy + '"}</script><a href="' + legacy + '?tool=loan">Loan</a>');
    fs.writeFileSync(path.join(dir, "robots.txt"), "User-agent: *\nAllow: /\nSitemap: " + legacy + "sitemap.xml\n");
    const custom = "https://finpulsehub.net/";
    const run = spawnSync(process.execPath, [script, dir], { encoding: "utf8", env: { ...process.env, SITE_URL: custom } });
    assert.equal(run.status, 0, run.stderr);
    const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
    assert.ok(html.includes('rel="canonical" href="' + custom + '"'));
    assert.ok(html.includes('property="og:url" content="' + custom + '"'));
    assert.ok(html.includes('href="' + custom + '?tool=loan"'));
    assert.ok(!html.includes(legacy));
    assert.ok(fs.readFileSync(path.join(dir, "robots.txt"), "utf8").includes("Sitemap: " + custom + "sitemap.xml"));
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
test("site-origin configuration rejects non-HTTPS origins", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "finpulse-origin-invalid-"));
  try {
    fs.writeFileSync(path.join(dir, "index.html"), "<html></html>");
    fs.writeFileSync(path.join(dir, "robots.txt"), "User-agent: *\nAllow: /\n");
    const run = spawnSync(process.execPath, [script, dir], { encoding: "utf8", env: { ...process.env, SITE_URL: "http://finpulsehub.net/" } });
    assert.notEqual(run.status, 0);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
