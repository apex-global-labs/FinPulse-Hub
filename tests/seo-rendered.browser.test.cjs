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
,
  ["basic-arithmetic", "Free Basic Arithmetic Calculator | FinPulse Hub", "Add, subtract, multiply or divide two numbers and review the selected operation and entered values."],
  ["mixed-number", "Free Mixed Number Calculator: Convert to an Improper Fraction | FinPulse Hub", "Convert a mixed number into an improper fraction and decimal, with whole-number and denominator validation."],
  ["proportion", "Free Proportion Calculator: Solve for x | FinPulse Hub", "Solve the proportion a:b = c:x by cross multiplication and find the missing fourth value."],
  ["percent-error", "Free Percent Error Calculator: Absolute Percentage Error | FinPulse Hub", "Compare an observed value with an expected reference and calculate the absolute percent error."],
  ["rounding", "Free Rounding Calculator: Decimal Places and Rounding Direction | FinPulse Hub", "Round a number to a selected decimal precision using nearest, upward or downward rounding."],
  ["scientific-notation", "Free Scientific Notation Converter: Significant Figures | FinPulse Hub", "Convert a finite number to normalized scientific notation with a selected number of significant figures."],
  ["exponent", "Free Exponent Calculator: Calculate Powers | FinPulse Hub", "Raise a finite base to a selected exponent and check that the result is within the supported numeric range."],
  ["cube-root", "Free Cube Root Calculator: Positive and Negative Values | FinPulse Hub", "Find the real cube root of a positive, zero or negative number and review the result for real-number calculations."],
  ["nth-root", "Free Nth Root Calculator: Real Root Solver | FinPulse Hub", "Calculate a real nth root using an integer root index from 1 to 99, with negative-value validation."],
  ["gcd", "Free GCD Calculator: Greatest Common Divisor | FinPulse Hub", "Find the greatest common divisor of two safe integers using the Euclidean algorithm."],
  ["lcm", "Free LCM Calculator: Least Common Multiple of Two Integers | FinPulse Hub", "Find the least common multiple of two safe integers, including negative inputs and zero. See how the LCM relates to the greatest common divisor."],
  ["prime-checker", "Free Prime Number Checker: Test Integer Primality | FinPulse Hub", "Check whether an integer is prime using trial division. Review the definition, the treatment of values below two and the supported input limit."],
  ["prime-factorization", "Free Prime Factorization Calculator: Prime Factors & Powers | FinPulse Hub", "Break an integer into prime factors and their exponents. Check the supported range and see how the factors multiply back to the input."],
  ["modulo", "Free Modulo / Remainder Calculator: Positive Remainder for Any Sign | FinPulse Hub", "Calculate the modulo remainder for finite dividends and non-zero divisors. See how negative inputs are normalized to a non-negative remainder."],
  ["pythagorean", "Free Pythagorean Theorem Calculator: Find the Hypotenuse | FinPulse Hub", "Find the hypotenuse of a right triangle from its two perpendicular sides. Review the Pythagorean formula and non-negative side-length limits."],
  ["circle", "Free Circle Calculator: Area, Circumference & Diameter | FinPulse Hub", "Calculate a circle's area, circumference and diameter from its radius. Review the three formulas and the supported non-negative radius input."],
  ["triangle-area", "Free Triangle Area Calculator: Base & Perpendicular Height | FinPulse Hub", "Calculate triangle area from a base and its perpendicular height. Check the area formula and why the height must meet the base at a right angle."],
  ["linear-equation", "Free Linear Equation Solver: Solve ax + b = 0 | FinPulse Hub", "Solve a one-variable linear equation in the form ax + b = 0. Review the solution and how zero coefficients affect whether a unique answer exists."],
  ["simultaneous-equations", "Free Simultaneous Equations Solver: Two Linear Equations | FinPulse Hub", "Solve two linear equations with two unknowns using determinants. Review the coefficient matrix, unique-solution condition and worked example."],
  ["polynomial-calculator", "Free Polynomial Calculator: Evaluate a Cubic & Derivative | FinPulse Hub", "Evaluate a polynomial up to degree three and calculate its first derivative at x. See the coefficient form, worked example and scope limits."],

  ["logarithm", "Free Logarithm Calculator: Calculate Any Valid Base | FinPulse Hub", "Calculate a real logarithm for a positive value and positive base other than one. Review the change-of-base formula and domain limits."],
  ["matrix-operations", "Free Matrix Operations Calculator: Add, Subtract & Multiply 2×2 Matrices | FinPulse Hub", "Add, subtract or multiply two 2×2 matrices. Enter all eight elements and review the resulting matrix and multiplication order."],
  ["matrix-determinant", "Free Matrix Determinant Calculator: 2×2 Matrix Determinant | FinPulse Hub", "Calculate the determinant of a 2×2 matrix using ad − bc. Check whether the matrix is singular and whether an inverse can exist."],
  ["matrix-inverse", "Free Matrix Inverse Calculator: Find the Inverse of a 2×2 Matrix | FinPulse Hub", "Find the inverse of a non-singular 2×2 matrix. Review its determinant, inverse formula and why a zero determinant prevents inversion."],
  ["complex-number", "Free Complex Number Calculator: Add, Subtract, Multiply & Divide | FinPulse Hub", "Perform addition, subtraction, multiplication or division on two complex numbers. Review real and imaginary parts of the result."],
  ["sequence-calculator", "Free Arithmetic & Geometric Sequence Calculator: Find the nth Term | FinPulse Hub", "Find a selected term in an arithmetic or geometric sequence. Enter the first term, common difference or ratio, and term number."],
  ["series-sum", "Free Series Sum Calculator: Arithmetic & Geometric Series | FinPulse Hub", "Sum a finite arithmetic or geometric series. Enter the first term, common difference or ratio, and number of terms."],
  ["permutation", "Free Permutation Calculator: Ordered Arrangements of n and r | FinPulse Hub", "Calculate the number of ordered arrangements when selecting r objects from n. Enter whole numbers and review the permutation formula."],
  ["combination", "Free Combination Calculator: Unordered Selections of n and r | FinPulse Hub", "Calculate the number of unordered selections when choosing r objects from n. Enter whole numbers and review the combination formula."],
  ["probability", "Free Probability Calculator: AND, OR & Neither for Independent Events | FinPulse Hub", "Calculate AND, inclusive OR or neither probabilities for two independent events. Enter each probability from zero to one."]

];

test("rendered SEO metadata and FAQPage JSON-LD for the first 30 Math tools", { timeout: 180000 }, async t => {
  const server = createServer(async (req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
    const path = pathname.replace(/^\/+/, "") || "index.html";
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
