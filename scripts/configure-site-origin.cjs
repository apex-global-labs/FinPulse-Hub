"use strict";
const fs = require("node:fs");
const path = require("node:path");
const siteUrl = new URL((process.env.SITE_URL || "https://www.finpulsehub.net/").replace(/\/?$/, "/"));
if (siteUrl.protocol !== "https:" || siteUrl.search || siteUrl.hash) throw new Error("SITE_URL must be a clean HTTPS origin with a trailing slash");
const root = process.argv[2] || path.resolve(__dirname, "../_site");
const oldOrigins = [
  "https://apex-global-labs.github.io/FinPulse-Hub/",
  "https://finpulsehub.net/",
  "http://finpulsehub.net/",
  "https://www.finpulsehub.net/"
];
for (const file of ["index.html", "about.html", "contact.html", "privacy.html", "terms.html"]) {
  const filePath = path.join(root, file);
  let html = fs.readFileSync(filePath, "utf8");
  for (const oldOrigin of oldOrigins) html = html.split(oldOrigin).join(siteUrl.href);
  fs.writeFileSync(filePath, html);
}
const robotsPath = path.join(root, "robots.txt");
let robots = fs.readFileSync(robotsPath, "utf8");
robots = robots.replace(/^Sitemap:\s*.*$/m, "Sitemap: " + new URL("sitemap.xml", siteUrl).href);
if (!/^User-agent:\s*\*\s*\nAllow:\s*\/\s*$/m.test(robots)) throw new Error("robots.txt must keep public crawl access enabled");
fs.writeFileSync(robotsPath, robots);
console.log("SITE_ORIGIN_CONFIGURED", JSON.stringify({ siteUrl: siteUrl.href, pages: 5 }));
