const test=require("node:test");const assert=require("node:assert/strict");const {chromium}=require("playwright");const {createServer}=require("node:http");const {readFile}=require("node:fs/promises");const {join}=require("node:path");const axeSource=require("axe-core").source;
let server,browser;
async function runAxeAudit(page) {
  // Audit settled theme colors, not the transient intermediate colors during theme transitions.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  await page.addScriptTag({ content: axeSource });
  const report = await page.evaluate(async () => {
    const result = await window.axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] }
    });
    return {
      violations: result.violations.map(violation => ({
        id: violation.id,
        impact: violation.impact,
        description: violation.help,
        nodes: violation.nodes.map(node => {
          const target = node.target || [];
          let element = null;
          for (const selector of target) {
            try {
              element = document.querySelector(selector);
              if (element) break;
            } catch {}
          }
          const style = element ? getComputedStyle(element) : null;
          return {
            target,
            html: node.html,
            failureSummary: node.failureSummary,
            foreground: style?.color || null,
            background: style?.backgroundColor || null,
            backgroundImage: style?.backgroundImage || null
          };
        })
      }))
    };
  });
  if (report.violations.length) {
    console.log("[AXE-DIAGNOSTIC] " + JSON.stringify({ url: page.url(), violations: report.violations }, null, 2));
  }
  return report;
}
test("desktop and mobile browser interaction smoke",async t=>{server=createServer(async(req,res)=>{const pathname=new URL(req.url,"http://127.0.0.1").pathname;const path=decodeURIComponent(pathname.slice(1))||"index.html";try{const source=path.startsWith("tools/")?join(process.cwd(),"_site",path,"index.html"):join(process.cwd(),path);const data=await readFile(source);res.writeHead(200,{"content-type":path.endsWith(".css")?"text/css":path.endsWith(".js")?"text/javascript":"text/html"});res.end(data)}catch{res.writeHead(404);res.end("not found")}});await new Promise(r=>server.listen(0,"127.0.0.1",r));browser=await chromium.launch({headless:true});const base="http://127.0.0.1:"+server.address().port;
await t.test("desktop loan calculation and currency API flow",async()=>{const page=await browser.newPage({viewport:{width:1440,height:900},bypassCSP:true});await page.route("**/v2/rate/**",route=>{const p=new URL(route.request().url()).pathname.split("/");return route.fulfill({status:200,contentType:"application/json",body:JSON.stringify({date:"2026-11-17",base:p[p.length-2],quote:p[p.length-1],rate:0.92})})});await page.goto(base);const openTool=async name=>{await page.goto(base);await page.locator('#tool-links[data-search-ready="true"]').waitFor({state:"attached"});await page.locator("#search").fill(name);const link=page.getByRole("link",{name,exact:true});await link.waitFor({state:"visible"});const href=await link.getAttribute("href");await page.goto(new URL(href,base).href);await page.evaluate(()=>window.FinPulseHydrate());await page.locator('html[data-app-ready="true"]').waitFor();await page.getByRole("heading",{name,exact:true}).waitFor();};assert.equal(await page.locator("#tool-links a").count(),220);assert.equal(await page.locator("#app").isVisible(),false);assert.equal(await page.locator("html").evaluate(el=>el.classList.contains("home-route")),true);const navHrefs=await page.locator("#tool-links a").evaluateAll(links=>links.map(a=>a.getAttribute("href")));assert.equal(new Set(navHrefs).size,220);const routePage=await browser.newPage({viewport:{width:1280,height:800},bypassCSP:true});await routePage.goto(base+"/tools/net-worth/");await routePage.getByRole("heading",{name:"Net Worth Calculator",exact:true}).waitFor();assert.equal(await routePage.locator("html").evaluate(el=>el.classList.contains("tool-route")),true);assert.equal(await routePage.locator("#home-calculator").isVisible(),false);assert.equal(await routePage.locator("#app").isVisible(),true);assert.match(await routePage.title(),/Net Worth Calculator/);assert.equal(await routePage.locator(".bismillah").count(),0,"tool pages must not show Arabic Bismillah text");assert.equal(await routePage.locator("#display-currency").count(),0,"tool pages must not show the unrelated Display Currency row");assert.match(await routePage.locator('link[rel="canonical"]').getAttribute("href"),/\/tools\/net-worth\/$/);await routePage.close();await page.addScriptTag({content:axeSource});const audit=await runAxeAudit(page);assert.deepEqual(audit.violations.map(v=>({id:v.id,impact:v.impact,description:v.help,nodes:v.nodes.map(n=>({html:n.html,summary:n.failureSummary}))})),[]);for(const name of ["Mortgage Calculator","Loan Calculator","EMI Calculator","Compound Interest Calculator","Percentage Calculator","Tip Calculator","Auto / Car Loan Calculator","Loan Amortization Calculator","Savings Goal Calculator","Freelance Hourly Rate Calculator","Profit Margin Calculator","Mortgage Affordability Calculator","Mortgage Payoff & Extra Payment Calculator","Mortgage Refinance Comparison","Personal Loan Calculator","Student Loan Repayment Calculator","Simple Interest Calculator","Retirement Savings Calculator","401k Contribution Calculator","Roth vs Traditional IRA Comparison","Inflation Calculator","CD Calculator","APY Calculator","Tax Calculator","Income Tax Calculator","Sales Tax Calculator","VAT / GST Calculator","Tax Refund Estimator","Salary Take-Home Calculator","Paycheck Calculator","Payroll Calculator","Overtime Pay Calculator","Discount Calculator","Exchange Fee & Markup Calculator","International Money Transfer Cost Calculator","Freelance Project Pricing Calculator","Freelancer Net Income After Costs Calculator","Markup Calculator","Break-even Calculator","Business ROI Calculator","Cash Flow Projection Calculator","Rental Yield Calculator","Emergency Fund Calculator","Net Worth Calculator"]){await page.goto(base);await page.locator("#search").fill(name);const toolHref=await page.getByRole("link",{name,exact:true}).getAttribute("href");await page.goto(new URL(toolHref,base).href);await page.evaluate(()=>window.FinPulseHydrate());await page.locator('html[data-app-ready="true"]').waitFor();await page.addScriptTag({content:axeSource});await page.getByRole("heading",{name,exact:true}).waitFor();assert.equal(await page.locator(".bismillah").count(),0,name+" must not show Arabic Bismillah");assert.equal(await page.locator("#display-currency").count(),0,name+" must not show the unrelated Display Currency row");const report=await runAxeAudit(page);assert.deepEqual(report.violations.map(v=>({id:v.id,impact:v.impact,description:v.help})),[],name+" accessibility violations");}for(const name of ["Freelance Project Pricing Calculator","Freelancer Net Income After Costs Calculator","Markup Calculator","Break-even Calculator","Business ROI Calculator","Cash Flow Projection Calculator","Rental Yield Calculator","Emergency Fund Calculator","Net Worth Calculator"]){await page.goto(base);await page.locator("#search").fill(name);const toolHref=await page.getByRole("link",{name,exact:true}).getAttribute("href");await page.goto(new URL(toolHref,base).href);await page.evaluate(()=>window.FinPulseHydrate());await page.locator('html[data-app-ready="true"]').waitFor();await page.getByRole("heading",{name,exact:true}).waitFor();assert.ok(await page.locator(".seo-content").count());assert.ok(await page.locator(".seo-content details").count()>=3);assert.ok(await page.locator("#graph canvas, #graph svg").count(),name+" graph should render");}await openTool("Loan Calculator");await page.getByRole("spinbutton",{name:"Loan amount"}).fill("10000");await page.getByRole("spinbutton",{name:"Annual interest rate (%)"}).fill("12");await page.getByRole("spinbutton",{name:"Loan term (years)"}).fill("1");await page.waitForFunction(()=>document.querySelector(".result .value").textContent!=="—");assert.match(await page.locator(".result .value").innerText(),/8\d{2}/);await openTool("Sales Tax Calculator");await page.getByLabel("Country / region preset").selectOption("BD");assert.equal(await page.getByRole("spinbutton",{name:"Sales tax rate (%)"}).inputValue(),"15");await openTool("Inflation Calculator");await page.getByLabel("Country / region preset").selectOption("IMF-BD-2026");assert.equal(await page.getByRole("spinbutton",{name:"Annual inflation (%)"}).inputValue(),"8.7");await openTool("Currency Converter");assert.equal(await page.locator("#display-currency").count(),0,"currency converter should use From/To controls without duplicate Display Currency");await page.getByLabel("From currency").selectOption("GBP");await page.locator("#metrics").getByText(/2026-11-17/).waitFor();await page.getByLabel("To currency").selectOption("EUR");await page.locator("#metrics").getByText(/2026-11-17/).waitFor();await page.getByRole("spinbutton",{name:"Exchange rate"}).fill("1.25");await page.getByRole("button",{name:"Use manual rate"}).click();assert.match(await page.locator(".result .value").innerText(),/1,250/);await openTool("Income Tax Calculator");await page.getByRole("spinbutton",{name:"Annual gross income"}).fill("100000");await page.getByLabel("Country / region and tax year").selectOption("US-2026-single");assert.match(await page.locator(".result .value").innerText(),/13,170/);await page.getByLabel("US state (applies only to US profiles)").selectOption("CA");assert.match(await page.locator("#note").innerText(),/California state income tax/i);await page.getByLabel("Country / region and tax year").selectOption("UK-2026-eng");assert.match(await page.locator(".result .value").innerText(),/27,432/);await openTool("Salary Take-Home Calculator");await openTool("Retirement Savings Calculator");await page.getByLabel("Asset / scenario selector").selectOption("crypto:BTC");assert.equal(await page.locator("#asset-baseline-wrap").isVisible(),true);await page.getByLabel("Hypothetical baseline price (in selected display currency)").fill("50000");await page.getByRole("spinbutton",{name:"Assumed annual return (%)"}).fill("7");assert.match(await page.locator("#metrics").innerText(),/Hypothetical BTC unit equivalent/);assert.match(await page.locator("#metrics").innerText(),/BTC/);assert.match(await page.locator(".asset-disclaimer").innerText(),/Not Live Exchange Data/);await page.getByLabel("Asset / scenario selector").selectOption("class:cash");assert.equal(await page.locator("#asset-baseline-wrap").isVisible(),false);await openTool("Salary Take-Home Calculator");await page.getByLabel("Country / region and tax year").selectOption("BD-2026-general");await page.getByRole("spinbutton",{name:"Gross annual salary"}).fill("1000000");assert.match(await page.locator("#note").innerText(),/payroll contributions/i);for(const name of ["Basic Arithmetic Calculator","Fraction Calculator","Mixed Number Calculator","Decimal to Fraction Converter","Ratio Calculator","Proportion Calculator","Average Calculator","Percentage Change Calculator","Percent Error Calculator","Rounding Calculator","Significant Figures Calculator","Scientific Notation Converter","Exponent Calculator","Square Root Calculator","Cube Root Calculator","Nth Root Calculator","Factorial Calculator","GCD Calculator","LCM Calculator","Prime Number Checker","Prime Factorization Calculator","Modulo / Remainder Calculator","Pythagorean Theorem Calculator","Circle Calculator","Triangle Area Calculator","Linear Equation Solver","Quadratic Equation Solver","Simultaneous Equations Solver","Polynomial Calculator","Logarithm Calculator","Matrix Operations Calculator","Matrix Determinant Calculator","Matrix Inverse Calculator","Complex Number Calculator","Arithmetic & Geometric Sequence Calculator","Series Sum Calculator","Permutation Calculator","Combination Calculator","Probability Calculator","Mean Median Mode Calculator","Variance & Standard Deviation Calculator","Z-Score Calculator","Correlation Calculator","Linear Regression Calculator","Confidence Interval Calculator"]){await openTool(name);assert.ok(await page.locator(".seo-content").count(),name+" SEO content");const audit=await runAxeAudit(page);assert.deepEqual(audit.violations.map(v=>({id:v.id,impact:v.impact,description:v.help})),[],name+" accessibility violations");}await page.close()});
await t.test("Batch 3 math guides, signed domains and visualizations render",async()=>{const page=await browser.newPage({viewport:{width:1280,height:800},bypassCSP:true});
await page.goto(base+"?tool=correlation");await page.getByRole("heading",{name:"Correlation Calculator",exact:true}).waitFor();assert.ok(await page.locator("#formula-panel ol li").count()>=3);await page.locator("#graph svg, #graph canvas").first().waitFor();
await page.goto(base+"?tool=linear-regression");await page.getByRole("heading",{name:"Linear Regression Calculator",exact:true}).waitFor();await page.locator("#graph svg, #graph canvas").first().waitFor();assert.ok(await page.locator("#graph svg polyline, #graph canvas").count()>0);
await page.goto(base+"?tool=sequence-calculator");await page.getByRole("heading",{name:"Arithmetic & Geometric Sequence Calculator",exact:true}).waitFor();assert.ok(await page.locator("#graph svg, #graph canvas").count()>0);
await page.goto(base+"?tool=probability");await page.getByRole("heading",{name:"Probability Calculator",exact:true}).waitFor();assert.ok(await page.locator("#graph svg, #graph canvas").count()>0);
await page.goto(base+"?tool=circle");await page.getByRole("heading",{name:"Circle Calculator",exact:true}).waitFor();await page.getByRole("img",{name:"Circle diagram showing radius"}).waitFor();
await page.goto(base+"?tool=pythagorean");await page.getByRole("heading",{name:"Pythagorean Theorem Calculator",exact:true}).waitFor();await page.getByRole("img",{name:"Right triangle showing two perpendicular sides and hypotenuse"}).waitFor();
await page.goto(base+"?tool=triangle-area");await page.getByRole("heading",{name:"Triangle Area Calculator",exact:true}).waitFor();await page.getByRole("img",{name:"Triangle area diagram showing base and perpendicular height"}).waitFor();
await page.goto(base+"?tool=basic-arithmetic");await page.getByRole("heading",{name:"Basic Arithmetic Calculator",exact:true}).waitFor();await page.getByRole("spinbutton",{name:"First number"}).fill("-5");await page.getByRole("spinbutton",{name:"Second number"}).fill("2");assert.match(await page.locator(".result .value").innerText(),/-3/);
await page.goto(base+"?tool=fraction");await page.getByRole("heading",{name:"Fraction Calculator",exact:true}).waitFor();await page.getByRole("spinbutton",{name:"Denominator"}).fill("-24");assert.match(await page.locator("#metrics").innerText(),/-3\/4/);
await page.close()});
await t.test("Batch 4 Date & Time guides, source-zone conversion and shareable state render",async()=>{const page=await browser.newPage({viewport:{width:1280,height:800},bypassCSP:true});
await page.goto(base+"?tool=age-calculator");await page.getByRole("heading",{name:"Age Calculator",exact:true}).waitFor();assert.match(await page.locator(".result .value").innerText(),/years/);assert.ok(await page.locator("#formula-panel ol li").count()>=4);
await page.goto(base+"?tool=timezone-converter");await page.getByRole("heading",{name:"Time Zone Converter",exact:true}).waitFor();await page.locator("#f-dateTime").fill("2026-01-01T12:00");await page.locator("#f-fromZone").selectOption("Asia/Dhaka");await page.locator("#f-zone").selectOption("Europe/London");assert.equal(await page.locator(".result .value").innerText(),"2026-01-01 06:00:00");assert.ok((await page.evaluate(()=>location.search)).includes("v_fromZone=Asia%2FDhaka"));
await page.goto(base+"?tool=meeting-time-planner");await page.getByRole("heading",{name:"Meeting Time Planner",exact:true}).waitFor();await page.locator("#f-meeting").fill("2026-01-01T12:00");assert.match(await page.locator(".result .value").innerText(),/Asia\/Dhaka/);assert.ok(await page.locator("#formula-panel ol li").count()>=4);
await page.goto(base+"?tool=calendar-month");await page.getByRole("heading",{name:"Calendar Month View",exact:true}).waitFor();assert.ok(await page.locator("#graph .calendar-table tbody tr").count()>=4);assert.equal(await page.locator("#graph .calendar-table thead th").count(),7);assert.ok(await page.locator("#formula-panel ol li").count()>=4);
await page.goto(base+"?tool=recurring-date");await page.getByRole("heading",{name:"Recurring Date Calculator",exact:true}).waitFor();assert.ok(await page.locator("#breakdown-panel tbody tr").count()>0);
await page.close()});
await t.test("mobile viewport has no horizontal overflow",async()=>{const page=await browser.newPage({viewport:{width:375,height:812},isMobile:true,hasTouch:true,bypassCSP:true});await page.goto(base);await page.locator('#tool-links[data-search-ready="true"]').waitFor({state:"attached"});const d=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));assert.ok(d.scroll<=d.width+1,JSON.stringify(d));await page.getByLabel("Find a calculator").fill("Savings Goal");await page.getByRole("link",{name:"Savings Goal Calculator",exact:true}).waitFor({state:"visible"});await page.getByRole("link",{name:"Savings Goal Calculator",exact:true}).click();await page.getByRole("heading",{name:"Savings Goal Calculator",exact:true}).waitFor();await page.evaluate(()=>window.FinPulseHydrate());await page.locator('html[data-app-ready="true"]').waitFor();const target=page.getByRole("spinbutton",{name:"Savings target"});await page.evaluate(()=>localStorage.setItem("finpulse-history-v1",JSON.stringify([{id:"savings",name:"Savings Goal Calculator",at:Date.now()-1000,inputs:{goal:30000,current:2500,rate:3,altRate:5,years:3},ui:{displayCurrency:"USD",countryPreset:"",taxProfile:"",assetSelector:"",assetBaselinePrice:""},result:"30,000"}])));await target.fill("20000");await page.locator("#form button[type=submit]").click();await page.waitForFunction(()=>{const items=JSON.parse(localStorage.getItem("finpulse-history-v1")||"[]");return items.length===2&&Number(items[0].inputs?.goal)===20000&&Number(items[1].inputs?.goal)===30000&&document.querySelectorAll("#recent-history .history-item").length===2});await page.locator("#recent-history .history-item").nth(1).click();assert.equal(await target.inputValue(),"30000");assert.ok(await page.locator("#related-tools a").count()>0);assert.match(await page.locator("#embed-code").inputValue(),/<iframe/);await page.evaluate(()=>{localStorage.setItem("finpulse-theme-v1","light");document.documentElement.dataset.theme="light"});await page.locator("#theme-toggle").click();await page.waitForFunction(()=>document.documentElement.dataset.theme==="dark");assert.equal(await page.locator("html").getAttribute("data-theme"),"dark");await page.addScriptTag({content:axeSource});const darkAudit=await runAxeAudit(page);assert.deepEqual(darkAudit.violations.map(v=>({id:v.id,impact:v.impact,description:v.help,nodes:v.nodes.map(n=>({html:n.html,summary:n.failureSummary}))})),[]);await page.keyboard.press("Escape");await page.waitForFunction(()=>document.querySelector("#f-goal").value==="20000");await target.press("Enter");assert.notEqual(await page.locator(".result .value").innerText(),"—");await page.close()});
await t.test("all 25 Date & Time tools render their guides and pass WCAG checks",async()=>{
const page=await browser.newPage({viewport:{width:1280,height:800},bypassCSP:true});
await page.goto(base);
await page.addScriptTag({content:axeSource});
const names=["Age Calculator","Date Difference Calculator","Add Days Calculator","Subtract Days Calculator","Business Days Calculator","Working Days Calculator","ISO Week Number Calculator","Day of Year Calculator","Days in Month Calculator","Leap Year Checker","Calendar Month View","Recurring Date Calculator","Term Duration Calculator","Time Duration Calculator","Time Difference Calculator","Add Time Calculator","Subtract Time Calculator","Countdown Timer","Event Date Countdown","Date to Unix Timestamp","Unix Timestamp to Date","World Clock","Time Zone Converter","UTC Offset Calculator","Meeting Time Planner"];
for(const name of names){
 await page.goto(base);
 await page.locator("#search").fill(name);
 const toolHref=await page.getByRole("link",{name,exact:true}).getAttribute("href");
 await page.goto(new URL(toolHref,base).href);
 await page.evaluate(()=>window.FinPulseHydrate());await page.locator('html[data-app-ready="true"]').waitFor();
 await page.addScriptTag({content:axeSource});
 await page.getByRole("heading",{name,exact:true}).waitFor();
 assert.ok(await page.locator("#formula-panel ol li").count()>=4,name+" calculation guide");
 const audit=await runAxeAudit(page);
 assert.deepEqual(audit.violations.map(v=>({id:v.id,impact:v.impact,description:v.help})),[],name+" accessibility violations");
}
assert.equal(names.length,25);
await page.close()});
await t.test("Batch 6 all 20 Unit & Data Converter views render guides, presets, FAQs and pass WCAG 2.1 A/AA",async()=>{
const page=await browser.newPage({viewport:{width:1280,height:800},bypassCSP:true});
await page.goto(base);await page.addScriptTag({content:axeSource});
const tools=[["length-converter","Length Converter"],["mass-converter","Weight / Mass Converter"],["temperature-converter","Temperature Converter"],["area-converter","Area Unit Converter"],["volume-converter","Volume Unit Converter"],["speed-converter","Speed Converter"],["pressure-converter","Pressure Converter"],["energy-converter","Energy Converter"],["power-converter","Power Converter"],["frequency-converter","Frequency Converter"],["angle-converter","Angle Converter"],["fuel-economy-converter","Fuel Economy Converter"],["density-converter","Density Converter"],["cooking-measurement-converter","Cooking Measurement Converter"],["data-storage-converter","Data Storage Converter"],["data-transfer-speed-converter","Data Transfer Speed Converter"],["download-time-estimator","Download Time Estimator"],["number-base-converter","Number Base Converter"],["roman-numeral-converter","Roman Numeral Converter"],["paper-size-converter","Paper Size Converter"]];
assert.equal(await page.locator("#tool-links a").count(),220);
for(const [id,name] of tools){await page.goto(base+"?tool="+id);await page.addScriptTag({content:axeSource});await page.getByRole("heading",{name,exact:true}).waitFor();assert.ok(await page.locator("#formula-panel ol li").count()>=4,id+" steps");assert.ok(await page.locator(".seo-content details").count()>=4,id+" FAQs");assert.ok(await page.locator(".preset-buttons button").count()>=3,id+" presets");const audit=await runAxeAudit(page);assert.deepEqual(audit.violations.map(v=>({id:v.id,impact:v.impact,description:v.help})),[],id+" accessibility");}
await page.goto(base+"?tool=length-converter");await page.getByRole("spinbutton",{name:"Value"}).fill("10");await page.locator("#f-from").selectOption("m");await page.locator("#f-to").selectOption("ft");assert.match(await page.locator(".result .value").innerText(),/32\.808/);await page.locator("#f-direction").selectOption("reverse");assert.match(await page.locator(".result .value").innerText(),/3\.048/);
await page.goto(base+"?tool=number-base-converter");await page.locator("#f-value").fill("9007199254740993");await page.locator("#f-fromBase").selectOption("10");await page.locator("#f-toBase").selectOption("16");assert.equal(await page.locator(".result .value").innerText(),"20000000000001");
await page.goto(base+"?tool=roman-numeral-converter");await page.locator("#f-value").fill("MMXXVI");await page.locator("#f-mode").selectOption("decode");assert.equal(await page.locator(".result .value").innerText(),"2026");
await page.goto(base+"?tool=paper-size-converter");await page.locator("#f-orientation").selectOption("landscape");assert.match(await page.locator(".result .value").innerText(),/297 × 210 mm/);
await page.close();
});

