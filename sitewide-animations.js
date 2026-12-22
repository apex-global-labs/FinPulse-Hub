/* FinPulse opt-in motion module: no layout animation and no invented counters. */
(()=>{"use strict";
 const root=document.documentElement;
 if(root.getAttribute("data-fp-animations")!=="on")return;
 const motionQuery=window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):null;
 const reduce=()=>!!motionQuery&&motionQuery.matches;
 const activeCounts=new Map();
 let revealObserver=null,counterObserver=null;
 const addAmbient=()=>{
   if(document.querySelector(".fp-ambient"))return;
   const layer=document.createElement("div");
   layer.className="fp-ambient";
   layer.setAttribute("aria-hidden","true");
   document.body.prepend(layer);
 };
 const revealTargets=()=>[
   ...document.querySelectorAll(".tool-category-group, .seo-card, .panel, .result, .formula-panel")
 ];
 const runCountUp=(el,target)=>{
   if(el.dataset.fpCounted==="true")return;
   el.dataset.fpCounted="true";
   const duration=700,start=performance.now();
   const decimals=(String(target).split(".")[1]||"").length;
   const format=n=>n.toLocaleString(undefined,{minimumFractionDigits:decimals,maximumFractionDigits:decimals});
   const finish=()=>{el.textContent=format(target);activeCounts.delete(el);};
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
   const candidates=[...document.querySelectorAll("#about .about b, [data-count-target]")];
   const entries=candidates.map(el=>{
     const explicit=el.hasAttribute("data-count-target");
     const source=explicit?el.getAttribute("data-count-target"):el.textContent.trim();
     if(!/^\d+(?:\.\d+)?$/.test(source||""))return null;
     const target=Number(source);
     return Number.isFinite(target)&&target>=0?{el,target}:null;
   }).filter(Boolean);
   if(!entries.length)return;
   if(!("IntersectionObserver" in window)){
     entries.forEach(x=>{x.el.textContent=x.target.toLocaleString();});
     return;
   }
   counterObserver=new IntersectionObserver(items=>{
     for(const item of items)if(item.isIntersecting){
       const found=entries.find(x=>x.el===item.target);
       if(found){runCountUp(found.el,found.target);counterObserver.unobserve(item.target);}
     }
   },{threshold:.55});
   entries.forEach(x=>counterObserver.observe(x.el));
 };
 const init=()=>{
   if(reduce())return;
   addAmbient();
   /* Homepage has no count-up content; skip reveal-target scans and forced layout reads. */
   if(location.pathname==="/"||location.pathname==="/index.html")return;
   if(!("IntersectionObserver" in window)){setupCounters();return;}
   revealObserver=new IntersectionObserver(items=>{
     for(const item of items)if(item.isIntersecting){
       item.target.classList.remove("fp-reveal-pending");
       item.target.classList.add("fp-reveal-ready");
       revealObserver.unobserve(item.target);
     }
   },{rootMargin:"0px 0px -6% 0px",threshold:.04});
   revealTargets().forEach(el=>{
     /* Keep the complete first viewport immediately visible for LCP. */
     if(el.getBoundingClientRect().top>=window.innerHeight){
       el.classList.add("fp-reveal-pending");
       revealObserver.observe(el);
     }
   });
   setupCounters();
 };
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
 if(motionQuery){
   const clear=event=>{
     if(!event.matches)return;
     revealObserver?.disconnect();counterObserver?.disconnect();
     document.querySelectorAll(".fp-reveal-pending,.fp-reveal-ready").forEach(el=>{
       el.classList.remove("fp-reveal-pending","fp-reveal-ready");
       el.style.removeProperty("opacity");el.style.removeProperty("transform");
     });
     for(const [el,active] of activeCounts){
       cancelAnimationFrame(active.frame);
       el.textContent=active.format(active.target);
     }
     activeCounts.clear();
     document.querySelector(".fp-ambient")?.remove();
   };
   motionQuery.addEventListener?motionQuery.addEventListener("change",clear):motionQuery.addListener(clear);
 }
})();