"use strict";
const fs = require("node:fs/promises");
const path = require("node:path");
const crypto = require("node:crypto");

const root = path.resolve(process.argv[2] || path.join(__dirname, "..", "_site"));
const origin = "https://finpulse.invalid/";
const inside = (parent, child) => {
  const relative = path.relative(parent, child);
  return relative !== ".." && !relative.startsWith(".." + path.sep) && !path.isAbsolute(relative);
};
async function walk(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(target));
    else if (entry.isFile()) files.push(target);
  }
  return files;
}
async function digest(file) {
  const bytes = await fs.readFile(file);
  return crypto.createHash("sha256").update(bytes).digest("hex").slice(0, 12);
}
async function main() {
  const searchBundle = path.join(root, "home-directory-search.js");
  const routeLoader = path.join(root, "route-class.js");
  const searchHash = await digest(searchBundle);
  let loaderSource = await fs.readFile(routeLoader, "utf8");
  loaderSource = loaderSource.replace('"/home-directory-search.js"', '"/home-directory-search.js?v=' + searchHash + '"');
  await fs.writeFile(routeLoader, loaderSource);

  const htmlFiles = (await walk(root)).filter(file => file.endsWith(".html"));
  let rewrittenReferences = 0;
  const versioned = new Map();
  async function versionReference(raw, htmlFile, baseHref) {
    if (!raw || /^(?:data:|mailto:|tel:|javascript:|#)/i.test(raw)) return raw;
    const relativeHtml = path.relative(root, htmlFile).split(path.sep).join("/");
    const pageUrl = new URL(relativeHtml, origin);
    const baseUrl = baseHref ? new URL(baseHref, pageUrl) : pageUrl;
    let url;
    try { url = new URL(raw, baseUrl); } catch { return raw; }
    if (!["https://finpulse.invalid", "https://finpulsehub.net"].includes(url.origin)) return raw;
    if (!/\.(?:css|js)$/i.test(url.pathname)) return raw;
    const assetPath = path.resolve(root, "." + decodeURIComponent(url.pathname));
    if (!inside(root, assetPath)) return raw;
    let version = versioned.get(assetPath);
    if (!version) {
      try { version = await digest(assetPath); } catch { return raw; }
      versioned.set(assetPath, version);
    }
    url.searchParams.set("v", version);
    const suffix = url.pathname + url.search + url.hash;
    if (url.origin === "https://finpulse.invalid") {
      const basePath = baseUrl.pathname;
      const relative = path.posix.relative(path.posix.dirname(basePath), suffix.split("?")[0]);
      const prefix = relative.startsWith(".") ? "" : "./";
      return prefix + relative + (url.search ? "?" + url.searchParams.toString() : "") + url.hash;
    }
    return url.toString();
  }

  for (const file of htmlFiles) {
    let html = await fs.readFile(file, "utf8");
    const baseHref = (html.match(/<base\s+href=["']([^"']+)["']/i) || [])[1] || "";
    const manifestPattern = /(<script\b[^>]*\bid=["']route-scripts["'][^>]*>)([\s\S]*?)(<\/script>)/i;
    const manifestMatch = html.match(manifestPattern);
    if (manifestMatch) {
      const sources = JSON.parse(manifestMatch[2]);
      if (!Array.isArray(sources)) throw new Error("route-scripts must be a JSON array in " + file);
      const hashedSources = [];
      for (const src of sources) hashedSources.push(await versionReference(src, file, baseHref));
      html = html.replace(manifestPattern, manifestMatch[1] + JSON.stringify(hashedSources) + manifestMatch[3]);
    }
    const rewritten = [];
    const attrPattern = /\b(src|href)=(["'])([^"']+)\2/gi;
    let match;
    while ((match = attrPattern.exec(html))) {
      const value = await versionReference(match[3], file, baseHref);
      rewritten.push({ start: match.index, end: match.index + match[0].length, value: match[1] + "=" + match[2] + value + match[2] });
    }
    for (let i = rewritten.length - 1; i >= 0; i--) {
      const item = rewritten[i];
      html = html.slice(0, item.start) + item.value + html.slice(item.end);
      rewrittenReferences++;
    }
    await fs.writeFile(file, html);
  }
  console.log("VERSIONED_STATIC_ASSETS", JSON.stringify({ htmlFiles: htmlFiles.length, hashedAssets: versioned.size, rewrittenReferences }));
}
main().catch(error => { console.error(error); process.exitCode = 1; });
