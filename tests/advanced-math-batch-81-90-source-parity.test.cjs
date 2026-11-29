"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const M=require("../advanced-math-core.js"),old=global.window;
global.window={FinPulseAdvancedMath:M};require("../advanced-math-tools.js");const runtime=global.window.FinPulseAdvancedMathTools.registry;
if(old===undefined)delete global.window;else global.window=old;
const ids=["series-sum","permutation","combination","probability","mean-median-mode","variance-standard-deviation","z-score","correlation","linear-regression","confidence-interval"],locales=["hi","ar","ur","zh-CN","ja","ru"];\nconst canonical=require("../translations/load-tool-content.cjs");\nconst batch={records:canonical.tools.filter(x=>ids.includes(x.id))};
const ids=["series-sum","permutation","combination","probability","mean-median-mode","variance-standard-deviation","z-score","correlation","linear-regression","confidence-interval"],locales=["hi","ar","ur","zh-CN","ja","ru"];
test("L4 source registry contains ten complete English records and 60 locale slots",()=>{
 assert.equal(batch.records.length,10);
 for(const id of ids){const r=batch.records.find(x=>x.id===id);assert.ok(r);for(const g of ["description","inputs","results","explanations","faqs","seo","errors","accessibility","guide","numericConstraints"])assert.ok(r.source[g],id+" missing "+g);assert.deepEqual(Object.keys(r.locales).sort(),locales.sort());for(const l of locales)assert.equal(r.locales[l].status,"not-started");}
});
for(const id of ids)test(id+": source inputs, formula, guide steps and accessibility match runtime",()=>{
 const s=batch.records.find(x=>x.id===id).source,t=runtime.find(x=>x.id===id);assert.ok(t);
 assert.deepEqual(s.inputs.map(x=>[x.key,x.label]),t.f.map(x=>[x[0],x[1]]));
 assert.equal(s.explanations.formula,t.formula);
 assert.deepEqual(s.guide.steps.map(x=>x.body),t.steps);
 assert.equal(s.guide.sections[0].body,t.formula);
 assert.deepEqual(s.accessibility.controlLabels.map(x=>[x.key,x.label]),t.f.map(x=>[x[0],x[1]]));
 assert.ok(s.numericConstraints.rule.length>15);
 const defaults=Object.fromEntries(t.f.map(x=>[x[0],x[2]])),result=t.run(defaults);
 assert.equal(s.results.summary,result.label,"default result summary");
 assert.deepEqual(s.results.metrics.map(x=>x.label),result.metrics.map(x=>x[0]),"default result metric labels");
 assert.equal(Boolean(s.results.chart),Boolean(result.series),"chart metadata parity");
});
test("series sum formulas and edge constraints",()=>{assert.equal(M.series(2,3,8,"arithmetic").sum,100);assert.equal(M.series(2,1,8,"geometric").sum,16);assert.equal(M.series(2,2,4,"geometric").sum,30);assert.throws(()=>M.series(2,2,0,"arithmetic"));assert.throws(()=>M.series(2,2,100001,"arithmetic"));assert.throws(()=>M.series(2,2,100000,"geometric"));});
test("permutation and combination values, empty selection and domain",()=>{assert.equal(M.permutation(8,3),336);assert.equal(M.permutation(8,0),1);assert.equal(M.combination(8,3),56);assert.equal(M.combination(8,5),56);assert.equal(M.combination(8,0),1);assert.throws(()=>M.permutation(5,6));assert.throws(()=>M.combination(171,1));});
test("independent event probability modes and boundaries",()=>{assert.equal(M.probability(.4,.3,"and"),.12);assert.ok(Math.abs(M.probability(.4,.3,"or")-.58)<1e-12);assert.ok(Math.abs(M.probability(.4,.3,"neither")-.42)<1e-12);assert.throws(()=>M.probability(-.1,.2,"and"));assert.throws(()=>M.probability(.2,.3,"bad"));});
test("mean median mode handles even/odd sets and tied/no modes",()=>{assert.equal(M.stats([1,2,3,4,5]).median,3);assert.equal(M.stats([1,2,3,4]).median,2.5);assert.deepEqual(M.stats([1,2,2,3,3]).modes,[2,3]);assert.deepEqual(M.stats([1,2,3]).modes,[]);});
test("population and sample variance use n and n-1",()=>{assert.equal(M.variance([1,2,3,4,5],"population").variance,2);assert.equal(M.variance([1,2,3,4,5],"sample").variance,2.5);assert.throws(()=>M.variance([1],"sample"));});
test("z-score signs and positive standard deviation",()=>{assert.equal(M.zScore(85,70,10),1.5);assert.equal(M.zScore(50,70,10),-2);assert.throws(()=>M.zScore(1,0,0));});
test("correlation handles perfect positive/negative and constant input",()=>{assert.ok(Math.abs(M.correlation([1,2,3,4,5],[2,4,6,8,10])-1)<1e-12);assert.ok(Math.abs(M.correlation([1,2,3,4,5],[10,8,6,4,2])+1)<1e-12);assert.throws(()=>M.correlation([1,1,1],[2,3,4]));});
test("linear regression slope, intercept, R squared and constant X",()=>{const r=M.regression([1,2,3,4,5],[2,4,6,8,10]);assert.ok(Math.abs(r.slope-2)<1e-12);assert.ok(Math.abs(r.intercept)<1e-12);assert.ok(Math.abs(r.rSquared-1)<1e-12);assert.throws(()=>M.regression([1,1,1],[2,3,4]));});
test("z-based confidence interval supported levels and bounds",()=>{const r=M.confidence(50,8,64,95);assert.ok(Math.abs(r.margin-1.959963984540054)<1e-12);assert.equal(r.lower,50-r.margin);assert.equal(r.upper,50+r.margin);assert.equal(M.confidence(1,1,2,90).level,90);assert.equal(M.confidence(1,1,2,99).level,99);assert.throws(()=>M.confidence(1,1,1,95));assert.throws(()=>M.confidence(1,1,2,80));});
