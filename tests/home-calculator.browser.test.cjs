const test=require("node:test");const assert=require("node:assert/strict");const {chromium}=require("playwright");const {createServer}=require("node:http");const {readFile}=require("node:fs/promises");const {join}=require("node:path");const axeSource=require("axe-core").source;
test("homepage calculator works on desktop and mobile with accessible controls",async()=>{const server=createServer(async(req,res)=>{const path=req.url.split("?")[0].slice(1)||"index.html";try{const data=await readFile(join(process.cwd(),path));res.writeHead(200,{"content-type":path.endsWith(".css")?"text/css":path.endsWith(".js")?"text/javascript":"text/html"});res.end(data)}catch{res.writeHead(404);res.end("not found")}});await new Promise(r=>server.listen(0,"127.0.0.1",r));const browser=await chromium.launch({headless:true});try{for(const viewport of [{width:1365,height:900},{width:375,height:812}]){const page=await browser.newPage({viewport,bypassCSP:true});await page.goto("http://127.0.0.1:"+server.address().port);await page.locator("#home-calculator").waitFor();await page.locator("#home-calculator").hover();await page.locator('#home-calculator[data-ready="true"]').waitFor();await page.locator("#calc-keys button").first().waitFor();await page.locator("#tool-links a").nth(219).waitFor({state:"attached"});const order=await page.evaluate(()=>({calculatorBottom:document.querySelector("#quick-calculator").getBoundingClientRect().bottom,directoryTop:document.querySelector("#tool-directory").getBoundingClientRect().top,directoryBottom:document.querySelector("#tool-directory").getBoundingClientRect().bottom,heroTop:document.querySelector(".hero").getBoundingClientRect().top,calculatorHeight:document.querySelector("#home-calculator").getBoundingClientRect().height}));assert.ok(order.directoryTop>=order.calculatorBottom-2,"tool directory should follow calculator");assert.equal(await page.evaluate(()=>{const d=document.querySelector("#tool-directory"),h=document.querySelector(".hero");return Boolean(d.compareDocumentPosition(h)&Node.DOCUMENT_POSITION_FOLLOWING)}),true,"tool directory should precede hero content in document order");assert.equal(await page.locator(".hero").evaluate(el=>getComputedStyle(el).display),"flex","approved premium homepage hero should remain visible");assert.ok(order.heroTop>=order.directoryBottom-1,"premium hero should follow the calculator directory instead of displacing it");const calculatorSizing=await page.locator("#home-calculator").evaluate(el=>({height:el.getBoundingClientRect().height,width:el.getBoundingClientRect().width,minHeight:getComputedStyle(el).minHeight}));const calculatorShellWidth=await page.locator("#quick-calculator").evaluate(el=>el.getBoundingClientRect().width);assert.equal(calculatorSizing.minHeight,viewport.width<=650?"391px":"330px","homepage calculator should reserve its measured stable footprint without excess blank height");assert.ok(calculatorSizing.height<(viewport.width<=650?430:410),`homepage calculator should remain compact instead of dominating the first screen (viewport ${viewport.width}x${viewport.height}; measured ${calculatorSizing.height}px; threshold ${viewport.width<=650?430:410}px; min-height ${calculatorSizing.minHeight})`);assert.ok(calculatorShellWidth<=(viewport.width<=650?viewport.width:1002),"homepage calculator should use a restrained standard width");assert.ok(calculatorSizing.width<=calculatorShellWidth,"calculator card should fit inside its compact shell");const directorySummary=await page.locator("#tool-directory-details>summary").boundingBox();assert.ok(directorySummary,"homepage should show the calculator directory disclosure");assert.ok(directorySummary.y<viewport.height,"directory disclosure should be visible without scrolling");assert.equal(await page.locator("#tool-directory-details").evaluate(el=>el.open),false,"tool links should stay deferred until browsing or searching");assert.equal(await page.locator("#tool-links a").count(),220);assert.equal(await page.locator("#calc-keys button").count(),20);assert.equal(await page.locator("#quick-calculator").evaluate(el=>el.open),true);assert.equal(await page.locator("#calc-mode-basic").getAttribute("aria-pressed"),"true");await page.locator('[data-calc-key="7"]').click();await page.locator('[data-calc-key="+"]').click();await page.locator('[data-calc-key="5"]').click();await page.locator('[data-calc-action="equals"]').click();assert.equal(await page.locator("#calc-result").innerText(),"12");await page.locator("#calc-mode-scientific").click();assert.equal(await page.locator("#calc-keys button").count(),32);assert.equal(await page.locator(".calc-scientific-keys button").count(),12);assert.equal(await page.locator(".calc-basic-keys button").count(),20);const numberRows=await page.evaluate(()=>[["1","2","3"],["4","5","6"],["7","8","9"]].map(row=>row.map(value=>{const r=document.querySelector(`#calc-keys [data-calc-key="${value}"]`).getBoundingClientRect();return{x:r.x,y:r.y}})));for(const row of numberRows){assert.ok(Math.max(...row.map(p=>p.y))-Math.min(...row.map(p=>p.y))<1,"scientific number keys should share a row");assert.ok(row[0].x<row[1].x&&row[1].x<row[2].x,"scientific number keys should stay in ascending left-to-right order")}assert.ok(numberRows[0][0].y<numberRows[1][0].y&&numberRows[1][0].y<numberRows[2][0].y,"scientific number rows should ascend 1-2-3, 4-5-6, 7-8-9");const keypadAreas=await page.evaluate(()=>Object.fromEntries(["7","8","9","4","5","6","1","2","3","0"].map(k=>[k,getComputedStyle(document.querySelector(`.calc-basic-keys [data-calc-key="${k}"]`)).gridArea.split(" / ")[0]])));assert.deepEqual(keypadAreas,{"7":"seven","8":"eight","9":"nine","4":"four","5":"five","6":"six","1":"one","2":"two","3":"three","0":"zero"},"scientific numeric keys must use explicit fixed grid positions");await page.locator('[data-calc-action="clear"]').click();await page.locator('[data-calc-key="sin("]').click();await page.locator('[data-calc-key="pi"]').click();await page.locator('[data-calc-key="/"]').click();await page.locator('[data-calc-key="2"]').click();await page.locator('[data-calc-key=")"]').click();await page.locator('[data-calc-action="equals"]').click();assert.equal(Number(await page.locator("#calc-result").innerText()),1);await page.keyboard.press("Escape");await page.keyboard.type("8*7");await page.keyboard.press("Enter");assert.equal(await page.locator("#calc-result").innerText(),"56");assert.equal(await page.locator("#calc-expression").innerText(),"8×7");assert.equal(await page.locator(".calc-history-item").count(),3);await page.evaluate(()=>Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async text=>{window.__copiedText=text},readText:async()=>window.__copiedText}}));await page.locator("#calc-copy").click();assert.equal(await page.evaluate(()=>window.__copiedText),"56");const dims=await page.locator("#home-calculator").evaluate(el=>({top:el.getBoundingClientRect().top,bottom:el.getBoundingClientRect().bottom,scroll:document.documentElement.scrollWidth,width:document.documentElement.clientWidth}));assert.ok(dims.top<(viewport.width<=650?240:220),`calculator should remain near the top below the sticky search bar (viewport ${viewport.width}x${viewport.height}; top ${dims.top}px; scrollY ${await page.evaluate(()=>scrollY)}; header ${JSON.stringify(await page.locator("header").boundingBox())}; search ${JSON.stringify(await page.locator("#tool-search-bar").boundingBox())})`);assert.ok(dims.scroll<=dims.width+1);await page.addScriptTag({content:axeSource});const audit=await page.evaluate(async()=>await axe.run(document.querySelector("#home-calculator"),{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}}));assert.deepEqual(audit.violations.map(v=>({id:v.id,impact:v.impact,help:v.help})),[]);await page.close()}}finally{await browser.close();await new Promise(r=>server.close(r))}});


