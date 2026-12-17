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
const routeScripts=declarations.filter(declaration=>{const file=declaration.getAttribute("src").split("/").pop();return (isToolRoute?(!homeOnly.has(file)||file==="global-context.js"):homeOnly.has(file));});\nlet routeScriptIndex=0;\nconst loadRouteScriptDuringIdle=()=>{if(routeScriptIndex>=routeScripts.length)return;const declaration=routeScripts[routeScriptIndex++];const script=declaration.cloneNode(false);script.type="text/javascript";script.async=false;script.removeAttribute("defer");script.dataset.routeLoaded="true";document.body.appendChild(script);if(routeScriptIndex<routeScripts.length){if("requestIdleCallback" in window)window.requestIdleCallback(loadRouteScriptDuringIdle,{timeout:1200});else window.setTimeout(loadRouteScriptDuringIdle,0)}};\nif("requestIdleCallback" in window)window.requestIdleCallback(loadRouteScriptDuringIdle,{timeout:1200});else window.setTimeout(loadRouteScriptDuringIdle,0);
