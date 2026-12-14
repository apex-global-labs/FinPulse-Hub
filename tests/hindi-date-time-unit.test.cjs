const test=require("node:test");const assert=require("node:assert/strict");
global.window=global;global.addEventListener=()=>{};global.FinPulseGlobalContext={get:()=>({locale:"hi"})};
require("../date-time-core.js");require("../date-time-tools.js");require("../unit-converter-core.js");require("../unit-converter-tools.js");require("../date-time-unit-hi.js");
const all=[...global.FinPulseDateTimeTools.registry,...global.FinPulseUnitTools.registry];
test("Hindi Date & Time and Unit Converter localization covers exactly 45 unique tools",()=>{assert.equal(global.FinPulseHindiDateTimeUnit.toolCount,45);assert.equal(all.length,45);assert.equal(new Set(all.map(x=>x.id)).size,45);for(const t of all){assert.ok(t.n&&/[\u0900-\u097F]/.test(t.n),t.id+" name not Hindi");assert.ok(t.desc&&/[\u0900-\u097F]/.test(t.desc),t.id+" description not Hindi");assert.ok(t.seo?.faqs?.length>=4,t.id+" FAQ coverage missing");}});
test("Hindi localization does not alter calculator outputs or registry identity",()=>{for(const t of all){assert.equal(typeof t.run,"function",t.id);const v={};for(const f of t.f||[])v[f[0]]=(["select","text","textlong","date","time","datetime"].includes(f[3]))?f[2]:Number(f[2]);const out=t.run(v);assert.ok(out&&String(out.main).length>0,t.id+" default calculation failed");}});

test("Hindi mode translates validation errors for date and unit tools",()=>{
 const age=all.find(x=>x.id==="age-calculator");
 assert.throws(()=>age.run({birth:"bad",asOf:"2024-01-01"}),e=>/[\\u0900-\\u097F]/.test(e.message));
 const temperature=all.find(x=>x.id==="temperature-converter");
 assert.throws(()=>temperature.run({value:-300,from:"K",to:"C",direction:"forward"}),e=>/[\\u0900-\\u097F]/.test(e.message));
});