await t.test("Batch 7 all 20 Developer & Text utility views render guides, presets, FAQs and pass WCAG 2.1 A/AA",async()=>{
const page=await browser.newPage({viewport:{width:1280,height:800},bypassCSP:true});
await page.goto(base);await page.addScriptTag({content:axeSource});
const tools=[["word-counter","Word Counter"],["character-counter","Character Counter"],["sentence-counter","Sentence Counter"],["paragraph-counter","Paragraph Counter"],["reading-time-calculator","Reading Time Calculator"],["case-converter","Case Converter"],["text-reverser","Text Reverser"],["duplicate-line-remover","Duplicate Line Remover"],["text-compare-diff","Text Compare / Diff Tool"],["whitespace-cleaner","Whitespace Cleaner"],["line-sorter","Line Sorter"],["text-to-slug-generator","Text-to-Slug Generator"],["html-entity-encoder-decoder","HTML Entity Encoder / Decoder"],["url-encoder-decoder","URL Encoder / Decoder"],["base64-encoder-decoder","Base64 Encoder / Decoder"],["json-formatter-validator","JSON Formatter & Validator"],["html-formatter","HTML Formatter"],["css-formatter","CSS Formatter"],["javascript-formatter","JavaScript Formatter"],["html-css-js-minifier","HTML/CSS/JS Minifier"]];
assert.equal(await page.locator("#tool-links a").count(),220);
for(const [id,name] of tools){
 await page.goto(base+"?tool="+id);await page.addScriptTag({content:axeSource});
 await page.getByRole("heading",{name,exact:true}).waitFor();
 assert.ok(await page.locator("#formula-panel ol li").count()>=5,id+" steps");
 assert.ok(await page.locator(".seo-content details").count()>=4,id+" FAQs");
 assert.equal(await page.locator(".preset-buttons button").count(),3,id+" presets");
 const audit=await runAxeAudit(page);
 assert.deepEqual(audit.violations.map(v=>({id:v.id,impact:v.impact,description:v.help})),[],id+" accessibility");
}
await page.goto(base+"?tool=json-formatter-validator");
await page.locator("#f-text").fill('{"bad":}');
await page.locator("#f-mode").selectOption("pretty");
assert.match(await page.locator(".result .sub").innerText(),/Invalid JSON/);
await page.goto(base+"?tool=url-encoder-decoder");
await page.locator("#f-text").fill("broken%2");
await page.locator("#f-mode").selectOption("decode");
assert.match(await page.locator(".result .sub").innerText(),/Malformed URL/);
await page.goto(base+"?tool=base64-encoder-decoder");
await page.locator("#f-text").fill("%%%=");
await page.locator("#f-mode").selectOption("decode");
assert.match(await page.locator(".result .sub").innerText(),/Malformed Base64/);
await page.goto(base+"?tool=word-counter");
await page.locator("#f-text").fill("   ");
assert.match(await page.locator(".result .sub").innerText(),/cannot be empty/);
await page.close();
});

