"use strict";
const fs=require("node:fs");
const path=require("node:path");
const root=path.resolve(__dirname,"..");
const manifest=JSON.parse(fs.readFileSync(path.join(root,"translations/registry-manifest.json"),"utf8"));
const registry=JSON.parse(fs.readFileSync(path.join(root,manifest.base),"utf8"));
const byId=new Map(registry.tools.map(tool=>[tool.id,tool]));
for(const overlay of manifest.overlays){
 const shard=JSON.parse(fs.readFileSync(path.join(root,overlay.path),"utf8"));
 if(!Array.isArray(shard.records))throw new Error("Invalid registry overlay: "+overlay.path);
 const seen=new Set();
 for(const record of shard.records){
  if(!record.id||seen.has(record.id))throw new Error("Missing or duplicate overlay ID: "+record.id);
  seen.add(record.id);
  const target=byId.get(record.id);
  if(!target)throw new Error("Overlay references unknown canonical tool: "+record.id);
  if(overlay.mode==="source-override"){
   const expected=Object.keys(target.locales||{}).sort();
   const actual=Object.keys(record.locales||{}).sort();
   if(JSON.stringify(expected)!==JSON.stringify(actual))throw new Error("Locale slot mismatch: "+record.id);
   for(const locale of actual){
    const slot=record.locales[locale];
    if(slot.status!=="not-started"||Object.keys(slot.fields||{}).length)throw new Error("Source overlay cannot activate translations: "+record.id+"/"+locale);
   }
   target.source=record.source;
  }else throw new Error("Unsupported registry overlay mode: "+overlay.mode);
 }
 if(overlay.toolIds&&JSON.stringify([...seen].sort())!==JSON.stringify([...overlay.toolIds].sort()))throw new Error("Registry overlay inventory mismatch: "+overlay.path);
}
module.exports=registry;
