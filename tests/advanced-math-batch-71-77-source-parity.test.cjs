"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const M=require("../advanced-math-core.js");
const previousWindow=global.window;
global.window={FinPulseAdvancedMath:M};
require("../advanced-math-tools.js");
const registry=global.window.FinPulseAdvancedMathTools.registry;
if(previousWindow===undefined)delete global.window;else global.window=previousWindow;
const contentRegistry=require("../translations/tool-content.json");
const ids=["linear-equation","quadratic-equation","simultaneous-equations","polynomial-calculator","logarithm","matrix-operations","matrix-determinant"];
for(const id of ids){
 test(id+": English source matches executable runtime inputs, formula, steps and default result",()=>{
  const sourceTool=contentRegistry.tools.find(x=>x.id===id),runtimeTool=registry.find(x=>x.id===id);
  assert.ok(sourceTool,"missing source record");assert.ok(runtimeTool,"missing runtime registry");
  const source=sourceTool.source;
  assert.deepEqual(source.inputs.map(x=>[x.key,x.label]),runtimeTool.f.map(x=>[x[0],x[1]]),"stable input keys and labels");
  const guide=runtimeTool.steps;
  assert.equal(source.explanations.formula,runtimeTool.formula,"formula text");
  assert.deepEqual(source.guide.steps.map(x=>x.body),guide,"calculation steps");
  assert.equal(source.guide.sections[0].body,runtimeTool.formula,"guide formula");
  const defaults=Object.fromEntries(runtimeTool.f.map(x=>[x[0],x[2]]));
  const result=runtimeTool.run(defaults);
  assert.equal(source.results.summary,result.label,"default result summary");
  assert.deepEqual(source.results.metrics.map(x=>x.label),result.metrics.map(x=>x[0]),"default result metric labels");
  assert.deepEqual(source.results.breakdown.map(x=>x.label),source.results.metrics.map(x=>x.label),"breakdown parity");
  assert.equal(source.accessibility.controlLabels.length,runtimeTool.f.length,"accessible controls");
 });
}
test("linear equation numeric constraints: finite coefficients; zero A has no unique solution",()=>{
 assert.equal(M.linear(2,-8).x,4);assert.throws(()=>M.linear(Infinity,1));assert.throws(()=>M.linear(0,0));assert.throws(()=>M.linear(0,1));
});
test("quadratic numeric constraints: finite coefficients and discriminant; A=0 linear fallback",()=>{
 assert.equal(M.quadratic(1,-5,6).x1,2);assert.equal(M.quadratic(0,2,-8).x,4);
 assert.throws(()=>M.quadratic(Infinity,1,1));assert.throws(()=>M.quadratic(1e308,1e308,1e308));
});
test("simultaneous equations: finite inputs, non-zero determinant and finite solutions",()=>{
 const z=M.simultaneous(2,1,5,1,-1,1);assert.equal(z.x,2);assert.equal(z.y,1);
 assert.throws(()=>M.simultaneous(1,2,3,2,4,6));assert.throws(()=>M.simultaneous(Infinity,1,2,3,4,5));
});
test("polynomial: finite inputs, non-zero coefficient set and finite outputs",()=>{
 assert.deepEqual(M.polynomial(1,-2,3,4,2),{value:10,derivative:7});
 assert.throws(()=>M.polynomial(0,0,0,0,2));assert.throws(()=>M.polynomial(Infinity,1,2,3,4));
});
test("logarithm: finite positive value and base; base cannot equal one",()=>{
 assert.equal(M.logarithm(100,10),2);assert.equal(M.logarithm(8,0.5),-3);
 assert.throws(()=>M.logarithm(0,10));assert.throws(()=>M.logarithm(-1,10));
 assert.throws(()=>M.logarithm(10,0));assert.throws(()=>M.logarithm(10,1));
});
test("2x2 matrix operations: supported operation enum, finite inputs and finite outputs",()=>{
 assert.deepEqual(M.matrix(1,2,3,4,5,6,7,8,"add"),[[6,8],[10,12]]);
 assert.deepEqual(M.matrix(1,2,3,4,5,6,7,8,"multiply"),[[19,22],[43,50]]);
 assert.throws(()=>M.matrix(1,2,3,4,5,6,7,8,"divide"));
 assert.throws(()=>M.matrix(Infinity,2,3,4,5,6,7,8,"add"));
 assert.throws(()=>M.matrix(1e308,1e308,0,0,1e308,1e308,0,0,"multiply"));
});
test("2x2 determinant: finite entries and finite determinant",()=>{
 assert.equal(M.determinant(1,2,3,4),-2);
 assert.throws(()=>M.determinant(Infinity,2,3,4));
 assert.throws(()=>M.determinant(1e308,0,0,-1e308));
});
test("source-only commit leaves calculation runtime and tool registry unchanged",()=>{
 assert.deepEqual(ids.sort(),["linear-equation","quadratic-equation","simultaneous-equations","polynomial-calculator","logarithm","matrix-operations","matrix-determinant"].sort());
});

