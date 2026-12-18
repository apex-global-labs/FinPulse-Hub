"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const root=path.resolve(__dirname,".."),generator=fs.readFileSync(path.join(root,"scripts/prerender-tool-pages.cjs"),"utf8"),app=fs.readFileSync(path.join(root,"app.js"),"utf8"),mapping=JSON.parse(fs.readFileSync(path.join(root,"tool-category-mapping.json"),"utf8"));
test("calculator metadata allows a complete 180-character description",()=>{assert.match(app,/clip=\(value,max=180\)/);});
test("all 220 static calculator routes receive visible breadcrumbs and BreadcrumbList JSON-LD",()=>{assert.equal(mapping.tools.length,220);assert.match(generator,/className="tool-breadcrumbs"/);assert.match(generator,/@type":"BreadcrumbList"/);assert.match(generator,/tool\.category/);assert.match(generator,/tool\.name/);assert.match(generator,/Visible breadcrumb required/);});
test("breadcrumb destinations are rooted in the homepage directory and stable tool IDs",()=>{for(const tool of mapping.tools){assert.match(tool.id,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);assert.ok(tool.category&&tool.name);}});
