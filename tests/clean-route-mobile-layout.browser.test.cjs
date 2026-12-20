"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const {chromium}=require("playwright");
const {createServer}=require("node:http");
const {readFile}=require("node:fs/promises");
const {join,resolve}=require("node:path");

test("clean tool routing, lazy hydration and mobile layout at 360–412px",async()=>{
 const root=resolve(process.cwd(),"_site");
 const server=createServer(async(req,res)=>{
  const url=new URL(req.url||"/","http://127.0.0.1");
  let pathname=decodeURIComponent(url.pathname);
  let file=pathname.startsWith("/tools/")?join(root,pathname,"index.html"):join(root,pathname==="/"?"index.html":pathname);
  try{
   const data=await readFile(file);
   const ext=file.split(".").pop();
   const types={html:"text/html; charset=utf-8",css:"text/css; charset=utf-8",js:"text/javascript; charset=utf-8",json:"application/json",svg:"image/svg+xml",png:"image/png"};
   res.writeHead(200,{"content-type":types[ext]||"application/octet-stream"});res.end(data);
  }catch{res.writeHead(404);res.end("not found");}
 });
 await new Promise(resolveListen=>server.listen(0,"127.0.0.1",resolveListen));
 const browser=await chromium.launch({headless:true});
 const base="http://127.0.0.1:"+server.address().port;
 try{
  for(const width of [360,375,390,412]){
   const page=await browser.newPage({viewport:{width,height:844},isMobile:true,hasTouch:true,bypassCSP:true});
   const errors=[],consoleErrors=[],scriptRequests=[];page.on("pageerror",error=>errors.push(error.message));page.on("console",message=>{if(message.type()==="error")consoleErrors.push(message.text())});page.on("request",request=>{if(request.resourceType()==="script")scriptRequests.push(new URL(request.url()).pathname)});
   await page.goto(base+"/?tool=basic-arithmetic#tools",{waitUntil:"domcontentloaded"});
   await page.locator('html[data-app-ready="true"]').waitFor({timeout:30000});
   await page.getByRole("heading",{name:"Basic Arithmetic Calculator",exact:true}).waitFor();
   try{
    await page.waitForFunction(()=>{const params=new URLSearchParams(location.search);return location.pathname==="/tools/basic-arithmetic/"&&location.hash===""&&!params.has("tool")&&params.get("v_a")==="12"&&params.get("v_op")==="+"&&params.get("v_b")==="4"},{timeout:30000});
   }catch(error){
    const locationState=await page.evaluate(()=>({href:location.href,pathname:location.pathname,search:location.search,hash:location.hash,readyState:document.readyState,appReady:document.documentElement.getAttribute("data-app-ready")}));
    console.error("[clean-route-mobile-diagnostic]",JSON.stringify({width,location:locationState,pageErrors:errors,consoleErrors},null,2));
    throw new Error("Legacy clean URL normalization timed out; diagnostic="+JSON.stringify({width,location:locationState,pageErrors:errors,consoleErrors})+"; cause="+error.message);
   }
   scriptRequests.length=0;
   await page.goto(base+"/tools/basic-arithmetic/?embed=1",{waitUntil:"domcontentloaded"});
   await page.waitForLoadState("load");
   assert.equal(scriptRequests.some(path=>path.endsWith("/app.js")),false,"static calculator route should defer calculator bundles until interaction");
    for(const homeOnly of ["/home-directory-search.js","/home-calculator-core.js","/home-calculator.js"]){
     assert.equal(scriptRequests.some(path=>path.endsWith(homeOnly)),false,"static tool route must not load homepage-only script "+homeOnly);
    }
   await page.locator("#f-a").fill("19");
   await page.locator('html[data-app-ready="true"]').waitFor({timeout:30000});
   assert.equal(scriptRequests.filter(path=>path.endsWith("/app.js")).length,1,"hydration must load app.js exactly once");
    for(const homeOnly of ["/home-directory-search.js","/home-calculator-core.js","/home-calculator.js"]){
     assert.equal(scriptRequests.some(path=>path.endsWith(homeOnly)),false,"hydrated tool route must not load homepage-only script "+homeOnly);
    }
    assert.equal(await page.evaluate(()=>{const first=window.FinPulseHydrate();const second=window.FinPulseHydrate();return first===second}),true,"repeated hydration calls must share the same promise");
   assert.equal(await page.locator("#f-a").inputValue(),"19","first interaction value should survive lazy hydration");
   await page.waitForFunction(()=>document.querySelector("#app .result .value")?.textContent.trim()==="23");
   await page.waitForFunction(()=>{const params=new URLSearchParams(location.search);return location.pathname==="/tools/basic-arithmetic/"&&location.hash===""&&!params.has("tool")&&params.get("embed")==="1"&&document.body.classList.contains("embed-mode")});
   assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),"https://finpulsehub.net/tools/basic-arithmetic/");
   const iconPaths=await page.locator('link[rel="icon"],link[rel="alternate icon"],link[rel="apple-touch-icon"]').evaluateAll(nodes=>nodes.map(node=>new URL(node.href).pathname));
   assert.ok(iconPaths.length>=2&&iconPaths.every(path=>path.startsWith("/assets/")),"tool-route favicon/touch icon URLs must resolve from site root: "+JSON.stringify(iconPaths));
   assert.equal(await page.locator(".tool-route").count(),1);
   await page.goto(base+"/tools/basic-arithmetic/?tool=basic-arithmetic#tools",{waitUntil:"domcontentloaded"});
   await page.waitForFunction(()=>location.pathname==="/tools/basic-arithmetic/"&&!new URLSearchParams(location.search).has("tool")&&location.hash==="");
   await page.evaluate(()=>window.FinPulseHydrate());
   await page.locator('html[data-app-ready="true"]').waitFor({timeout:30000});
   await page.waitForFunction(()=>{const params=new URLSearchParams(location.search);return location.pathname==="/tools/basic-arithmetic/"&&location.hash===""&&!params.has("tool")&&params.get("v_a")==="12"&&params.get("v_op")==="+"&&params.get("v_b")==="4"});
   const toolOverflow=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
   assert.ok(toolOverflow.scroll<=toolOverflow.width+1,"tool page horizontal overflow at "+width+"px: "+JSON.stringify(toolOverflow));
   await page.goto(base+"/tools/basic-arithmetic/",{waitUntil:"domcontentloaded"});
   await page.getByRole("heading",{name:"Basic Arithmetic Calculator",exact:true}).waitFor();
   await page.locator("footer").scrollIntoViewIfNeeded();
   const toolFooterLayout=await page.evaluate(()=>{
    const rect=element=>{const r=element.getBoundingClientRect();return {top:r.top,bottom:r.bottom,left:r.left,right:r.right}};
    return {viewport:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,main:rect(document.querySelector("main")),app:rect(document.querySelector("#app")),footer:rect(document.querySelector("footer"))};
   });
   assert.ok(toolFooterLayout.scroll<=toolFooterLayout.viewport+1,"tool page horizontal overflow at footer at "+width+"px: "+JSON.stringify(toolFooterLayout));
   assert.ok(toolFooterLayout.footer.top>=Math.max(toolFooterLayout.main.bottom,toolFooterLayout.app.bottom)-1,"tool page footer overlaps preceding main/app content at "+width+"px: "+JSON.stringify(toolFooterLayout));
   await page.goto(base+"/",{waitUntil:"domcontentloaded"});
   await page.locator("#tool-links[data-search-ready=\"true\"]").waitFor({state:"attached"});
   const searchInput=page.locator("#search"),searchButton=page.locator(".tool-search-submit");
   await searchButton.waitFor({state:"visible"});
   assert.equal(await searchButton.isVisible(),true,"Search CTA must be visible at "+width+"px");
   await searchInput.fill("Mortgage Calculator");
   await page.getByRole("link",{name:"Mortgage Calculator",exact:true}).waitFor({state:"visible"});
   await searchButton.click();
   assert.equal(await searchInput.inputValue(),"Mortgage Calculator","Search CTA must submit the current query at "+width+"px");
   assert.equal(await page.locator("#tool-links li:not([hidden]) a").count(),1,"Search CTA must filter the directory at "+width+"px");
   await searchInput.fill("");
   await page.waitForFunction(()=>document.querySelectorAll("#tool-links li:not([hidden]) a").length===221);
    const keyboardInput=page.locator("#search");
    await keyboardInput.focus();
    await page.setViewportSize({width,height:520});
    await page.evaluate(()=>window.scrollTo(0,420));
    const keyboardLayout=await page.evaluate(()=>{
     const rect=element=>{const r=element.getBoundingClientRect();return {top:r.top,bottom:r.bottom,left:r.left,right:r.right}};
     const header=rect(document.querySelector("header")),search=rect(document.querySelector("#tool-search-bar")),input=rect(document.querySelector("#search"));
     return {viewportWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,visualHeight:window.visualViewport?.height||window.innerHeight,header,search,input,focused:document.activeElement?.id==="search"};
    });
    assert.equal(keyboardLayout.focused,true,"search input must remain focused in mobile keyboard-open viewport simulation at "+width+"px");
    assert.ok(keyboardLayout.input.top>=0&&keyboardLayout.input.bottom<=keyboardLayout.visualHeight,"focused search input must remain visible above simulated keyboard at "+width+"px: "+JSON.stringify(keyboardLayout));
    assert.ok(keyboardLayout.header.bottom<=keyboardLayout.search.top+1,"sticky search must not overlap sticky header at "+width+"px: "+JSON.stringify(keyboardLayout));
    assert.ok(keyboardLayout.search.bottom<=keyboardLayout.visualHeight,"sticky search must remain inside visible viewport at "+width+"px: "+JSON.stringify(keyboardLayout));
    assert.ok(keyboardLayout.scrollWidth<=keyboardLayout.viewportWidth+1,"keyboard-open viewport must not horizontally overflow at "+width+"px: "+JSON.stringify(keyboardLayout));
    await page.setViewportSize({width,height:844});
   await page.locator("#about").scrollIntoViewIfNeeded();
   const layout=await page.evaluate(()=>{
    const rect=e=>{const r=e.getBoundingClientRect();return {top:r.top,bottom:r.bottom,left:r.left,right:r.right,width:r.width,height:r.height}};
    const about=document.querySelector("#about"),cards=[...about.querySelectorAll(":scope>div")],copy=about.querySelector(":scope>p");
    return {viewport:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,cards:cards.map(rect),copy:rect(copy),about:rect(about),footer:rect(document.querySelector("footer"))};
   });
   assert.ok(layout.scroll<=layout.viewport+1,"homepage horizontal overflow at "+width+"px: "+JSON.stringify(layout));
   assert.equal(layout.cards.length,3);
   for(let i=0;i<layout.cards.length;i++){
    assert.ok(layout.cards[i].left>=-1&&layout.cards[i].right<=layout.viewport+1,"stat card outside viewport: "+JSON.stringify(layout.cards[i]));
    if(i)assert.ok(layout.cards[i].left>=layout.cards[i-1].right-1,"stat cards overlap: "+JSON.stringify(layout.cards));
   }
   assert.ok(layout.copy.top>=Math.max(...layout.cards.map(card=>card.bottom))-1,"disclaimer overlaps the 221/Free/Private stat cards: "+JSON.stringify(layout));
   assert.ok(layout.copy.left>=-1&&layout.copy.right<=layout.viewport+1,"disclaimer outside viewport: "+JSON.stringify(layout.copy));
   assert.ok(layout.footer.top>=layout.copy.bottom-1,"footer overlaps disclaimer: "+JSON.stringify(layout));
   const footerPosition=await page.locator("footer").evaluate(element=>getComputedStyle(element).position);
   assert.ok(!["sticky","fixed"].includes(footerPosition),"footer must remain in normal document flow at "+width+"px");
   assert.deepEqual(errors,[],"browser runtime errors at "+width+"px");
   await page.close();
  }
 }finally{await browser.close();await new Promise(resolveClose=>server.close(resolveClose));}
});


