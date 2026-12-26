/* FinPulse Hub sitewide motion: visible scroll reveals, dynamic card stagger and reduced-motion safety. */
(()=>{"use strict";
 const root=document.documentElement;
 if(root.getAttribute("data-fp-animations")!=="on")return;
 const motionQuery=window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):null;
 const reduce=()=>!!motionQuery&&motionQuery.matches;
 const activeCounts=new Map();
 const revealSelector=[
  ".hero",
  "#categories > *",
  "#tool-directory > h2",
  "#tool-directory-details > p",
  "#tool-links .tool-card",
  ...(root.classList.contains("home-route") ? [] : [".tool-category-group", ".tool-subcategory-group"]),
  ".tool-route #app > .heading",
  ".tool-route #app > .calc-layout > *",
  ".tool-route #app .result",
  ".tool-route #app .chart",
  ".tool-route #app .formula-panel",
  ".tool-route #app .seo-panel",
  ".seo-page > h1",
  ".seo-page > .lead",
  ".seo-page > section",
  ".seo-page .seo-card",
  ".guide-card",
  ".practical-guide-card"
 ].join(",");
 let revealObserver=null,counterObserver=null,mutationObserver=null,initialized=false;
 const queuedRevealRoots=new Set();
 let revealScanFrame=0;
 const addAmbient=()=>{
  if(reduce()||!document.body||document.querySelector(".fp-ambient"))return;
  const layer=document.createElement("div");
  layer.className="fp-ambient";
  layer.setAttribute("aria-hidden","true");
  document.body.prepend(layer);
 };
 const showAllPending=()=>{
  document.querySelectorAll(".fp-reveal-pending,.fp-reveal-ready").forEach(el=>{
   el.classList.remove("fp-reveal-pending","fp-reveal-ready");
   el.style.removeProperty("--fp-reveal-delay");
  });
 };
 const revealOne=(el,index=0)=>{
  if(!(el instanceof Element)||el.classList.contains("fp-reveal-pending")||el.classList.contains("fp-reveal-ready"))return;
  if(reduce())return;
  el.style.setProperty("--fp-reveal-delay",Math.min(index,5)*70+"ms");
  el.classList.add("fp-reveal-pending");
  if(revealObserver)revealObserver.observe(el);
  else{
   el.classList.remove("fp-reveal-pending");
   el.classList.add("fp-reveal-ready");
  }
 };
 const scanRevealTargets=node=>{
  if(!(node instanceof Element))return;
  const targets=[];
  if(node.matches(revealSelector))targets.push(node);
  node.querySelectorAll(revealSelector).forEach(el=>targets.push(el));
  const siblingIndexes=new Map();
  for(const el of targets){
   const parent=el.parentElement;
   const index=siblingIndexes.get(parent)||0;
   siblingIndexes.set(parent,index+1);
   revealOne(el,index);
  }
 };
 const runCountUp=(el,target)=>{
  if(el.dataset.fpCounted==="true")return;
  el.dataset.fpCounted="true";
  const duration=850,start=performance.now();
  const decimals=(String(target).split(".")[1]||"").length;
  const format=n=>n.toLocaleString(undefined,{minimumFractionDigits:decimals,maximumFractionDigits:decimals});
  const finish=()=>{
   el.textContent=format(target);
   const active=activeCounts.get(el);
   if(active)cancelAnimationFrame(active.frame);
   activeCounts.delete(el);
  };
  if(reduce()){finish();return;}
  const tick=now=>{
   if(reduce()){finish();return;}
   const p=Math.min(1,(now-start)/duration),eased=1-Math.pow(1-p,3);
   el.textContent=format(target*eased);
   if(p<1)activeCounts.set(el,{frame:requestAnimationFrame(tick),target,format});
   else finish();
  };
  el.textContent=format(0);
  activeCounts.set(el,{frame:requestAnimationFrame(tick),target,format});
 };
 const setupCounters=()=>{
  const candidates=[...document.querySelectorAll("#about .about b, #about b, [data-count-target]")];
  const entries=candidates.map(el=>{
   const source=el.hasAttribute("data-count-target")?el.getAttribute("data-count-target"):el.textContent.trim();
   if(!/^\d+(?:\.\d+)?$/.test(source||""))return null;
   const target=Number(source);
   return Number.isFinite(target)&&target>=0?{el,target}:null;
  }).filter(Boolean);
  if(!entries.length)return;
  if(!("IntersectionObserver" in window)){entries.forEach(x=>{x.el.textContent=x.target.toLocaleString();});return;}
  counterObserver=new IntersectionObserver(items=>{
   for(const item of items)if(item.isIntersecting){
    const found=entries.find(x=>x.el===item.target);
    if(found){runCountUp(found.el,found.target);counterObserver.unobserve(item.target);}
   }
  },{threshold:.35});
  entries.forEach(x=>counterObserver.observe(x.el));
 };
 const init=()=>{
  if(initialized||reduce()||!document.body)return;
  initialized=true;
  addAmbient();
  if("IntersectionObserver" in window){
   revealObserver=new IntersectionObserver(items=>{
    for(const item of items){
     if(!item.isIntersecting)continue;
     item.target.classList.remove("fp-reveal-pending");
     item.target.classList.add("fp-reveal-ready");
     revealObserver.unobserve(item.target);
    }
   },{rootMargin:"0px 0px -8% 0px",threshold:.08});
  }
  // Keep homepage ambient motion and counters, but skip the full-document
  // reveal scan and mutation observer; decorative reveals compete with mobile first paint.
  if(!root.classList.contains("home-route")){
   scanRevealTargets(document.body);
  }
  if(!root.classList.contains("home-route")&&"MutationObserver" in window){
   mutationObserver=new MutationObserver(records=>{
    for(const record of records)for(const node of record.addedNodes)if(node instanceof Element)queuedRevealRoots.add(node);
    if(!queuedRevealRoots.size||revealScanFrame)return;
    revealScanFrame=requestAnimationFrame(()=>{
     revealScanFrame=0;
     const roots=[...queuedRevealRoots];
     queuedRevealRoots.clear();
     for(const node of roots)if(!roots.some(parent=>parent!==node&&parent.contains(node)))scanRevealTargets(node);
    });
   });
   mutationObserver.observe(document.body,{childList:true,subtree:true});
  }
  setupCounters();
 };
 const stop=()=>{
  initialized=false;
  mutationObserver?.disconnect();mutationObserver=null;
  revealObserver?.disconnect();revealObserver=null;
  counterObserver?.disconnect();counterObserver=null;
  showAllPending();
  for(const [el,active] of activeCounts){
   cancelAnimationFrame(active.frame);
   el.textContent=active.format(active.target);
  }
  activeCounts.clear();
  document.querySelector(".fp-ambient")?.remove();
 };
 const onMotionChange=event=>{
  if(event.matches)stop();
  else init();
 };
 const start=()=>{if(root.classList.contains("home-route")){window.setTimeout(init,2500);return;}init();};
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
 if(motionQuery){
  if(motionQuery.addEventListener)motionQuery.addEventListener("change",onMotionChange);
  else motionQuery.addListener(onMotionChange);
 }
})();