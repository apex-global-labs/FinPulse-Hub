"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs");
test("Finance SEO Batch 14 contains five distinct, complete tool records",()=>{
 const app=fs.readFileSync("app.js","utf8"),m=app.match(/const FINANCE_SEO_CONTENT\s*=\s*(\{[\s\S]*?\n\});\s*function buildToolMetadata/);assert.ok(m,"existing SEO content map found");
 const map=Function("return ("+m[1]+")")();
 const names={
  "business-roi":"Business ROI Calculator",
  "cash-flow":"Cash Flow Projection Calculator",
  "rental-yield":"Rental Yield Calculator",
  "emergency-fund":"Emergency Fund Calculator",
  "net-worth":"Net Worth Calculator"
 };
 const ids=Object.keys(names);assert.equal(ids.length,5);assert.equal(new Set(ids).size,5);
 for(const id of ids){const x=map[id];assert.ok(x,id+" SEO record missing");for(const k of ["title","description","intro","formula","example","assumptions","exclusions","faqs"])assert.ok(typeof x[k]==="string"?x[k].trim():x[k],id+" missing "+k);assert.ok(x.title.includes(names[id]),id+" title must include visible tool name");assert.ok(x.description.length>=80&&x.description.length<=160,id+" description length");assert.ok(x.intro.length>=80,id+" intro specificity");assert.ok(x.formula.length>=25,id+" formula/rule detail");assert.ok(x.example.length>=30,id+" worked example");assert.ok(x.assumptions.length>=40,id+" assumptions");assert.ok(x.exclusions.length>=40,id+" exclusions");assert.equal(x.faqs.length,4,id+" FAQ count");assert.equal(new Set(x.faqs.map(f=>f[0].toLowerCase())).size,4,id+" FAQ uniqueness");assert.ok(x.faqs.every(f=>f.length===2&&f[0].trim()&&f[1].trim()),id+" FAQ pairs");}
});
