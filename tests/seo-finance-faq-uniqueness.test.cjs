"use strict";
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
 const literalKeys=[...match[1].matchAll(/^"([^"]+)":\s*\{/gm)].map(x=>x[1]);
 assert.equal(literalKeys.length,220,"the canonical SEO object should contain one literal record per stable tool ID");
 assert.equal(new Set(literalKeys).size,220,"duplicate literal SEO records must not override earlier records");
 assert.ok(!/const batchFaqs\s*=/.test(app),"legacy duplicate FAQ registry must not be loaded in app.js");
});
