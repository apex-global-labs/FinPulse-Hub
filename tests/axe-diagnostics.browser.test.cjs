"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { createServer } = require("node:http");
const { readFile, mkdir, writeFile } = require("node:fs/promises");
const { join, resolve } = require("node:path");
const { chromium } = require("playwright");
const axeSource = require("axe-core").source;
test("VAT/GST, Time Duration and Exchange Fees axe diagnostics are persisted", async () => {
 const root=resolve(process.cwd(),"_site");
 const server=createServer(async(req,res)=>{const pathname=new URL(req.url||"/","http://127.0.0.1").pathname;const file=pathname.startsWith("/tools/")?join(root,pathname,"index.html"):join(root,pathname==="/"?"index.html":pathname);try{const body=await readFile(file);const ext=file.split(".").pop();res.writeHead(200,{"content-type":ext==="css"?"text/css":ext==="js"?"text/javascript":"text/html"});res.end(body)}catch{res.writeHead(404);res.end("not found")}});
 await new Promise(r=>server.listen(0,"127.0.0.1",r));const base="http://127.0.0.1:"+server.address().port;const browser=await chromium.launch({headless:true});await mkdir("artifacts",{recursive:true});
 const routes=[{id:"vat-gst",name:"VAT / GST Calculator"},{id:"time-duration",name:"Time Duration Calculator"},{id:"exchange-fees",name:"Exchange Fee & Markup Calculator"}];const contrastNodes=[];
 try{const page=await browser.newPage({viewport:{width:1365,height:900},bypassCSP:true});
  for(const route of routes){let report;try{await page.goto(base+"/tools/"+route.id+"/",{waitUntil:"domcontentloaded"});await page.getByRole("heading",{name:route.name,exact:true}).waitFor({timeout:30000});await page.addScriptTag({content:axeSource});
   report=await page.evaluate(async()=>{const result=await window.axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}});const describe=node=>{const target=node.target||[];let el=null;for(const selector of target){try{el=document.querySelector(selector);if(el)break}catch{}}const ancestry=[];for(let cur=el,depth=0;cur&&depth<8;cur=cur.parentElement,depth++){const s=getComputedStyle(cur);ancestry.push({tag:cur.tagName.toLowerCase(),id:cur.id||null,className:typeof cur.className==="string"?cur.className:null,html:cur.outerHTML.slice(0,1200),foreground:s.color,background:s.backgroundColor,backgroundImage:s.backgroundImage})}const style=el?getComputedStyle(el):null;return{target,html:node.html,failureSummary:node.failureSummary,ancestry,foreground:style?.color||null,background:style?.backgroundColor||null,backgroundImage:style?.backgroundImage||null}};return{url:location.href,documentTitle:document.title,violations:result.violations.map(v=>({id:v.id,impact:v.impact,description:v.help,nodes:v.nodes.map(describe)})),passes:result.passes.length,incomplete:result.incomplete.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(describe)}))}});
  }catch(error){report={url:base+"/tools/"+route.id+"/",route:route.id,captureError:{message:error.message,stack:error.stack||null}}}
  await writeFile("artifacts/axe-"+route.id+".json",JSON.stringify(report,null,2)+"\n");console.log("[AXE-ARTIFACT] "+JSON.stringify({route:route.id,path:"artifacts/axe-"+route.id+".json",violations:report.violations?.length??null,captureError:report.captureError?.message??null}));
  assert.ok(!report.captureError,route.id+" axe diagnostic capture failed: "+(report.captureError?.message||""));
  for(const v of (report.violations||[]).filter(v=>v.id==="color-contrast"))contrastNodes.push(...v.nodes.map(node=>({route:route.id,...node})));
  }
  await writeFile("artifacts/axe-contrast.json",JSON.stringify({requestedColors:["#f2f6f2","#f5f8f5"],violation:"color-contrast",matchingNodes:contrastNodes},null,2)+"\n");
  console.log("[AXE-ARTIFACT] "+JSON.stringify({path:"artifacts/axe-contrast.json",matchingNodes:contrastNodes.length}));await page.close();
 }finally{await browser.close();await new Promise(r=>server.close(r))}
});