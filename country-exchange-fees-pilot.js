(()=>{"use strict";
if(document.documentElement.dataset.staticPrerender==="true"&&document.documentElement.dataset.toolId!=="exchange-fees")return;
const $=s=>document.querySelector(s),runtime=()=>window.FinPulseCountryData,context=()=>window.FinPulseGlobalContext?.get()||{},store={from:"finpulse:country-pilot:exchange-fees:from:",rate:"finpulse:country-pilot:exchange-fees:rate:"};
let form=null,fromState=null,rateState=null,controller=null,applying=false,busy=false,requestVersion=0;
function country(){return context().countryCode||null}
function note(message){const n=$("#exchange-fees-country-status");if(n)n.textContent=message}
function pairKey(from,to){return String(from||"").toUpperCase()+":"+String(to||"").toUpperCase()}
function persist(){const r=runtime();if(!r)return;try{if(fromState)r.persistFieldState(localStorage,store.from+(country()||"manual"),fromState);if(rateState)r.persistFieldState(localStorage,store.rate+(country()||"manual")+":"+pairKey($("#f-from")?.value,$("#f-to")?.value),rateState)}catch{}}
function originalSubmit(){if(typeof form?.onsubmit==="function")form.onsubmit.call(form,{preventDefault(){}})}
function abort(){requestVersion++;if(controller){controller.abort();controller=null}busy=false;const button=$("#form button[type=submit]");if(button)button.disabled=false}
function setNoteForState(){if(!fromState||!rateState)return;const c=country();if(fromState.mode==="manual")note("Manual source-currency override is active. It remains selected until country change or reset.");else if(!c)note("Choose a country to suggest the source currency, or enter a currency and rate manually. Frankfurter rates are reference data.");else if(rateState.mode==="manual")note("Manual exchange-rate override is active for "+pairKey($("#f-from").value,$("#f-to").value)+". It will not be replaced automatically.");else note("Country "+c+" suggests "+$("#f-from").value+". Submit to fetch a published Frankfurter reference rate; unsupported pairs remain editable.");}
function rateStorageKey(){return store.rate+(country()||"manual")+":"+pairKey($("#f-from")?.value,$("#f-to")?.value)}
function init(){
 if(window.FinPulseInitialToolId!=="exchange-fees"&&document.documentElement.dataset.toolId!=="exchange-fees"&&new URLSearchParams(location.search).get("tool")!=="exchange-fees")return;
 if(form||!$("#form")||!$("#f-from")||!$("#f-to")||!$("#f-rate"))return;
 form=$("#form");const r=runtime();if(!r)return;
 const c=country(),resolved=c?r.resolve(c,"exchange-fees"):null,suggested=resolved?.currency?.value||null;
 fromState=r.restoreFieldState(localStorage,store.from+(c||"manual"),"from",c);
 if(fromState.mode==="manual")$("#f-from").value=String(fromState.value);
 else if(suggested){fromState=r.createFieldState("from",c,suggested);$("#f-from").value=suggested}
 else fromState=r.createFieldState("from",c);
 rateState=r.restoreFieldState(localStorage,store.rate+(c||"manual")+":"+pairKey($("#f-from").value,$("#f-to").value),"rate",c);
 if(rateState.mode==="manual")$("#f-rate").value=String(rateState.value);
 const status=document.getElementById("exchange-fees-country-status")||document.createElement("p");status.id="exchange-fees-country-status";status.className="preset-hint";status.setAttribute("aria-live","polite");
 const refresh=document.getElementById("exchange-fees-fetch-rate")||document.createElement("button");refresh.type="button";refresh.id="exchange-fees-fetch-rate";refresh.className="btn secondary";refresh.textContent="Get latest reference rate";
 const reset=document.getElementById("exchange-fees-reset-auto")||document.createElement("button");reset.type="button";reset.id="exchange-fees-reset-auto";reset.className="btn secondary";reset.textContent="Reset to automatic country data";
 const anchor=$("#f-to")?.closest(".field")||form;if(!status.isConnected)anchor.after(status);if(!refresh.isConnected)status.after(refresh);if(!reset.isConnected)refresh.after(reset);
 setNoteForState();
 $("#f-from").addEventListener("change",()=>{if(applying)return;abort();fromState=r.applyManualOverride(fromState||r.createFieldState("from",country()),$("#f-from").value);rateState=r.resetToAuto(rateState||r.createFieldState("rate",country()));persist();setNoteForState()});
 $("#f-to").addEventListener("change",()=>{if(applying)return;abort();rateState=r.resetToAuto(r.createFieldState("rate",country()));persist();setNoteForState()});
 $("#f-rate").addEventListener("input",()=>{if(applying)return;const v=$("#f-rate").value;if(v.trim()&&Number.isFinite(Number(v))&&Number(v)>0){abort();rateState=r.applyManualOverride(rateState||r.createFieldState("rate",country()),v);persist();setNoteForState()}});
 refresh.addEventListener("click",()=>loadRate(false,true));
 reset.addEventListener("click",()=>{abort();const c2=country(),s=r.resolve(c2,"exchange-fees").currency?.value||null;try{localStorage.removeItem(store.from+(c2||"manual"));localStorage.removeItem(rateStorageKey())}catch{}fromState=r.createFieldState("from",c2,s||null);rateState=r.resetToAuto(r.createFieldState("rate",c2));applying=true;if(s)$("#f-from").value=s;$("#f-rate").value="";applying=false;persist();setNoteForState();loadRate(false,false)});
 form.addEventListener("submit",event=>{if(busy){event.preventDefault();event.stopImmediatePropagation();return}if(rateState?.mode==="manual")return;event.preventDefault();event.stopImmediatePropagation();loadRate(true,false)},true);
 window.addEventListener("finpulse:global-context-change",event=>{if(!form?.isConnected)return;const next=event.detail?.countryCode||null;if(next===(fromState?.countryCode||null))return;abort();const s=r.resolve(next,"exchange-fees").currency?.value||null;fromState=r.createFieldState("from",next,s||null);rateState=r.resetToAuto(r.createFieldState("rate",next));applying=true;if(s)$("#f-from").value=s;$("#f-rate").value="";applying=false;persist();setNoteForState();if(s)loadRate(false,false)});
 if(c&&suggested&&rateState.mode!=="manual")loadRate(false,false);
}
async function loadRate(submitAfter,force){
 const r=runtime();if(!r||!form)return;
 if(rateState?.mode==="manual"&&!force){if(submitAfter)originalSubmit();return}
 if(force&&rateState?.mode==="manual")rateState=r.resetToAuto(rateState);
 const c=country(),from=$("#f-from").value.trim().toUpperCase(),to=$("#f-to").value.trim().toUpperCase();
 if(!/^[A-Z]{3}$/.test(from)||!/^[A-Z]{3}$/.test(to)){note("Enter valid three-letter currency codes. Manual rate entry remains available.");if(submitAfter)originalSubmit();return}
 if(from===to){applying=true;$("#f-rate").value="1";applying=false;rateState=r.applyAutoResult(rateState||r.createFieldState("rate",c),rateState?.requestId??0,c,"1",new Date().toISOString().slice(0,10));persist();note("Same-currency pair: rate set to 1. No external rate lookup was needed.");if(submitAfter)originalSubmit();return}
 rateState=r.beginAutoRequest(rateState||r.createFieldState("rate",c),c);const id=rateState.requestId,version=++requestVersion;busy=true;const button=$("#form button[type=submit]");if(button)button.disabled=true;
 try{
  const ctl=new AbortController();controller=ctl;const timeout=setTimeout(()=>ctl.abort(),10000);let response;
  try{response=await fetch("https://api.frankfurter.dev/v2/rate/"+encodeURIComponent(from)+"/"+encodeURIComponent(to),{headers:{Accept:"application/json"},signal:ctl.signal,mode:"cors",cache:"no-store"})}finally{clearTimeout(timeout)}
  const data=await response.json().catch(()=>null);
  if(version!==requestVersion||country()!==c||$("#f-from").value.trim().toUpperCase()!==from||$("#f-to").value.trim().toUpperCase()!==to)return;
  if(!response.ok||!data||data.base!==from||data.quote!==to||!Number.isFinite(Number(data.rate))||Number(data.rate)<=0)throw new Error(data?.message||"No published reference rate is available for this pair.");
  const next=r.applyAutoResult(rateState,id,c,String(data.rate),data.date||"Date not supplied");if(next===rateState)return;rateState=next;applying=true;$("#f-rate").value=String(data.rate);applying=false;persist();note("Frankfurter reference rate loaded · SOURCE BADGE · Frankfurter reference API · rate date "+(data.date||"date unavailable")+" · retrieved "+new Date().toISOString()+". Manual rate edits are preserved.");
 }catch(error){if(version===requestVersion){rateState=r.applyAutoFailure(rateState,id,c,error.message||"Reference rate unavailable");persist();note("Automatic rate unavailable. Enter a rate manually; your existing calculation inputs remain usable. "+(error.name==="AbortError"?"Request timed out.":error.message||""))}}
 finally{if(version===requestVersion){busy=false;controller=null;if(button)button.disabled=false;if(submitAfter)originalSubmit()}}
}
window.addEventListener("finpulse:tool-rendered",event=>{if(event.detail?.toolId==="exchange-fees"){form=null;fromState=null;rateState=null;init()}else if(form){abort();form=null;fromState=null;rateState=null}});
init();
})();