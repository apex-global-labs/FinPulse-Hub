const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const Global=require("../global-context.js");

test("global registries contain all ISO country/region entries and valid currency choices",()=>{
 assert.equal(Global.countries.length,249);
 assert.equal(Global.metadata.countryStandard,"ISO 3166-1 alpha-2");
 assert.equal(Global.metadata.currencyStandard,"ISO 4217");
 assert.equal(new Set(Global.countries.map(x=>x.code)).size,249);
 assert.equal(Global.currencies.length,154);
 assert.equal(new Set(Global.currencies.map(x=>x.code)).size,154);
 assert.ok(Global.countries.every(x=>/^[A-Z]{2}$/.test(x.code)));
 assert.ok(Global.currencies.every(x=>/^[A-Z]{3}$/.test(x.code)));
 assert.equal(Global.locales,undefined);
 assert.equal(Global.setLocale,undefined);
});

test("country and currency display names are generated lazily",()=>{
 const source=fs.readFileSync("global-context.js","utf8"),listeners=[];
 const panel={open:false,addEventListener:(name,fn)=>listeners.push({name,fn})};
 let displayNameConstructions=0;
 class DisplayNames{constructor(){displayNameConstructions++}of(code){return code}}
 const document={readyState:"complete",documentElement:{dataset:{}},getElementById:id=>id==="global-context-panel"?panel:null};
 const context={document,Intl:{DisplayNames},CustomEvent:class{constructor(type,options){this.type=type;this.detail=options.detail}},dispatchEvent:()=>{}};
 vm.runInNewContext(source,context);
 assert.equal(displayNameConstructions,0);
 assert.ok(listeners.some(x=>x.name==="toggle"));
 void context.FinPulseGlobalContext.currencies;
 assert.equal(displayNameConstructions,1);
});

test("legacy locale storage is stripped while country and currency preferences survive",()=>{
 const key="finpulse-global-context-v1",saved=new Map([[key,JSON.stringify({countryCode:"IN",locale:"hi",currencyCode:"INR",currencyMode:"manual",measurementSystem:"metric",financialJurisdiction:null,version:1})]]);
 const context={Intl,localStorage:{getItem:k=>saved.get(k)||null,setItem:(k,v)=>saved.set(k,v)}};
 vm.runInNewContext(fs.readFileSync("global-context.js","utf8"),context);
 const restored=context.FinPulseGlobalContext.get(),persisted=JSON.parse(saved.get(key));
 assert.equal(restored.countryCode,"IN");
 assert.equal(restored.currencyCode,"INR");
 assert.equal(Object.hasOwn(restored,"locale"),false);
 assert.equal(Object.hasOwn(persisted,"locale"),false);
});

test("country selection automatically applies its mapped currency",()=>{
 Global.update({countryCode:null,currencyCode:"USD",currencyMode:"manual",measurementSystem:"metric",financialJurisdiction:null});
 Global.setCountry("BD");
 assert.equal(Global.suggestedCurrency("BD"),"BDT");
 assert.equal(Global.get().currencyCode,"BDT");
 assert.equal(Global.get().currencyMode,"suggested");
 assert.equal(Global.get().countryCode,"BD");
});

test("manual currency override remains independent from country selection",()=>{
 Global.useSuggestedCurrency();
 assert.equal(Global.get().currencyCode,"BDT");
 assert.equal(Global.get().currencyMode,"suggested");
 Global.setCurrency("EUR");
 assert.equal(Global.get().currencyCode,"EUR");
 assert.equal(Global.get().currencyMode,"manual");
 Global.setCountry("IN");
 assert.equal(Global.get().currencyCode,"INR");
 assert.equal(Global.get().currencyMode,"suggested");
});

test("territories with multiple legal tender currencies preserve alternatives",()=>{
 assert.deepEqual(Global.getCountry("BT").currencies,["BTN","INR"]);
 assert.equal(Global.suggestedCurrency("BT"),"BTN");
 assert.equal(Global.suggestedCurrency("LS"),"LSL");
 assert.equal(Global.suggestedCurrency("NA"),"NAD");
 assert.equal(Global.suggestedCurrency("ZW"),"ZWG");
 assert.equal(Global.suggestedCurrency("PS"),null);
 assert.deepEqual(Global.getCountry("PA").currencies,["PAB","USD"]);
 assert.equal(Global.suggestedCurrency("AQ"),null);
});

test("legacy locale preference is ignored and all number formatting remains English",()=>{
 Global.update({locale:"hi",countryCode:"IN",currencyCode:"INR",currencyMode:"manual"});
 assert.equal(Object.hasOwn(Global.get(),"locale"),false);
 assert.equal(Global.get().countryCode,"IN");
 assert.equal(Global.get().currencyCode,"INR");
 assert.equal(Global.formatNumber(12345.67), "12,345.67");
 assert.match(Global.formatMoney(1234.5,"BDT"),/৳|BDT/);
 assert.throws(()=>Global.formatMoney(1,"ZZZ"),/Unsupported ISO currency code/);
 Global.update({countryCode:null,currencyCode:"USD",currencyMode:"manual",measurementSystem:"metric",financialJurisdiction:null});
});

test("homepage exposes country/currency settings but no language selector or translation assets",()=>{
 const html=fs.readFileSync("index.html","utf8");
 assert.match(html,/<html lang="en">/);
 assert.match(html,/id="global-context-panel"/);
 assert.match(html,/id="global-country"/);
 assert.match(html,/id="global-currency"/);
 assert.match(html,/id="global-use-suggested"/);
 assert.doesNotMatch(html,/global-locale|Language \/ locale|hreflang|data-locale/);
 assert.match(html,/All interface and calculator content is provided in English/);
 assert.ok(html.indexOf('src="global-context.js"')<html.indexOf('src="app.js"'));
 assert.equal(fs.existsSync("i18n-strings.json"),false);
});

test("runtime and static build contain no locale switching or translation dictionary dependency",()=>{
 const globalSource=fs.readFileSync("global-context.js","utf8");
 const app=fs.readFileSync("app.js","utf8");
 const ci=fs.readFileSync(".github/workflows/ci.yml","utf8");
 const deploy=fs.readFileSync(".github/workflows/deploy.yml","utf8");
 assert.doesNotMatch(globalSource,/LOCALES|LOCALE_CODES|setLocale|global-locale|state\.locale|dataset\.locale/);
 assert.doesNotMatch(app,/get\(\)\.locale|formatLocale|i18n-strings/);
 assert.match(app,/new Intl\.NumberFormat\("en"/);
 assert.doesNotMatch(ci,/i18n-strings\.json/);
 assert.doesNotMatch(deploy,/i18n-strings\.json/);
});
