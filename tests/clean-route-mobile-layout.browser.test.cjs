"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const {chromium}=require("playwright");
const {createServer}=require("node:http");
const {readFile}=require("node:fs/promises");
const {join,resolve}=require("node:path");

test("clean tool routing and mobile About/disclaimer layout at 360–390px",async()=>{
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
  for(const width of [360,375,390]){
   const page=await browser.newPage({viewport:{width,height:844},isMobile:true,hasTouch:true,bypassCSP:true});
   const errors=[],consoleErrors=[];page.on("pageerror",error=>errors.push(error.message));page.on("console",message=>{if(message.type()==="error")consoleErrors.push(message.text())});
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
   await page.goto(base+"/tools/basic-arithmetic/?embed=1",{waitUntil:"domcontentloaded"});
   await page.locator('html[data-app-ready="true"]').waitFor({timeout:30000});
   await page.waitForFunction(()=>{const params=new URLSearchParams(location.search);return location.pathname==="/tools/basic-arithmetic/"&&location.hash===""&&!params.has("tool")&&params.get("embed")==="1"&&document.body.classList.contains("embed-mode")});
   assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),"https://finpulsehub.net/tools/basic-arithmetic/");
   assert.equal(await page.locator(".tool-route").count(),1);
   await page.goto(base+"/tools/basic-arithmetic/?tool=basic-arithmetic#tools",{waitUntil:"domcontentloaded"});
   await page.locator('html[data-app-ready="true"]').waitFor({timeout:30000});
   await page.waitForFunction(()=>{const params=new URLSearchParams(location.search);return location.pathname==="/tools/basic-arithmetic/"&&location.hash===""&&!params.has("tool")&&params.get("v_a")==="12"&&params.get("v_op")==="+"&&params.get("v_b")==="4"});
   const toolOverflow=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
   assert.ok(toolOverflow.scroll<=toolOverflow.width+1,"tool page horizontal overflow at "+width+"px: "+JSON.stringify(toolOverflow));
   await page.goto(base+"/",{waitUntil:"domcontentloaded"});
   await page.locator("#tool-links[data-search-ready=\"true\"]").waitFor();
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
   assert.ok(layout.copy.top>=Math.max(...layout.cards.map(card=>card.bottom))-1,"disclaimer overlaps the 220/Free/Private stat cards: "+JSON.stringify(layout));
   assert.ok(layout.copy.left>=-1&&layout.copy.right<=layout.viewport+1,"disclaimer outside viewport: "+JSON.stringify(layout.copy));
   assert.ok(layout.footer.top>=layout.copy.bottom-1,"footer overlaps disclaimer: "+JSON.stringify(layout));
   assert.deepEqual(errors,[],"browser runtime errors at "+width+"px");
   await page.close();
  }
 }finally{await browser.close();await new Promise(resolveClose=>server.close(resolveClose));}
});
