(function(root){
"use strict";
function finite(value,label){const n=Number(value);if(!Number.isFinite(n))throw new RangeError((label||"Value")+" must be a finite number.");return n}
function nonnegative(value,label){const n=finite(value,label);if(n<0)throw new RangeError((label||"Value")+" cannot be negative.");return n}
function positive(value,label){const n=finite(value,label);if(n<=0)throw new RangeError((label||"Value")+" must be greater than zero.");return n}
function currencyConvert(amount,rate,feePercent){
 const source=nonnegative(amount,"Amount"),exchange=positive(rate,"Exchange rate"),feeRate=nonnegative(feePercent,"Provider fee");
 if(feeRate>100)throw new RangeError("Provider fee must be between 0% and 100%.");
 const gross=finite(source*exchange,"Gross converted amount");
 const fee=finite(gross*feeRate/100,"Provider fee amount");
 const received=finite(gross-fee,"Estimated received amount");
 const effectiveRate=finite(exchange*(1-feeRate/100),"Fee-adjusted effective rate");
 const inverseRate=finite(1/exchange,"Inverse exchange rate");
 const directNet=finite(source*effectiveRate,"Fee-adjusted conversion");
 const difference=Math.abs(received-directNet),tolerance=Math.max(1,Math.abs(received),Math.abs(directNet))*1e-12;
 if(difference>tolerance)throw new RangeError("Gross/net formula cross-check failed.");
 return{gross,fee,received,effectiveRate,inverseRate,validation:{passed:true,difference,tolerance}};
}
const api=Object.freeze({currencyConvert});
root.FinPulseFinanceValidation=api;
if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:typeof window!=="undefined"?window:this);