test("homepage layout remains compact in Chrome desktop-site viewport and footer never clips",async()=>{
  const localServer=createServer(async(req,res)=>{
    const path=decodeURIComponent((req.url||"/").split("?")[0]).slice(1)||"index.html";
    try{
      const data=await readFile(join(process.cwd(),path));
      const type=path.endsWith(".css")?"text/css":path.endsWith(".js")?"text/javascript":"text/html";
      res.writeHead(200,{"content-type":type});
      res.end(data);
    }catch{res.writeHead(404);res.end("not found")}
  });
  await new Promise(resolve=>localServer.listen(0,"127.0.0.1",resolve));
  const localBrowser=await chromium.launch({headless:true});
  try{
    for(const width of [980,375]){
      const page=await localBrowser.newPage({viewport:{width,height:900},isMobile:width===375,hasTouch:width===375});
      await page.goto("http://127.0.0.1:"+localServer.address().port);
      await page.waitForFunction(() => document.querySelector("#home-calculator")?.dataset.ready === "true", null, { timeout: 30000 });
      await page.locator("#home-calculator").waitFor({ state: "attached" });
      await page.locator("#tool-links a").nth(219).waitFor({state:"attached"});
      const layout=await page.evaluate(()=>{
        const rect=selector=>{
          const el=document.querySelector(selector);
          const r=el.getBoundingClientRect();
          const s=getComputedStyle(el);
          return {left:r.left,right:r.right,width:r.width,scrollWidth:el.scrollWidth,clientWidth:el.clientWidth,display:s.display};
        };
        const footer=document.querySelector("footer");
        const footerRect=footer.getBoundingClientRect();
        return {
          viewport:document.documentElement.clientWidth,
          pageWidth:document.documentElement.scrollWidth,
          calculator:rect("#quick-calculator"),
          card:rect("#home-calculator"),
          footer:{left:footerRect.left,right:footerRect.right,scrollWidth:footer.scrollWidth,clientWidth:footer.clientWidth},
          footerChildren:[...footer.children].map(el=>{const r=el.getBoundingClientRect();return {left:r.left,right:r.right,scrollWidth:el.scrollWidth,clientWidth:el.clientWidth,text:el.innerText}}),
          footerLinks:[...document.querySelectorAll(".footer-links a")].map(el=>{const r=el.getBoundingClientRect();return {left:r.left,right:r.right,text:el.innerText}}),
          reservedRight:document.documentElement.clientWidth-document.querySelector("#quick-calculator").getBoundingClientRect().right
        };
      });
      assert.ok(layout.pageWidth<=layout.viewport+1,"homepage must not create document horizontal overflow: "+JSON.stringify(layout));
      assert.ok(layout.calculator.left>=0&&layout.calculator.right<=layout.viewport+1,"calculator shell must stay inside viewport");
      assert.ok(layout.card.width<=layout.calculator.width+1,"calculator card must fit its shell");
      if(width===980){
        assert.ok(layout.calculator.width<=700,"Chrome desktop-site calculator must remain compact: "+JSON.stringify(layout.calculator));
        assert.ok(layout.reservedRight>=280,"at least 280px must remain reserved on the right for future ads: "+JSON.stringify(layout));
      }
      assert.ok(layout.footer.left>=0&&layout.footer.right<=layout.viewport+1,"footer must remain inside viewport");
      assert.ok(layout.footer.scrollWidth<=layout.footer.clientWidth+1,"footer content must not be clipped horizontally");
      for(const child of layout.footerChildren){
        assert.ok(child.left>=layout.footer.left-1&&child.right<=layout.footer.right+1,"footer child must remain visible: "+JSON.stringify(child));
        assert.ok(child.scrollWidth<=child.clientWidth+2||child.text.length<24,"footer text must not be internally clipped: "+JSON.stringify(child));
      }
      for(const link of layout.footerLinks){
        assert.ok(link.left>=layout.footer.left-1&&link.right<=layout.footer.right+1,"footer navigation word must remain visible: "+JSON.stringify(link));
      }
      await page.close();
    }
  }finally{
    await localBrowser.close();
    await new Promise(resolve=>localServer.close(resolve));
  }
});
