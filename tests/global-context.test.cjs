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
});


test("global country and currency labels are generated only when settings are opened or a registry is requested",()=>{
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

test("country selection automatically applies the country currency when available",()=>{
 Global.update({countryCode:null,currencyCode:"USD",currencyMode:"manual",measurementSystem:"metric",financialJurisdiction:null});
 Global.setCountry("BD");
 assert.equal(Global.suggestedCurrency("BD"),"BDT");
 assert.equal(Global.get().currencyCode,"BDT");
 assert.equal(Global.get().currencyMode,"suggested");
 assert.equal(Global.get().countryCode,"BD");
});

test("user can explicitly apply a country currency suggestion and later override it",()=>{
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

test("English-only context ignores and drops legacy saved locale preferences",()=>{
 const values=new Map([["finpulse-global-context-v1",JSON.stringify({countryCode:"BD",locale:"ar",currencyCode:"BDT",currencyMode:"manual",measurementSystem:"metric"})]]);
 const localStorage={getItem:key=>values.get(key)||null,setItem:(key,value)=>values.set(key,value)};
 const document={readyState:"complete",documentElement:{lang:"ar",dir:"rtl",dataset:{locale:"ar"}},getElementById:()=>null};
 const context={localStorage,document,Intl,CustomEvent:class{constructor(type,options){this.type=type;this.detail=options.detail}},dispatchEvent:()=>{}};
 vm.runInNewContext(fs.readFileSync("global-context.js","utf8"),context);
 const english=context.FinPulseGlobalContext;
 assert.equal(english.get().locale,undefined);
 assert.equal(JSON.parse(values.get("finpulse-global-context-v1")).locale,undefined);
 assert.equal(document.documentElement.lang,"en");
 assert.equal(document.documentElement.dir,"ltr");
 assert.equal(document.documentElement.dataset.locale,undefined);
 assert.equal(english.formatNumber(12345.67),"12,345.67");
 english.setCurrency("EUR");
 assert.equal(JSON.parse(values.get("finpulse-global-context-v1")).locale,undefined);
 assert.equal(JSON.parse(values.get("finpulse-global-context-v1")).currencyCode,"EUR");
});

test("currency formatting validates codes and uses English formatting",()=>{
 assert.match(Global.formatMoney(1234.5,"BDT"),/৳|BDT/);
 assert.throws(()=>Global.formatMoney(1,"ZZZ"),/Unsupported ISO currency code/);
 Global.update({countryCode:null,currencyCode:"USD",currencyMode:"manual",measurementSystem:"metric",financialJurisdiction:null});
});

test("homepage exposes accessible independent global settings and loads the module before app.js",()=>{
 const html=fs.readFileSync("index.html","utf8");
 assert.match(html,/id="global-context-panel"/);
 assert.match(html,/id="global-country"/);
 assert.doesNotMatch(html,/id="global-locale"/);
 assert.match(html,/id="global-currency"/);
 assert.match(html,/id="global-use-suggested"/);
 assert.ok(JSON.parse(html.match(/<script type="application\\/json" id="route-scripts">([\\s\\S]*?)<\\/script>/)[1]).indexOf("global-context.js")<JSON.parse(html.match(/<script type="application\\/json" id="route-scripts">([\\s\\S]*?)<\\/script>/)[1]).indexOf("app.js"));
 assert.match(html,/Selecting a country automatically applies its mapped primary currency/);assert.match(html,/Tax-profile and US-specific retirement tools retain their required currencies/);
  assert.match(html,/class="category-icon"/);
  assert.match(html,/💰/);
 assert.doesNotMatch(fs.readFileSync("global-context.js","utf8"),/setLocale|LOCALES|state\\.locale|global-locale/);
});

test("syntax and GitHub Pages packaging include the global context module",()=>{
 const pkg=JSON.parse(fs.readFileSync("package.json","utf8"));
 const deploy=fs.readFileSync(".github/workflows/deploy.yml","utf8");
 assert.match(pkg.scripts.check,/node --check global-context\.js/);
 assert.match(pkg.scripts.test,/tests\/global-context\.test\.cjs/);
 assert.match(deploy,/smart-ui\.js global-context\.js country-data-runtime\.js holiday-calendar-runtime\.js tax-data\.js/);
});
