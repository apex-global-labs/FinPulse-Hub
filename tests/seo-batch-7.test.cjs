"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs");
test("Batch 7 SEO records contain source-specific content and four FAQs",()=>{
 const app=fs.readFileSync("app.js","utf8"),m=app.match(/const FINANCE_SEO_CONTENT=(\{[\s\S]*?\n\});\nfunction buildToolMetadata/);assert.ok(m);
 const map=Function("return ("+m[1]+")")();
 const wordExample="Don't stop—keep going; 123 items.";
 const wordTokens=wordExample.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu)||[];
 assert.equal(wordTokens.length,6,"Word Counter worked example must match its Unicode tokenization");
 assert.match(map["word-counter"].example,/six counted tokens/);
 const ids=["angle-converter","fuel-economy-converter","density-converter","cooking-measurement-converter","data-storage-converter","data-transfer-speed-converter","download-time-estimator","number-base-converter","roman-numeral-converter","paper-size-converter","word-counter","character-counter","sentence-counter","paragraph-counter","reading-time-calculator","case-converter","text-reverser","duplicate-line-remover","text-compare-diff","whitespace-cleaner"];
 assert.equal(ids.filter(id=>map[id]).length,20);
 for(const id of ids){const x=map[id];for(const k of ["title","description","intro","formula","example","assumptions","exclusions","faqs"])assert.ok(x[k],id+" missing "+k);assert.ok(x.description.length>=80&&x.description.length<=160,id+" description");assert.equal(x.faqs.length,4,id+" FAQ count");assert.equal(new Set(x.faqs.map(f=>f[0].toLowerCase())).size,4,id+" FAQ uniqueness");}
});
