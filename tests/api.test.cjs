const test=require("node:test");const assert=require("node:assert/strict");
test("Frankfurter v2 publishes a valid USD/EUR reference rate",async t=>{
 let lastError;
 for(let attempt=1;attempt<=3;attempt++){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
  try{
   const response=await fetch("https://api.frankfurter.dev/v2/rate/USD/EUR",{headers:{Accept:"application/json"},signal:controller.signal});
   assert.equal(response.ok,true,"Frankfurter API returned HTTP "+response.status);
   const data=await response.json();
   assert.equal(data.base,"USD");assert.equal(data.quote,"EUR");
   assert.ok(Number.isFinite(data.rate)&&data.rate>0);
   assert.match(data.date,/^\\d{4}-\\d{2}-\\d{2}$/);
   return;
  }catch(error){
   if(error?.code==="ERR_ASSERTION"||error instanceof SyntaxError)throw error;
   lastError=error;
   if(attempt<3)await new Promise(resolve=>setTimeout(resolve,1500));
  }finally{clearTimeout(timer)}
 }
 t.skip("Frankfurter network endpoint unavailable after 3 attempts: "+String(lastError?.message||lastError));
});