test("directory search supports live typing, Search button and clear on desktop and mobile",async()=>{
 const root=resolve(process.cwd(),"_site");
 const server=createServer(async(req,res)=>{
  const url=new URL(req.url||"/","http://127.0.0.1");
  const pathname=decodeURIComponent(url.pathname);
  const file=pathname.startsWith("/tools/")?join(root,pathname,"index.html"):join(root,pathname==="/"?"index.html":pathname);
  try{const data=await readFile(file);const ext=file.split(".").pop();const types={html:"text/html; charset=utf-8",css:"text/css; charset=utf-8",js:"text/javascript; charset=utf-8",json:"application/json",svg:"image/svg+xml",png:"image/png"};res.writeHead(200,{"content-type":types[ext]||"application/octet-stream"});res.end(data);}catch{res.writeHead(404);res.end("not found");}
 });
 await new Promise(resolveListen=>server.listen(0,"127.0.0.1",resolveListen));
 const browser=await chromium.launch({headless:true});
 const base="http://127.0.0.1:"+server.address().port;
 try{
  for(const viewport of [{width:1440,height:900,mobile:false},{width:360,height:844,mobile:true},{width:375,height:844,mobile:true},{width:390,height:844,mobile:true},{width:412,height:844,mobile:true}]){
   const page=await browser.newPage({viewport:{width:viewport.width,height:viewport.height},isMobile:viewport.mobile,hasTouch:viewport.mobile,bypassCSP:true});
   const errors=[],consoleErrors=[];page.on("pageerror",error=>errors.push(error.message));page.on("console",message=>{if(message.type()==="error")consoleErrors.push(message.text())});
   await page.goto(base+"/",{waitUntil:"domcontentloaded"});
   await page.locator('#tool-links[data-search-ready="true"]').waitFor({state:"attached",timeout:30000});
   const input=page.locator("#search"),button=page.locator(".tool-search-submit"),links=page.locator("#tool-links a");
   assert.equal(await links.count(),221,"full directory should retain all tools in the DOM at "+viewport.width+"px");
   await input.fill("Mortgage Calculator");
   await page.getByRole("link",{name:"Mortgage Calculator",exact:true}).waitFor({state:"visible"});
   await page.waitForFunction(()=>document.querySelectorAll("#tool-links li:not([hidden]) a").length<221);
   assert.ok(await page.getByRole("link",{name:"Mortgage Calculator",exact:true}).count()===1,"live typing should filter the directory at "+viewport.width+"px");
   await page.evaluate(()=>{window.__directorySearchSubmitCount=0;document.querySelector("#tool-search-bar").addEventListener("submit",()=>window.__directorySearchSubmitCount++);});
   await button.click();
   await page.getByRole("link",{name:"Mortgage Calculator",exact:true}).waitFor({state:"visible"});
   assert.equal(await page.evaluate(()=>window.__directorySearchSubmitCount),1,"Search button must trigger the search form submit event at "+viewport.width+"px");
   assert.equal(await input.inputValue(),"Mortgage Calculator","Search button should submit the current query at "+viewport.width+"px");
   await input.fill("MORTGAGE CALCUL");
   await page.getByRole("link",{name:"Mortgage Calculator",exact:true}).waitFor({state:"visible"});
   assert.ok(await page.locator("#tool-links li:not([hidden]) a").count()>0,"uppercase partial English search should retain matching tools at "+viewport.width+"px");
   await input.fill("বাংলা");
   await page.locator("#tool-search-empty-state").waitFor({state:"visible"});
   assert.equal(await page.locator("#tool-search-empty-state").textContent(),"No calculators match your search.","Bengali Unicode input should show the English-only no-results message at "+viewport.width+"px");
   assert.equal(await page.locator("#tool-links li:not([hidden]) a").count(),0,"Bengali input should not match English-only tool names at "+viewport.width+"px");
   await input.fill("no-such-calculator-9e18");
   await page.locator("#tool-search-empty-state").waitFor({state:"visible"});
   assert.equal(await page.locator("#tool-links li:not([hidden]) a").count(),0,"unmatched English input should show no results at "+viewport.width+"px");
   await input.fill("");
   await page.waitForFunction(()=>document.querySelectorAll("#tool-links li:not([hidden]) a").length===221);
   assert.equal(await links.count(),221,"clearing search should restore all 221 tools at "+viewport.width+"px");
   assert.equal(await page.locator("#tool-search-empty-state").isHidden(),true,"clearing search should hide the no-results message at "+viewport.width+"px");
   {
    await input.fill("Mortgage Calculator");
    const result=page.getByRole("link",{name:"Mortgage Calculator",exact:true});
    const href=await result.getAttribute("href");
    await result.click();
    await page.waitForURL(url=>url.pathname==="/tools/mortgage/"&&!url.searchParams.has("tool")&&url.hash==="");
    assert.ok(href.includes("tools/mortgage/"),"search result should link to the matching tool route");
    await page.getByRole("heading",{name:"Mortgage Calculator",exact:true}).waitFor();
    await page.goBack();
    await page.waitForURL(url=>url.pathname==="/");
    assert.equal(await page.locator("#search").inputValue(),"","search query should not alter the homepage URL or history state");
    await page.goForward();
    await page.waitForURL(url=>url.pathname==="/tools/mortgage/"&&!url.searchParams.has("tool")&&url.hash==="");
    await page.reload();
    await page.getByRole("heading",{name:"Mortgage Calculator",exact:true}).waitFor();
   }
   assert.deepEqual(errors,[],"search interaction should not cause runtime errors at "+viewport.width+"px");
   assert.deepEqual(consoleErrors,[],"search interaction should not cause console errors at "+viewport.width+"px");
   await page.close();
  }
 }finally{await browser.close();await new Promise(resolveClose=>server.close(resolveClose));}
});