await t.test("Batch 8 all 20 tools render five-step guides, four FAQs, three presets and pass WCAG 2.1 A/AA",async()=>{
const page=await browser.newPage({viewport:{width:1280,height:800},bypassCSP:true});
await page.goto(base);await page.addScriptTag({content:axeSource});
const tools=[["uuid-generator","UUID Generator"],["regex-tester","Regex Tester (safe local matching)"],["color-code-converter","Color Code Converter (HEX/RGB/HSL)"],["unix-timestamp-unit-helper","Unix Timestamp Unit Helper"],["markdown-previewer","Markdown Previewer"],["gpa-calculator","GPA Calculator"],["cgpa-calculator","CGPA Calculator"],["grade-calculator","Grade Calculator"],["exam-percentage-calculator","Exam Percentage Calculator"],["marks-required-calculator","Marks Required Calculator"],["weighted-grade-calculator","Weighted Grade Calculator"],["final-exam-grade-calculator","Final Exam Grade Calculator"],["semester-gpa-planner","Semester GPA Planner"],["attendance-percentage-calculator","Attendance Percentage Calculator"],["study-time-planner","Study Time Planner"],["reading-schedule-planner","Reading Schedule Planner"],["assignment-grade-tracker","Assignment Grade Tracker"],["concrete-volume-calculator","Concrete Volume Calculator"],["brick-quantity-estimator","Brick Quantity Estimator"],["cement-sand-aggregate-estimator","Cement / Sand / Aggregate Estimator"]];
assert.equal(await page.locator("#tool-links a").count(),220);
for(const [id,name] of tools){
 await page.goto(base+"?tool="+id);await page.addScriptTag({content:axeSource});
 await page.getByRole("heading",{name,exact:true}).waitFor();
 assert.ok(await page.locator("#formula-panel ol li").count()>=5,id+" steps");
 assert.ok(await page.locator(".seo-content details").count()>=4,id+" FAQs");
 assert.equal(await page.locator(".preset-buttons button").count(),3,id+" presets");
 const audit=await runAxeAudit(page);
 assert.deepEqual(audit.violations.map(v=>({id:v.id,impact:v.impact,description:v.help})),[],id+" accessibility");
}
await page.goto(base+"?tool=markdown-previewer");
await page.locator("#f-markdown").fill("<script>alert(1)</script>\n# Safe heading");
await page.locator("#f-mode").selectOption("render");
await page.getByRole("heading",{name:"Safe heading",exact:true}).waitFor();
assert.equal(await page.locator("#markdown-preview script").count(),0);
assert.match(await page.locator("#markdown-preview").innerText(),/script/);
await page.goto(base+"?tool=uuid-generator");
await page.locator("#f-count").selectOption("5");
assert.equal((await page.locator(".result .value").textContent()).trim().split("\n").length,5);
await page.goto(base+"?tool=unix-timestamp-unit-helper");
assert.equal(await page.locator(".result .value").innerText(),"1735689600000");
await page.goto(base+"?tool=color-code-converter");
assert.match(await page.locator("#metrics").innerText(),/rgb\(35, 128, 90\)/);
await page.close();
});
await t.test("Batch 9 all 15 Lifestyle & Construction tools render five-step guides, four FAQs, presets and pass WCAG 2.1 A/AA",async()=>{
const page=await browser.newPage({viewport:{width:1280,height:800},bypassCSP:true});
await page.goto(base);await page.addScriptTag({content:axeSource});
const tools=[["paint-quantity-calculator","Paint Quantity Calculator"],["tile-quantity-calculator","Tile Quantity Calculator"],["flooring-material-estimator","Flooring Material Estimator"],["roofing-area-calculator","Roofing Area Calculator"],["room-area-calculator","Room Area Calculator"],["wall-area-calculator","Wall Area Calculator"],["gravel-volume-calculator","Gravel Volume Calculator"],["fence-material-estimator","Fence Material Estimator"],["fuel-cost-calculator","Fuel Cost Calculator"],["electricity-bill-estimator","Electricity Bill Estimator"],["bill-split-calculator","Bill Split Calculator"],["unit-price-comparator","Unit Price Comparator"],["sales-commission-calculator","Sales Commission Calculator"],["study-topic-organizer","Study Topic Organizer"],["qr-code-generator","QR Code Generator"]];
assert.equal(await page.locator("#tool-links a").count(),220);
for(const [id,name] of tools){await page.goto(base+"?tool="+id);await page.addScriptTag({content:axeSource});await page.getByRole("heading",{name,exact:true}).waitFor();assert.ok(await page.locator("#formula-panel ol li").count()>=5,id+" steps");assert.ok(await page.locator(".seo-content details").count()>=4,id+" FAQs");assert.equal(await page.locator(".preset-buttons button").count(),3,id+" presets");const audit=await runAxeAudit(page);assert.deepEqual(audit.violations.map(v=>({id:v.id,impact:v.impact,description:v.help})),[],id+" accessibility");}
await page.goto(base+"?tool=qr-code-generator");await page.locator("#markdown-preview img").waitFor();assert.match(await page.locator("#markdown-preview img").getAttribute("src"),/^data:image\/png;base64,/);assert.equal(await page.locator("#markdown-preview a[download]").count(),1);
await page.goto(base+"?tool=fuel-cost-calculator");assert.equal(await page.locator(".result .value").innerText(),"$33.00");
await page.goto(base+"?tool=electricity-bill-estimator");assert.equal(await page.locator(".result .value").innerText(),"$36.75");assert.equal(await page.locator("#f-currency option").count(),154);
await page.goto(base+"?tool=bill-split-calculator");await page.getByRole("heading",{name:"Bill Split Calculator",exact:true}).waitFor();await page.locator("#f-people").fill("3");await page.locator("#f-mode").selectOption("weighted");await page.locator("#f-weights").fill("50,30,20");await page.waitForFunction(()=>document.querySelector("#breakdown-table").innerText.includes("$60.00"));const splitText=await page.locator("#breakdown-table").innerText();assert.match(splitText,/\$60\.00/);assert.match(splitText,/\$36\.00/);assert.match(splitText,/\$24\.00/);
await page.goto(base+"?tool=fuel-cost-calculator");await page.locator("#global-context-panel > summary").click();await page.locator("#global-currency").selectOption("BDT");await page.waitForFunction(()=>/BDT|৳/.test(document.querySelector(".result .value").innerText));assert.equal(await page.locator("#f-price").inputValue(),"1.65");
await page.goto(base+"?tool=401k");assert.match(await page.locator(".result .value").innerText(),/^\$/);assert.match(await page.locator("#currency-context-note").innerText(),/IRS contribution and eligibility limits are not enforced/);
await page.locator("#global-context-panel > summary").click();await page.locator("#global-currency").selectOption("USD");
await page.close();
});

