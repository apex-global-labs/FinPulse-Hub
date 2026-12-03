"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs");
test("Finance SEO Batches 12 and 13 contain 40 distinct, complete tool records",()=>{
 const app=fs.readFileSync("app.js","utf8"),m=app.match(/const FINANCE_SEO_CONTENT\s*=\s*(\{[\s\S]*?\n\});\s*function buildToolMetadata/);assert.ok(m,"existing SEO content map found");
 const map=Function("return ("+m[1]+")")();
 const names={
  "currency": "Currency Converter",
  "mortgage": "Mortgage Calculator",
  "loan": "Loan Calculator",
  "emi": "EMI Calculator",
  "compound": "Compound Interest Calculator",
  "percentage": "Percentage Calculator",
  "tip": "Tip Calculator",
  "car": "Auto / Car Loan Calculator",
  "amortization": "Loan Amortization Calculator",
  "savings": "Savings Goal Calculator",
  "freelance": "Freelance Hourly Rate Calculator",
  "margin": "Profit Margin Calculator",
  "affordability": "Mortgage Affordability Calculator",
  "payoff": "Mortgage Payoff & Extra Payment Calculator",
  "refinance": "Mortgage Refinance Comparison",
  "personal-loan": "Personal Loan Calculator",
  "student-loan": "Student Loan Repayment Calculator",
  "simple-interest": "Simple Interest Calculator",
  "retirement": "Retirement Savings Calculator",
  "401k": "401k Contribution Calculator",
  "ira": "Roth vs Traditional IRA Comparison",
  "inflation": "Inflation Calculator",
  "cd": "CD Calculator",
  "apy": "APY Calculator",
  "tax": "Tax Calculator",
  "income-tax": "Income Tax Calculator",
  "sales-tax": "Sales Tax Calculator",
  "vat-gst": "VAT / GST Calculator",
  "tax-refund": "Tax Refund Estimator",
  "salary": "Salary Take-Home Calculator",
  "paycheck": "Paycheck Calculator",
  "payroll": "Payroll Calculator",
  "overtime": "Overtime Pay Calculator",
  "discount": "Discount Calculator",
  "exchange-fees": "Exchange Fee & Markup Calculator",
  "transfer-compare": "International Money Transfer Cost Calculator",
  "freelance-project": "Freelance Project Pricing Calculator",
  "freelancer-net-income": "Freelancer Net Income After Costs Calculator",
  "markup": "Markup Calculator",
  "break-even": "Break-even Calculator"
 };
 const ids=Object.keys(names);assert.equal(ids.length,40);assert.equal(new Set(ids).size,40);
 for(const id of ids){const x=map[id];assert.ok(x,id+" SEO record missing");for(const k of ["title","description","intro","formula","example","assumptions","exclusions","faqs"])assert.ok(typeof x[k]==="string"?x[k].trim():x[k],id+" missing "+k);assert.ok(x.title.includes(names[id]),id+" title must include visible tool name");assert.ok(x.description.length>=80&&x.description.length<=160,id+" description length");assert.ok(x.intro.length>=80,id+" intro specificity");assert.ok(x.formula.length>=25,id+" formula/rule detail");assert.ok(x.example.length>=30,id+" worked example");assert.ok(x.assumptions.length>=40,id+" assumptions");assert.ok(x.exclusions.length>=40,id+" exclusions");assert.equal(x.faqs.length,4,id+" FAQ count");assert.equal(new Set(x.faqs.map(f=>f[0].toLowerCase())).size,4,id+" FAQ uniqueness");assert.ok(x.faqs.every(f=>f.length===2&&f[0].trim()&&f[1].trim()),id+" FAQ pairs");}
});
