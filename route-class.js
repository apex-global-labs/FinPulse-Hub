"use strict";
const routeParams=new URLSearchParams(window.location.search);
const isToolRoute=routeParams.has("tool");
document.documentElement.classList.add(isToolRoute?"tool-route":"home-route");
function initializeRoute(){
 let theme="light";try{theme=localStorage.getItem("finpulse-theme-v1")==="dark"?"dark":"light"}catch{}
 document.documentElement.dataset.theme=theme;
 const toggle=document.getElementById("theme-toggle");
 if(toggle){const syncTheme=()=>{theme=document.documentElement.dataset.theme==="dark"?"dark":"light";toggle.textContent=theme==="dark"?"Light mode":"Dark mode";toggle.setAttribute("aria-pressed",String(theme==="dark"))};syncTheme();toggle.addEventListener("click",()=>{theme=theme==="dark"?"light":"dark";document.documentElement.dataset.theme=theme;syncTheme();try{localStorage.setItem("finpulse-theme-v1",theme)}catch{}})}
 const year=document.getElementById("year");if(year)year.textContent=String(new Date().getFullYear());
 const declarations=[...document.querySelectorAll('script[type="application/finpulse-route"][src]')];
 const homeOnly=new Set(["global-context.js","home-calculator-core.js","home-calculator.js","home-directory-search.js"]);
 declarations.forEach(declaration=>{const src=declaration.getAttribute("src");const file=src.split("/").pop();if(!isToolRoute&&!homeOnly.has(file))return;if(isToolRoute&&homeOnly.has(file)&&file!=="global-context.js")return;const script=declaration.cloneNode(false);script.type="text/javascript";script.async=false;script.removeAttribute("defer");script.dataset.routeLoaded="true";document.body.appendChild(script)});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initializeRoute,{once:true});else initializeRoute();