await t.test("Batch 10 all 15 sleep and activity tools expose disclaimers, guides, FAQs, presets and pass WCAG 2.1 A/AA",async()=>{const page=await browser.newPage({viewport:{width:1280,height:800},bypassCSP:true});const ids=["sleep-duration-calculator","bedtime-planner","wake-up-time-planner","sleep-schedule-consistency-tracker","sleep-log-summary","running-pace-calculator","running-speed-calculator","distance-time-pace-calculator","race-finish-time-predictor","race-split-calculator","walking-pace-calculator","hiking-time-estimator","cycling-speed-calculator","cycling-time-distance-calculator","swimming-pace-calculator"];await page.goto(base);await page.addScriptTag({content:axeSource});assert.equal(await page.locator("#tool-links a").count(),220);for(const id of ids){await page.goto(base+"?tool="+id);await page.addScriptTag({content:axeSource});await page.locator(".heading h2").waitFor();assert.ok(await page.locator("#formula-panel ol li").count()>=5,id+" steps");assert.ok(await page.locator(".seo-content details").count()>=4,id+" FAQs");assert.equal(await page.locator(".preset-buttons button").count(),3,id+" presets");assert.match(await page.locator("#note").innerText(),/Medical disclaimer/i,id+" disclaimer");const audit=await runAxeAudit(page);assert.deepEqual(audit.violations.map(v=>({id:v.id,impact:v.impact,description:v.help})),[],id+" accessibility");}await page.goto(base+"?tool=running-pace-calculator");await page.locator("#f-distance").fill("5");await page.locator("#f-minutes").fill("30");await page.waitForFunction(()=>document.querySelector(".result .value").textContent.includes("6:00"));await page.close();});

});


