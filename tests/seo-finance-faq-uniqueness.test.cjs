"use strict";
// Portfolio-wide guard: all 220 stable IDs have four FAQs, with 880 unique questions and unique title/description pairs.
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs");
test("Finance SEO FAQ questions are specific and unique across the 34 audited pages",()=>{
 const app=fs.readFileSync("app.js","utf8");
 const match=app.match(/const FINANCE_SEO_CONTENT\s*=\s*(\{[\s\S]*?\n\});\s*function buildToolMetadata/);
 assert.ok(match,"existing SEO content map found");
 const map=Function("return ("+match[1]+")")();
 const ids=["simple-interest","income-tax","sales-tax","vat-gst","currency","tip","car","amortization","freelance","margin","affordability","payoff","refinance","personal-loan","student-loan","retirement","401k","ira","inflation","cd","apy","tax","tax-refund","salary","paycheck","payroll","overtime","discount","exchange-fees","transfer-compare","freelance-project","freelancer-net-income","markup","break-even"];
 const all=[];
 for(const id of ids){
  const x=map[id];assert.ok(x,id+" SEO record missing");assert.equal(x.faqs.length,4,id+" FAQ count");
  const questions=x.faqs.map(f=>f[0].trim().toLowerCase());
  assert.equal(new Set(questions).size,4,id+" questions must be unique");
  for(const q of questions){assert.ok(!["which inputs affect the estimate?","what is outside the calculation?","is this a guaranteed quote or final decision?"].includes(q),id+" still contains a generic shared FAQ");all.push(q);}
 }
 assert.equal(new Set(all).size,all.length,"the 34 finance pages must not repeat FAQ question wording");
 const keys=Object.keys(map);
 assert.equal(keys.length,220,"the canonical SEO object should contain 220 stable tool IDs");
 for(const id of keys){
  const occurrences=[...match[1].matchAll(new RegExp('"'+id+'":','g'))].length;
  assert.equal(occurrences,1,id+" must have exactly one literal SEO record");
 }
 assert.ok(!/const batchFaqs\\s*=/.test(app),"legacy duplicate FAQ registry must not be loaded in app.js");
 const registry=JSON.parse(fs.readFileSync("tool-category-mapping.json","utf8"));
 assert.equal(registry.tools.length,220,"canonical directory must contain 220 tools");
 const allQuestions=registry.tools.flatMap(tool=>map[tool.id].faqs.map(f=>f[0].trim().toLowerCase()));
 assert.equal(allQuestions.length,880,"220 tools × four FAQs");
 assert.equal(new Set(allQuestions).size,880,"all 880 FAQ questions must be unique across the 220-tool portfolio");
 assert.equal(new Set(registry.tools.map(tool=>map[tool.id].title.trim().toLowerCase())).size,220,"all tool titles must be unique");
 assert.equal(new Set(registry.tools.map(tool=>map[tool.id].description.trim().toLowerCase())).size,220,"all meta descriptions must be unique");
});
