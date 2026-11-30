"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const { createServer } = require("node:http");
const { readFile } = require("node:fs/promises");
const { join } = require("node:path");

const cases = [
  ["fraction", "Free Fraction Calculator: Simplify Fractions | FinPulse Hub", "Simplify a fraction, see its decimal value and understand how the greatest common divisor reduces the numerator and denominator."],
  ["decimal-fraction", "Free Decimal to Fraction Converter | FinPulse Hub", "Convert a decimal to a simplified fraction using a maximum-denominator limit. See the decimal approximation difference."],
  ["ratio", "Free Ratio Calculator: Simplify a Ratio | FinPulse Hub", "Reduce a two-term ratio to its simplest whole-number form. Enter non-negative integers and compare equivalent ratios."],
  ["average", "Free Average Calculator: Arithmetic Mean | FinPulse Hub", "Calculate the arithmetic mean of three values. See the total and how each entered value contributes to the average."],
  ["percentage-change", "Free Percentage Change Calculator | FinPulse Hub", "Calculate the percentage increase or decrease between an original value and a new value, with the signed change shown."],
  ["significant-figures", "Free Significant Figures Calculator | FinPulse Hub", "Round a number to a selected number of significant figures, with support for 1 to 15 significant digits."],
  ["square-root", "Free Square Root Calculator | FinPulse Hub", "Find the principal square root of a non-negative number and check the result by squaring it."],
  ["factorial", "Free Factorial Calculator: Calculate n! | FinPulse Hub", "Calculate the factorial of a non-negative whole number from 0 to 170, including the special case 0! = 1."],
  ["quadratic-equation", "Free Quadratic Equation Solver: Real & Complex Roots | FinPulse Hub", "Solve ax² + bx + c = 0 using the quadratic formula. Get real or complex roots and inspect the discriminant."],
  ["mean-median-mode", "Free Mean Median Mode Calculator: Five Values | FinPulse Hub", "Find the mean, median and mode of five values. Review the minimum, maximum and how repeated values determine the mode."]
];

test("rendered SEO metadata and FAQPage JSON-LD for the first 10 Math tools", { timeout: 180000 }, async t => {
  const server = createServer(async (req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
    const path = pathname.replace(/^\\/+/, "") || "index.html";
    try {
      const data = await readFile(join(process.cwd(), path));
      const type = path.endsWith(".css") ? "text/css"
        : path.endsWith(".js") ? "text/javascript"
        : path.endsWith(".svg") ? "image/svg+xml"
        : "text/html";
      res.writeHead(200, { "content-type": type });
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end("not found");
    }
  });

  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const base = "http://127.0.0.1:" + server.address().port;
    const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });

    for (const [id, expectedTitle, expectedDescription] of cases) {
      await t.test(id, async () => {
        await page.goto(base + "/?tool=" + encodeURIComponent(id), { waitUntil: "load" });
        await page.locator(".seo-content details").first().waitFor();
        await page.waitForFunction(() => {
          const node = document.getElementById("tool-structured-data");
          if (!node?.textContent) return false;
          try {
            const data = JSON.parse(node.textContent);
            return Array.isArray(data["@graph"]) && data["@graph"].some(item => item["@type"] === "FAQPage");
          } catch { return false; }
        });

        assert.equal(await page.title(), expectedTitle, id + " rendered title");
        assert.equal(
          await page.locator('meta[name="description"]').getAttribute("content"),
          expectedDescription,
          id + " rendered meta description"
        );

        const expectedCanonical = base + "/?tool=" + encodeURIComponent(id);
        assert.equal(
          await page.locator('link[rel="canonical"]').getAttribute("href"),
          expectedCanonical,
          id + " canonical URL excludes the client-only hash"
        );

        const visibleFaqs = await page.locator(".seo-content details").evaluateAll(nodes =>
          nodes.map(node => ({
            question: node.querySelector("summary")?.textContent?.trim() || "",
            answer: node.querySelector("p")?.textContent?.trim() || ""
          }))
        );
        assert.equal(visibleFaqs.length, 4, id + " has four visible FAQs");
        assert.ok(visibleFaqs.every(faq => faq.question && faq.answer), id + " FAQ questions and answers are non-empty");

        const structured = await page.locator("#tool-structured-data").evaluate(node => JSON.parse(node.textContent));
        const faqPage = structured["@graph"].find(item => item["@type"] === "FAQPage");
        assert.ok(faqPage, id + " has FAQPage JSON-LD");
        const structuredFaqs = faqPage.mainEntity.map(item => ({
          question: item.name,
          answer: item.acceptedAnswer?.text || ""
        }));
        assert.deepEqual(structuredFaqs, visibleFaqs, id + " JSON-LD exactly matches visible FAQs");

        const software = structured["@graph"].find(item => item["@type"] === "SoftwareApplication");
        assert.ok(software, id + " has SoftwareApplication JSON-LD");
      });
    }
    await page.close();
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});