test("Batch 11 all 15 tools expose five-step guides, four FAQs, three presets and pass WCAG 2.1 A/AA",async()=>{const page=await browser.newPage({viewport:{width:1280,height:800},bypassCSP:true}),base="http://127.0.0.1:"+server.address().port,tools=[["swimming-interval-planner","Swimming Split Calculator"],["rowing-pace-calculator","Rowing Pace Calculator"],["exercise-session-duration-calculator","Session Duration Calculator"],["interval-training-timer","Interval Schedule Calculator"],["rest-interval-planner","Gap Duration Calculator"],["workout-session-planner-time-only","Time Block Planner"],["weekly-activity-minutes-tracker","Weekly Time Log Summary"],["activity-goal-progress-tracker","User-Defined Progress Calculator"],["step-to-distance-converter","Step-to-Distance Converter"],["distance-to-step-estimator","Distance-to-Step Estimator"],["elevation-gain-rate-calculator","Elevation Gain Rate Calculator"],["hiking-elevation-pace-calculator","Hiking Elevation Pace Calculator"],["breathing-exercise-timer","Pattern Duration Calculator"],["meditation-session-planner","Meditation Session Planner"],["hydration-log-tracker","Hydration Log Tracker"]];await page.goto(base);assert.equal(await page.locator("#tool-links a").count(),220);for(const [id,name] of tools){await page.goto(base+"?tool="+id);await page.addScriptTag({content:axeSource});await page.getByRole("heading",{name,exact:true}).waitFor();assert.ok(await page.locator("#formula-panel ol li").count()>=5,id+" steps");assert.ok(await page.locator(".seo-content details").count()>=4,id+" FAQs");assert.equal(await page.locator(".preset-buttons button").count(),3,id+" presets");if(id==="activity-goal-progress-tracker"){await page.locator("#f-goal").fill("150");await page.locator("#app form").evaluate(form=>form.requestSubmit());await page.waitForFunction(()=>/Informational arithmetic|not medical advice/i.test(document.querySelector("#note")?.innerText||""));}const note=await page.locator("#note").innerText();assert.match(note,id==="activity-goal-progress-tracker"?/Informational arithmetic|not medical advice/i:/not medical advice|Informational/i,id+" disclaimer");const audit=await runAxeAudit(page);assert.deepEqual(audit.violations.map(v=>({id:v.id,impact:v.impact,description:v.help})),[],id+" accessibility");}await page.close();});


