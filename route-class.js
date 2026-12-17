"use strict";
const routeParams=new URLSearchParams(window.location.search);
const isToolRoute=routeParams.has("tool");
document.documentElement.classList.add(isToolRoute?"tool-route":"home-route");
let theme="light";try{theme=localStorage.getItem("finpulse-theme-v1")==="dark"?"dark":"light"}catch{}
document.documentElement.dataset.theme=theme;
const toggle=document.getElementById("theme-toggle");
if(toggle){const syncTheme=()=>{theme=document.documentElement.dataset.theme==="dark"?"dark":"light";toggle.textContent=theme==="dark"?"Light mode":"Dark mode";toggle.setAttribute("aria-pressed",String(theme==="dark"))};syncTheme();toggle.addEventListener("click",()=>{theme=theme==="dark"?"light":"dark";document.documentElement.dataset.theme=theme;syncTheme();try{localStorage.setItem("finpulse-theme-v1",theme)}catch{}})}
const year=document.getElementById("year");if(year)year.textContent=String(new Date().getFullYear());
const declarations=[...document.querySelectorAll('script[type="application/finpulse-route"][src]')];
const homeOnly=new Set(["global-context.js","home-calculator-core.js","home-calculator.js","home-directory-search.js"]);
const selected=declarations.filter(declaration=>{const file=declaration.getAttribute("src").split("/").pop();return isToolRoute?(!homeOnly.has(file)||file==="global-context.js"):homeOnly.has(file)});
function loadScript(declaration){return new Promise((resolve,reject)=>{const script=declaration.cloneNode(false);script.type="text/javascript";script.async=false;script.removeAttribute("defer");script.dataset.routeLoaded="true";script.onload=()=>resolve();script.onerror=()=>reject(new Error("Failed to load route script: "+script.src));document.body.appendChild(script)})}
if(isToolRoute){
  // Tool prerender depends on app.js running only after every registered dependency.
  (async()=>{for(const declaration of selected){try{await loadScript(declaration)}catch(error){console.error(error);break}}})();
}else{
  // Keep the homepage's small route bundle off the initial critical path.
  let index=0;const loadDuringIdle=()=>{if(index>=selected.length)return;loadScript(selected[index++]).then(()=>{if(index<selected.length)scheduleNext()}).catch(error=>console.error(error))};
  const scheduleNext=()=>{if("requestIdleCallback" in window)window.requestIdleCallback(loadDuringIdle,{timeout:1200});else window.setTimeout(loadDuringIdle,0)};
  scheduleNext();
}