test("unknown clean tool routes return 404 and never render another calculator",async()=>{
 const root=resolve(process.cwd(),"_site");
 const server=createServer(async(req,res)=>{
  const url=new URL(req.url||"/","http://127.0.0.1"),pathname=decodeURIComponent(url.pathname);
  const file=pathname.startsWith("/tools/")?join(root,pathname,"index.html"):join(root,pathname==="/"?"index.html":pathname);
  try{const data=await readFile(file);res.writeHead(200,{"content-type":"text/html; charset=utf-8"});res.end(data);}
  catch{res.writeHead(404,{"content-type":"text/plain; charset=utf-8"});res.end("not found");}
 });
 await new Promise(resolveListen=>server.listen(0,"127.0.0.1",resolveListen));
 const browser=await chromium.launch({headless:true});
 try{
  for(const width of [360,375,390,412]){
   const page=await browser.newPage({viewport:{width,height:844},isMobile:true,hasTouch:true}),errors=[];
   page.on("pageerror",error=>errors.push(error.message));
   const response=await page.goto("http://127.0.0.1:"+server.address().port+"/tools/not-a-real-calculator-9e18/",{waitUntil:"domcontentloaded"});
   assert.equal(response.status(),404,"unknown clean tool route must return HTTP 404 at "+width+"px");
   assert.match(await page.locator("body").innerText(),/not found/i);
   assert.equal(await page.locator("#app .heading").count(),0,"unknown tool route must not silently render a different calculator at "+width+"px");
   assert.equal(await page.locator('html[data-app-ready="true"]').count(),0,"unknown tool route must not initialize the calculator app at "+width+"px");
   assert.deepEqual(errors,[],"unknown route should not create runtime errors at "+width+"px");
   await page.close();
  }
 }finally{await browser.close();await new Promise(resolveClose=>server.close(resolveClose));}
});