test("Final release audit: all 220 unique tool routes render and pass WCAG 2.1 A/AA",async()=>{const page=await browser.newPage({viewport:{width:1365,height:900},bypassCSP:true}),base="http://127.0.0.1:"+server.address().port;await page.goto(base);const links=await page.locator("#tool-links a").evaluateAll(as=>as.map(a=>a.getAttribute("href")));assert.equal(links.length,220);assert.equal(new Set(links).size,220);const titles=new Set(),descriptions=new Set(),canonicals=new Set();for(const href of links){await page.goto(base+href);await page.addScriptTag({content:axeSource});await page.locator("#app .heading h1, #app .heading h2").waitFor();await page.locator("#tool-structured-data").waitFor({state:"attached"});const heading=await page.locator("#app .heading h1, #app .heading h2").first().innerText();await page.waitForFunction(()=>{const h=document.querySelector("#app .heading h1, #app .heading h2")?.innerText?.trim()||"";const t=document.title;return !!h&&t.includes(h)&&t.includes("FinPulse Hub")&&t.length<=65;},{timeout:10000}).catch(()=>{});const meta=await page.evaluate(()=>({title:document.title,description:document.querySelector('meta[name="description"]')?.content||"",canonical:document.querySelector('link[rel="canonical"]')?.href||"",schema:JSON.parse(document.querySelector("#tool-structured-data")?.textContent||"null")}));assert.ok(meta.title.includes(heading)&&meta.title.includes("FinPulse Hub")&&meta.title.length<=65,href+" CTR title (actual: "+JSON.stringify(meta.title)+", heading: "+JSON.stringify(heading)+", length: "+meta.title.length+")");assert.ok(meta.description.length>80&&meta.description.length<=180,href+" meta description");assert.ok(!descriptions.has(meta.description),href+" unique meta description");descriptions.add(meta.description);assert.ok(!titles.has(meta.title),href+" unique title");titles.add(meta.title);const graph=meta.schema?.["@graph"]||[];assert.ok(graph.some(x=>x["@type"]==="SoftwareApplication"),href+" SoftwareApplication schema");const faq=graph.find(x=>x["@type"]==="FAQPage")?.mainEntity||[];assert.ok(faq.length>=1,href+" FAQPage schema");assert.equal(faq.length,await page.locator(".seo-content details").count(),href+" FAQ content parity");assert.equal(graph[0].url,meta.canonical,href+" schema canonical URL");assert.ok(!canonicals.has(meta.canonical),href+" unique canonical URL");canonicals.add(meta.canonical);const audit=await runAxeAudit(page);assert.deepEqual(audit.violations.map(v=>({id:v.id,impact:v.impact,description:v.help})),[],href+" accessibility");}await page.close();});


