/* FinPulse opt-in motion module: no layout animation and no invented counters. */
(()=>{"use strict";
 const root=document.documentElement;
 if(root.getAttribute("data-fp-animations")!=="on")return;
 const motionQuery=window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):null;\n const reduce=()=>!!motionQuery&&motionQuery.matches;\n const activeCounts=new Map();\n let revealObserver=null,counterObserver=null;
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
   const decimals=(String(target).split(".")[1]||"").length;\n   const format=n=>n.toLocaleString(undefined,{minimumFractionDigits:decimals,maximumFractionDigits:decimals});
   const tick=now=>{
     const p=Math.min(1,(now-start)/duration),eased=1-Math.pow(1-p,3);
     el.textContent=format(target*eased);
     if(p<1)requestAnimationFrame(tick);else el.textContent=format(target);
   };
   el.textContent=format(0);
   requestAnimationFrame(tick);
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
   if(!("IntersectionObserver" in window)){entries.forEach(x=>{x.el.textContent=Number(x.target).toLocaleString();});return;}
   counterObserver=new IntersectionObserver((items)=>{
     for(const item of items)if(item.isIntersecting){
       const found=entries.find(x=>x.el===item.target);
       if(found){runCountUp(found.el,found.target);counterObserver.unobserve(item.target);}
     }
   },{threshold:.55});
   entries.forEach(x=>counterObserver.observe(x.el));
 };
 const init=()=>{
   if(reduce()){document.querySelectorAll(".fp-reveal-pending,.fp-reveal-ready").forEach(el=>el.classList.remove("fp-reveal-pending","fp-reveal-ready"));return;}
   addAmbient();
   const targets=revealTargets();
   if(!("IntersectionObserver" in window)){
     setupCounters();return;
   }
   revealObserver=new IntersectionObserver((items)=>{
     for(const item of items)if(item.isIntersecting){
       item.target.classList.remove("fp-reveal-pending");
       item.target.classList.add("fp-reveal-ready");
       revealObserver.unobserve(item.target);
     }
   },{rootMargin:"0px 0px -6% 0px",threshold:.04});
   targets.forEach(el=>{
     /* Never hide anything already in or near the first viewport. */
     if(el.getBoundingClientRect().top>=window.innerHeight){
       el.classList.add("fp-reveal-pending");
       revealObserver.observe(el);
     }
   });
   setupCounters();
 };
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
 if(window.matchMedia){
   const query=window.matchMedia("(prefers-reduced-motion: reduce)");
   const clear=event=>{
     if(!event.matches)return;
     document.querySelectorAll(".fp-reveal-pending,.fp-reveal-ready").forEach(el=>{
       el.classList.remove("fp-reveal-pending","fp-reveal-ready");
       el.style.removeProperty("opacity");el.style.removeProperty("transform");
     });
     document.querySelector(".fp-ambient")?.remove();
   };
   motionQuery.addEventListener?motionQuery.addEventListener("change",clear):motionQuery.addListener(clear);
 }
})();