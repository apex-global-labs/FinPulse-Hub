(()=>{"use strict";
if(document.documentElement.dataset.staticPrerender==="true"&&document.documentElement.dataset.toolId!=="transfer-compare")return;
const $=s=>document.querySelector(s),runtime=()=>window.FinPulseCountryData,context=()=>window.FinPulseGlobalContext?.get()||{};
const keys={from:"finpulse:country-pilot:transfer-compare:from:",rate:"finpulse:country-pilot:transfer-compare:rate:"};
let form=null,fromState=null,rateState=null,controller=null,applying=false,busy=false,version=0;
const country=()=>context().countryCode||null;
const pair=()=>({from:$("#f-from")?.value.trim().toUpperCase()||"",to:$("#f-to")?.value.trim().toUpperCase()||""});
const pairId=p=>p.from+":"+p.to;
const fromKey=c=>keys.from+(c||"manual");
const rateKey=(c,p)=>keys.rate+(c||"manual")+":"+pairId(p);
function note(message){const node=$("#transfer-compare-country-status");if(node)node.textContent=message}
function persist(){const r=runtime(),c=country(),p=pair();if(!r)return;try{if(fromState)r.persistFieldState(localStorage,fromKey(c),fromState);if(rateState)r.persistFieldState(localStorage,rateKey(c,p),rateState)}catch{}}
function abort(){version++;if(controller){controller.abort();controller=null}busy=false;const button=$("#form button[type=submit]");if(button)button.disabled=false}
function sourceFor(c){return runtime().resolve(c,"transfer-compare").currency?.value||null}
function stateNote(){if(!fromState||!rateState)return;const p=pair();if(fromState.mode==="manual")note("Manual source-currency override is active. Country changes or Reset return to the country suggestion.");else if(!country())note("Choose a country to suggest the source currency. The recipient currency and rate remain editable; rates are reference data.");else if(rateState.mode==="manual")note("Manual reference-rate override is active for "+pairId(p)+". It is retained until the currency pair, country or reset changes.");else note("Country "+country()+" suggests "+p.from+". Submit to fetch the selected "+pairId(p)+" Frankfurter reference rate.");}
function restorePairRate(c,p){const r=runtime();rateState=r.restoreFieldState(localStorage,rateKey(c,p),"rate",c);if(rateState.mode==="manual")$("#f-rate").value=String(rateState.value);else $("#f-rate").value=""}
function init(){
 if(window.FinPulseInitialToolId!=="transfer-compare"&&document.documentElement.dataset.toolId!=="transfer-compare"&&new URLSearchParams(location.search).get("tool")!=="transfer-compare")return;
 if(form||!$("#form")||!$("#f-from")||!$("#f-to")||!$("#f-rate"))return;
 form=$("#form");const r=runtime();if(!r)return;
 const c=country(),suggested=sourceFor(c);
 fromState=r.restoreFieldState(localStorage,fromKey(c),"from",c);
 if(fromState.mode==="manual")$("#f-from").value=String(fromState.value);
 else if(suggested){fromState=r.createFieldState("from",c,suggested);$("#f-from").value=suggested}
 else fromState=r.createFieldState("from",c);
 restorePairRate(c,pair());
 const status=document.getElementById("transfer-compare-country-status")||document.createElement("p");status.id="transfer-compare-country-status";status.className="preset-hint";status.setAttribute("aria-live","polite");
 const refresh=document.getElementById("transfer-compare-fetch-rate")||document.createElement("button");refresh.type="button";refresh.id="transfer-compare-fetch-rate";refresh.className="btn secondary";refresh.textContent="Get latest reference rate";
 const reset=document.getElementById("transfer-compare-reset-auto")||document.createElement("button");reset.type="button";reset.id="transfer-compare-reset-auto";reset.className="btn secondary";reset.textContent="Reset to automatic country data";
 const anchor=$("#f-to").closest(".field")||form;if(!status.isConnected)anchor.after(status);if(!refresh.isConnected)status.after(refresh);if(!reset.isConnected)refresh.after(reset);stateNote();
 $("#f-from").addEventListener("change",()=>{if(applying)return;abort();fromState=r.applyManualOverride(fromState||r.createFieldState("from",country()),$("#f-from").value);const p=pair();restorePairRate(country(),p);persist();stateNote();loadRate(false,false)});
 $("#f-to").addEventListener("change",()=>{if(applying)return;abort();restorePairRate(country(),pair());persist();stateNote();loadRate(false,false)});
 $("#f-rate").addEventListener("input",()=>{if(applying)return;const value=$("#f-rate").value;if(value.trim()&&Number.isFinite(Number(value))&&Number(value)>0){abort();rateState=r.applyManualOverride(rateState||r.createFieldState("rate",country()),value);persist();stateNote()}});
 refresh.addEventListener("click",()=>loadRate(false,true));
 reset.addEventListener("click",()=>{abort();const c2=country(),suggested2=sourceFor(c2);try{localStorage.removeItem(fromKey(c2));localStorage.removeItem(rateKey(c2,pair()))}catch{}fromState=r.createFieldState("from",c2,suggested2);applying=true;if(suggested2)$("#f-from").value=suggested2;$("#f-rate").value="";applying=false;restorePairRate(c2,pair());rateState=r.resetToAuto(rateState||r.createFieldState("rate",c2));persist();stateNote();loadRate(false,false)});
 form.addEventListener("submit",event=>{if(busy){event.preventDefault();event.stopImmediatePropagation();return}if(rateState?.mode==="manual")return;event.preventDefault();event.stopImmediatePropagation();loadRate(true,false)},true);
 form.addEventListener("reset",()=>{abort();setTimeout(()=>{const c2=country(),suggested2=sourceFor(c2);fromState=r.createFieldState("from",c2,suggested2);rateState=r.resetToAuto(r.createFieldState("rate",c2));applying=true;if(suggested2)$("#f-from").value=suggested2;$("#f-rate").value="";applying=false;persist();stateNote()},0)});
 window.addEventListener("finpulse:global-context-change",event=>{if(!form?.isConnected)return;const next=event.detail?.countryCode||null;if(next===(fromState?.countryCode||null))return;abort();const suggested2=sourceFor(next);fromState=r.createFieldState("from",next,suggested2);rateState=r.resetToAuto(r.createFieldState("rate",next));applying=true;if(suggested2)$("#f-from").value=suggested2;$("#f-rate").value="";applying=false;persist();stateNote();if(suggested2)loadRate(false,false)});
 if(c&&suggested&&rateState.mode!=="manual")loadRate(false,false);
}
async function loadRate(submitAfter,force){
 const r=runtime();if(!r||!form)return;
 if(rateState?.mode==="manual"&&!force){if(submitAfter)originalSubmit();return}
 if(force&&rateState?.mode==="manual")rateState=r.resetToAuto(rateState);
 const c=country(),p=pair();
 if(!/^[A-Z]{3}$/.test(p.from)||!/^[A-Z]{3}$/.test(p.to)){note("Enter valid three-letter currency codes. Manual rate entry remains available.");if(submitAfter)originalSubmit();return}
 if(p.from===p.to){abort();rateState=r.applyAutoResult(r.createFieldState("rate",c),0,c,"1",new Date().toISOString().slice(0,10));applying=true;$("#f-rate").value="1";applying=false;persist();note("Same-currency pair: rate set to 1. No external rate lookup was needed.");if(!submitAfter)originalSubmit();if(submitAfter)originalSubmit();return}
 rateState=r.beginAutoRequest(rateState||r.createFieldState("rate",c),c);const requestId=rateState.requestId,requestVersion=++version;busy=true;const button=$("#form button[type=submit]");if(button)button.disabled=true;
 try{
  const ctl=new AbortController();controller=ctl;const timeout=setTimeout(()=>ctl.abort(),10000);let response;
  try{response=await fetch("https://api.frankfurter.dev/v2/rate/"+encodeURIComponent(p.from)+"/"+encodeURIComponent(p.to),{headers:{Accept:"application/json"},signal:ctl.signal,mode:"cors",cache:"no-store"})}finally{clearTimeout(timeout)}
  const data=await response.json().catch(()=>null);
  if(requestVersion!==version||country()!==c||pairId(pair())!==pairId(p))return;
  if(!response.ok||!data||data.base!==p.from||data.quote!==p.to||!Number.isFinite(Number(data.rate))||Number(data.rate)<=0)throw new Error(data?.message||"No published reference rate is available for this pair.");
  const next=r.applyAutoResult(rateState,requestId,c,String(data.rate),data.date||"Date not supplied");if(next===rateState)return;rateState=next;applying=true;$("#f-rate").value=String(data.rate);applying=false;persist();note("Frankfurter reference rate loaded · SOURCE BADGE · Frankfurter reference API · "+pairId(p)+" · rate date "+(data.date||"date unavailable")+" · retrieved "+new Date().toISOString()+". Both hypothetical providers use this shared reference rate; their fees and markups remain separate.");if(!submitAfter)originalSubmit();
 }catch(error){if(requestVersion===version){rateState=r.applyAutoFailure(rateState,requestId,c,error.message||"Reference rate unavailable");persist();note("Automatic rate unavailable. Enter a rate manually; both provider comparisons remain usable. "+(error.name==="AbortError"?"Request timed out.":error.message||""))}}
 finally{if(requestVersion===version){busy=false;controller=null;if(button)button.disabled=false;if(submitAfter)originalSubmit()}}
}
function originalSubmit(){if(typeof form?.onsubmit==="function")form.onsubmit.call(form,{preventDefault(){}})}
window.addEventListener("finpulse:tool-rendered",event=>{if(event.detail?.toolId==="transfer-compare"){form=null;fromState=null;rateState=null;init()}else if(form){abort();form=null;fromState=null;rateState=null}});
init();
})();