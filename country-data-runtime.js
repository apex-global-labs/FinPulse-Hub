(function(root,factory){const api=factory(root);if(typeof module==="object"&&module.exports)module.exports=api;else root.FinPulseCountryData=api})(typeof globalThis!=="undefined"?globalThis:this,function(root){"use strict";
const TAX_COUNTRIES=Object.freeze({BD:["BD-2026-general","BD-2026-women-senior","BD-2026-third-gender-disability","BD-2026-freedom-fighter"],CA:["CA-2026-AB","CA-2026-BC","CA-2026-MB","CA-2026-NB","CA-2026-NL","CA-2026-NT","CA-2026-NS","CA-2026-NU","CA-2026-ON","CA-2026-PE","CA-2026-SK","CA-2026-YT","CA-2026-QC"],GB:["UK-2026-eng","UK-2026-sct"],US:["US-2026-single","US-2026-joint","US-2026-separate","US-2026-hoh"]});
function normalizeCountry(code){return typeof code==="string"&&code.trim()?code.trim().toUpperCase():null}
function resolve(countryCode,toolId){
 const context=root.FinPulseGlobalContext,taxData=root.FinPulseTaxData;
 const country=context&&context.getCountry(countryCode);
 if(!country)return{countryCode:null,toolId:toolId||null,currency:{status:"manual-required",value:null},tax:{status:"manual-required",profiles:[]},manualFallback:true};
 const currency=country.primaryCurrency?{status:"available",value:country.primaryCurrency,source:"ISO/CLDR country-currency snapshot"}:{status:"manual-required",value:null};
 const profileIds=TAX_COUNTRIES[countryCode]||[];
 const profiles=profileIds.filter(id=>taxData&&taxData.profiles&&taxData.profiles[id]).map(id=>({id,label:taxData.profiles[id].label,currency:taxData.profiles[id].currency}));
 const taxRelevant=["income-tax","salary","paycheck","payroll","tax","tax-refund"].includes(toolId);
 const tax=profiles.length?{status:taxRelevant?"selection-required":"available-for-supported-tools",profiles}:{status:"manual-required",profiles:[]};
 return{countryCode,countryName:country.name,toolId:toolId||null,currency,tax,manualFallback:currency.status!=="available"||(taxRelevant&&tax.status!=="available-for-supported-tools"),asOf:context.metadata.snapshotDate};
}
function resolveInput(field,automaticValue){
 if(automaticValue!==undefined&&automaticValue!==null&&automaticValue!=="")return{value:automaticValue,mode:"automatic",status:"available"};
 return{value:null,mode:"manual",status:"user-input-required",field:String(field||"value")};
}
function applyManualInput(field,value){
 if(typeof value==="string"&&!value.trim())throw new TypeError("Manual input cannot be empty.");
 if(value===undefined||value===null||value==="")throw new TypeError("Manual input is required.");
 return{field:String(field||"value"),value,mode:"manual",status:"user-provided"};
}
function createFieldState(field,countryCode,automaticValue){
 const has=automaticValue!==undefined&&automaticValue!==null&&automaticValue!=="";
 return{field:String(field||"value"),countryCode:normalizeCountry(countryCode),value:has?automaticValue:null,mode:"auto",source:has?"auto":null,userModified:false,status:has?"available":"idle",requestId:0,lastFetchedAt:null,error:null};
}
function beginAutoRequest(state,countryCode){
 const country=normalizeCountry(countryCode===undefined?state.countryCode:countryCode);
 if(state.mode==="manual"&&country===state.countryCode)return state;
 const changed=country!==state.countryCode;
 return{...state,countryCode:country,value:changed?null:state.value,mode:"auto",source:changed?null:state.source,userModified:changed?false:state.userModified,status:"loading",requestId:(state.requestId||0)+1,lastFetchedAt:changed?null:state.lastFetchedAt,error:null};
}
function applyAutoResult(state,requestId,countryCode,value,fetchedAt){
 if(state.mode!=="auto"||requestId!==state.requestId||normalizeCountry(countryCode)!==state.countryCode||value===undefined||value===null||value==="")return state;
 return{...state,value,source:"auto",userModified:false,status:"available",lastFetchedAt:fetchedAt||new Date().toISOString(),error:null};
}
function applyAutoFailure(state,requestId,countryCode,error){
 if(state.mode!=="auto"||requestId!==state.requestId||normalizeCountry(countryCode)!==state.countryCode)return state;
 return{...state,value:null,source:null,status:"manual-required",error:String(error||"Automatic data unavailable")};
}
function applyManualOverride(state,value){
 if(typeof value==="string"&&!value.trim())throw new TypeError("Manual input cannot be empty.");
 if(value===undefined||value===null||value==="")throw new TypeError("Manual input is required.");
 return{...state,value,mode:"manual",source:"manual",userModified:true,status:"user-provided",requestId:(state.requestId||0)+1,error:null};
}
function changeCountry(state,countryCode){
 const country=normalizeCountry(countryCode);
 if(!country)throw new TypeError("A valid country code is required.");
 if(country===state.countryCode)return state;
 return{...state,countryCode:country,value:null,mode:"auto",source:null,userModified:false,status:"loading",requestId:(state.requestId||0)+1,lastFetchedAt:null,error:null};
}
function resetToAuto(state){
 return{...state,value:null,mode:"auto",source:null,userModified:false,status:"loading",requestId:(state.requestId||0)+1,lastFetchedAt:null,error:null};
}
function persistFieldState(storage,key,state){
 if(!storage||typeof storage.setItem!=="function")return false;
 try{storage.setItem(String(key),JSON.stringify(state));return true}catch(_){return false}
}
function restoreFieldState(storage,key,field,countryCode){
 const fallback=createFieldState(field,countryCode);
 if(!storage||typeof storage.getItem!=="function")return fallback;
 try{
  const raw=storage.getItem(String(key));if(!raw)return fallback;
  const saved=JSON.parse(raw);
  if(!saved||saved.field!==String(field||"value")||saved.countryCode!==normalizeCountry(countryCode))return fallback;
  if(saved.mode==="manual"&&saved.userModified===true&&saved.value!==undefined&&saved.value!==null&&saved.value!=="")return{...fallback,...saved,requestId:Number(saved.requestId)||0,status:"user-provided"};
  return fallback;
 }catch(_){return fallback}
}
return Object.freeze({version:2,resolve,resolveInput,applyManualInput,createFieldState,beginAutoRequest,applyAutoResult,applyAutoFailure,applyManualOverride,changeCountry,resetToAuto,persistFieldState,restoreFieldState,supportedTaxCountries:Object.freeze(Object.keys(TAX_COUNTRIES))});
});
