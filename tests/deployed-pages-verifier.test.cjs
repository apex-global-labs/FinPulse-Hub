"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
test("deployed Pages verifier normalizes non-local base URLs to HTTPS",()=>{const source=fs.readFileSync("scripts/verify-deployed-pages.cjs","utf8");assert.match(source,/base\.protocol\s*=\s*"https:"/);assert.match(source,/robots\.txt sitemap declaration missing/);});
