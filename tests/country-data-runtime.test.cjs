const test=require("node:test");
const assert=require("node:assert/strict");
global.window=global;
const Global=require("../global-context.js");
require("../tax-data.js");
const Tax=global.FinPulseTaxData;
const Country=require("../country-data-runtime.js");
global.FinPulseGlobalContext=Global;
global.FinPulseTaxData=Tax;
test("country selection resolves a known currency without inventing an exchange rate",()=>{
 const result=Country.resolve("BD","mortgage");
 assert.equal(result.currency.status,"available");
 assert.equal(result.currency.value,"BDT");
 assert.equal(result.tax.status,"available-for-supported-tools");
 assert.equal(result.exchangeRate,undefined);
});
test("supported tax countries expose only profiles present in the active tax registry",()=>{
 for(const code of ["BD","CA","GB","US"]){
  const result=Country.resolve(code,"income-tax");
  assert.equal(result.tax.status,"selection-required");
  assert.ok(result.tax.profiles.length>0);
 }
});
test("unsupported country tax data explicitly requires manual input",()=>{
 const result=Country.resolve("JP","income-tax");
 assert.equal(result.currency.value,"JPY");
 assert.equal(result.tax.status,"manual-required");
 assert.equal(result.manualFallback,true);
});
test("countries without an unambiguous currency require manual currency input",()=>{
 const result=Country.resolve("AQ","mortgage");
 assert.equal(result.currency.status,"manual-required");
 assert.equal(result.currency.value,null);
});
test("missing automatic field produces a manual-entry state",()=>{
 assert.deepEqual(Country.resolveInput("interestRate",null),{value:null,mode:"manual",status:"user-input-required",field:"interestRate"});
});
test("manual input is preserved and never mislabeled automatic",()=>{
 assert.deepEqual(Country.applyManualInput("interestRate","7.25"),{field:"interestRate",value:"7.25",mode:"manual",status:"user-provided"});
 assert.throws(()=>Country.applyManualInput("interestRate","  "),/cannot be empty/);
});


test("manual override locks the field and ignores an in-flight automatic response",()=>{
 let state=Country.createFieldState("interestRate","BD");
 state=Country.beginAutoRequest(state,"BD");
 const pendingId=state.requestId;
 state=Country.applyManualOverride(state,"7.25");
 const after=Country.applyAutoResult(state,pendingId,"BD","6.50","2026-11-29T00:00:00.000Z");
 assert.equal(after.value,"7.25");
 assert.equal(after.mode,"manual");
 assert.equal(after.source,"manual");
 assert.equal(after.userModified,true);
});
test("country change clears the previous country's value and rejects stale responses",()=>{
 let state=Country.createFieldState("taxRate","BD","15");
 const oldId=state.requestId;
 state=Country.changeCountry(state,"US");
 assert.equal(state.countryCode,"US");
 assert.equal(state.value,null);
 assert.equal(state.mode,"auto");
 assert.ok(state.requestId>oldId);
 const stale=Country.applyAutoResult(state,oldId,"BD","20");
 assert.equal(stale.value,null);
 assert.equal(stale.countryCode,"US");
});
test("automatic failure leaves a usable manual-entry state",()=>{
 let state=Country.createFieldState("interestRate","BD");
 state=Country.beginAutoRequest(state,"BD");
 state=Country.applyAutoFailure(state,state.requestId,"BD","Source unavailable");
 assert.equal(state.status,"manual-required");
 state=Country.applyManualOverride(state,"8.0");
 assert.equal(state.value,"8.0");
 assert.equal(state.status,"user-provided");
 assert.equal(state.mode,"manual");
});
test("Reset to Auto clears manual lock and accepts a fresh response",()=>{
 let state=Country.applyManualOverride(Country.createFieldState("interestRate","BD"),"7.25");
 state=Country.resetToAuto(state);
 const requestId=state.requestId;
 assert.equal(state.mode,"auto");
 assert.equal(state.value,null);
 state=Country.applyAutoResult(state,requestId,"BD","6.75","2026-11-29T00:00:00.000Z");
 assert.equal(state.value,"6.75");
 assert.equal(state.source,"auto");
 assert.equal(state.userModified,false);
});
test("manual override can be persisted and restored only for the same field and country",()=>{
 const data=new Map();
 const storage={setItem:(k,v)=>data.set(k,v),getItem:k=>data.has(k)?data.get(k):null};
 const manual=Country.applyManualOverride(Country.createFieldState("interestRate","BD"),"7.25");
 assert.equal(Country.persistFieldState(storage,"finpulse:BD:interestRate",manual),true);
 const restored=Country.restoreFieldState(storage,"finpulse:BD:interestRate","interestRate","BD");
 assert.equal(restored.value,"7.25");
 assert.equal(restored.mode,"manual");
 assert.equal(restored.userModified,true);
 const wrongCountry=Country.restoreFieldState(storage,"finpulse:BD:interestRate","interestRate","US");
 assert.equal(wrongCountry.value,null);
 assert.equal(wrongCountry.mode,"auto");
});
test("automatic values are not restored as manual overrides",()=>{
 const data=new Map();
 const storage={setItem:(k,v)=>data.set(k,v),getItem:k=>data.has(k)?data.get(k):null};
 const automatic=Country.applyAutoResult(Country.beginAutoRequest(Country.createFieldState("rate","BD"),"BD"),1,"BD","5.5");
 Country.persistFieldState(storage,"rate",automatic);
 const restored=Country.restoreFieldState(storage,"rate","rate","BD");
 assert.equal(restored.value,null);
 assert.equal(restored.mode,"auto");
});