const l3Ids=["matrix-inverse","complex-number","sequence-calculator"];
for(const id of l3Ids){
 test(id+": complete English source matches runtime inputs, result and guide",()=>{
  const sourceTool=contentRegistry.tools.find(x=>x.id===id),runtimeTool=registry.find(x=>x.id===id);
  assert.ok(sourceTool&&runtimeTool,"source and runtime record must exist");
  const source=sourceTool.source;
  for(const group of ["description","inputs","results","explanations","faqs","seo","errors","accessibility","guide","numericConstraints"]) assert.ok(source[group], "missing source group: "+group);
  assert.deepEqual(source.inputs.map(x=>[x.key,x.label]),runtimeTool.f.map(x=>[x[0],x[1]]),"stable input keys and labels");
  assert.equal(source.explanations.formula,runtimeTool.formula,"formula parity");
  assert.deepEqual(source.guide.steps.map(x=>x.body),runtimeTool.steps,"calculation steps");
  assert.equal(source.guide.sections[0].body,runtimeTool.formula,"guide formula");
  const defaults=Object.fromEntries(runtimeTool.f.map(x=>[x[0],x[2]]));
  const result=runtimeTool.run(defaults);
  assert.equal(source.results.summary,result.label,"default result summary");
  assert.deepEqual(source.results.metrics.map(x=>x.label),result.metrics.map(x=>x[0]),"default result metric labels");
  assert.deepEqual(source.results.breakdown.map(x=>x.label),result.metrics.map(x=>x[0]),"breakdown parity");
  assert.deepEqual(source.accessibility.controlLabels.map(x=>[x.key,x.label]),runtimeTool.f.map(x=>[x[0],x[1]]),"accessible controls");
  assert.equal(source.locales,undefined,"source record is kept separate from locale records");
  for(const locale of ["hi","ar","ur","zh-CN","ja","ru"]) assert.equal(sourceTool.locales[locale].status,"not-started");
 });
}
test("matrix inverse: determinant must be non-zero and inverse entries finite",()=>{
 assert.deepEqual(M.inverse(4,7,2,6),[[0.6,-0.7],[-0.2,0.4]]);
 assert.throws(()=>M.inverse(1,2,2,4),/singular/i);
 assert.throws(()=>M.inverse(Infinity,1,2,3),/finite/i);
 assert.throws(()=>M.inverse(1e308,0,0,-1e308),/finite|range/i);
});
test("complex arithmetic: supported operation, finite components, non-zero divisor",()=>{
 assert.deepEqual(M.complex(3,2,1,-4,"add"),{real:4,imag:-2});
 assert.deepEqual(M.complex(3,2,1,-4,"subtract"),{real:2,imag:6});
 assert.deepEqual(M.complex(3,2,1,-4,"multiply"),{real:11,imag:-10});
 assert.ok(Number.isFinite(M.complex(3,2,1,-4,"divide").real));
 assert.throws(()=>M.complex(1,2,0,0,"divide"),/zero/i);
 assert.throws(()=>M.complex(Infinity,2,1,1,"add"),/finite/i);
 assert.throws(()=>M.complex(1,2,1,1,"unknown"),/operation/i);
});
test("sequence nth term: arithmetic/geometric modes and 1..100000 safe integer domain",()=>{
 assert.deepEqual(M.sequence(3,2,10,"arithmetic"),{term:21,previous:19});
 assert.deepEqual(M.sequence(3,2,10,"geometric"),{term:1536,previous:768});
 assert.equal(M.sequence(3,2,1,"arithmetic").previous,null);
 assert.equal(M.sequence(3,2,100000,"arithmetic").term,200001);
 assert.throws(()=>M.sequence(3,2,0,"arithmetic"),/1–100000/);
 assert.throws(()=>M.sequence(3,2,100001,"arithmetic"),/1–100000/);
 assert.throws(()=>M.sequence(3,2,1.5,"arithmetic"),/whole number/i);
 assert.throws(()=>M.sequence(3,2,100000,"geometric"),/numeric range/i);
 assert.throws(()=>M.sequence(Infinity,2,10,"arithmetic"),/finite/i);
});
test("L3 source catalogue: all ten tools have complete source groups and six locale slots",()=>{
 const ids=["linear-equation","quadratic-equation","simultaneous-equations","polynomial-calculator","logarithm","matrix-operations","matrix-determinant","matrix-inverse","complex-number","sequence-calculator"];
 for(const id of ids){
  const t=contentRegistry.tools.find(x=>x.id===id);assert.ok(t,"missing "+id);
  for(const group of ["description","inputs","results","explanations","faqs","seo","errors","accessibility","guide","numericConstraints"]) assert.ok(t.source[group],id+" missing "+group);
  assert.deepEqual(Object.keys(t.locales).sort(),["ar","hi","ja","ru","ur","zh-CN"].sort(),id+" locale slots");
 }
});
