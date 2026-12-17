"use strict";
const routeParams=new URLSearchParams(window.location.search);
const isToolRoute=routeParams.has("tool")||document.documentElement.dataset.staticPrerender==="true"||Boolean(document.documentElement.dataset.toolId)||document.documentElement.classList.contains("tool-route");
let theme="light";try{theme=localStorage.getItem("finpulse-theme-v1")==="dark"?"dark":"light"}catch{}
document.documentElement.dataset.theme=theme;
const toggle=document.getElementById("theme-toggle");
if(toggle){const syncTheme=()=>{theme=document.documentElement.dataset.theme==="dark"?"dark":"light";toggle.textContent=theme==="dark"?"Light mode":"Dark mode";toggle.setAttribute("aria-pressed",String(theme==="dark"))};syncTheme();toggle.addEventListener("click",()=>{theme=theme==="dark"?"light":"dark";document.documentElement.dataset.theme=theme;syncTheme();try{localStorage.setItem("finpulse-theme-v1",theme)}catch{}})}
const year=document.getElementById("year");if(year)year.textContent=String(new Date().getFullYear());
const declarations=[...document.querySelectorAll('script[type="application/finpulse-route"][src]')];
const homeOnly=new Set(["global-context.js","home-calculator-core.js","home-calculator.js"]);
if(!isToolRoute){const searchInput=document.getElementById("search");const directory=document.getElementById("tool-links");directory?.setAttribute("data-search-ready","true");let searchLoaded=false,searchLoading=false;searchInput?.addEventListener("input",event=>{if(searchLoaded)return;event.stopImmediatePropagation();if(searchLoading)return;searchLoading=true;const script=document.createElement("script");script.src="home-directory-search.js";script.onload=()=>{searchLoaded=true;searchInput.dispatchEvent(new Event("input",{bubbles:true}))};script.onerror=()=>{searchLoading=false};document.body.appendChild(script)},true)}
declarations.forEach(declaration=>{const src=declaration.getAttribute("src");const file=src.split("/").pop();if(file==="home-directory-search.js")return;if(!isToolRoute&&!homeOnly.has(file))return;if(isToolRoute&&homeOnly.has(file)&&file!=="global-context.js")return;const script=declaration.cloneNode(false);script.type="text/javascript";script.async=false;script.removeAttribute("defer");script.dataset.routeLoaded="true";document.body.appendChild(script)});
