"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const M=require("../advanced-math-core.js");
const near=(actual,expected,tolerance=1e-10)=>assert.ok(Math.abs(actual-expected)<=tolerance,String(actual)+" != "+String(expected));

test("Math SEO Batch 4 worked examples and domain boundaries",async t=>{
 await t.test("logarithm domain and change of base",()=>{near(M.logarithm(8,2),3);near(M.logarithm(100,10),2);near(M.logarithm(9,3),2);assert.throws(()=>M.logarithm(0,10));assert.throws(()=>M.logarithm(2,1));assert.throws(()=>M.logarithm(2,-2))});
 await t.test("2x2 matrix operations",()=>{assert.deepEqual(M.matrix(1,2,3,4,5,6,7,8,"add"),[[6,8],[10,12]]);assert.deepEqual(M.matrix(1,2,3,4,5,6,7,8,"subtract"),[[-4,-4],[-4,-4]]);assert.deepEqual(M.matrix(1,2,3,4,5,6,7,8,"multiply"),[[19,22],[43,50]]);assert.throws(()=>M.matrix(1,2,3,4,5,6,7,8,"bad"))});
 await t.test("2x2 determinant and inverse",()=>{assert.equal(M.determinant(1,2,3,4),-2);const z=M.inverse(4,7,2,6);near(z[0][0],.6);near(z[0][1],-.7);near(z[1][0],-.2);near(z[1][1],.4);assert.throws(()=>M.inverse(1,2,2,4))});
 await t.test("complex arithmetic",()=>{assert.deepEqual(M.complex(3,2,1,-4,"add"),{real:4,imag:-2});assert.deepEqual(M.complex(3,2,1,-4,"multiply"),{real:11,imag:-10});const z=M.complex(3,2,1,-4,"divide");near(z.real,-5/17);near(z.imag,14/17);assert.throws(()=>M.complex(1,2,0,0,"divide"))});
 await t.test("arithmetic and geometric sequence terms",()=>{assert.equal(M.sequence(3,2,10,"arithmetic").term,21);assert.equal(M.sequence(2,3,4,"geometric").term,54);assert.equal(M.sequence(3,2,1,"arithmetic").previous,null);assert.throws(()=>M.sequence(2,3,0,"geometric"));assert.throws(()=>M.sequence(2,3,100001,"geometric"))});
 await t.test("finite arithmetic and geometric series",()=>{assert.equal(M.series(2,3,4,"arithmetic").sum,26);assert.equal(M.series(2,2,4,"geometric").sum,30);assert.equal(M.series(5,1,4,"geometric").sum,20);assert.throws(()=>M.series(2,3,0,"geometric"))});
 await t.test("permutations and combinations",()=>{assert.equal(M.permutation(5,2),20);assert.equal(M.combination(5,2),10);assert.equal(M.permutation(5,0),1);assert.equal(M.combination(5,0),1);assert.throws(()=>M.permutation(5,6));assert.throws(()=>M.combination(171,2))});
 await t.test("independent-event probabilities",()=>{near(M.probability(.4,.3,"and"),.12);near(M.probability(.4,.3,"or"),.58);near(M.probability(.4,.3,"neither"),.42);assert.throws(()=>M.probability(1.2,.3,"and"));assert.throws(()=>M.probability(.4,.3,"exclusive"))});
});

test("Math SEO Batch 4 content records are complete and tool-specific",()=>{
 const app=fs.readFileSync("app.js","utf8");
 const match=app.match(/const FINANCE_SEO_CONTENT=(\{[\s\S]*?\n\});\nfunction buildToolMetadata/);
 assert.ok(match,"SEO content map can be located");
 const content=Function("return ("+match[1]+")")();
 const ids=["logarithm","matrix-operations","matrix-determinant","matrix-inverse","complex-number","sequence-calculator","series-sum","permutation","combination","probability"];
 assert.equal(ids.filter(id=>content[id]).length,ids.length);
 for(const id of ids){
  const item=content[id];
  for(const key of ["title","description","intro","formula","example","assumptions","exclusions","faqs"]) assert.ok(item[key],id+" missing "+key);
  assert.ok(item.title.startsWith("Free "),id+" title should identify a free calculator");
  assert.ok(item.description.length>=80&&item.description.length<=160,id+" meta description length");
  assert.equal(item.faqs.length,4,id+" should have four FAQs");
  assert.equal(new Set(item.faqs.map(f=>f[0].trim().toLowerCase())).size,4,id+" FAQ questions must be unique");
  assert.ok(item.faqs.every(f=>f.length===2&&f[0].length>12&&f[1].length>20),id+" FAQ answers must be useful");
 }
});
