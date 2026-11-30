"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const M=require("../advanced-math-core.js");
global.window=global.window||{};
require("../date-time-core.js");
const C=global.window.FinPulseDateTimeCore;

test("SEO Batch 5 source examples and domain boundaries",async t=>{
 await t.test("population and sample variance",()=>{const v=[1,2,3,4,5];assert.equal(M.variance(v,"population").variance,2);assert.equal(M.variance(v,"sample").variance,2.5);assert.throws(()=>M.variance([5],"sample"))});
 await t.test("z-score and positive standard deviation",()=>{assert.equal(M.zScore(85,70,10),1.5);assert.equal(M.zScore(60,70,10),-1);assert.throws(()=>M.zScore(1,0,0))});
 await t.test("Pearson correlation and constant-variable rejection",()=>{assert.equal(M.correlation([1,2,3,4,5],[2,4,6,8,10]),1);assert.equal(M.correlation([1,2,3,4],[8,6,4,2]),-1);assert.throws(()=>M.correlation([1,1,1],[2,3,4]))});
 await t.test("least-squares regression",()=>{const r=M.regression([1,2,3,4,5],[3,5,7,9,11]);assert.equal(r.slope,2);assert.equal(r.intercept,1);assert.equal(r.rSquared,1);assert.throws(()=>M.regression([2,2,2],[1,3,5]))});
 await t.test("z-based confidence interval and supported levels",()=>{const r=M.confidence(50,8,64,95);assert.ok(Math.abs(r.margin-1.959963984540054)<1e-12);assert.ok(Math.abs(r.lower-48.040036015459946)<1e-10);assert.ok(Math.abs(r.upper-51.959963984540054)<1e-10);assert.throws(()=>M.confidence(50,8,1,95));assert.throws(()=>M.confidence(50,8,64,80))});
 await t.test("calendar age including leap-day anniversary",()=>{assert.deepEqual(C.age("2000-02-29","2021-02-28"),{years:21,months:0,days:0,totalDays:7669});assert.throws(()=>C.age("2021-01-01","2020-12-31"))});
 await t.test("date difference and signed calendar arithmetic",()=>{assert.equal(C.diff("2026-11-30","2026-12-31").days,31);assert.equal(C.addDays("2026-12-31",1),"2027-01-01");assert.equal(C.addDays("2027-01-01",-1),"2026-12-31");assert.throws(()=>C.addDays("2026-01-01",1.5))});
 await t.test("business and working day counting with manual holidays",()=>{assert.equal(C.businessDays("2026-11-30","2026-12-04",[0,6],[]),4);assert.equal(C.businessDays("2026-11-30","2026-12-04",[0,6],["2026-12-02"]),3);assert.equal(C.businessDays("2026-12-04","2026-11-30",[0,6],[]),-4);assert.throws(()=>C.businessDays("2026-11-30","2026-12-04",[0,0],[]))});
 await t.test("ISO week-year and ordinal day",()=>{assert.deepEqual(C.isoWeek("2021-01-01"),{week:53,year:2020});assert.equal(C.dayOfYear("2024-03-01"),61)});
 await t.test("Gregorian month length and leap-year century rules",()=>{assert.equal(C.monthDays(2024,2),29);assert.equal(C.monthDays(2023,2),28);assert.equal(C.leap(2000),true);assert.equal(C.leap(1900),false)});
 await t.test("month calendar weekday padding",()=>{const x=C.calendar(2026,11);assert.equal(x.cells.length,35);assert.equal(x.cells.filter(v=>v===null).length,7);assert.equal(x.cells[6],1)});
 await t.test("monthly recurrence clamps to each target month from origin",()=>{assert.deepEqual(C.recurring("2024-01-31","2024-04-30",1,"months"),["2024-01-31","2024-02-29","2024-03-31","2024-04-30"]);assert.throws(()=>C.recurring("2024-01-01","2024-12-31",0,"months"))});
 await t.test("term duration endpoint inclusion arithmetic",()=>{const elapsed=C.daysBetween("2026-01-01","2026-01-07");assert.equal(elapsed,6);assert.equal(elapsed+1,7)});
 await t.test("date-time elapsed duration with explicit UTC offsets",()=>{const seconds=(C.parseDateTime("2026-01-02T10:30+00:00")-C.parseDateTime("2026-01-01T09:00+00:00"))/1000;assert.equal(seconds,91800);assert.equal(C.formatDuration(seconds),"25h 30m 0s")});
 await t.test("clock difference and overnight crossover",()=>{const start=C.parseTime("22:30"),end=C.parseTime("06:15");assert.equal((end+86400-start)/60,465);assert.throws(()=>C.parseTime("24:00"))});
});

test("Batch 5 SEO content records are complete and specific",()=>{
 const app=fs.readFileSync("app.js","utf8");
 const match=app.match(/const FINANCE_SEO_CONTENT=(\{[\s\S]*?\n\});\nfunction buildToolMetadata/);
 assert.ok(match,"SEO content map can be located");
 const map=Function("return ("+match[1]+")")();
 const ids=["variance-standard-deviation","z-score","correlation","linear-regression","confidence-interval","age-calculator","date-difference","add-days","subtract-days","business-days","working-days","iso-week","day-of-year","days-in-month","leap-year","calendar-month","recurring-date","term-duration","time-duration","time-difference"];
 assert.equal(ids.filter(id=>map[id]).length,20);
 for(const id of ids){const item=map[id];for(const key of ["title","description","intro","formula","example","assumptions","exclusions","faqs"])assert.ok(item[key],id+" missing "+key);assert.ok(item.title.startsWith("Free "),id+" title");assert.ok(item.description.length>=80&&item.description.length<=160,id+" meta description length");assert.equal(item.faqs.length,4,id+" FAQ count");assert.equal(new Set(item.faqs.map(f=>f[0].trim().toLowerCase())).size,4,id+" FAQ uniqueness");assert.ok(item.faqs.every(f=>f.length===2&&f[0].length>12&&f[1].length>20),id+" FAQ quality")}
});
