(()=>{"use strict";
const root=document.querySelector("#home-calculator");
if(!root||!window.FinPulseHomeCalculator)return;
const $=s=>root.querySelector(s),expr=$("#calc-expression"),result=$("#calc-result"),status=$("#calc-status"),history=$("#calc-history");
let source="",lastValue=null,items=[];
const basic=[["AC","clear"],["⌫","backspace"],["%","%"],["÷","/"],["7","7"],["8","8"],["9","9"],["×","*"],["4","4"],["5","5"],["6","6"],["−","-"],["1","1"],["2","2"],["3","3"],["+","+"],["+/-","sign"],["0","0"],[".","."],["=","equals"]];
const scientific=[["sin","sin("],["cos","cos("],["tan","tan("],["log","log("],["ln","ln("],["√","sqrt("],["x²","^2"],["xʸ","^"],["(","("],[")",")"],["π","pi"],["e","e"]];
function format(n){if(Object.is(n,-0))n=0;return Number(n.toPrecision(12)).toLocaleString("en-US",{maximumFractionDigits:10})}
function preview(){expr.textContent=source||"0";if(!source){result.textContent="0";status.textContent="Ready";lastValue=0;return}try{const n=window.FinPulseHomeCalculator.evaluate(source);result.textContent=format(n);status.textContent="Live result";lastValue=n}catch(e){result.textContent="—";status.textContent=e.message;lastValue=null}}
function append(value){if(value==="pi")value="π";if(value==="*")value="×";if(value==="/")value="÷";source+=value;preview()}
function buttonHtml([label,value]){const action=["clear","backspace","sign","equals"].includes(value);const cls=value==="equals"?"calc-equals":(["clear","backspace"].includes(value)?"calc-utility":(["/","*","+","-","%"].includes(value)?"calc-operator":""));return '<button type="button" class="calc-key '+cls+'" '+(action?'data-calc-action="'+value+'"':'data-calc-key="'+value+'"')+' aria-label="'+({clear:"All clear",backspace:"Backspace",sign:"Change sign",equals:"Calculate"}[value]||label)+'">'+label+'</button>'}
function renderKeys(){const grid=$("#calc-keys"),sci=$("#calc-mode-scientific").getAttribute("aria-pressed")==="true";grid.innerHTML=sci?'<div class="calc-scientific-keys" aria-label="Scientific functions">'+scientific.map(buttonHtml).join("")+'</div><div class="calc-basic-keys" aria-label="Number pad">'+basic.map(buttonHtml).join("")+'</div>':basic.map(buttonHtml).join("")}
function setMode(mode){const sci=mode==="scientific";$("#calc-mode-basic").setAttribute("aria-pressed",String(!sci));$("#calc-mode-scientific").setAttribute("aria-pressed",String(sci));root.dataset.mode=mode;renderKeys()}
function calculate(){try{const n=window.FinPulseHomeCalculator.evaluate(source);lastValue=n;result.textContent=format(n);items.unshift({expression:source,value:format(n)});items=items.slice(0,5);history.innerHTML=items.map((x,i)=>'<li class="calc-history-item"><button type="button" data-history="'+i+'" aria-label="Reuse '+x.expression+' = '+x.value+'"><span>'+x.expression+'</span><strong>'+x.value+'</strong></button></li>').join("");status.textContent="Calculated"}catch(e){status.textContent=e.message;result.textContent="—";lastValue=null}}
function action(name){if(name==="clear"){source="";preview()}else if(name==="backspace"){source=source.slice(0,-1);preview()}else if(name==="sign"){if(source)source="-("+source+")";preview()}else if(name==="equals")calculate()}
root.addEventListener("click",e=>{const key=e.target.closest("[data-calc-key]"),act=e.target.closest("[data-calc-action]"),hist=e.target.closest("[data-history]");if(key)append(key.dataset.calcKey);if(act)action(act.dataset.calcAction);if(hist){source=items[Number(hist.dataset.history)]?.expression||"";preview()}});
$("#calc-mode-basic").addEventListener("click",()=>setMode("basic"));
$("#calc-mode-scientific").addEventListener("click",()=>setMode("scientific"));
$("#calc-copy").addEventListener("click",async()=>{if(lastValue===null){status.textContent="Calculate a valid result first";return}try{await navigator.clipboard.writeText(String(lastValue));status.textContent="Result copied"}catch{const area=document.createElement("textarea");area.value=String(lastValue);root.appendChild(area);area.select();try{document.execCommand("copy");status.textContent="Result copied"}catch{status.textContent="Copy is unavailable in this browser"}area.remove()}});
document.addEventListener("keydown",e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.target.matches("input,textarea,select,[contenteditable=true]"))return;if(/^[0-9.]$/.test(e.key)){append(e.key);e.preventDefault()}else if(["+","-","*","/","(",")","%"].includes(e.key)){append(e.key);e.preventDefault()}else if(e.key==="Enter"||e.key==="="){action("equals");e.preventDefault()}else if(e.key==="Backspace"){action("backspace");e.preventDefault()}else if(e.key==="Escape"){action("clear");e.preventDefault()}});
setMode("basic");preview();
})();

/* Load the large calculator-directory runtime after the first home-screen paint.
   Tool routes still load it immediately; the homepage calculator remains independent. */
(function loadDirectoryRuntimeAfterPaint(){
  if (window.__finPulseDirectoryRuntimeRequested) return;
  const load = () => {
    if (window.__finPulseDirectoryRuntimeRequested) return;
    window.__finPulseDirectoryRuntimeRequested = true;
    const script = document.createElement("script");
    script.src = "app.js";
    script.async = true;
    document.body.appendChild(script);
  };
  if (document.documentElement.classList.contains("tool-route")) {
    load();
  } else {
    window.setTimeout(load, 2600);
  }
})();
