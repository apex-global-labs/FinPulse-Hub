"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs");
test("Batches 10 and 11 SEO records are complete, distinct and source-specific",()=>{
 const app=fs.readFileSync("app.js","utf8"),m=app.match(/const FINANCE_SEO_CONTENT\s*=\s*(\{[\s\S]*?\n\});\s*function buildToolMetadata/);assert.ok(m,"existing SEO content map found");
 const map=Function("return ("+m[1]+")")();
 const ids=["bill-split-calculator","unit-price-comparator","sales-commission-calculator","study-topic-organizer","qr-code-generator","sleep-duration-calculator","bedtime-planner","wake-up-time-planner","sleep-schedule-consistency-tracker","sleep-log-summary","running-pace-calculator","running-speed-calculator","distance-time-pace-calculator","race-finish-time-predictor","race-split-calculator","walking-pace-calculator","hiking-time-estimator","cycling-speed-calculator","cycling-time-distance-calculator","swimming-pace-calculator","swimming-interval-planner","rowing-pace-calculator","exercise-session-duration-calculator","interval-training-timer","rest-interval-planner","workout-session-planner-time-only","weekly-activity-minutes-tracker","activity-goal-progress-tracker","step-to-distance-converter","distance-to-step-estimator","elevation-gain-rate-calculator","hiking-elevation-pace-calculator","breathing-exercise-timer","meditation-session-planner","hydration-log-tracker"];
 const names={"bill-split-calculator":"Bill Split Calculator","unit-price-comparator":"Unit Price Comparator","sales-commission-calculator":"Sales Commission Calculator","study-topic-organizer":"Study Topic Organizer","qr-code-generator":"QR Code Generator","sleep-duration-calculator":"Sleep Duration Calculator","bedtime-planner":"Bedtime Planner","wake-up-time-planner":"Wake-up Time Planner","sleep-schedule-consistency-tracker":"Sleep Schedule Consistency Tracker","sleep-log-summary":"Sleep Log Summary","running-pace-calculator":"Running Pace Calculator","running-speed-calculator":"Running Speed Calculator","distance-time-pace-calculator":"Distance-Time-Pace Calculator","race-finish-time-predictor":"Race Finish Time Predictor","race-split-calculator":"Race Split Calculator","walking-pace-calculator":"Walking Pace Calculator","hiking-time-estimator":"Hiking Time Estimator","cycling-speed-calculator":"Cycling Speed Calculator","cycling-time-distance-calculator":"Cycling Time & Distance Calculator","swimming-pace-calculator":"Swimming Pace Calculator","swimming-interval-planner":"Swimming Split Calculator","rowing-pace-calculator":"Rowing Pace Calculator","exercise-session-duration-calculator":"Session Duration Calculator","interval-training-timer":"Interval Schedule Calculator","rest-interval-planner":"Gap Duration Calculator","workout-session-planner-time-only":"Time Block Planner","weekly-activity-minutes-tracker":"Weekly Time Log Summary","activity-goal-progress-tracker":"User-Defined Progress Calculator","step-to-distance-converter":"Step-to-Distance Converter","distance-to-step-estimator":"Distance-to-Step Estimator","elevation-gain-rate-calculator":"Elevation Gain Rate Calculator","hiking-elevation-pace-calculator":"Hiking Elevation Pace Calculator","breathing-exercise-timer":"Pattern Duration Calculator","meditation-session-planner":"Meditation Session Planner","hydration-log-tracker":"Hydration Log Tracker"};
 assert.equal(ids.length,35);assert.equal(new Set(ids).size,35);
 for(const id of ids){const x=map[id];assert.ok(x,id+" SEO record missing");for(const k of ["title","description","intro","formula","example","assumptions","exclusions","faqs"])assert.ok(typeof x[k]==="string"?x[k].trim():x[k],id+" missing "+k);assert.ok(x.title.includes(names[id]),id+" title must include visible tool name");assert.ok(x.description.length>=80&&x.description.length<=160,id+" description length");assert.ok(x.intro.length>=80,id+" intro specificity");assert.ok(x.formula.length>=25,id+" source formula/rule");assert.ok(x.example.length>=30,id+" example");assert.ok(x.assumptions.length>=40,id+" assumptions");assert.ok(x.exclusions.length>=40,id+" exclusions");assert.equal(x.faqs.length,4,id+" FAQ count");assert.equal(new Set(x.faqs.map(f=>f[0].toLowerCase())).size,4,id+" FAQ uniqueness");assert.ok(x.faqs.every(f=>f.length===2&&f[0].trim()&&f[1].trim()),id+" FAQ pairs");}
});

test("Batches 10 and 11 use tool-specific FAQ questions, not repeated generic templates",()=>{
 const app=fs.readFileSync("app.js","utf8");
 const match=app.match(/const FINANCE_SEO_CONTENT=(\{[\s\S]*?\n\});\nfunction buildToolMetadata/);
 assert.ok(match,"SEO content map can be located");
 const map=Function("return ("+match[1]+")")();
 const ids=["bill-split-calculator","unit-price-comparator","sales-commission-calculator","study-topic-organizer","qr-code-generator","sleep-duration-calculator","bedtime-planner","wake-up-time-planner","sleep-schedule-consistency-tracker","sleep-log-summary","running-pace-calculator","running-speed-calculator","distance-time-pace-calculator","race-finish-time-predictor","race-split-calculator","walking-pace-calculator","hiking-time-estimator","cycling-speed-calculator","cycling-time-distance-calculator","swimming-pace-calculator","swimming-interval-planner","rowing-pace-calculator","exercise-session-duration-calculator","interval-training-timer","rest-interval-planner","workout-session-planner-time-only","weekly-activity-minutes-tracker","activity-goal-progress-tracker","step-to-distance-converter","distance-to-step-estimator","elevation-gain-rate-calculator","hiking-elevation-pace-calculator","breathing-exercise-timer","meditation-session-planner","hydration-log-tracker"];
 const generic=new Set(["How is the result calculated?","Which assumptions affect the result?","What does this calculator not cover?","Are the results guaranteed?"]);
 const allQuestions=[];
 for(const id of ids){
  const item=map[id];
  assert.equal(item.faqs.length,4,id+" FAQ count");
  const qs=item.faqs.map(f=>f[0].trim());
  assert.equal(new Set(qs.map(q=>q.toLowerCase())).size,4,id+" questions must be unique");
  for(const q of qs){assert.ok(!generic.has(q),id+" contains generic FAQ: "+q);allQuestions.push(q.toLowerCase());}
 }
 assert.equal(new Set(allQuestions).size,allQuestions.length,"FAQ wording should be distinct across the 35 gap pages");
});

test("Batch 10 and 11 complex examples show source-calculated outputs",()=>{
 const app=fs.readFileSync("app.js","utf8"),m=app.match(/const FINANCE_SEO_CONTENT\s*=\s*(\{[\s\S]*?\n\});\s*function buildToolMetadata/);
 assert.ok(m,"existing SEO content map found");
 const map=Function("return ("+m[1]+")")();
 assert.match(map["study-topic-organizer"].example,/Session 1: Fractions, Decimals/);
 assert.match(map["race-finish-time-predictor"].example,/52 min 7 sec/);
 assert.match(map["hiking-time-estimator"].example,/3\.1 hours/);
});
