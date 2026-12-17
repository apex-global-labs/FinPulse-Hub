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
const manifest=new Map(declarations.map(node=>[node.getAttribute("src").split("/").pop(),node.getAttribute("src")]));
function loadScript(src){return new Promise((resolve,reject)=>{const script=document.createElement("script");script.src=src;script.async=false;script.dataset.routeLoaded="true";script.onload=resolve;script.onerror=()=>reject(new Error("Failed to load "+src));document.body.appendChild(script)})}
if(isToolRoute){declarations.forEach(node=>{const file=node.getAttribute("src").split("/").pop();if(file==="home-calculator-core.js"||file==="home-calculator.js"||file==="home-directory-search.js")return;const script=node.cloneNode(false);script.type="text/javascript";script.async=false;script.removeAttribute("defer");script.dataset.routeLoaded="true";document.body.appendChild(script)})}
else{
 let calculatorReady=false,calculatorLoad=null,searchReady=false,searchLoad=null,contextReady=false,contextLoad=null;
 const calculatorRoot=document.getElementById("home-calculator");
 const loadCalculator=()=>calculatorLoad||(calculatorLoad=loadScript(manifest.get("home-calculator-core.js")).then(()=>loadScript(manifest.get("home-calculator.js"))).then(()=>{calculatorReady=true}));
 const replayClick=original=>{const id=original.id;if(id)return document.getElementById(id);const key=original.getAttribute("data-calc-key");if(key!==null)return [...calculatorRoot.querySelectorAll("[data-calc-key]")].find(node=>node.getAttribute("data-calc-key")===key);const action=original.getAttribute("data-calc-action");if(action!==null)return [...calculatorRoot.querySelectorAll("[data-calc-action]")].find(node=>node.getAttribute("data-calc-action")===action);return original};
 calculatorRoot?.addEventListener("click",event=>{if(calculatorReady)return;const button=event.target.closest("button");if(!button)return;event.preventDefault();event.stopImmediatePropagation();loadCalculator().then(()=>replayClick(button)?.dispatchEvent(new MouseEvent("click",{bubbles:true,cancelable:true,view:window}))).catch(console.error)},true);
 document.addEventListener("keydown",event=>{if(calculatorReady||!calculatorRoot?.contains(document.activeElement))return;if(event.ctrlKey||event.metaKey||event.altKey)return;if(!/^[0-9.]$/.test(event.key)&&!["+","+","-","*","/","(",")","%","Enter","=","Backspace","Escape"].includes(event.key))return;event.preventDefault();event.stopImmediatePropagation();const target=event.target;loadCalculator().then(()=>target.dispatchEvent(new KeyboardEvent("keydown",{key:event.key,bubbles:true,cancelable:true}))).catch(console.error)},true);
 const searchInput=document.getElementById("search"),searchForm=document.getElementById("tool-search-bar");
 const loadSearch=()=>searchLoad||(searchLoad=loadScript(manifest.get("home-directory-search.js")).then(()=>{searchReady=true}));
 searchInput?.addEventListener("input",event=>{if(searchReady)return;event.stopImmediatePropagation();loadSearch().then(()=>searchInput.dispatchEvent(new Event("input",{bubbles:true}))).catch(console.error)},true);
 searchForm?.addEventListener("submit",event=>{if(searchReady)return;event.preventDefault();event.stopImmediatePropagation();loadSearch().then(()=>searchForm.dispatchEvent(new Event("submit",{bubbles:true,cancelable:true}))).catch(console.error)},true);
 const contextPanel=document.getElementById("global-context-panel");
 contextPanel?.addEventListener("toggle",()=>{if(!contextPanel.open||contextReady)return;contextLoad=contextLoad||loadScript(manifest.get("global-context.js")).then(()=>{contextReady=true});contextLoad.catch(console.error)});
}
