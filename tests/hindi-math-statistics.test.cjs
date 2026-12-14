const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const MathCore=require("../math-core.js");
const AdvancedMath=require("../advanced-math-core.js");

function buildRegistry(locale="hi"){
 const listeners={};
 const context={
  console,Intl,Math,Number,String,Array,Object,Map,Set,Date,JSON,RegExp,Error,
  FinPulseMath:MathCore,FinPulseAdvancedMath:AdvancedMath,
  FinPulseGlobalContext:{get:()=>({locale}),formatNumber:(n,o)=>new Intl.NumberFormat("hi-IN",o).format(n)},
  addEventListener:(name,fn)=>{(listeners[name]??=[]).push(fn)},
  dispatchEvent:()=>{}
 };
 context.window=context;
 for(const file of ["math-tools.js","advanced-math-tools.js","math-statistics-hi.js"])
  vm.runInNewContext(fs.readFileSync(file,"utf8"),context,{filename:file});
 return {context,listeners};
}

test("Hindi localization covers all 45 Math & Statistics tools",()=>{
 const {context}=buildRegistry("hi");
 const all=[...context.FinPulseMathTools.registry,...context.FinPulseAdvancedMathTools.registry];
 assert.equal(all.length,45);
 assert.equal(new Set(all.map(x=>x.id)).size,45);
 assert.equal(context.FinPulseHindiMathStatistics.toolCount,45);
 for(const tool of all){
  assert.match(tool.n,/[^\x00-\x7F]/,tool.id+" name should be Hindi");
  assert.match(tool.desc,/[^\x00-\x7F]/,tool.id+" description should be Hindi");
  assert.ok(tool.seo.faqs.length>=2,tool.id+" FAQ coverage");
  assert.ok(tool.hiFormula&&tool.hiFormula.length===2,tool.id+" formula guide");
  assert.ok((tool.f||[]).every(field=>field[1]),tool.id+" field labels");
 }
});

test("Hindi mode translates select options, result headings, metric labels and FAQ content",()=>{
 const {context}=buildRegistry("hi");
 const basic=context.FinPulseMathTools.registry.find(x=>x.id==="basic-arithmetic");
 assert.deepEqual(Array.from(basic.f[1][4]),["+","-","×","÷"]);
 assert.equal(context.FinPulseHindiMathStatistics.optionLabels["+"] ,"जोड़ें");
 assert.equal(context.FinPulseHindiMathStatistics.errorMessages["Cannot divide by zero"],"शून्य से भाग नहीं दिया जा सकता।");
 assert.equal(context.FinPulseHindiMathStatistics.translateError("Denominator must be greater than zero"),"हर शून्य से अधिक होना चाहिए।");
 const result=basic.run({a:12,b:4,op:"+"});
 assert.equal(result.main,"16");
 assert.equal(result.label,"गणना का परिणाम");
 assert.equal(result.metrics[0][0],"संक्रिया");
 assert.match(basic.seo.faqs[0][0],/कौन-सी/);
});

test("switching back to English restores original names, labels, options and result headings",()=>{
 const {context,listeners}=buildRegistry("hi");
 const basic=context.FinPulseMathTools.registry.find(x=>x.id==="basic-arithmetic");
 context.FinPulseGlobalContext.get=()=>({locale:"en"});
 for(const fn of listeners["finpulse:global-context-change"]||[])fn();
 assert.equal(basic.n,"Basic Arithmetic Calculator");
 assert.equal(basic.f[0][1],"First number");
 assert.deepEqual(Array.from(basic.f[1][4]),["+","-","×","÷"]);
 assert.equal(basic.run({a:12,b:4,op:"+"}).label,"CALCULATION RESULT");
});

test("Hindi localization loads after math registries and its guide is discoverable",()=>{
 const html=fs.readFileSync("index.html","utf8"),sitemap=fs.readFileSync("sitemap.xml","utf8"),guide=fs.readFileSync("math-statistics-guide-hi.html","utf8"),pkg=JSON.parse(fs.readFileSync("package.json","utf8"));
 assert.ok(html.indexOf('src="advanced-math-tools.js"')<html.indexOf('src="math-statistics-hi.js"'));
 assert.ok(html.indexOf('src="math-statistics-hi.js"')<html.indexOf('src="app.js"'));
 assert.ok(html.includes('href="math-statistics-guide-hi.html"'));
 assert.ok(sitemap.includes("math-statistics-guide-hi.html"));\n const guideIds=[...guide.matchAll(/index\\.html\\?tool=([a-z0-9-]+)#tools/g)].map(x=>x[1]);\n assert.equal(guideIds.length,45);assert.equal(new Set(guideIds).size,45);
 assert.ok(pkg.scripts.check.includes("math-statistics-hi.js"));
 assert.ok(pkg.scripts.test.includes("hindi-math-statistics.test.cjs"));
});