test("static tool route preserves a submit requested before lazy hydration",async()=>{
 const root=resolve(process.cwd(),"_site");
 const server=createServer(async(req,res)=>{
  const url=new URL(req.url||"/","http://127.0.0.1"),pathname=decodeURIComponent(url.pathname);
  const file=pathname.startsWith("/tools/")?join(root,pathname,"index.html"):join(root,pathname==="/"?"index.html":pathname);
  try{const data=await readFile(file);const ext=file.split(".").pop(),types={html:"text/html; charset=utf-8",css:"text/css; charset=utf-8",js:"text/javascript; charset=utf-8",json:"application/json",svg:"image/svg+xml",png:"image/png"};res.writeHead(200,{"content-type":types[ext]||"application/octet-stream"});res.end(data);}
  catch{res.writeHead(404);res.end("not found");}
 });
 await new Promise(resolveListen=>server.listen(0,"127.0.0.1",resolveListen));
 const browser=await chromium.launch({headless:true});
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),errors=[];
  page.on("pageerror",error=>errors.push(error.message));
  await page.goto("http://127.0.0.1:"+server.address().port+"/tools/basic-arithmetic/",{waitUntil:"domcontentloaded"});
  await page.evaluate(()=>document.querySelector("#form").requestSubmit());
  await page.locator('html[data-app-ready="true"]').waitFor({timeout:30000});
  await page.waitForFunction(()=>document.querySelector("#app .result .value")?.textContent.trim()!=="—");
  assert.deepEqual(errors,[],"queued pre-hydration submit should complete without runtime errors");
  await page.close();
 }finally{await browser.close();await new Promise(resolveClose=>server.close(resolveClose));}
});
