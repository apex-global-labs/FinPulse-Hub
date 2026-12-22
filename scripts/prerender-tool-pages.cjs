"use strict";
const fs=require("node:fs/promises"),path=require("node:path"),http=require("node:http"),assert=require("node:assert/strict");
const {chromium}=require("playwright");
const ROOT=path.resolve(__dirname,".."),OUT=path.join(ROOT,"_site"),SITE_URL=(process.env.SITE_URL||"https://finpulsehub.net/").replace(/\/?$/, "/"),SITE=new URL(SITE_URL).href;
assert.ok(SITE.startsWith("https://"),"SITE_URL must use HTTPS");
const MIME={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".json":"application/json; charset=utf-8",".svg":"image/svg+xml",".png":"image/png",".webp":"image/webp"};
const inside=(a,b)=>{const r=path.relative(a,b);return !r.startsWith("..")&&!path.isAbsolute(r)};
async function handler(req,res){try{const u=new URL(req.url,"http://localhost"),pathname=decodeURIComponent(u.pathname),base=(pathname.startsWith("/tools/")||pathname.startsWith("/categories/"))?OUT:ROOT,file=path.resolve(base,"."+pathname);if(!inside(base,file))throw Error();let f=file;try{if((await fs.stat(f)).isDirectory())f=path.join(f,"index.html")}catch{}const data=await fs.readFile(f);res.writeHead(200,{"content-type":MIME[path.extname(f)]||"application/octet-stream"});res.end(data)}catch{res.writeHead(404);res.end("Not found")}}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function slug(id){if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id))throw Error("Unsafe route id: "+id);return id}
function categorySlug(name){return String(name).normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
async function main(){
 const mapping=JSON.parse(await fs.readFile(path.join(ROOT,"tool-category-mapping.json"),"utf8")),tools=mapping.tools;
 assert.ok(Array.isArray(tools)&&tools.length===220,"Expected exactly 220 mapped tools");
 const ids=tools.map(t=>slug(t.id));assert.equal(new Set(ids).size,220,"Tool IDs must be unique");
 await fs.mkdir(path.join(OUT,"tools"),{recursive:true});
 const server=http.createServer(handler);await new Promise(r=>server.listen(0,"127.0.0.1",r));
 const origin="http://127.0.0.1:"+server.address().port,browser=await chromium.launch({headless:true}),routes=[],titles=new Set(),descriptions=new Set();
 try{
  for(const tool of tools){
   const id=tool.id,name=tool.name,canonical=SITE+"tools/"+id+"/",page=await browser.newPage({viewport:{width:1365,height:950}}),errors=[];
   page.on("pageerror",e=>errors.push(e.message));
   await page.goto(origin+"/?tool="+encodeURIComponent(id),{waitUntil:"domcontentloaded"});
   await page.locator("#app .heading h2").waitFor({timeout:30000});await page.locator("#formula-panel").waitFor();await page.locator(".seo-content").waitFor();await page.locator("#embed-code").waitFor();const initialEmbedCode=await page.locator("#embed-code").inputValue();assert.ok(initialEmbedCode.includes(SITE+"tools/"+id+"/?embed=1"),"Embed snippet must be populated before prerender capture: "+id);
   await page.waitForFunction(()=>{const n=document.querySelector("#tool-structured-data");try{return !!n&&JSON.parse(n.textContent)["@graph"]?.length>=2}catch{return false}},{timeout:15000});
   assert.equal(await page.locator("#app .heading h2").innerText(),name,"Registry/mapping name mismatch: "+id);
   await page.evaluate(()=>document.querySelectorAll('script[data-route-loaded="true"]').forEach(script=>script.remove()));
   let html=await page.content();html=html.replace('data-app-ready="true"','data-app-ready="false"');
   html=html.replace(/<html([^>]*)>/i,'<html$1 data-static-prerender="true" data-static-canonical="'+canonical+'" data-tool-id="'+id+'">');
   html=html.replace("<head>",'<head><base href="../../"><script src="../../seo-prerender-bootstrap.js"></script>');
   html=html.replace(/<link rel="canonical" href="[^"]*">/i,'<link rel="canonical" href="'+canonical+'">');
   html=html.replace("<h1>Online Math Calculator</h1>","<div class=\"calc-home-title\">Online Math Calculator</div>");
   html=html.replace("<h2>Make better sense<br><em>of your money.</em></h2>","<div class=\"hero-title\">Make better sense<br><em>of your money.</em></div>");
   html=html.replace(/(<div class="heading">[\s\S]*?)<h2>([\s\S]*?)<\/h2>/i,"$1<h1>$2</h1>");
   const ld=html.match(/<script id="tool-structured-data" type="application\/ld\+json">([\s\S]*?)<\/script>/i);assert.ok(ld,"Missing JSON-LD: "+id);
   const graph=JSON.parse(ld[1]),sw=graph["@graph"].find(x=>x["@type"]==="SoftwareApplication"),faq=graph["@graph"].find(x=>x["@type"]==="FAQPage");
   assert.ok(sw&&faq,"Missing schema nodes: "+id);sw.url=canonical;faq.url=canonical;
   html=html.replace(ld[0],'<script id="tool-structured-data" type="application/ld+json">'+JSON.stringify(graph)+'</script>');
   assert.match(html,/<title>[^<]+<\/title>/i);assert.match(html,/<meta name="description" content="[^"]+"/i);
   const title=(html.match(/<title>([\s\S]*?)<\/title>/i)||[])[1];
   const description=(html.match(/<meta name="description" content="([^"]+)"/i)||[])[1];
   assert.ok(title&&description,"Missing title/description: "+id);
   assert.ok(!titles.has(title),"Duplicate tool title: "+title);titles.add(title);
   assert.ok(!descriptions.has(description),"Duplicate tool description: "+id);descriptions.add(description);
   const ogImage=SITE+"assets/finpulse-social.svg";
   const socialMeta=[["property","og:type","website"],["property","og:site_name","FinPulse Hub"],["property","og:title",title],["property","og:description",description],["property","og:url",canonical],["property","og:image",ogImage],["property","og:image:width","1200"],["property","og:image:height","630"],["property","og:image:alt","FinPulse Hub — "+name+" online calculator"],["name","twitter:card","summary_large_image"],["name","twitter:title",title],["name","twitter:description",description],["name","twitter:image",ogImage]];
   html=html.replace(/<meta\s+property="og:[^"]+"[^>]*>/gi,"").replace(/<meta\s+name="twitter:[^"]+"[^>]*>/gi,"");
   const socialTags=socialMeta.map(([kind,key,value])=>"<meta "+kind+"=\""+key+"\" content=\""+escapeHtml(value)+"\">").join("");
   html=html.replace("</head>",socialTags+"</head>");
   assert.match(html,/property="og:title"/);assert.match(html,/property="og:description"/);assert.match(html,/property="og:url"/);assert.match(html,/property="og:image"/);assert.match(html,/name="twitter:card"/);
   
   const normalized=await browser.newPage();
   await normalized.goto(origin+"/",{waitUntil:"domcontentloaded"});
   await normalized.setContent(html,{waitUntil:"domcontentloaded"});const serializedEmbedCode=await normalized.locator("#embed-code").inputValue();assert.ok(serializedEmbedCode.includes(SITE+"tools/"+id+"/?embed=1"),"Serialized prerender HTML lost textarea content: "+id);
   await normalized.evaluate(({tool,site})=>{const categorySlug=name=>String(name).normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));const nav=document.createElement("nav");nav.className="tool-breadcrumbs";nav.setAttribute("aria-label","Breadcrumb");nav.innerHTML='<ol><li><a href="/">Home</a></li><li><a href="/categories/'+String(tool.category).normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")+'/">'+esc(tool.category)+'</a></li><li aria-current="page">'+esc(tool.name)+'</li></ol>';const heading=document.querySelector("#app .heading");if(heading)heading.before(nav);const script=document.getElementById("tool-structured-data");if(!script)throw new Error("Missing structured data for breadcrumb");const data=JSON.parse(script.textContent);data["@graph"].push({"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":site},{"@type":"ListItem","position":2,"name":tool.category,"item":new URL("categories/"+categorySlug(tool.category)+"/",site).href},{"@type":"ListItem","position":3,"name":tool.name,"item":new URL("tools/"+tool.id+"/",site).href}]});script.textContent=JSON.stringify(data);},{tool,site:SITE});
   await normalized.evaluate(()=>{const headings=[...document.querySelectorAll("h1")];for(const h of headings.slice(1)){const replacement=document.createElement("h2");for(const attr of [...h.attributes])replacement.setAttribute(attr.name,attr.value);replacement.innerHTML=h.innerHTML;h.replaceWith(replacement);}});
   html=await normalized.content();await normalized.close();
   let keptPrimaryH1=false;html=html.replace(/<h1(\b[^>]*)>([\s\S]*?)<\/h1>/gi,(match,attrs,inner)=>{if(!keptPrimaryH1){keptPrimaryH1=true;return match;}return "<h2"+attrs+">"+inner+"</h2>";});
   assert.match(html,/<h1\b[^>]*>[\s\S]*?<\/h1>/i);assert.match(html,/class="tool-breadcrumbs"/,"Visible breadcrumb required: "+id);assert.match(html,/"@type":"BreadcrumbList"/,"BreadcrumbList JSON-LD required: "+id);assert.match(html,/id="formula-panel"/);assert.match(html,/class="[^"]*seo-content/);
   assert.equal((html.match(/<h1\b/gi)||[]).length,1,"Exactly one H1 required: "+id);
   const out=path.join(OUT,"tools",id,"index.html");await fs.mkdir(path.dirname(out),{recursive:true});await fs.writeFile(out,html);
   assert.equal(errors.length,0,"Browser errors for "+id+": "+errors.join("; "));routes.push({id,name,canonical,bytes:Buffer.byteLength(html)});await page.close();
  }
  const existing=await fs.readFile(path.join(ROOT,"sitemap.xml"),"utf8"),infoPaths=[...existing.matchAll(/<loc>(https?:\/\/[^<]+)<\/loc>/g)].map(m=>new URL(m[1])).map(u=>u.pathname.split("/").pop()).filter(name=>["about.html","contact.html","privacy.html","terms.html"].includes(name));
  assert.equal(new Set(infoPaths).size,4,"Expected four unique info/legal pages in source sitemap");
  const categories=[...new Set(tools.map(t=>t.category))].sort((a,b)=>a.localeCompare(b));
  const categoryRoutes=[];
  for(const category of categories){
   const categoryId=categorySlug(category);slug(categoryId);
   const members=tools.filter(t=>t.category===category);
   const categoryUrl=SITE+"categories/"+categoryId+"/";
   const items=members.map(t=>'<li><a href="'+SITE+'tools/'+slug(t.id)+'/">'+escapeHtml(t.name)+'</a></li>').join("");
   const description="Browse "+members.length+" calculators in "+category+". Compare related tools and open a calculator to review its method and inputs.";
   const title=category+" Calculators | FinPulse Hub";
   const body='<!doctype html><html lang="en" data-fp-animations="on"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script src="../../theme.js"></script><title>'+escapeHtml(title)+'</title><meta name="description" content="'+escapeHtml(description)+'"><link rel="canonical" href="'+categoryUrl+'"><link rel="stylesheet" href="../../styles.css"><link rel="stylesheet" href="../../redesign.css"><link rel="preload" as="style" href="../../sitewide-animations.css" onload="this.onload=null;this.rel=\'stylesheet\'"><noscript><link rel="stylesheet" href="../../sitewide-animations.css"></noscript><link rel="preload" as="style" href="../../sitewide-ambient-motion.css" onload="this.onload=null;this.rel=\'stylesheet\'"><noscript><link rel="stylesheet" href="../../sitewide-ambient-motion.css"></noscript></head><body><header><a class="brand" href="../../">FinPulse <strong>Hub</strong></a><nav><a href="../../">Home</a><a href="../../#tool-links">All tools</a><button type="button" class="theme-toggle" id="theme-toggle" aria-pressed="false">Dark mode</button></nav></header><main class="container"><nav class="tool-breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="../../">Home</a></li><li aria-current="page">'+escapeHtml(category)+'</li></ol></nav><section class="heading"><h1>'+escapeHtml(category)+' Calculators</h1><p>'+escapeHtml(description)+'</p></section><section class="seo-content"><h2>Choose a '+escapeHtml(category)+' calculator</h2><ul>'+items+'</ul></section></main><footer><a class="brand" href="../../">FinPulse <strong>Hub</strong></a></footer><script src="../../sitewide-animations.js" defer></script></body></html>';
   const out=path.join(OUT,"categories",categoryId,"index.html");await fs.mkdir(path.dirname(out),{recursive:true});await fs.writeFile(out,body);
   categoryRoutes.push({category,id:categoryId,url:categoryUrl,count:members.length});
  }
  const urls=[SITE,...infoPaths.map(name=>SITE+name),...categoryRoutes.map(x=>x.url),...routes.map(x=>x.canonical)];assert.equal(new Set(urls).size,urls.length,"Duplicate sitemap URLs");
  const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>"  <url><loc>"+escapeHtml(u)+"</loc></url>").join("\n")+"\n</urlset>\n";
  await fs.writeFile(path.join(OUT,"sitemap.xml"),sitemap);await fs.writeFile(path.join(OUT,"seo-landing-pages-manifest.json"),JSON.stringify({count:routes.length,generatedAt:new Date().toISOString(),routes},null,2));
  for(const sample of [routes[0],routes[54],routes[109],routes[164],routes[219]]){
   const p=await browser.newPage({javaScriptEnabled:false});await p.goto(origin+"/tools/"+sample.id+"/",{waitUntil:"domcontentloaded"});
   assert.equal(await p.locator("h1").first().innerText(),sample.name);assert.ok(await p.locator("#formula-panel").count());assert.ok(await p.locator(".seo-content").count());assert.ok(await p.locator("#tool-structured-data").count());const noJsEmbedCode=await p.locator("#embed-code").inputValue();assert.ok(noJsEmbedCode.includes(SITE+"tools/"+sample.id+"/?embed=1"),"No-JS generated page must contain the embed snippet: "+sample.id);
   assert.equal(await p.locator('link[rel="canonical"]').getAttribute("href"),sample.canonical);await p.close();
  }
  console.log("STATIC_SEO_BUILD_OK",JSON.stringify({generated:routes.length,uniqueTitles:titles.size,uniqueDescriptions:descriptions.size,sitemapUrls:urls.length,categories:categoryRoutes.length,representativeNoJsChecks:5,output:"_site/tools"}));
 }finally{await browser.close();await new Promise(r=>server.close(r))}
}
main().catch(e=>{console.error(e);process.exitCode=1});