test("Reset restores default inputs across representative tool families",async()=>{
 const page=await browser.newPage({viewport:{width:1280,height:800},bypassCSP:true});
 const base="http://127.0.0.1:"+server.address().port;
 const routes=["loan","basic-arithmetic","age-calculator","temperature-converter","word-counter","gpa-calculator","paint-quantity-calculator","fuel-cost-calculator","sleep-duration-calculator","hydration-log-tracker"];
 for(const id of routes){
  await page.goto(base+"?tool="+id);
  await page.locator("#form").waitFor();
  const field=page.locator("#form input:not([type=hidden]):not([type=range]):not([type=checkbox]):not([type=radio]),#form textarea,#form select").first();
  await field.waitFor();
  const tag=await field.evaluate(el=>el.tagName);
  const type=await field.getAttribute("type");
  const defaults=await field.evaluate(el=>el.tagName==="SELECT"?(el.querySelector("option:checked")?.value??""):el.value);
  if(tag==="SELECT"){
   const options=await field.locator("option").evaluateAll(xs=>xs.map(x=>x.value).filter(Boolean));
   const alternative=options.find(x=>x!==defaults);
   if(!alternative)continue;
   await field.selectOption(alternative);
  }else if(type==="number"){
   const current=await field.inputValue();
   await field.fill(String((Number(current)||0)+1));
  }else if(type==="date")await field.fill("2020-01-02");
  else if(type==="time")await field.fill("10:15");
  else if(type==="datetime-local")await field.fill("2020-01-02T10:15");
  else await field.fill("sector-one-edge");
  await page.locator("#reset").click();
  const selector=await field.evaluate(el=>el.id?"#"+el.id:null);
  assert.ok(selector,id+" reset field must have an ID");
  await page.waitForFunction(({selector,expected})=>document.querySelector(selector)?.value===expected,{selector,expected:defaults});
  assert.equal(await field.inputValue(),defaults,id+" reset should restore the default input");
 }
 await page.close();
});

test.after(async()=>{if(browser)await browser.close();if(server)await new Promise(r=>server.close(r))});
