"use strict";

const { chromium } = require("playwright");
const { createServer } = require("node:http");
const { readFile, mkdir, writeFile } = require("node:fs/promises");
const { join, extname } = require("node:path");

const routes = [
  { name: "homepage", path: "/" },
  { name: "calculator:savings", path: "/?tool=savings" }
];

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon"
};

async function main() {
  const server = createServer(async (req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
    const relative = pathname.replace(/^\/+/, "") || "index.html";
    try {
      const data = await readFile(join(process.cwd(), relative));
      res.writeHead(200, { "content-type": mime[extname(relative)] || "application/octet-stream" });
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end("not found");
    }
  });

  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const browser = await chromium.launch({ headless: true });
  const base = "http://127.0.0.1:" + server.address().port;
  const results = [];

  try {
    const page = await browser.newPage({
      viewport: { width: 375, height: 812 },
      isMobile: true,
      hasTouch: true,
      bypassCSP: true
    });

    for (const route of routes) {
      await page.goto(base + route.path, { waitUntil: "networkidle" });
      if (route.name === "homepage") {
        await page.locator("#tool-links a").first().waitFor();
      } else {
        await page.getByRole("heading", { name: "Savings Goal Calculator", exact: true }).waitFor();
      }

      const diagnostic = await page.evaluate(routeName => {
        const describe = el => {
          if (!el) return null;
          const rect = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          return {
            tag: el.tagName.toLowerCase(),
            id: el.id,
            className: typeof el.className === "string" ? el.className : "",
            position: style.position,
            left: style.left,
            right: style.right,
            top: style.top,
            bottom: style.bottom,
            width: style.width,
            minWidth: style.minWidth,
            maxWidth: style.maxWidth,
            overflowX: style.overflowX,
            transform: style.transform,
            contain: style.contain,
            rect: {
              left: +rect.left.toFixed(2),
              right: +rect.right.toFixed(2),
              width: +rect.width.toFixed(2)
            },
            scrollWidth: el.scrollWidth,
            clientWidth: el.clientWidth
          };
        };
        const pseudo = el => ["::before", "::after"].map(p => {
          const style = getComputedStyle(el, p);
          return {
            pseudo: p,
            content: style.content,
            display: style.display,
            position: style.position,
            width: style.width,
            minWidth: style.minWidth,
            left: style.left,
            right: style.right,
            transform: style.transform
          };
        });
        const all = [...document.querySelectorAll("body *")];
        const outside = all.map(describe).filter(x =>
          x && x.rect.width > 0 && (x.rect.left < -1 || x.rect.right > innerWidth + 1)
        );
        const scrollContainers = all.map(el => ({ data: describe(el) }))
          .filter(x => x.data && x.data.scrollWidth > x.data.clientWidth + 1)
          .map(x => ({ ...x.data, scrollDelta: x.data.scrollWidth - x.data.clientWidth }));
        const positioned = all.map(describe).filter(x =>
          x && x.rect.width > 0 && (["fixed", "absolute"].includes(x.position) || x.transform !== "none")
        );
        return {
          route: routeName,
          viewportHeight: innerHeight,
          toolDirectory: (() => {
            const el = document.querySelector("#tool-directory");
            if (!el) return null;
            const rect = el.getBoundingClientRect();
            return { top: +((rect.top + scrollY).toFixed(2)), belowInitialViewport: rect.top >= innerHeight };
          })(),
          viewport: window.visualViewport?.width || innerWidth,
          layoutViewportWidth: innerWidth,
          visualViewport: window.visualViewport ? { width: +visualViewport.width.toFixed(2), height: +visualViewport.height.toFixed(2), scale: +visualViewport.scale.toFixed(4), offsetLeft: +visualViewport.offsetLeft.toFixed(2) } : null,
          devicePixelRatio,
          screen: { width: screen.width, height: screen.height },
          documentScrollWidth: document.documentElement.scrollWidth,
          bodyScrollWidth: document.body.scrollWidth,
          html: describe(document.documentElement),
          body: describe(document.body),
          pseudo: { html: pseudo(document.documentElement), body: pseudo(document.body) },
          outside: outside.sort((a, b) =>
            Math.max(Math.abs(b.rect.left), Math.abs(b.rect.right - (window.visualViewport?.width || innerWidth))) -
            Math.max(Math.abs(a.rect.left), Math.abs(a.rect.right - (window.visualViewport?.width || innerWidth)))
          ).slice(0, 60),
          scrollContainers: scrollContainers.sort((a, b) => b.scrollDelta - a.scrollDelta).slice(0, 40),
          positioned: positioned.slice(0, 80),
          footerDescendants: [...(document.querySelector("footer")?.querySelectorAll("*") || [])].map(el => {
            const rect = el.getBoundingClientRect();
            const style = getComputedStyle(el);
            return {
              tag: el.tagName.toLowerCase(),
              className: typeof el.className === "string" ? el.className : "",
              text: (el.textContent || "").trim().replace(/\\s+/g, " ").slice(0, 100),
              rect: { left: +rect.left.toFixed(2), right: +rect.right.toFixed(2), width: +rect.width.toFixed(2) },
              scrollWidth: el.scrollWidth,
              clientWidth: el.clientWidth,
              minWidth: style.minWidth,
              maxWidth: style.maxWidth,
              whiteSpace: style.whiteSpace,
              flex: style.flex,
              flexShrink: style.flexShrink,
              overflowX: style.overflowX
            };
          })
        };
      }, route.name);

      if (route.name === "homepage" && (!diagnostic.toolDirectory || !diagnostic.toolDirectory.belowInitialViewport)) {
        throw new Error("Homepage tool directory must remain below the initial 375x812 mobile viewport: " + JSON.stringify(diagnostic.toolDirectory));
      }
      results.push(diagnostic);
      console.log("[MOBILE_OVERFLOW_DIAGNOSTIC]", JSON.stringify(diagnostic));
    }

    await mkdir("artifacts", { recursive: true });
    await writeFile("artifacts/mobile-overflow-diagnostic.json", JSON.stringify({
      sourceCommit: process.env.GITHUB_SHA || "local",
      viewport: { width: 375, height: 812, isMobile: true },
      results
    }, null, 2) + "\n");
    console.log("MOBILE_OVERFLOW_DIAGNOSTIC_COMPLETE " + JSON.stringify({
      routes: results.map(x => x.route),
      widths: results.map(x => ({ route: x.route, viewport: x.viewport, documentScrollWidth: x.documentScrollWidth, bodyScrollWidth: x.bodyScrollWidth }))
    }));
    await page.close();
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
}

main().catch(error => {
  console.error("MOBILE_OVERFLOW_DIAGNOSTIC_FAILED", error);
  process.exitCode = 1;
});
