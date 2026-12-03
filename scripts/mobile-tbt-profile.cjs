"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const BASE = process.env.FINPULSE_BASE_URL || "http://127.0.0.1:4173";
const OUT = path.resolve("tbt-profiles");
fs.mkdirSync(OUT, { recursive: true });

function summarizeProfile(profile) {
  const nodes = new Map((profile.nodes || []).map(node => [node.id, node]));
  const weights = new Map();
  (profile.samples || []).forEach((id, index) => {
    const node = nodes.get(id);
    if (!node) return;
    const frame = node.callFrame || {};
    const key = [frame.url || "", frame.functionName || "(anonymous)", (frame.lineNumber ?? -1) + 1, (frame.columnNumber ?? -1) + 1].join("|");
    const delta = Number(profile.timeDeltas?.[index] || 1000) / 1000;
    const item = weights.get(key) || { url: frame.url || "", functionName: frame.functionName || "(anonymous)", line: (frame.lineNumber ?? -1) + 1, column: (frame.columnNumber ?? -1) + 1, selfTimeMs: 0, samples: 0 };
    item.selfTimeMs += delta;
    item.samples += 1;
    weights.set(key, item);
  });
  return [...weights.values()].sort((a, b) => b.selfTimeMs - a.selfTimeMs).slice(0, 60);
}

async function collect(route, label) {
  const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
  try {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1,
      isMobile: true,
      hasTouch: true
    });
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await cdp.send("Profiler.enable");
    await cdp.send("Profiler.setSamplingInterval", { interval: 1000 });
    await cdp.send("Profiler.start");
    await cdp.send("Tracing.start", {
      categories: "devtools.timeline,v8.execute,blink.user_timing,loading,disabled-by-default-devtools.timeline,disabled-by-default-devtools.timeline.invalidationTracking,disabled-by-default-v8.cpu_profiler",
      options: "record-as-much-as-possible",
      transferMode: "ReturnAsStream"
    });

    const consoleErrors = [];
    page.on("pageerror", error => consoleErrors.push(String(error)));
    const response = await page.goto(BASE + route, { waitUntil: "load", timeout: 45000 });
    await page.waitForTimeout(4000);

    const directoryDiagnostics = route === "/" ? await page.evaluate(() => {
      const root = document.querySelector("#tool-links");
      if (!root) return { present: false };
      const rootRect = root.getBoundingClientRect();
      const categories = [...root.querySelectorAll(":scope > .tool-category-group")].map((el, index) => {
        const rect = el.getBoundingClientRect();
        const style = getComputedStyle(el);
        return {
          index,
          title: el.querySelector("h3")?.innerText.trim() || "",
          linkCount: el.querySelectorAll("a").length,
          subcategoryCount: el.querySelectorAll(".tool-subcategory-group").length,
          top: Number((rect.top + scrollY).toFixed(2)),
          height: Number(rect.height.toFixed(2)),
          offsetHeight: el.offsetHeight,
          scrollHeight: el.scrollHeight,
          contentVisibility: style.contentVisibility,
          containIntrinsicSize: style.containIntrinsicSize,
          intersectsInitialViewport: rect.bottom > 0 && rect.top < innerHeight
        };
      });
      return {
        present: true,
        ariaBusy: root.getAttribute("aria-busy"),
        linkCount: root.querySelectorAll("a").length,
        categoryCount: categories.length,
        rootTop: Number((rootRect.top + scrollY).toFixed(2)),
        rootHeight: Number(rootRect.height.toFixed(2)),
        documentScrollHeight: document.documentElement.scrollHeight,
        categories
      };
    }) : null;
    const cpu = await cdp.send("Profiler.stop");
    const traceComplete = new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("Timed out waiting for Chrome trace completion")), 30000);
      cdp.once("Tracing.tracingComplete", event => { clearTimeout(timer); resolve(event); });
    });
    await cdp.send("Tracing.end");
    const complete = await traceComplete;
    let traceText = "";
    if (complete.stream) {
      let eof = false;
      while (!eof) {
        const chunk = await cdp.send("IO.read", { handle: complete.stream, size: 1024 * 1024 });
        traceText += chunk.data || "";
        eof = Boolean(chunk.eof);
      }
      await cdp.send("IO.close", { handle: complete.stream }).catch(() => {});
    }

    const cpuPath = path.join(OUT, label + ".cpu-profile.json");
    const tracePath = path.join(OUT, label + ".chrome-trace.json");
    const summaryPath = path.join(OUT, label + ".summary.json");
    fs.writeFileSync(cpuPath, JSON.stringify(cpu.profile));
    fs.writeFileSync(tracePath, traceText || JSON.stringify({ traceEvents: [] }));
    const summary = {
      route,
      label,
      status: response?.status() ?? null,
      viewport: { width: 390, height: 844 },
      profileDurationMs: (cpu.profile.endTime - cpu.profile.startTime) / 1000,
      topSelfTime: summarizeProfile(cpu.profile),
      pageErrors: consoleErrors,
      directoryDiagnostics,
      traceBytes: Buffer.byteLength(traceText)
    };
    fs.writeFileSync(summaryPath, JSON.stringify(summary, null, 2));
    console.log("TBT_PROFILE", JSON.stringify({
      label, status: summary.status, profileDurationMs: summary.profileDurationMs,
      traceBytes: summary.traceBytes, topFunctions: summary.topSelfTime.slice(0, 12),
      directoryDiagnostics: summary.directoryDiagnostics,
      pageErrors: consoleErrors
    }));
    await context.close();
  } finally {
    await browser.close();
  }
}

(async () => {
  await collect("/", "mobile-home");
  await collect("/?tool=hydration-log-tracker", "mobile-tool");
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
