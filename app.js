(()=>{"use strict";
const Core=window.FinPulseCore,Smart=window.FinPulseSmartUI;
const $=s=>document.querySelector(s),displayCurrencyCode=()=>active==="401k"||active==="ira"?"USD":activeCurrency,fmt=(n,c)=>{const code=c||displayCurrencyCode(),gc=window.FinPulseGlobalContext,locale=gc?.get().locale,formatLocale=locale==="ar"?"ar-u-nu-arab":locale==="ur"?"ur-u-nu-arabext":locale||undefined,parts=new Intl.NumberFormat(formatLocale,{style:"currency",currency:code,maximumFractionDigits:2}).formatToParts(Number.isFinite(n)?n:0);return parts.map(p=>p.type==="currency"?Smart.currencySymbol(code):p.value).join("")},num=(n,d=2)=>{const gc=window.FinPulseGlobalContext;return gc?gc.formatNumber(Number.isFinite(n)?n:0,{maximumFractionDigits:d}):new Intl.NumberFormat(undefined,{maximumFractionDigits:d}).format(Number.isFinite(n)?n:0)};
function formatLoan(x,label){return{main:fmt(x.payment),label,metrics:[["Base monthly payment",fmt(x.basePayment)],["Total interest",fmt(x.totalInterest)],["Total paid",fmt(x.totalPaid)],["Estimated payoff period",x.months+" months"]],series:x.balances,note:"Fixed-rate estimate with monthly compounding and end-of-month payments. Excludes lender fees unless entered."}}
function loan(p,rate,months,extra=0,label="ESTIMATED MONTHLY PAYMENT"){return formatLoan(Core.loan(p,rate,months,extra),label)}
const D=[
{id:"currency",n:"Currency Converter",c:"Everyday finance",desc:"Convert between currencies using the latest published reference rate, or enter a rate manually.",f:[["amount","Amount",1000],["rate","Exchange rate",1.08],["fee","Provider fee (%)",0],["from","From currency","USD","currency"],["to","To currency","EUR","currency"]],run:v=>{let x=Core.currencyConvert(v.amount,v.rate,v.fee),c=v.to.toUpperCase().slice(0,3)||"USD";return{main:fmt(x.received,c),label:"ESTIMATED RECEIVED AMOUNT",metrics:[["Converted before fee",fmt(x.gross,c)],["Estimated fee",fmt(x.fee,c)],["Rate used","1 "+v.from.toUpperCase()+" = "+num(v.rate,6)+" "+c],["Rate date",currencyRateDate||"Manual rate"]],breakdown:[{item:"Source amount",value:fmt(v.amount,v.from)},{item:"Reference / manual rate",value:num(v.rate,6)},{item:"Gross converted amount",value:fmt(x.gross,v.to)},{item:"Provider fee",value:fmt(x.fee,v.to)},{item:"Estimated received amount",value:fmt(x.received,v.to)}],note:(currencyRateDate?"Latest published reference rate from Frankfurter API. Rate date: "+currencyRateDate+". ":"Manual exchange rate. ")+"Reference rates are not live market quotes and may differ from bank/card provider rates."}}},
{id:"mortgage",n:"Mortgage Calculator",c:"Loans & housing",desc:"Estimate monthly principal and interest, total borrowing cost and balance trend.",f:[["principal","Home price / loan amount",250000],["down","Down payment",50000],["rate","Annual interest rate (%)",6.5],["years","Loan term (years)",30],["extra","Extra monthly payment",0]],run:v=>{const x=Core.mortgage(v.principal,v.down,v.rate,v.years*12,v.extra),base=Core.mortgage(v.principal,v.down,v.rate,v.years*12,0),r=formatLoan(x,"ESTIMATED MONTHLY PAYMENT");r.schedule={monthly:x.monthlySchedule,yearly:x.yearlySchedule,comparison:{monthly:base.monthlySchedule,yearly:base.yearlySchedule,label:"No extra payment"}};r.metrics.push(["Principal repaid",fmt(x.principalPaid)]);return r;}},
{id:"loan",n:"Loan Calculator",c:"Loans & housing",desc:"Estimate a fixed-rate loan payment and total borrowing cost.",f:[["principal","Loan amount",15000],["rate","Annual interest rate (%)",8],["years","Loan term (years)",5],["extra","Extra monthly payment",0]],run:v=>{const x=Core.loan(v.principal,v.rate,v.years*12,v.extra),base=Core.loan(v.principal,v.rate,v.years*12,0),r=formatLoan(x,"ESTIMATED MONTHLY PAYMENT");r.schedule={monthly:x.monthlySchedule,yearly:x.yearlySchedule,comparison:{monthly:base.monthlySchedule,yearly:base.yearlySchedule,label:"No extra payment"}};return r;}},
{id:"emi",n:"EMI Calculator",c:"Loans & housing",desc:"Calculate the equal monthly instalment for a reducing-balance loan.",f:[["principal","Principal amount",500000],["rate","Annual interest rate (%)",10],["years","Loan tenure (years)",5]],run:v=>{const x=Core.emi(v.principal,v.rate,v.years*12),r=formatLoan(x,"MONTHLY EMI");r.schedule={monthly:x.monthlySchedule,yearly:x.yearlySchedule};return r;}},
{id:"compound",n:"Compound Interest Calculator",c:"Savings & growth",desc:"Explore growth from a starting balance, regular deposits and an assumed rate.",f:[["principal","Starting amount",5000],["deposit","Monthly deposit",200],["rate","Annual assumed rate (%)",5],["altRate","Comparison annual rate (%)",7],["years","Time period (years)",10]],run:v=>{const x=Core.compoundInterest(v.principal,v.deposit,v.rate,v.years*12),alt=Core.compoundInterest(v.principal,v.deposit,v.altRate,v.years*12);return{main:fmt(x.futureValue),label:"ILLUSTRATIVE FUTURE VALUE",metrics:[["Starting amount",fmt(v.principal)],["Total deposits",fmt(x.totalDeposits)],["Total contributions",fmt(x.totalContributions)],["Estimated growth",fmt(x.growth)],["Comparison future value",fmt(alt.futureValue)],["Rate scenario difference",fmt(alt.futureValue-x.futureValue)]],series:x.balances,note:"Assumes constant monthly compounding and end-of-month deposits. Returns are scenarios, not guarantees.",schedule:{monthly:x.monthlySchedule,yearly:x.yearlySchedule,comparison:{monthly:alt.monthlySchedule,yearly:alt.yearlySchedule,label:"Alternative rate "+v.altRate+"%"}}}}},
{id:"percentage",n:"Percentage Calculator",c:"Everyday finance",desc:"Calculate a percentage, percentage change or reverse percentage.",f:[["mode","Calculation mode","of","select",["of","change","reverse"]],["a","First value",250],["b","Second value / percentage",15]],run:v=>{let x=Core.percentage(v.mode,v.a,v.b);return{main:num(x.value)+(v.mode==="of"?"":"%"),label:v.mode==="change"?"PERCENTAGE CHANGE":v.mode==="reverse"?"ORIGINAL / BASE VALUE":"RESULT",metrics:[["First value",num(v.a)],["Second value",num(v.b)]],note:v.mode==="change"?"Positive means an increase; negative means a decrease.":v.mode==="reverse"?"Finds the base value for which the given amount is the entered percentage.":"Straightforward percentage calculation."}}},
{id:"tip",n:"Tip Calculator",c:"Everyday finance",desc:"Calculate a tip, the total bill and an even split.",f:[["bill","Bill amount",86.5],["tip","Tip (%)",15],["people","Number of people",2]],run:v=>{let x=Core.tip(v.bill,v.tip,v.people);return{main:fmt(x.perPerson),label:"TOTAL PER PERSON",metrics:[["Tip amount",fmt(x.tipAmount)],["Total bill",fmt(x.total)],["Each person's share",fmt(x.perPerson)],["People",String(x.people)]],breakdown:[{item:"Bill amount",value:fmt(v.bill)},{item:"Tip rate",value:num(v.tip)+"%"},{item:"Tip amount",value:fmt(x.tipAmount)},{item:"Total bill",value:fmt(x.total)},{item:"People",value:String(x.people)},{item:"Per-person share",value:fmt(x.perPerson)}],note:"Currency is illustrative. Use the currency that matches your bill."}}},
{id:"car",n:"Auto / Car Loan Calculator",c:"Loans & housing",desc:"Estimate a vehicle loan payment after down payment, trade-in and fees.",f:[["price","Vehicle price",32000],["down","Down payment",5000],["trade","Trade-in value",0],["rate","Annual interest rate (%)",7],["years","Loan term (years)",5],["fees","Fees added to loan",500],["extra","Extra monthly payment",0]],run:v=>{const x=Core.carLoan(v.price,v.down,v.trade,v.rate,v.years*12,v.fees,v.extra),base=Core.carLoan(v.price,v.down,v.trade,v.rate,v.years*12,v.fees,0),r=formatLoan(x,"ESTIMATED MONTHLY PAYMENT");r.schedule={monthly:x.monthlySchedule,yearly:x.yearlySchedule,comparison:{monthly:base.monthlySchedule,yearly:base.yearlySchedule,label:"No extra payment"}};return r;}},
{id:"amortization",n:"Loan Amortization Calculator",c:"Loans & housing",desc:"See how a payment is split between principal and interest over time, with an optional extra monthly amount.",f:[["principal","Loan amount",200000],["rate","Annual interest rate (%)",6],["years","Loan term (years)",20],["extra","Extra monthly payment",0]],run:v=>{const x=Core.amortization(v.principal,v.rate,v.years*12,v.extra),base=Core.amortization(v.principal,v.rate,v.years*12,0);return{main:fmt(x.payment),label:"MONTHLY PAYMENT WITH EXTRA",metrics:[["Base monthly payment",fmt(x.basePayment)],["Extra monthly payment",fmt(v.extra)],["Principal repaid",fmt(x.principalPaid)],["Total interest",fmt(x.totalInterest)],["Total paid",fmt(x.totalPaid)],["Estimated payoff period",x.months+" months"]],series:x.balances,schedule:{monthly:x.monthlySchedule,yearly:x.yearlySchedule,comparison:{monthly:base.monthlySchedule,yearly:base.yearlySchedule,label:"No extra payment"}},note:"Fixed-rate monthly schedule. Extra amount is applied to principal after the scheduled payment. Actual lender schedules can differ because of fees, payment dates and rounding."}}},
{id:"savings",n:"Savings Goal Calculator",c:"Savings & growth",desc:"Estimate the monthly deposit needed to reach a savings target.",f:[["goal","Savings target",20000],["current","Current savings",2500],["rate","Annual assumed interest (%)",3],["altRate","Comparison annual interest (%)",5],["years","Time available (years)",3]],run:v=>{const x=Core.savingsGoal(v.goal,v.current,v.rate,v.years*12),alt=Core.savingsGoal(v.goal,v.current,v.altRate,v.years*12);return{main:fmt(x.monthlyDeposit),label:"ESTIMATED MONTHLY SAVING",metrics:[["Target",fmt(v.goal)],["Current savings",fmt(v.current)],["Time available",x.months+" months"],["Required monthly deposit",fmt(x.monthlyDeposit)],["Alternative-rate deposit",fmt(alt.monthlyDeposit)]],series:x.balances,note:"Assumes monthly compounding and end-of-month deposits at a constant rate.",schedule:{monthly:x.monthlySchedule,yearly:x.yearlySchedule,comparison:{monthly:alt.monthlySchedule,yearly:alt.yearlySchedule,label:"Alternative rate "+v.altRate+"%"}}}}},
{id:"freelance",n:"Freelance Hourly Rate Calculator",c:"Freelance & business",desc:"Estimate an hourly billing rate from income goals, costs and billable time.",f:[["income","Desired annual take-home income",60000],["costs","Annual business costs",8000],["tax","Estimated tax reserve (%)",20],["hours","Billable hours per week",25],["weeks","Working weeks per year",46]],run:v=>{let x=Core.freelanceRate(v.income,v.costs,v.tax,v.hours,v.weeks);return{main:fmt(x.hourlyRate)+"/hr",label:"SUGGESTED BILLING RATE",metrics:[["Annual billable hours",num(x.annualBillableHours,0)],["Annual revenue target",fmt(x.annualRevenueTarget)],["Annual costs",fmt(v.costs)],["Tax reserve",fmt(x.taxReserve)]],breakdown:[{item:"Annual billable hours",value:num(x.annualBillableHours,0)},{item:"Desired take-home income",value:fmt(v.income)},{item:"Annual business costs",value:fmt(v.costs)},{item:"Tax reserve",value:fmt(x.taxReserve)},{item:"Annual revenue target",value:fmt(x.annualRevenueTarget)},{item:"Hourly rate",value:fmt(x.hourlyRate)}],note:"Planning estimate only. Tax rules vary by location; include unpaid administration time in your billable-hours assumptions."}}},
{id:"margin",n:"Profit Margin Calculator",c:"Freelance & business",desc:"Calculate profit, profit margin and markup from revenue and costs.",f:[["revenue","Revenue / selling price",12000],["cost","Total costs",7800]],run:v=>{let x=Core.profitMargin(v.revenue,v.cost);return{main:x.margin===null?"—":num(x.margin)+"%",label:"PROFIT MARGIN",metrics:[["Revenue",fmt(v.revenue)],["Total costs",fmt(v.cost)],["Profit",fmt(x.profit)],["Markup on cost",x.markup===null?"—":num(x.markup)+"%"]],series:[v.revenue,v.cost,x.profit],chartLabels:["Revenue","Costs","Profit"],chartType:"bar",breakdown:[{item:"Revenue",value:fmt(v.revenue)},{item:"Total costs",value:fmt(v.cost)},{item:"Profit",value:fmt(x.profit)},{item:"Profit margin",value:x.margin===null?"Undefined":num(x.margin)+"%"},{item:"Markup on cost",value:x.markup===null?"Undefined":num(x.markup)+"%"}],note:"Margin is profit divided by revenue. Markup is profit divided by cost."}}}
,
{id:"affordability",n:"Mortgage Affordability Calculator",c:"Loans & housing",desc:"Estimate a home-price range using income, debts, down payment, taxes, insurance and debt-to-income limits.",f:[["income","Gross monthly household income",8000],["debts","Monthly debt payments",650],["down","Available down payment",60000],["rate","Annual mortgage rate (%)",6.25],["years","Mortgage term (years)",30],["tax","Monthly property tax",300],["insurance","Monthly home insurance",120],["hoa","Monthly HOA / fees",0],["dti","Maximum total debt-to-income (%)",36],["housing","Maximum housing-cost ratio (%)",28]],run:v=>{let x=Core.mortgageAffordability(v.income,v.debts,v.down,v.rate,v.years,v.tax,v.insurance,v.hoa,v.dti,v.housing);return{main:fmt(x.homePrice),label:"ESTIMATED MAXIMUM HOME PRICE",metrics:[["Estimated maximum loan",fmt(x.maxLoan)],["Down payment",fmt(x.downPayment)],["Principal & interest budget",fmt(x.principalPaymentBudget)],["Estimated housing budget",fmt(x.maxHousing)+"/mo"],["Estimated total debt ratio",x.monthlyDebtRatio===null?"—":num(x.monthlyDebtRatio)+"%"],["Loan term",x.months+" months"]],series:x.balances,schedule:{monthly:x.monthlySchedule,yearly:x.yearlySchedule},note:x.note}}},
{id:"payoff",n:"Mortgage Payoff & Extra Payment Calculator",c:"Loans & housing",desc:"Compare a standard mortgage schedule with extra monthly principal payments, including interest and time saved.",f:[["balance","Current mortgage balance",280000],["rate","Annual interest rate (%)",6.5],["years","Remaining term (years)",25],["extra","Extra monthly principal payment",200]],run:v=>{let x=Core.mortgagePayoff(v.balance,v.rate,v.years,v.extra);return{main:fmt(x.interestSaved),label:"ESTIMATED INTEREST SAVED",metrics:[["Standard monthly payment",fmt(x.standardPayment)],["Payment with extra amount",fmt(x.acceleratedPayment)],["Standard payoff time",x.standardMonths+" months"],["Accelerated payoff time",x.acceleratedMonths+" months"],["Time saved",x.monthsSaved+" months"],["Interest with extra payments",fmt(x.acceleratedInterest)]],series:x.balances,schedule:{monthly:x.acceleratedSchedule,yearly:x.yearlyAcceleratedSchedule,comparison:{monthly:x.standardSchedule,yearly:x.yearlyStandardSchedule,label:"Standard schedule"}},note:"Extra amount is assumed to reduce principal monthly. Check lender rules for prepayment limits, fees and payment allocation."}}},
{id:"refinance",n:"Mortgage Refinance Comparison",c:"Loans & housing",desc:"Compare current and new mortgage payments, closing costs, estimated break-even and full-term interest.",f:[["balance","Current mortgage balance",240000],["currentRate","Current annual rate (%)",7],["currentYears","Remaining current term (years)",22],["newRate","New annual rate (%)",5.75],["newYears","New refinance term (years)",20],["costs","Estimated closing costs",4500]],run:v=>{let x=Core.mortgageRefinance(v.balance,v.currentRate,v.currentYears,v.newRate,v.newYears,v.costs);return{main:fmt(x.monthlySavings),label:"MONTHLY PAYMENT DIFFERENCE",metrics:[["Current monthly payment",fmt(x.currentPayment)],["New monthly payment",fmt(x.newPayment)],["Closing costs",fmt(x.closingCosts)],["Simple break-even",x.breakEvenMonths===null?"No monthly savings":num(x.breakEvenMonths,1)+" months"],["Current remaining interest",fmt(x.currentInterest)],["New loan interest",fmt(x.newInterest)],["New-vs-current interest cost",fmt(x.interestCostDifference)]],series:x.balances,schedule:{monthly:x.newSchedule,yearly:x.newYearlySchedule,comparison:{monthly:x.currentSchedule,yearly:x.currentYearlySchedule,label:"Current mortgage"}},note:(x.monthlySavings>=0?"Positive means the estimated new payment is lower. ":"Negative means the estimated new payment is higher. ")+x.note}}},
{id:"personal-loan",n:"Personal Loan Calculator",c:"Loans & housing",desc:"Estimate monthly payments, origination-fee impact, cash received and fee-adjusted annualized borrowing cost.",f:[["principal","Requested loan amount",15000],["rate","Annual interest rate (%)",11.5],["years","Loan term (years)",4],["fee","Origination fee (%)",3],["extra","Extra monthly payment",0]],run:v=>{let x=Core.personalLoan(v.principal,v.rate,v.years,v.fee,v.extra);return{main:fmt(x.basePayment),label:"ESTIMATED BASE MONTHLY PAYMENT",metrics:[["Requested loan amount",fmt(v.principal)],["Estimated cash received",fmt(x.netProceeds)],["Origination fee",fmt(x.fee)],["Total interest",fmt(x.totalInterest)],["Interest + fee cost",fmt(x.totalCost)],["Fee-adjusted annualized cost",num(x.effectiveAnnualCost)+"%"],["Payoff time with extra amount",x.months+" months"]],series:x.balances,schedule:{monthly:x.monthlySchedule,yearly:x.yearlySchedule,comparison:{monthly:Core.personalLoan(v.principal,v.rate,v.years,v.fee,0).monthlySchedule,yearly:Core.personalLoan(v.principal,v.rate,v.years,v.fee,0).yearlySchedule,label:"No extra payment"}},note:x.note}}},
{id:"student-loan",n:"Student Loan Repayment Calculator",c:"Loans & housing",desc:"Compare standard fixed-rate repayment with an optional extra monthly payment and see time and interest saved.",f:[["principal","Student loan balance",32000],["rate","Annual interest rate (%)",5.5],["years","Repayment term (years)",10],["extra","Extra monthly payment",75]],run:v=>{let x=Core.studentLoan(v.principal,v.rate,v.years,v.extra);return{main:fmt(x.interestSaved),label:"ESTIMATED INTEREST SAVED",metrics:[["Standard monthly payment",fmt(x.standardPayment)],["Payment with extra amount",fmt(x.acceleratedPayment)],["Standard payoff time",x.standardMonths+" months"],["Accelerated payoff time",x.acceleratedMonths+" months"],["Time saved",x.monthsSaved+" months"],["Interest with extra amount",fmt(x.acceleratedInterest)]],series:x.balances,schedule:{monthly:x.acceleratedSchedule,yearly:x.yearlyAcceleratedSchedule,comparison:{monthly:x.standardSchedule,yearly:x.yearlyStandardSchedule,label:"Standard repayment"}},note:x.note}} ,formula:"Accelerated payment = standard fixed payment + extra monthly payment",steps:["Calculate standard payment from balance, APR and repayment term.","Calculate monthly interest from opening balance × APR / 1200.","Apply scheduled payment and extra amount to principal.","Repeat until payoff, recalculating interest on the reduced balance.","Compare accelerated interest and payoff time with standard repayment."],seo:{intro:"Estimate fixed-rate student-loan repayment and compare optional recurring extra monthly payments.",faqs:[["Does this model income-driven repayment?","No. It models fixed-rate level payments only."],["How does extra payment work?","The extra amount is assumed to reduce principal after the scheduled payment."],["Are forgiveness programs included?","No. Eligibility and forgiveness programs are not modeled."],["Why may servicer figures differ?","Accrual method, payment timing and servicer rules may change results."]] }},
{id:"simple-interest",n:"Simple Interest Calculator",c:"Savings & growth",desc:"Calculate non-compounding interest using a selectable 360-, 365- or 366-day basis, with a visual balance path.",f:[["principal","Principal amount",10000],["rate","Annual simple interest rate (%)",6],["days","Number of days",180],["basis","Day-count basis",365,"select",["365","360","366"]]],run:v=>{let x=Core.simpleInterest(v.principal,v.rate,v.days,Number(v.basis));return{main:fmt(x.interest),label:"SIMPLE INTEREST EARNED",metrics:[["Original principal",fmt(v.principal)],["Total amount",fmt(x.total)],["Time period",num(x.years,3)+" years"],["Day-count basis",String(x.dayBasis)+" days"],["Compound comparison",fmt(x.compoundEquivalent)]],series:x.balances,breakdown:[{item:"Principal",value:fmt(v.principal)},{item:"Annual rate",value:num(v.rate)+"%"},{item:"Days / day basis",value:v.days+" / "+v.basis},{item:"Simple interest",value:fmt(x.interest)},{item:"Total amount",value:fmt(x.total)},{item:"Compound comparison",value:fmt(x.compoundEquivalent)}],note:x.note}}}

,{id:"retirement",n:"Retirement Savings Calculator",c:"Retirement & investing",desc:"Project retirement savings with monthly contributions, assumed return and inflation.",f:[["current","Current retirement savings",25000],["monthly","Monthly contribution",500],["rate","Assumed annual return (%)",6],["altRate","Comparison annual return (%)",8],["years","Years until retirement",25],["inflation","Assumed annual inflation (%)",2.5]],run:v=>{const x=Core.retirementSavings(v.current,v.monthly,v.rate,v.years,v.inflation),alt=Core.retirementSavings(v.current,v.monthly,v.altRate,v.years,v.inflation);return{main:fmt(x.futureValue),assetValue:x.futureValue,label:"PROJECTED RETIREMENT BALANCE",metrics:[["Total contributions",fmt(x.totalContributions)],["Estimated growth",fmt(x.estimatedGrowth)],["Inflation-adjusted value",fmt(x.inflationAdjustedValue)],["Alternative return balance",fmt(alt.futureValue)]],series:x.balances,note:x.note,schedule:{monthly:x.monthlySchedule,yearly:x.yearlySchedule,comparison:{monthly:alt.monthlySchedule,yearly:alt.yearlySchedule,label:"Alternative return "+v.altRate+"%"}}}}},
{id:"401k",n:"401k Contribution Calculator",c:"Retirement & investing",desc:"Estimate employee contributions, employer match and projected account growth.",f:[["salary","Annual salary",75000],["employee","Employee contribution (%)",8],["match","Employer match (%)",50],["limit","Salary percentage eligible for match (%)",6],["current","Current 401(k) balance",18000],["rate","Assumed annual return (%)",6],["years","Years invested",20]],run:v=>{const x=Core.retirement401k(v.salary,v.employee,v.match,v.limit,v.current,v.rate,v.years),base=Core.retirement401k(v.salary,v.employee,0,v.limit,v.current,v.rate,v.years);return{main:fmt(x.futureValue),assetValue:x.futureValue,label:"PROJECTED 401(k) BALANCE",metrics:[["Employee contributions",fmt(x.employeeContributions)],["Employer contributions",fmt(x.employerContributions)],["Annual employer match",fmt(x.employerMatchAnnual)],["Without employer match",fmt(base.futureValue)]],series:x.balances,note:x.note,schedule:{monthly:x.monthlySchedule,yearly:x.yearlySchedule,columns:[{key:"month",label:"Month"},{key:"openingBalance",label:"Opening balance"},{key:"employeeContribution",label:"Employee contribution"},{key:"employerContribution",label:"Employer match"},{key:"interest",label:"Investment growth"},{key:"closingBalance",label:"Closing balance"}],comparison:{monthly:base.monthlySchedule,yearly:base.yearlySchedule,label:"No employer match"}}}}},
{id:"ira",n:"Roth vs Traditional IRA Comparison",c:"Retirement & investing",desc:"Compare simplified after-tax balances using current and future tax assumptions.",f:[["contribution","Annual contribution budget",7000],["years","Years invested",25],["rate","Assumed annual return (%)",6],["currentTax","Current tax rate (%)",22],["futureTax","Future tax rate (%)",22]],run:v=>{const x=Core.iraComparison(v.contribution,v.years,v.rate,v.currentTax,v.futureTax);return{main:fmt(x.rothAfterTax),assetValue:x.rothAfterTax,label:"ROTH ILLUSTRATIVE AFTER-TAX VALUE",metrics:[["Traditional balance before tax",fmt(x.traditionalBalance)],["Traditional after-tax value",fmt(x.traditionalAfterTax)],["Roth after-tax value",fmt(x.rothAfterTax)],["Roth minus traditional",fmt(x.difference)]],series:[x.traditionalAfterTax,x.rothAfterTax],chartLabels:["Traditional after-tax","Roth after-tax"],chartType:"bar",note:x.note,schedule:{monthly:x.monthlySchedule,yearly:x.yearlySchedule,comparison:{...x.traditionalSchedule,label:"Traditional after-tax"},label:"Roth after-tax"}}}},
{id:"inflation",n:"Inflation Calculator",c:"Everyday finance",desc:"Estimate how prices and purchasing power change under constant assumed inflation.",f:[["amount","Current cost / amount",1000],["rate","Annual inflation (%)",3],["years","Number of years",10]],run:v=>{const x=Core.inflationCalculator(v.amount,v.rate,v.years);const n=Math.min(61,Math.max(2,Math.round(v.years)+1));return{main:fmt(x.futureCost),label:"ESTIMATED FUTURE COST",metrics:[["Current amount",fmt(v.amount)],["Estimated cost increase",fmt(x.costIncrease)],["Cumulative increase",num(x.increasePercent)+"%"],["Future purchasing power",fmt(x.purchasingPower)]],series:Array.from({length:n},(_,i)=>v.amount*Math.pow(1+v.rate/100,v.years*i/(n-1))),note:x.note}}},
{id:"cd",n:"CD Calculator",c:"Savings & growth",desc:"Estimate certificate-of-deposit maturity value and interest from a fixed APY and term.",f:[["principal","Initial deposit",10000],["apy","Certificate APY (%)",4.5],["term","Term (months)",12]],run:v=>{const x=Core.certificateDeposit(v.principal,v.apy,v.term);return{main:fmt(x.futureValue),label:"ESTIMATED MATURITY VALUE",metrics:[["Initial deposit",fmt(x.principal)],["Interest earned",fmt(x.interestEarned)],["APY",num(x.apy)+"%"],["Term",x.months+" months"]],series:[v.principal,x.futureValue],breakdown:[{item:"Initial deposit",value:fmt(x.principal)},{item:"APY",value:num(x.apy)+"%"},{item:"Term",value:x.months+" months"},{item:"Interest earned",value:fmt(x.interestEarned)},{item:"Maturity value",value:fmt(x.futureValue)}],note:x.note}}},
{id:"apy",n:"APY Calculator",c:"Savings & growth",desc:"Convert nominal annual interest and compounding frequency into annual percentage yield.",f:[["principal","Starting deposit",10000],["rate","Nominal annual rate (%)",4.25],["frequency","Compounding periods per year",12]],run:v=>{const x=Core.apyCalculator(v.principal,v.rate,v.frequency);return{main:num(x.apy,4)+"%",label:"ANNUAL PERCENTAGE YIELD (APY)",metrics:[["Starting deposit",fmt(v.principal)],["One-year interest",fmt(x.interestEarned)],["One-year balance",fmt(x.balance)],["Rate per period",num(x.periodicRate,5)+"%"]],breakdown:[{item:"Starting deposit",value:fmt(v.principal)},{item:"Nominal annual rate",value:num(v.rate)+"%"},{item:"Compounding periods",value:String(x.compoundingPeriods)},{item:"Rate per period",value:num(x.periodicRate,5)+"%"},{item:"APY",value:num(x.apy,4)+"%"},{item:"One-year interest",value:fmt(x.interestEarned)},{item:"One-year balance",value:fmt(x.balance)}],note:x.note}}}


,{id:"tax",n:"Tax Calculator",c:"Tax & income",desc:"Estimate tax after a flat tax rate and entered credits.",f:[["amount","Taxable income / amount",50000],["rate","Estimated tax rate (%)",20],["credits","Tax credits",1000]],run:v=>{const x=Core.taxEstimate(v.amount,v.rate,v.credits);return{main:fmt(x.tax),label:"ESTIMATED TAX AFTER CREDITS",metrics:[["Tax before credits",fmt(x.grossTax)],["Credits applied",fmt(x.creditsApplied)],["After-tax amount",fmt(x.afterTax)],["Effective tax rate",num(x.effectiveRate)+"%"]],breakdown:[{item:"Taxable amount",value:fmt(v.amount)},{item:"Flat tax rate",value:num(v.rate)+"%"},{item:"Tax before credits",value:fmt(x.grossTax)},{item:"Credits applied",value:fmt(x.creditsApplied)},{item:"Estimated tax",value:fmt(x.tax)},{item:"After-tax amount",value:fmt(x.afterTax)}],note:x.note}}},
{id:"income-tax",n:"Income Tax Calculator",c:"Tax & income",desc:"Estimate income tax using a selected 2026 jurisdiction and its published progressive brackets.",f:[["income","Annual gross income",80000],["deduction","Eligible deductions entered",0]],run:v=>{const pid=$("#tax-profile").value,x=window.FinPulseTaxEngine.estimate(pid,v.income,v.deduction,$("#tax-state").value,$("#tax-state-status").value);return{main:fmt(x.tax,x.currency),label:"ESTIMATED INCOME TAX",metrics:[["Taxable income",fmt(x.taxableIncome,x.currency)],["Standard allowance",fmt(x.personalAllowance,x.currency)],...(x.stateName?[["State taxable income",fmt(x.stateTaxableIncome,x.currency)],["State income tax",fmt(x.stateTax,x.currency)]]:[]),["After-tax income",fmt(v.income-x.tax,x.currency)],["Effective tax rate",num(x.effectiveRate)+"%"],["Marginal rate",num(x.marginalRate)+"%"]],series:x.breakdown.map(b=>b.tax),chartLabels:x.breakdown.map(b=>b.component||("Bracket "+num(b.rate??b.marginalRate??0)+"%")),chartType:"bar",breakdown:x.breakdown.map(b=>({component:b.component||"Tax bracket",...(b.taxableIncome!==undefined?{taxableIncome:fmt(b.taxableIncome,x.currency)}:{}),...(b.portion!==undefined?{portion:fmt(b.portion,x.currency)}:{}),...(b.rate!==undefined?{rate:b.rate}:{}),...(b.marginalRate!==undefined?{marginalRate:b.marginalRate}:{}),...(b.credit!==undefined?{credit:fmt(b.credit,x.currency)}:{}),tax:fmt(b.tax,x.currency)})),note:x.note+(x.stateName?" "+x.stateName+" state income tax estimate included. ":" ")+"Selected: "+x.profile+" Source: "+window.FinPulseTaxData.sources[pid.slice(0,2)]+" (checked "+window.FinPulseTaxData.checkedOn+")."}}},
{id:"sales-tax",n:"Sales Tax Calculator",c:"Tax & income",desc:"Calculate sales tax, discounts and final checkout total.",f:[["subtotal","Subtotal / tax-inclusive total",120],["discount","Discount (%)",10],["rate","Sales tax rate (%)",8.25],["mode","Subtotal mode","add","select",["add","included"]]],run:v=>{const x=Core.salesTax(v.subtotal,v.discount,v.rate,v.mode);return{main:fmt(x.finalTotal),label:"ESTIMATED FINAL TOTAL",metrics:[["Pre-discount amount",fmt(x.originalSubtotal)],["Discount",fmt(x.discount)],["Taxable amount",fmt(x.taxableAmount)],["Sales tax",fmt(x.tax)],["Final total",fmt(x.finalTotal)]],breakdown:[{item:"Pre-discount base",value:fmt(x.originalSubtotal)},{item:"Discount",value:fmt(x.discount)},{item:"Taxable amount",value:fmt(x.taxableAmount)},{item:"Sales tax",value:fmt(x.tax)},{item:"Final total",value:fmt(x.finalTotal)}],note:x.note}}},
{id:"vat-gst",n:"VAT / GST Calculator",c:"Tax & income",desc:"Add VAT/GST to a net price or extract tax from a gross price.",f:[["amount","Amount",1000],["rate","VAT / GST rate (%)",15],["mode","Calculation","add","select",["add","remove"]]],run:v=>{const x=Core.vatGst(v.amount,v.rate,v.mode);return{main:fmt(x.total),label:"TOTAL INCLUDING VAT / GST",metrics:[["Net amount",fmt(x.base)],["VAT / GST amount",fmt(x.tax)],["Gross total",fmt(x.total)]],breakdown:[{item:"Net / extracted base",value:fmt(x.base)},{item:"VAT / GST",value:fmt(x.tax)},{item:"Gross total",value:fmt(x.total)},{item:"Mode",value:v.mode}],note:x.note}}},
{id:"tax-refund",n:"Tax Refund Estimator",c:"Tax & income",desc:"Compare estimated tax liability with withholding and credits to estimate refund or amount due.",f:[["liability","Estimated total tax liability",9000],["withholding","Tax already withheld / paid",10500],["credits","Additional credits or prepayments",0]],run:v=>{const x=Core.taxRefund(v.liability,v.withholding,v.credits);return{main:x.refund>0?fmt(x.refund):fmt(x.amountDue),label:x.refund>0?"ESTIMATED REFUND":"ESTIMATED AMOUNT DUE",metrics:[["Tax liability",fmt(x.estimatedLiability)],["Withholding",fmt(x.withholding)],["Credits / prepayments",fmt(x.credits)],["Total paid",fmt(x.totalPaid)]],breakdown:[{item:"Estimated tax liability",value:fmt(x.estimatedLiability)},{item:"Withholding",value:fmt(x.withholding)},{item:"Credits / prepayments",value:fmt(x.credits)},{item:"Total paid",value:fmt(x.totalPaid)},{item:"Estimated refund",value:fmt(x.refund)},{item:"Estimated amount due",value:fmt(x.amountDue)}],note:x.note}}},
{id:"salary",n:"Salary Take-Home Calculator",c:"Tax & income",desc:"Estimate annual, monthly and per-paycheck take-home using 2026 income-tax brackets and employee payroll contributions.",f:[["gross","Gross annual salary",75000],["deduction","Eligible deductions entered",0],["retirement","Retirement contribution (%)",5],["insurance","Monthly insurance / benefits",250],["other","Other monthly deductions",50],["periods","Pay periods per year",26,"select",["12","24","26","52"]]],run:v=>{const pid=$("#tax-profile").value,x=window.FinPulseTaxEngine.estimate(pid,v.gross,v.deduction,$("#tax-state").value,$("#tax-state-status").value),pay=window.FinPulseTaxEngine.payroll(pid,v.gross),retirement=v.gross*v.retirement/100,insurance=v.insurance*12,other=v.other*12,net=v.gross-x.tax-pay.total-retirement-insurance-other;return{main:fmt(net/Number(v.periods),x.currency),label:"ESTIMATED TAKE-HOME PER PAYCHECK",metrics:[["Net annual income",fmt(net,x.currency)],["Net monthly income",fmt(net/12,x.currency)],["Progressive income tax (federal + state where selected)",fmt(x.tax,x.currency)],...pay.items.map(i=>[i.name,fmt(i.amount,x.currency)]),["Retirement contributions",fmt(retirement,x.currency)],["Insurance and other deductions",fmt(insurance+other,x.currency)]],breakdown:[{item:"Gross annual salary",value:fmt(v.gross,x.currency)},{item:"Income tax",value:fmt(x.tax,x.currency)},{item:"Employee payroll contributions",value:fmt(pay.total,x.currency)},{item:"Retirement contributions",value:fmt(retirement,x.currency)},{item:"Insurance",value:fmt(insurance,x.currency)},{item:"Other deductions",value:fmt(other,x.currency)},{item:"Estimated net annual pay",value:fmt(net,x.currency)}],note:x.note+" "+pay.note+" This annualized estimate does not model prior-employer year-to-date amounts, special payroll exemptions, pay-period rounding or all local taxes."}}}

,{id:"paycheck",n:"Paycheck Calculator",c:"Payroll & pay",desc:"Estimate one paycheck from hourly earnings, overtime, bonus and entered deductions.",f:[["hourly","Hourly pay rate",30],["regular","Regular hours this pay period",80],["overtime","Overtime hours this pay period",0],["multiplier","Overtime pay multiplier",1.5],["bonus","Bonus / commission this period",0],["tax","Estimated withholding (%)",18],["retirement","Retirement deduction (%)",5],["benefits","Benefits / insurance deduction",100],["other","Other deductions",25]],run:v=>{const x=Core.paycheck(v.hourly,v.regular,v.overtime,v.multiplier,v.bonus,v.tax,v.retirement,v.benefits,v.other);return{main:fmt(x.net),label:"ESTIMATED TAKE-HOME PAY",metrics:[["Gross pay",fmt(x.gross)],["Regular earnings",fmt(x.regularPay)],["Overtime earnings",fmt(x.overtimePay)],["Estimated withholding",fmt(x.tax)],["Retirement deduction",fmt(x.retirement)],["Benefits and other deductions",fmt(x.benefits+x.other)]],breakdown:[{item:"Regular earnings",value:fmt(x.regularPay)},{item:"Overtime earnings",value:fmt(x.overtimePay)},{item:"Bonus / commission",value:fmt(x.bonus)},{item:"Gross pay",value:fmt(x.gross)},{item:"Tax withholding",value:fmt(x.tax)},{item:"Retirement",value:fmt(x.retirement)},{item:"Benefits",value:fmt(x.benefits)},{item:"Other deductions",value:fmt(x.other)},{item:"Net pay",value:fmt(x.net)}],note:x.note}}},
{id:"payroll",n:"Payroll Calculator",c:"Payroll & pay",desc:"Estimate total monthly and annual employer payroll cost from average pay and employer-paid costs.",f:[["employees","Number of employees",8],["salary","Average gross monthly pay per employee",4000],["tax","Employer payroll tax / contribution (%)",7],["benefits","Monthly benefits per employee",250],["other","Other monthly payroll costs",500]],run:v=>{const x=Core.payroll(v.employees,v.salary,v.tax,v.benefits,v.other);return{main:fmt(x.totalMonthly),label:"ESTIMATED TOTAL MONTHLY PAYROLL COST",metrics:[["Annual employer cost",fmt(x.totalAnnual)],["Gross monthly wages",fmt(x.grossMonthly)],["Employer taxes / contributions",fmt(x.employerTaxesMonthly)],["Benefits",fmt(x.benefitsMonthly)],["Other monthly costs",fmt(x.otherMonthlyCosts)],["Employees",num(x.employees,0)]],breakdown:[{item:"Gross monthly wages",value:fmt(x.grossMonthly)},{item:"Employer taxes / contributions",value:fmt(x.employerTaxesMonthly)},{item:"Benefits",value:fmt(x.benefitsMonthly)},{item:"Other monthly costs",value:fmt(x.otherMonthlyCosts)},{item:"Total monthly payroll",value:fmt(x.totalMonthly)},{item:"Total annual payroll",value:fmt(x.totalAnnual)}],note:x.note}}},
{id:"overtime",n:"Overtime Pay Calculator",c:"Payroll & pay",desc:"Estimate regular and overtime earnings using your own overtime hours and pay multiplier.",f:[["rate","Hourly pay rate",25],["regular","Regular hours",40],["overtime","Overtime hours",8],["multiplier","Overtime pay multiplier",1.5]],run:v=>{const x=Core.overtimePay(v.rate,v.regular,v.overtime,v.multiplier);return{main:fmt(x.gross),label:"TOTAL ESTIMATED GROSS PAY",metrics:[["Regular earnings",fmt(x.regular)],["Overtime earnings",fmt(x.overtime)],["Total hours",num(x.totalHours,2)],["Blended hourly rate",fmt(x.blendedRate)]],breakdown:[{item:"Regular earnings",value:fmt(x.regular)},{item:"Overtime earnings",value:fmt(x.overtime)},{item:"Total gross pay",value:fmt(x.gross)},{item:"Total hours",value:num(x.totalHours,2)},{item:"Blended hourly rate",value:fmt(x.blendedRate)}],note:x.note}}},
{id:"discount",n:"Discount Calculator",c:"Shopping & pricing",desc:"Combine a percentage discount and coupon, then add estimated tax and shipping.",f:[["price","Original price",120],["discount","First discount (%)",20],["coupon","Additional coupon (%)",5],["tax","Estimated sales tax (%)",8],["shipping","Shipping cost",5]],run:v=>{const x=Core.discountCalculator(v.price,v.discount,v.coupon,v.tax,v.shipping);return{main:fmt(x.total),label:"ESTIMATED FINAL PRICE",metrics:[["Original price",fmt(x.originalPrice)],["First discount",fmt(x.firstDiscount)],["Coupon discount",fmt(x.couponDiscount)],["Total savings",fmt(x.totalDiscount)],["Tax",fmt(x.tax)],["Shipping",fmt(x.shipping)]],breakdown:[{item:"Original price",value:fmt(x.originalPrice)},{item:"First discount",value:fmt(x.firstDiscount)},{item:"Coupon discount",value:fmt(x.couponDiscount)},{item:"Discounted subtotal",value:fmt(x.discountedSubtotal)},{item:"Tax",value:fmt(x.tax)},{item:"Shipping",value:fmt(x.shipping)},{item:"Final price",value:fmt(x.total)}],note:x.note}}},
{id:"exchange-fees",n:"Exchange Fee & Markup Calculator",c:"Currency & transfers",desc:"Estimate the impact of an exchange-rate markup, percentage transfer fee and fixed fee.",f:[["amount","Amount to send",1000],["rate","Mid-market exchange rate",1.08],["markup","Exchange-rate markup (%)",2],["fee","Transfer fee (%)",1],["fixed","Fixed transfer fee",5],["from","Source currency","USD","currency"],["to","Recipient currency","EUR","currency"]],run:v=>{const x=Core.exchangeFeeMarkup(v.amount,v.rate,v.markup,v.fee,v.fixed);return{main:fmt(x.convertedAmount,v.to),label:"ESTIMATED RECIPIENT AMOUNT",metrics:[["Customer exchange rate",num(x.customerRate,6)],["Transfer fee",fmt(x.fee,v.from)],["Mid-market value",fmt(x.marketValue,v.to)],["Estimated FX spread cost",fmt(x.fxSpreadCost,v.to)],["Total estimated cost vs mid-market",fmt(x.totalCost,v.to)],["Effective rate",num(x.effectiveRate,6)]],breakdown:[{item:"Amount sent",value:fmt(x.amount,v.from)},{item:"Mid-market rate",value:num(x.midRate,6)},{item:"Customer rate",value:num(x.customerRate,6)},{item:"Transfer fee",value:fmt(x.fee,v.from)},{item:"FX spread cost",value:fmt(x.fxSpreadCost,v.to)},{item:"Recipient amount",value:fmt(x.convertedAmount,v.to)}],note:x.note}}},
{id:"transfer-compare",n:"International Money Transfer Cost Calculator",c:"Currency & transfers",desc:"Compare two hypothetical transfer providers by recipient amount after fees and exchange-rate markup.",f:[["amount","Amount to send",1000],["rate","Mid-market exchange rate",1.08],["aFixed","Provider A fixed fee",5],["aFee","Provider A transfer fee (%)",1],["aMarkup","Provider A rate markup (%)",2],["bFixed","Provider B fixed fee",2],["bFee","Provider B transfer fee (%)",1.5],["bMarkup","Provider B rate markup (%)",1],["from","Source currency","USD","currency"],["to","Recipient currency","EUR","currency"]],run:v=>{const x=Core.internationalTransferCompare(v.amount,v.rate,v.aFixed,v.aFee,v.aMarkup,v.bFixed,v.bFee,v.bMarkup);return{main:fmt(Math.max(x.providerA.convertedAmount,x.providerB.convertedAmount),v.to),label:"HIGHER ESTIMATED RECIPIENT AMOUNT — "+(x.bestProvider==="A"?"PROVIDER A":"PROVIDER B"),metrics:[["Provider A receives",fmt(x.providerA.convertedAmount,v.to)],["Provider B receives",fmt(x.providerB.convertedAmount,v.to)],["Recipient difference",fmt(x.recipientDifference,v.to)],["Provider A total fees",fmt(x.providerA.fee,v.from)],["Provider B total fees",fmt(x.providerB.fee,v.from)],["Provider A effective rate",num(x.providerA.effectiveRate,6)],["Provider B effective rate",num(x.providerB.effectiveRate,6)]],breakdown:[{item:"Provider A recipient amount",value:fmt(x.providerA.convertedAmount,v.to)},{item:"Provider A fees",value:fmt(x.providerA.fee,v.from)},{item:"Provider B recipient amount",value:fmt(x.providerB.convertedAmount,v.to)},{item:"Provider B fees",value:fmt(x.providerB.fee,v.from)},{item:"Recipient difference",value:fmt(x.recipientDifference,v.to)},{item:"Higher recipient amount",value:x.bestProvider}],note:x.note}}}
,{id:"freelance-project",n:"Freelance Project Pricing Calculator",c:"Freelance & business",desc:"Build a project quote from labor hours, expenses, contingency and target gross margin.",f:[["hours","Estimated project hours",40],["rate","Hourly billing rate",60],["expenses","Project expenses",500],["contingency","Contingency allowance (%)",10],["margin","Target gross margin (%)",25]],run:v=>{const x=Core.freelanceProjectPricing(v.hours,v.rate,v.expenses,v.contingency,v.margin);return{main:fmt(x.quotedPrice),label:"ILLUSTRATIVE PROJECT QUOTE",metrics:[["Labor cost",fmt(x.labor)],["Base cost",fmt(x.baseCost)],["Contingency",fmt(x.contingency)],["Total cost",fmt(x.totalCost)],["Estimated profit",fmt(x.profit)],["Target gross margin",num(x.targetMarginPct)+"%"]],series:x.series,chartLabels:["Labor","Expenses","Contingency","Profit","Quote"],chartType:"bar",breakdown:[{item:"Labor",value:fmt(x.labor)},{item:"Expenses",value:fmt(v.expenses)},{item:"Contingency",value:fmt(x.contingency)},{item:"Total cost",value:fmt(x.totalCost)},{item:"Quoted price",value:fmt(x.quotedPrice)},{item:"Estimated profit",value:fmt(x.profit)}],note:x.note,seo:{intro:"Estimate a freelance project quote using your own hours, hourly rate, expenses, contingency and target gross margin. This is a planning calculation, not a market-rate recommendation.",faqs:[["How is a project quote calculated?","Labor hours are multiplied by the hourly rate, expenses and contingency are added, and the cost is grossed up to the target gross margin."],["Is gross margin the same as markup?","No. Gross margin is profit divided by selling price; markup is profit divided by cost."],["Does this include tax?","No. Tax, payment fees, scope changes and local legal requirements are excluded."]]}}}},
{id:"freelancer-net-income",n:"Freelancer Net Income After Costs Calculator",c:"Freelance & business",desc:"Estimate freelance income after business expenses and a user-selected tax reserve.",f:[["revenue","Gross freelance revenue",60000],["expenses","Annual business expenses",12000],["tax","Estimated tax reserve (%)",20]],run:v=>{const x=Core.freelancerNetIncome(v.revenue,v.expenses,v.tax);return{main:fmt(x.netIncome),label:"ESTIMATED NET INCOME",metrics:[["Gross revenue",fmt(x.revenue)],["Business expenses",fmt(x.expenses)],["Profit before reserve",fmt(x.profit)],["Tax reserve",fmt(x.taxReserve)],["Net income rate",num(x.effectiveNetRate)+"%"]],series:x.series,chartLabels:["Revenue","Expenses","Profit","Reserve","Net"],chartType:"bar",breakdown:[{item:"Gross revenue",value:fmt(x.revenue)},{item:"Business expenses",value:fmt(x.expenses)},{item:"Profit before reserve",value:fmt(x.profit)},{item:"Tax reserve",value:fmt(x.taxReserve)},{item:"Estimated net income",value:fmt(x.netIncome)}],note:x.note,seo:{intro:"See how entered business expenses and a chosen tax reserve affect freelance take-home income. Treat the tax reserve as a planning assumption.",faqs:[["What counts as business expenses?","Examples include software, equipment, payment fees, insurance and other genuine business costs."],["Does this calculate my actual tax?","No. It applies only the reserve percentage entered and does not model jurisdiction-specific tax rules."],["Is the result guaranteed?","No. Revenue, costs, collections and tax obligations can change."]]}}}},
{id:"markup",n:"Markup Calculator",c:"Freelance & business",desc:"Calculate markup amount, selling price and equivalent gross margin from cost.",f:[["cost","Unit cost",80],["markup","Markup (%)",40]],run:v=>{const x=Core.markupCalculator(v.cost,v.markup);return{main:fmt(x.sellingPrice),label:"SELLING PRICE",metrics:[["Unit cost",fmt(x.cost)],["Markup amount",fmt(x.markupAmount)],["Markup rate",num(x.markupPct)+"%"],["Equivalent gross margin",num(x.grossMargin)+"%"]],series:x.series,chartLabels:["Cost","Markup","Selling price"],chartType:"bar",breakdown:[{item:"Unit cost",value:fmt(x.cost)},{item:"Markup amount",value:fmt(x.markupAmount)},{item:"Selling price",value:fmt(x.sellingPrice)},{item:"Markup rate",value:num(x.markupPct)+"%"},{item:"Gross margin",value:num(x.grossMargin)+"%"}],note:x.note,seo:{intro:"Turn a unit cost and markup percentage into a selling price, then compare markup with gross margin.",faqs:[["What is markup?","Markup is the amount added to cost, expressed as a percentage of cost."],["How is selling price calculated?","Selling price equals cost multiplied by one plus the markup rate."],["Is a 40% markup a 40% margin?","No. A 40% markup produces a lower gross-margin percentage, about 28.6%."]]}}}},
{id:"break-even",n:"Break-even Calculator",c:"Freelance & business",desc:"Estimate unit sales and revenue needed to cover fixed and variable costs.",f:[["fixed","Total fixed costs",12000],["price","Selling price per unit",50],["variable","Variable cost per unit",20]],run:v=>{const x=Core.breakEvenCalculator(v.fixed,v.price,v.variable);return{main:num(x.units,0)+" units",label:"BREAK-EVEN SALES VOLUME",metrics:[["Contribution per unit",fmt(x.contribution)],["Contribution margin",num(x.contributionMargin)+"%"],["Exact break-even units",num(x.unitsExact,2)],["Whole units required",num(x.units,0)],["Break-even revenue",fmt(x.revenue)],["Total costs",fmt(x.totalCosts)]],series:x.series,chartLabels:["Fixed costs","Variable costs","Revenue at break-even"],chartType:"bar",breakdown:[{item:"Fixed costs",value:fmt(v.fixed)},{item:"Contribution per unit",value:fmt(x.contribution)},{item:"Exact break-even quantity",value:num(x.unitsExact,3)},{item:"Whole units required",value:num(x.units,0)},{item:"Revenue at break-even",value:fmt(x.revenue)},{item:"Total costs at break-even",value:fmt(x.totalCosts)}],note:x.note,seo:{intro:"Calculate contribution per unit, break-even volume and revenue using your fixed costs, selling price and variable cost.",faqs:[["What is contribution per unit?","Selling price per unit minus variable cost per unit."],["Why round units up?","A business generally cannot sell a fraction of a unit, so the practical target rounds up."],["Are taxes included?","No. Financing, tax, product mix and capacity constraints are excluded."]]}}}},
{id:"business-roi",n:"Business ROI Calculator",c:"Freelance & business",desc:"Measure historical or project return against an initial investment.",f:[["investment","Initial investment",25000],["value","Ending value / proceeds",32000]],run:v=>{const x=Core.businessROI(v.investment,v.value);return{main:num(x.roi)+"%",label:"SIMPLE RETURN ON INVESTMENT",metrics:[["Initial investment",fmt(x.initialInvestment)],["Ending value",fmt(x.endingValue)],["Net gain / loss",fmt(x.gain)],["Return multiple",num(x.returnMultiple,3)+"×"]],series:x.series,chartLabels:["Initial investment","Ending value","Gain / loss"],chartType:"bar",breakdown:[{item:"Initial investment",value:fmt(x.initialInvestment)},{item:"Ending value",value:fmt(x.endingValue)},{item:"Net gain / loss",value:fmt(x.gain)},{item:"Simple ROI",value:num(x.roi)+"%"},{item:"Return multiple",value:num(x.returnMultiple,3)+"×"}],note:x.note,seo:{intro:"Compare the ending value of a completed project or investment with its initial cost to calculate simple, non-annualized ROI.",faqs:[["What is the ROI formula?","(Ending value minus initial investment) divided by initial investment, multiplied by 100."],["Does ROI account for time?","No. This simple result is not annualized and ignores cash-flow timing."],["Is this investment advice?","No. It is arithmetic for reviewing entered historical or hypothetical values."]]}}}},
{id:"cash-flow",n:"Cash Flow Projection Calculator",c:"Freelance & business",desc:"Project month-end cash balances from inflows, outflows and growth assumptions.",f:[["opening","Opening cash balance",10000],["inflows","Monthly cash inflows",8000],["outflows","Monthly cash outflows",6500],["inflowGrowth","Monthly inflow growth (%)",0],["outflowGrowth","Monthly outflow growth (%)",0],["periods","Projection period (months)",12,"select",[3,6,12,24]]],run:v=>{const x=Core.cashFlowProjection(v.opening,v.inflows,v.outflows,v.inflowGrowth,v.outflowGrowth,Number(v.periods));return{main:fmt(x.endingCash),label:"PROJECTED ENDING CASH",metrics:[["Opening cash",fmt(v.opening)],["Total inflows",fmt(x.totalInflows)],["Total outflows",fmt(x.totalOutflows)],["Net cash change",fmt(x.netCashChange)],["Projection length",v.periods+" months"]],series:x.balances,chartLabels:["Opening",...x.rows.map(r=>"Month "+r.month)],schedule:{monthly:x.monthlySchedule,yearly:x.yearlySchedule,columns:[{key:"month",label:"Month"},{key:"openingBalance",label:"Opening cash"},{key:"inflow",label:"Inflows"},{key:"outflow",label:"Outflows"},{key:"netChange",label:"Net change"},{key:"closingBalance",label:"Closing cash"}]},note:x.note,seo:{intro:"Explore a monthly cash scenario from opening cash, expected inflows, outflows and user-entered growth assumptions.",faqs:[["What does the projection show?","Each month's net cash flow is added to the previous closing balance."],["Can cash go below zero?","Yes. A negative projected balance indicates a potential funding gap under the entered assumptions."],["Does it replace accounting software?","No. Receivables timing, taxes, financing and seasonality are not modeled."]]}}}},
{id:"rental-yield",n:"Rental Yield Calculator",c:"Property & planning",desc:"Estimate gross and net rental yield using rent, vacancy and annual operating costs.",f:[["price","Property purchase price",250000],["rent","Monthly scheduled rent",1800],["vacancy","Vacancy allowance (%)",5],["costs","Annual operating costs",4500]],run:v=>{const x=Core.rentalYieldCalculator(v.price,v.rent,v.vacancy,v.costs);return{main:num(x.netYield)+"%",label:"ESTIMATED NET RENTAL YIELD",metrics:[["Gross annual rent",fmt(x.potentialRent)],["Rent after vacancy",fmt(x.effectiveRent)],["Annual operating costs",fmt(x.annualCosts)],["Net operating income",fmt(x.netOperatingIncome)],["Gross rental yield",num(x.grossYield)+"%"],["Monthly net operating income",fmt(x.monthlyNetIncome)]],series:x.series,chartLabels:["Scheduled rent","Effective rent","Operating costs","Net operating income"],chartType:"bar",breakdown:[{item:"Gross scheduled rent",value:fmt(x.potentialRent)},{item:"Effective rent after vacancy",value:fmt(x.effectiveRent)},{item:"Operating costs",value:fmt(x.annualCosts)},{item:"Net operating income",value:fmt(x.netOperatingIncome)},{item:"Gross yield",value:num(x.grossYield)+"%"},{item:"Net yield",value:num(x.netYield)+"%"}],note:x.note,seo:{intro:"Estimate gross and net rental yield from property price, scheduled rent, vacancy allowance and recurring operating costs.",faqs:[["What is gross rental yield?","Annual scheduled rent divided by purchase price, expressed as a percentage."],["What is net rental yield?","Rent after vacancy allowance, less entered operating costs, divided by purchase price."],["Are mortgage payments included?","No. Financing, acquisition costs, capital expenditure and income tax are excluded."]]}}}},
{id:"emergency-fund",n:"Emergency Fund Calculator",c:"Savings & growth",desc:"Set an emergency cash target from essential monthly expenses and a chosen number of months.",f:[["expenses","Essential monthly expenses",2500],["months","Target coverage (months)",6],["current","Current emergency savings",5000]],run:v=>{const x=Core.emergencyFundCalculator(v.expenses,v.months,v.current);return{main:fmt(x.target),label:"TARGET EMERGENCY FUND",metrics:[["Current savings",fmt(x.currentSavings)],["Remaining target gap",fmt(x.gap)],["Current expense coverage",num(x.coverageMonths,1)+" months"],["Target progress",num(x.progressPct)+"%"]],series:x.series,chartLabels:["Current savings","Target fund"],chartType:"bar",breakdown:[{item:"Essential monthly expenses",value:fmt(v.expenses)},{item:"Target months",value:num(v.months,1)},{item:"Target amount",value:fmt(x.target)},{item:"Current savings",value:fmt(x.currentSavings)},{item:"Remaining gap",value:fmt(x.gap)},{item:"Expense coverage",value:num(x.coverageMonths,2)+" months"}],note:x.note,seo:{intro:"Estimate an emergency reserve target by multiplying essential monthly expenses by a chosen coverage period, then compare it with current savings.",faqs:[["How is the target calculated?","Essential monthly expenses multiplied by the number of months selected."],["What if current savings exceed the target?","The remaining gap is zero and progress is capped at 100%."],["Does this recommend a savings product?","No. It only calculates an illustrative target amount."]]}}}},
{id:"net-worth",n:"Net Worth Calculator",c:"Personal finance",desc:"Add up assets and liabilities to estimate your current net worth.",f:[["cash","Cash and bank balances",5000],["investments","Investments and retirement accounts",15000],["property","Property value",150000],["vehicles","Vehicle value",12000],["otherAssets","Other assets",3000],["mortgage","Mortgage balances",110000],["loans","Other loan balances",8000],["cards","Credit card balances",1500],["otherDebt","Other liabilities",500]],run:v=>{const x=Core.netWorthCalculator(v.cash,v.investments,v.property,v.vehicles,v.otherAssets,v.mortgage,v.loans,v.cards,v.otherDebt);return{main:fmt(x.netWorth),label:"ESTIMATED NET WORTH",metrics:[["Total assets",fmt(x.totalAssets)],["Total liabilities",fmt(x.totalLiabilities)],["Cash and bank balances",fmt(v.cash)],["Investment balances",fmt(v.investments)],["Property and vehicles",fmt(v.property+v.vehicles)],["Other assets",fmt(v.otherAssets)]],series:x.series,chartLabels:["Total assets","Total liabilities","Net worth"],chartType:"bar",breakdown:[{item:"Cash and bank balances",value:fmt(v.cash)},{item:"Investments",value:fmt(v.investments)},{item:"Property",value:fmt(v.property)},{item:"Vehicles",value:fmt(v.vehicles)},{item:"Other assets",value:fmt(v.otherAssets)},{item:"Total assets",value:fmt(x.totalAssets)},{item:"Mortgage",value:fmt(v.mortgage)},{item:"Other loans",value:fmt(v.loans)},{item:"Credit cards",value:fmt(v.cards)},{item:"Other liabilities",value:fmt(v.otherDebt)},{item:"Total liabilities",value:fmt(x.totalLiabilities)},{item:"Net worth",value:fmt(x.netWorth)}],note:x.note,seo:{intro:"Create a point-in-time balance sheet by adding cash, investments, property and other assets, then subtracting mortgage, loan, card and other liabilities.",faqs:[["What is net worth?","Total assets minus total liabilities."],["Should I use market value or purchase price?","Use a reasonable current estimate consistently; the result depends on the values entered."],["Can net worth be negative?","Yes. It is negative when liabilities exceed assets."]]}}}}
,...window.FinPulseMathTools.registry,
...window.FinPulseAdvancedMathTools.registry,
...window.FinPulseDateTimeTools.registry,
...window.FinPulseUnitTools.registry,
...window.FinPulseDeveloperTools.registry,
...window.FinPulseEducationTools.registry,
...window.FinPulseLifestyleTools.registry,
...window.FinPulseHealthTools.registry,
...window.FinPulseHealthTools2.registry
];
const requestedTool=new URLSearchParams(location.search).get("tool");document.documentElement.classList.add(requestedTool?"tool-route":"home-route");let active=D.some(x=>x.id===requestedTool)?requestedTool:D[0].id,category="All",activeCurrency=window.FinPulseGlobalContext?.get().currencyCode||"USD",currencyRateDate="",currencyRateCache=new Map(),countryPresetNote="",activeChart=null;
const GLOBAL_CURRENCY_TOOL_IDS=new Set(["mortgage","loan","emi","compound","tip","car","amortization","savings","freelance","margin","affordability","payoff","refinance","personal-loan","student-loan","simple-interest","retirement","inflation","cd","apy","tax","sales-tax","vat-gst","tax-refund","paycheck","payroll","overtime","discount","freelance-project","freelancer-net-income","markup","break-even","business-roi","cash-flow","rental-yield","emergency-fund","net-worth"]);
const LIFESTYLE_CURRENCY_TOOL_IDS=new Set(["fuel-cost-calculator","electricity-bill-estimator","bill-split-calculator","unit-price-comparator","sales-commission-calculator"]);
function usesGlobalCurrency(d){return!!d&&(GLOBAL_CURRENCY_TOOL_IDS.has(d.id)||LIFESTYLE_CURRENCY_TOOL_IDS.has(d.id))}
function currencyContextMarkup(d){if(d&&["401k","ira"].includes(d.id))return '<p id="currency-context-note" class="preset-hint">US-specific account projection. IRS contribution and eligibility limits are not enforced; monetary amounts are shown in USD.</p>';return usesGlobalCurrency(d)?'<p id="currency-context-note" class="preset-hint" aria-live="polite">Displayed currency: '+activeCurrency+'. Amount inputs are interpreted in this currency; changing it does not convert existing numbers.</p>':""}
function ensureToolSeo(d){if(d.seo||!["freelance-project","freelancer-net-income","markup","break-even","business-roi","cash-flow","rental-yield","emergency-fund","net-worth"].includes(d.id))return;const v={};d.f.forEach(field=>{v[field[0]]=Number(field[2])});try{d.seo=d.run(v).seo||null}catch{d.seo=null}}
function categories(){let cs=["All",...new Set(D.map(x=>x.c))];$("#categories").innerHTML=cs.map(c=>'<button class="cat '+(c===category?"active":"")+'" data-cat="'+c+'">'+c+' ('+(c==="All"?D.length:D.filter(x=>x.c===c).length)+')</button>').join("");document.querySelectorAll(".cat").forEach(b=>b.onclick=()=>{category=b.dataset.cat;categories();list()});const count=$("#tool-count");if(count)count.textContent=String(D.length)}
let directoryMapping=null;
async function loadDirectoryMapping(){const response=await fetch("tool-category-mapping.json",{cache:"no-cache"});if(!response.ok)throw new Error("Unable to load canonical tool directory mapping");const mapping=await response.json();const ids=mapping.tools.map(tool=>tool.id);if(ids.length!==220||ids.length!==D.length||new Set(ids).size!==220||mapping.validation.actualToolCount!==220)throw new Error("Canonical tool directory mapping failed inventory validation");const liveIds=new Set(D.map(tool=>tool.id));if(ids.some(id=>!liveIds.has(id))||D.some(tool=>!ids.includes(tool.id)))throw new Error("Canonical tool directory contains an unknown tool ID");directoryMapping=mapping;}
function renderDirectory(query){const links=$("#tool-links");if(!links||!directoryMapping)return;const q=query.trim().toLocaleLowerCase();links.innerHTML=directoryMapping.categories.map(group=>{const subgroups=group.subcategories.map(sub=>{const tools=sub.toolIds.map(id=>directoryMapping.tools.find(tool=>tool.id===id)).filter(tool=>tool&&(tool.name+" "+group.name+" "+sub.name).toLocaleLowerCase().includes(q));if(!tools.length)return "";return '<section class="tool-subcategory-group"><h4>'+escapeHtml(sub.name)+'</h4><ul>'+tools.map(tool=>'<li><a href="?tool='+encodeURIComponent(tool.id)+'#tools">'+escapeHtml(tool.name)+'</a></li>').join("")+'</ul></section>';}).join("");const categoryIcons={"Finance & Money":"💰","Math & Statistics":"📊","Date & Time":"🗓️","Unit & Data Conversion":"📐","Developer & Text Tools":"💻","Education & Study":"🎓","Home & Construction":"🏠","Everyday Life":"✨","Health & Wellness":"🌿","Health & Activity":"🏃"};return subgroups?'<section class="tool-category-group"><h3><span class="category-icon" aria-hidden="true">'+(categoryIcons[group.name]||"▦")+'</span><span class="category-title">'+escapeHtml(group.name)+'</span></h3>'+subgroups+'</section>':"";}).join("");links.setAttribute("aria-busy","false");}
function list(){let q=$("#search").value.toLowerCase(),arr=D.filter(x=>(category==="All"||x.c===category)&&(x.n+" "+x.desc).toLowerCase().includes(q));arr.sort((x,y)=>Number(y.n.toLowerCase()===q)-Number(x.n.toLowerCase()===q));renderDirectory(q);if(!requestedTool)return;if(!arr.length){$("#app").innerHTML='<div class="panel">No calculators match your search.</div>';return}if(!arr.some(x=>x.id===active))active=arr[0].id;render(D.find(x=>x.id===active))}

function fieldMarkup(f){
 const id="f-"+f[0],type=f[3]||"number";
 if(type==="select"||type==="currency"){
  const options=type==="currency"?Smart.getCurrencies().map(x=>x.code):f[4],selected=type==="currency"&&f[0]==="currency"?activeCurrency:f[2];
  return '<div class="field"><label for="'+id+'">'+f[1]+'</label><select id="'+id+'" name="'+f[0]+'">'+options.map(o=>{const code=type==="currency"?o:o;const label=type==="currency"?Smart.currencyLabel(code):({of:"What is X% of Y?",change:"Percentage change",reverse:"Find the original value",add:"Add tax",remove:"Remove tax",included:"Tax included"}[o]||o);return '<option value="'+code+'" '+(String(code)===String(selected)?"selected":"")+'>'+label+'</option>'}).join("")+'</select></div>';
 }
 if(type==="date"||type==="time"||type==="datetime")return '<div class="field"><label for="'+id+'">'+f[1]+'</label><input id="'+id+'" name="'+f[0]+'" type="'+(type==="datetime"?"datetime-local":type)+'" value="'+f[2]+'" required></div>';
 if(type==="textlong")return '<div class="field full"><label for="'+id+'">'+f[1]+'</label><textarea id="'+id+'" name="'+f[0]+'" rows="5" maxlength="100000" placeholder="Paste text or source code here">'+f[2]+'</textarea></div>';
 if(type==="text")return '<div class="field"><label for="'+id+'">'+f[1]+'</label><input id="'+id+'" name="'+f[0]+'" type="text" maxlength="3" value="'+f[2]+'" required></div>';
 if(type==="signed")return '<div class="field"><label for="'+id+'">'+f[1]+'</label><input id="'+id+'" name="'+f[0]+'" type="number" step="any" value="'+f[2]+'" required></div>';
 if(type==="optional-number")return '<div class="field"><label for="'+id+'">'+f[1]+'</label><input id="'+id+'" name="'+f[0]+'" type="number" min="0" step="any" value="'+f[2]+'"></div>';
 const cfg=Smart.sliderConfig(f);
 return '<div class="field"><label for="'+id+'">'+f[1]+'</label><div class="input-with-slider"><input id="'+id+'" name="'+f[0]+'" type="number" min="0" step="any" value="'+f[2]+'" required><input class="range-control" id="'+id+'-range" type="range" min="0" max="'+cfg.max+'" step="'+cfg.step+'" value="'+f[2]+'" aria-label="Adjust '+f[1]+'" data-for="'+id+'"></div></div>';
}
function taxPresetMarkup(d){if(d.id!=="income-tax"&&d.id!=="salary")return "";const options=Object.entries(window.FinPulseTaxData.profiles).map(([id,p])=>'<option value="'+id+'">'+p.label+'</option>').join("");const states=Object.entries(window.FinPulseStateData.states).map(([id,p])=>'<option value="'+id+'">'+p.name+(p.noWageIncomeTax?" — no wage income tax":"")+'</option>').join("");return '<div class="field"><label for="tax-profile">Country / region and tax year</label><select id="tax-profile">'+options+'</select></div><div class="field"><label for="tax-state">US state (applies only to US profiles)</label><select id="tax-state"><option value="none">Do not include a state estimate</option>'+states+'</select></div><div class="field"><label for="tax-state-status">US state filing status</label><select id="tax-state-status"><option value="single">Single</option><option value="joint">Married filing jointly</option></select></div><p class="preset-hint">2026 US state estimates use published bracket structures and standard deductions only. Local taxes, exemptions, credits, and special state-specific adjustments are excluded. Payroll deductions are estimated separately.</p>'}
function assetSelectorMarkup(d){
 if(!["retirement","401k","ira"].includes(d.id))return "";
 const registry=window.FinPulseAssetData;
 const tokenOptions=registry.assets.map(a=>'<option value="crypto:'+a.symbol+'">'+a.symbol+' — '+a.name+'</option>').join("");
 const classOptions=registry.assetClasses.map(a=>'<option value="class:'+a.id+'" '+(a.id==="diversified"?"selected":"")+'">'+a.label+'</option>').join("");
 return '<div class="field"><label for="asset-selector">Asset / scenario selector</label><select id="asset-selector"><optgroup label="Crypto assets">'+tokenOptions+'</optgroup><optgroup label="Traditional / custom scenarios">'+classOptions+'</optgroup></select></div><div class="field" id="asset-baseline-wrap" hidden><label for="asset-baseline-price">Hypothetical baseline price (in selected display currency)</label><input id="asset-baseline-price" type="number" min="0" step="any" inputmode="decimal" placeholder="Enter a baseline price" aria-describedby="asset-baseline-help"><small id="asset-baseline-help" class="preset-hint">User-entered baseline only. No exchange quote is fetched or implied.</small></div><p class="preset-hint asset-disclaimer">Hypothetical / Baseline Input — Not Live Exchange Data. Asset selection is for educational unit-equivalent scenarios only; it does not predict returns or recommend an asset.</p>';
}
function countryPresetMarkup(d){
 const presets=Smart.countryPresets[d.id];
 if(!presets)return "";
 return '<div class="field"><label for="country-preset">Country / region preset</label><select id="country-preset">'+presets.map(p=>'<option value="'+p.id+'">'+p.label+'</option>').join("")+'</select><p class="preset-hint">Choose a standard-rate starting point, then override the rate if your product or region differs.</p></div>';
}
function applyCountryPreset(d,id){
 const p=Smart.getCountryPreset(d.id,id);if(!p)return;
 const rate=$("#f-rate");if(rate&&p.rate!==null&&Number.isFinite(Number(p.rate))){rate.value=String(p.rate);const slider=$("#f-rate-range");if(slider){if(Number(p.rate)>Number(slider.max))slider.max=String(Math.ceil(Number(p.rate)*1.5));slider.value=String(p.rate);}}
 countryPresetNote=p.note+" Source: "+p.source+" (checked "+p.checkedOn+").";
 calculate(d);
}
const FINANCE_SEO_CONTENT={
"mortgage":{
title:"Free Mortgage Calculator: Payment & Interest | FinPulse Hub",
description:"Estimate a mortgage payment from home price, down payment, rate and term. Compare total interest and optional extra monthly payments.",
intro:"Estimate the principal-and-interest payment for a fixed-rate mortgage. Enter the home price, down payment, annual rate and term; an optional extra monthly amount shows how faster principal repayment changes the schedule.",
formula:"Monthly payment = P × r ÷ [1 − (1 + r)^−n]. P is the home price less down payment, r is the monthly rate, calculated as the entered annual interest rate (%) ÷ 1,200, and n is the number of monthly payments.",
example:"Example: a $250,000 home with a $50,000 down payment leaves $200,000 financed. At 6.5% annual interest over 30 years, the modeled principal-and-interest payment is about $1,264.14 per month, before taxes, insurance or lender fees.",
assumptions:"Assumes a fixed annual rate, monthly payments and a standard reducing-balance schedule. Extra monthly payments are applied after the scheduled payment.",
exclusions:"Property tax, homeowners insurance, mortgage insurance, closing costs, escrow, variable rates and lender-specific daily accrual are not included.",
faqs:[
["Does the payment include property tax and insurance?","No. The modeled payment covers principal and interest only. Add taxes, insurance, mortgage insurance and fees separately when estimating total housing cost."],
["How does a down payment affect the result?","The down payment is subtracted from the home price to determine the financed principal. A larger down payment lowers the amount used in the payment formula."],
["What happens when I add an extra monthly payment?","The extra amount is applied to the remaining balance after the scheduled payment. The schedule can therefore show less total interest and a shorter payoff period."],
["Is this a mortgage offer or approval estimate?","No. It is a mathematical estimate based on the values entered. Lenders may use different fees, qualification rules, payment dates and rounding."]
]},
"loan":{
title:"Free Loan Calculator: Monthly Payment & Total Cost | FinPulse Hub",
description:"Calculate a fixed-rate loan payment, total interest and payoff schedule. Compare standard repayments with an optional extra monthly payment.",
intro:"Estimate payments for a fixed-rate, reducing-balance loan. Enter the amount borrowed, annual interest rate and term; add an optional extra monthly payment to compare repayment time and interest.",
formula:"Monthly payment = P × r ÷ [1 − (1 + r)^−n]. P is the loan principal, r is the monthly rate, calculated as the entered annual interest rate (%) ÷ 1,200, and n is the number of monthly payments. The schedule applies interest to the opening balance each month.",
example:"Example: borrowing $15,000 at 8% annual interest for 5 years gives an estimated scheduled payment of about $304.15 per month, before any separately charged lender fees.",
assumptions:"Assumes the entered annual rate stays fixed, payments occur monthly and interest is calculated monthly on the reducing balance. Extra payments are applied to principal after the scheduled payment.",
exclusions:"Origination fees, insurance, late charges, changing rates, irregular payment dates and lender-specific interest conventions are excluded unless represented by an input.",
faqs:[
["Is this for fixed-rate or variable-rate loans?","The calculation assumes a fixed annual rate for the full entered term. A variable rate that changes over time is not modeled."],
["How is total interest estimated?","The calculator builds a monthly reducing-balance schedule, calculates interest on each opening balance and totals the interest over the modeled repayment period."],
["Can I compare extra repayments?","Yes. Enter an additional monthly amount to see how applying it to principal changes the modeled payoff period and total interest."],
["Are fees included in the loan payment?","Only values represented by the calculator inputs are included. Check the lender's disclosure for origination fees, insurance and other charges."]
]},
"emi":{
title:"Free EMI Calculator: Equated Monthly Instalment | FinPulse Hub",
description:"Work out the monthly EMI for a reducing-balance loan using principal, annual interest rate and tenure. See total repayment and interest.",
intro:"Calculate the equated monthly instalment (EMI) for a fixed-rate reducing-balance loan. The monthly amount is based on the principal, annual interest rate and number of instalments.",
formula:"EMI = P × r × (1 + r)^n ÷ [(1 + r)^n − 1], where P is principal, r is the monthly interest rate (annual rate (%) ÷ 1,200), and n is the total number of monthly instalments. At 0% interest, EMI is principal ÷ n.",
example:"Example: a principal of 500,000 at 10% annual interest for 5 years (60 monthly instalments) produces an estimated EMI of about 10,623.52 in the same currency as the principal.",
assumptions:"Assumes a constant annual rate converted to a monthly rate, equal monthly instalments and interest on the reducing balance.",
exclusions:"Processing fees, insurance, taxes, late fees, changing rates, payment-date conventions and lender-specific rounding are not included.",
faqs:[
["What does EMI stand for?","EMI means equated monthly instalment: the regular monthly payment used to repay principal and interest over a stated loan tenure."],
["Does the EMI include processing fees or insurance?","No. This calculation models principal and interest. Add any separate fees or insurance when comparing a lender's full repayment cost."],
["What happens if the interest rate is zero?","The principal is divided evenly by the number of monthly instalments."],
["Why might a lender quote a different EMI?","A lender may use different rounding, payment dates, fee treatment or interest-accrual conventions. Compare the assumptions as well as the payment amount."]
]},
"compound":{
title:"Free Compound Interest Calculator: Growth & Deposits | FinPulse Hub",
description:"Project compound growth from an opening balance, monthly deposits and an assumed annual rate. Compare scenarios without treating returns as guaranteed.",
intro:"Project how a starting balance and regular monthly deposits may grow when interest is compounded monthly. Change the assumed annual rate or time period to compare illustrative scenarios.",
formula:"Each month: new balance = opening balance × (1 + annual rate (%) ÷ 1,200) + monthly deposit. The rate is converted from an annual percentage to a monthly decimal rate. The calculator adds the deposit after that month's modeled interest, then repeats for the selected number of months.",
example:"Example: starting with 5,000, adding 200 at each month-end and assuming a constant 5% annual rate for 10 years produces a modeled future value of about 39,291.50. This is a scenario, not a forecast.",
assumptions:"Assumes a constant annual rate divided by 12 for monthly compounding and deposits made at the end of each month. The entered rate is treated as a nominal annual rate.",
exclusions:"Taxes, account fees, inflation, deposit timing changes, variable rates and investment volatility are not modeled.",
faqs:[
["How often is interest compounded?","Monthly. The model divides the entered annual rate by 12 and applies one month's growth to the opening balance."],
["When are monthly deposits added?","Deposits are added after that month's interest calculation, representing end-of-month contributions."],
["Are the projected returns guaranteed?","No. The rate is an assumption for comparison only. Actual savings or investment returns can vary and may be lower or negative."],
["Does the result include tax and fees?","No. Taxes, account charges and inflation are excluded, so the displayed future value is before those effects."]
]},
"percentage":{
title:"Free Percentage Calculator: Percent, Change & Reverse | FinPulse Hub",
description:"Find a percentage of a value, calculate percentage increase or decrease, or reverse a percentage to find the original base amount.",
intro:"Use the mode selector to calculate a percentage of a number, the percentage change between two values, or the base amount represented by a known percentage.",
formula:"Percentage of a value = value × percent ÷ 100. Percentage change = (new value − original value) ÷ |original value| × 100. Reverse percentage base = amount ÷ (percent ÷ 100).",
example:"Examples: 15% of 250 is 37.5. A change from 250 to 287.5 is a 15% increase. If 37.5 represents 15% of a total, the original base is 250.",
assumptions:"The calculation uses the numeric values entered and does not assign a currency or unit. Percentage change uses the absolute original value as its denominator.",
exclusions:"The result does not determine whether a percentage is appropriate for a tax, discount, interest rate or other real-world rule; those depend on context.",
faqs:[
["How do I find a percentage of a number?","Multiply the number by the percentage and divide by 100. For example, 15% of 250 is 37.5."],
["How is percentage increase or decrease calculated?","Subtract the original value from the new value, divide by the absolute original value and multiply by 100. A positive result is an increase; a negative result is a decrease."],
["Can I calculate percentage change from zero?","No. The percentage change is undefined when the original value is zero because the calculation would divide by zero."],
["What does reverse percentage mean?","It finds the original base when you know that an amount represents a given percentage of that base."]
]},
"savings":{
title:"Free Savings Goal Calculator: Monthly Deposit Needed | FinPulse Hub",
description:"Estimate the monthly deposit needed to reach a savings target using current savings, time available and an assumed annual interest rate.",
intro:"Work backwards from a savings target to estimate the monthly deposit required. Enter current savings, the target, the number of months or years available and an assumed annual interest rate.",
formula:"Let r = annual rate (%) ÷ 1,200 and n = the number of months. First grow current savings: FVcurrent = current savings × (1 + r)^n. The remaining target is max(0, goal − FVcurrent). Required month-end deposit = remaining target × r ÷ [(1 + r)^n − 1]. At 0% interest, divide the remaining target by n.",
example:"Example: a target of 20,000, current savings of 2,500, a 3% assumed annual rate and 36 months gives a modeled monthly deposit of about 458.92, assuming monthly compounding and end-of-month deposits.",
assumptions:"Assumes a constant annual rate divided by 12, monthly compounding and deposits at each month-end. If projected current savings already reach the goal, the required deposit is zero.",
exclusions:"Inflation, taxes, account fees, variable interest, missed deposits and changes to the target or savings schedule are not modeled.",
faqs:[
["How is the required monthly saving calculated?","The model first projects the current balance to the target date, then solves the monthly-deposit annuity equation for any remaining gap."],
["When are deposits assumed to be made?","At the end of each month, after that month's modeled interest is added."],
["What if my current savings will already reach the target?","The required monthly deposit is zero when the projected value of current savings meets or exceeds the goal."],
["Is the assumed interest rate guaranteed?","No. It is a scenario input. Actual account rates may change and taxes or fees may reduce growth."]
]},
"simple-interest":{
title:"Free Simple Interest Calculator: Interest by Days | FinPulse Hub",
description:"Calculate non-compounding interest from principal, annual rate and number of days. Choose a 360-, 365- or 366-day basis.",
intro:"Calculate interest on the original principal for a specified number of days. Choose the day-count basis used to convert days into a fraction of a year.",
formula:"Simple interest = principal × (annual rate ÷ 100) × (days ÷ day-count basis). Total amount = principal + simple interest. The selected basis can be 360, 365 or 366 days.",
example:"Example: 10,000 at 6% annual simple interest for 180 days on a 365-day basis earns about 295.89 interest, for a total of 10,295.89.",
assumptions:"Interest is calculated only on the original principal. The year fraction is days divided by the selected 360-, 365- or 366-day basis.",
exclusions:"Fees, taxes, changing rates, partial payment events and contract-specific accrual rules are not included. The compound comparison is illustrative and separate from the simple-interest result.",
faqs:[["What is simple interest?","Simple interest is calculated on the original principal only. Previously earned interest is not added to the balance for later interest calculations."],["Does this simple-interest calculation use a 360-, 365- or 366-day basis?","Interest is calculated only on the original principal; the selected day basis is 360, 365 or 366."],["Are bank-specific accrual conventions, fees and compounding included?","It does not model bank-specific accrual conventions, compounding during the period, fees, taxes or contractual interest rules."],["What should I confirm with a lender before relying on this interest estimate?","Confirm the lender's day-count convention, accrual dates, fees and compounding terms; this tool applies the selected basis to original principal only."]]},
"income-tax":{
title:"Free Income Tax Calculator: 2026 Brackets by Jurisdiction | FinPulse Hub",
description:"Estimate income tax with a supported 2026 jurisdiction profile. Enter annual income and deductions; review configured allowances and progressive tax bands.",
intro:"Estimate income tax using one of the supported 2026 jurisdiction profiles. The result depends on the selected profile, entered annual gross income, eligible deductions and any supported state selection.",
formula:"For a single progressive schedule, taxable income = max(0, gross income − entered deductions − configured allowance). Tax is calculated band by band: add each taxable portion × that band's rate. Profiles with multiple configured components calculate those components separately and apply configured credits.",
example:"Example workflow: enter annual gross income of 80,000, enter eligible deductions, then select the jurisdiction and (where available) state and filing status. The estimate uses that profile's configured 2026 allowances and bands; the result is not universal across countries.",
assumptions:"Uses only the selected supported 2026 profile and the tax components currently configured in the calculator. Deductions are user-entered and cannot exceed gross income.",
exclusions:"This is not a tax return. Some exemptions, credits, local taxes, surtaxes, eligibility rules and special cases are not modeled. The source engine flags important limitations for certain profiles; review the result note and official tax authority guidance.",
faqs:[["Which tax year and jurisdictions are supported?","The calculator uses the supported 2026 jurisdiction profiles shown in its selector. It does not provide a universal tax table for every country or region."],["Which 2026 tax profile and deduction inputs affect this estimate?","The estimate depends on the selected 2026 profile, entered deductions and any available state or status selection."],["Does the estimate include all local levies, special credits and eligibility rules?","It is not a filed return. Special credits, local levies, exemptions, social contributions and individual eligibility rules may be absent; some profile notes disclose known limitations."],["What should I verify before relying on a 2026 income-tax estimate?","Confirm the jurisdiction, tax year, filing status, deductions, credits and current official rules; this is an estimate, not a filed return."]]},
"sales-tax":{
title:"Free Sales Tax Calculator: Discount & Checkout Total | FinPulse Hub",
description:"Calculate sales tax after a discount or extract tax from a tax-inclusive subtotal. Enter the rate and choose how the subtotal is treated.",
intro:"Estimate a checkout total by applying a discount and sales tax. Choose whether the entered subtotal is before tax or already tax-inclusive; the calculator applies the entered rate using that selected mode.",
formula:"Add mode: discount = subtotal × discount rate; taxable amount = subtotal − discount; sales tax = taxable amount × tax rate; final total = taxable amount + sales tax. Included mode first extracts the pre-discount base as gross subtotal ÷ (1 + tax rate), then applies the discount and recalculates tax.",
example:"Example in Add mode: a 120 subtotal with a 10% discount leaves 108 taxable. At an 8.25% entered tax rate, tax is 8.91 and the estimated final total is 116.91.",
assumptions:"Assumes one entered discount percentage and one entered tax rate. The discount is applied before tax; in Included mode, the tax base is extracted before discounting.",
exclusions:"Product exemptions, multiple local or state rates, shipping, tax-on-fee rules, coupons with special treatment and jurisdiction-specific rounding are not modeled.",
faqs:[["Is the discount applied before sales tax?","Yes. The calculator reduces the pre-tax base by the entered discount, then applies the entered tax rate to the discounted taxable amount."],["Does the sales-tax discount apply before the tax rate?","The discount is applied before tax; tax-inclusive mode first extracts the entered rate from the gross subtotal."],["Are exemptions, shipping taxability and multiple jurisdictions modeled?","Exemptions, multiple tax jurisdictions, item-specific rates, shipping taxability, coupons and retailer rounding policies are not modeled."],["What should I check if the calculated sales tax differs from checkout?","Check product taxability, shipping, discount eligibility, local jurisdiction and retailer rounding; those rules can change the final checkout amount."]]},
"vat-gst":{
title:"Free VAT / GST Calculator: Add or Remove Tax | FinPulse Hub",
description:"Add VAT or GST to a net price or extract included tax from a gross amount. Enter the applicable rate and choose add or remove mode.",
intro:"Calculate VAT or GST on a net amount, or extract the tax component from a gross tax-inclusive amount. Select the mode and enter the rate that applies to your transaction.",
formula:"Add mode: tax = net amount × rate ÷ 100; gross total = net amount + tax. Remove mode: net amount = gross amount ÷ (1 + rate ÷ 100); included tax = gross amount − net amount.",
example:"Example: adding 15% VAT to a net price of 1,000 gives tax of 150 and a gross total of 1,150. Removing 15% VAT from a gross amount of 1,150 extracts a 1,000 net amount and 150 tax.",
assumptions:"Assumes one entered VAT/GST rate applies to the full amount and uses the selected add or remove calculation.",
exclusions:"Registration thresholds, exemptions, zero-rating, reduced rates, reverse charge, place-of-supply rules, input-tax credits and jurisdiction-specific rounding are not modeled.",
faqs:[["How do I add VAT or GST to a net price?","Choose Add mode. The calculator multiplies the net amount by the entered rate, then adds that tax to the net amount."],["Does remove mode treat the entered amount as VAT/GST-inclusive?","The same entered rate applies to the full amount, and the remove mode treats the input as tax-inclusive."],["Are place-of-supply rules, registration thresholds and input credits calculated?","Place-of-supply rules, registration thresholds, exemptions, input credits, reduced rates and jurisdiction-specific VAT/GST treatment are excluded."],["What should a business verify before using this VAT/GST amount on an invoice?","Confirm place of supply, registration status, applicable rate, exemptions and input-credit rules for the relevant jurisdiction."]]},

"fraction":{
title:"Free Fraction Calculator: Simplify Fractions | FinPulse Hub",
description:"Simplify a fraction, see its decimal value and understand how the greatest common divisor reduces the numerator and denominator.",
intro:"Reduce a numerator and denominator to an equivalent fraction in lowest terms. The calculator also displays the decimal value, while keeping the denominator positive in the simplified fraction.",
formula:"g = gcd(|n|, |d|); simplified numerator = n ÷ g (with the sign moved to the numerator); simplified denominator = |d| ÷ g. Decimal value = n ÷ d.",
example:"Example: 18/24 has a greatest common divisor of 6. Divide both terms by 6 to get 3/4, which equals 0.75.",
assumptions:"Both inputs must be safe whole numbers. The denominator may be positive or negative, but it cannot be zero. A negative sign is normalized to the numerator.",
exclusions:"This tool does not convert repeating decimals into fractions or accept arbitrary-precision integers beyond JavaScript's safe-integer range.",
faqs:[
["How do you simplify a fraction?","Find the greatest common divisor of the absolute numerator and denominator, then divide both terms by it. The result is an equivalent fraction in lowest terms."],
["Can the denominator be negative?","Yes. The calculator moves the sign to the numerator and displays a positive denominator. A denominator of zero is rejected."],
["What happens when the numerator is zero?","A zero numerator with a non-zero denominator simplifies to 0/1."],
["Does the calculator accept decimal inputs?","No. Numerator and denominator must be safe whole numbers. Use the Decimal to Fraction Converter for a decimal value."]
]},
"decimal-fraction":{
title:"Free Decimal to Fraction Converter | FinPulse Hub",
description:"Convert a decimal to a simplified fraction using a maximum-denominator limit. See the decimal approximation difference.",
intro:"Approximate a finite decimal with a fraction. The calculator searches denominators up to the limit you enter, selects a close numerator and reduces the resulting fraction.",
formula:"For each denominator d from 1 to the selected maximum, choose n = round(x × d). Compare the absolute error |x − n/d| and retain the fraction with the smallest searched error; then reduce n/d by its greatest common divisor.",
example:"Example: 0.625 converts exactly to 5/8 because 5 ÷ 8 = 0.625. With the default maximum denominator of 1,000, the converter can find this exact match.",
assumptions:"The decimal input must be finite. The maximum denominator must be a positive whole number and cannot exceed 1,000,000. The result is the best match found by the calculator's bounded denominator search.",
exclusions:"This is a bounded approximation, not a symbolic recognition system for every repeating decimal. A larger denominator limit can require more search work; floating-point precision can affect extremely close comparisons.",
faqs:[
["Will every decimal convert to an exact fraction?","No. Terminating decimals such as 0.625 have exact fractions, but many decimal inputs are approximated within the selected denominator limit."],
["What does the maximum denominator control?","It sets the largest denominator the search may test. The implementation supports a positive whole-number limit up to 1,000,000."],
["How can I improve the approximation?","Increase the maximum denominator if the current fraction is not close enough. A higher limit expands the search but may take longer."],
["Why does the converter show an approximation difference?","It reports the absolute difference between the entered decimal and the decimal value of the selected fraction, helping you judge the approximation."]
]},
"ratio":{
title:"Free Ratio Calculator: Simplify a Ratio | FinPulse Hub",
description:"Reduce a two-term ratio to its simplest whole-number form. Enter non-negative integers and compare equivalent ratios.",
intro:"Simplify a two-term ratio by dividing both terms by their greatest common divisor. The order of the terms is preserved, so the first input remains the first part of the ratio.",
formula:"For non-negative integer terms a and b (not both zero), let g = gcd(a,b). Simplified ratio = (a ÷ g) : (b ÷ g).",
example:"Example: 24:36 has a greatest common divisor of 12. Dividing both terms by 12 gives the simplified ratio 2:3.",
assumptions:"Both terms must be non-negative safe whole numbers. One term may be zero, but 0:0 is rejected because it has no defined simplest ratio.",
exclusions:"The calculator handles two terms only. It does not compare units, convert rates or simplify ratios containing decimal or negative terms.",
faqs:[
["How do you simplify a ratio?","Find the greatest common divisor of both terms and divide each term by that common factor. For 24:36, the common divisor is 12, so the simplest ratio is 2:3."],
["Can one part of a ratio be zero?","Yes. A ratio such as 0:36 simplifies to 0:1. The calculator rejects 0:0 because both terms are zero."],
["Do the terms need to be whole numbers?","Yes. Both inputs must be non-negative safe integers; decimal and negative terms are outside this calculator's supported domain."],
["Does the order of a ratio matter?","Yes. A:B and B:A express different comparisons unless the terms are equal. The calculator preserves the input order."]
]},
"average":{
title:"Free Average Calculator: Arithmetic Mean | FinPulse Hub",
description:"Calculate the arithmetic mean of three values. See the total and how each entered value contributes to the average.",
intro:"Find the arithmetic mean of three entered values. Add the values together and divide their sum by three; every entered value contributes equally to the result.",
formula:"Arithmetic mean = (x₁ + x₂ + x₃) ÷ 3.",
example:"Example: for 10, 20 and 30, the sum is 60. Divide 60 by 3 to get an arithmetic mean of 20.",
assumptions:"This calculator uses exactly three finite numeric inputs. Negative, zero and positive values are allowed; the calculation treats each input with equal weight.",
exclusions:"It does not calculate a median, mode, weighted average or average from a variable-length list. Use the Mean Median Mode Calculator for a five-value descriptive-statistics summary.",
faqs:[
["How is the arithmetic mean calculated?","Add the three entered values and divide the total by three. For 10, 20 and 30, the mean is (10 + 20 + 30) ÷ 3 = 20."],
["Can I enter negative values?","Yes. The inputs may be negative, zero or positive, as long as each value is a finite number."],
["Can I average more than three values here?","No. This calculator has three value fields. For a five-value mean, median and mode comparison, use the Mean Median Mode Calculator."],
["Is the average the same as the median?","No. The mean is the sum divided by the count. The median is the middle value after sorting; they can differ, especially when values are unevenly distributed."]
]},
"percentage-change":{
title:"Free Percentage Change Calculator | FinPulse Hub",
description:"Calculate the percentage increase or decrease between an original value and a new value, with the signed change shown.",
intro:"Compare an original value with a new value to calculate the relative percentage change. A positive result means the new value is higher; a negative result means it is lower.",
formula:"Percentage change = ((new value − original value) ÷ |original value|) × 100. The absolute value of the original value is used as the denominator.",
example:"Example: a change from 80 to 100 is ((100 − 80) ÷ 80) × 100 = 25%. A change from 100 to 80 is −20%.",
assumptions:"Both values must be finite numbers. The implementation divides by the absolute original value, so the percentage is undefined when the original value is zero.",
exclusions:"The result is a mathematical comparison, not an inflation adjustment, investment return, tax rate or forecast. It does not infer the meaning or unit of the values.",
faqs:[
["What is the percentage change formula?","Subtract the original value from the new value, divide by the absolute original value, then multiply by 100."],
["How do I tell an increase from a decrease?","A positive result means the new value is greater than the original value. A negative result means it is lower; for example, 100 to 80 is −20%."],
["Can percentage change be calculated from an original value of zero?","No. The formula would divide by zero, so the calculator reports percentage change as undefined for an original value of zero."],
["Is percentage change the same as percentage difference?","No. This tool measures change relative to a specified original value. Percentage difference usually compares two values without treating one as the starting baseline."]
]},
"significant-figures":{
title:"Free Significant Figures Calculator | FinPulse Hub",
description:"Round a number to a selected number of significant figures, with support for 1 to 15 significant digits.",
intro:"Round a finite number to the requested number of significant figures. The calculator uses numeric precision to retain the selected count, rather than rounding to a fixed number of decimal places.",
formula:"For non-zero x and requested precision p, round using x.toPrecision(p), then convert the rounded representation back to a numeric value. Supported p is an integer from 1 through 15.",
example:"Example: rounding 12,345.678 to 4 significant figures gives 12,350 (equivalent to 1.235 × 10⁴).",
assumptions:"The value must be finite and the significant-figure count must be a whole number from 1 to 15. An input of zero returns zero.",
exclusions:"The result is returned as a JavaScript number, so trailing zeros that communicate measurement precision may not remain visibly formatted. The calculator does not determine the uncertainty or measurement quality of the original value.",
faqs:[
["What counts as a significant figure?","Significant figures are the digits used to express the precision of a measured or calculated value. Leading zeros are placeholders; zeros between significant digits count."],
["How many significant figures can I select?","The calculator supports whole-number precision from 1 through 15 significant figures."],
["What is 12,345.678 to 4 significant figures?","The rounded numeric result is 12,350, equivalent to 1.235 × 10⁴."],
["Why might trailing zeros not appear?","The calculation returns a numeric value after rounding. Numeric formatting may omit trailing zeros, even though those zeros can be important when writing a measurement to a stated precision."]
]},
"square-root":{
title:"Free Square Root Calculator | FinPulse Hub",
description:"Find the principal square root of a non-negative number and check the result by squaring it.",
intro:"Calculate the principal square root of a non-negative real number. The principal square root is the non-negative value whose square equals the input.",
formula:"y = √x = x^(1/2), where x ≥ 0 and y ≥ 0.",
example:"Example: √144 = 12 because 12 × 12 = 144.",
assumptions:"The input must be a finite, non-negative real number. Zero is valid, and the result is the principal (non-negative) square root.",
exclusions:"Negative inputs are rejected because this calculator returns real square roots only. It does not solve a general equation such as x² = 144 for both +12 and −12.",
faqs:[
["What is the principal square root?","It is the non-negative number whose square equals the input. For 144, the principal square root is 12."],
["Can I calculate the square root of a negative number?","No. This calculator is limited to real square roots and rejects negative inputs."],
["Is zero a valid input?","Yes. The square root of zero is zero."],
["Is solving x² = 144 the same as finding √144?","No. The principal square root is 12. The equation x² = 144 has two real solutions, x = 12 and x = −12."]
]},
"factorial":{
title:"Free Factorial Calculator: Calculate n! | FinPulse Hub",
description:"Calculate the factorial of a non-negative whole number from 0 to 170, including the special case 0! = 1.",
intro:"Calculate n factorial, the product of the positive integers from 1 through n. The calculator accepts non-negative whole numbers and defines 0 factorial as 1.",
formula:"n! = n × (n − 1) × … × 2 × 1 for n ≥ 1; 0! = 1.",
example:"Example: 5! = 5 × 4 × 3 × 2 × 1 = 120. The special case 0! also equals 1.",
assumptions:"The input must be a safe whole number from 0 through 170. The implementation uses JavaScript floating-point numbers; very large factorial results may not retain every integer digit exactly.",
exclusions:"Negative numbers, non-integers and values above 170 are rejected. This is not a gamma-function calculator and does not calculate factorials for non-integer inputs.",
faqs:[
["What does factorial mean?","The factorial n! is the product of all positive whole numbers from 1 to n. For example, 5! = 5 × 4 × 3 × 2 × 1 = 120."],
["Why is 0 factorial equal to 1?","The value 0! is defined as 1. This convention makes factorial identities used in counting and algebra work consistently."],
["What input range is supported?","The calculator accepts whole numbers from 0 through 170. Negative values, decimals and larger inputs are rejected."],
["Are very large factorials exact?","The implementation uses JavaScript's finite floating-point number type. Although 170! remains within its finite range, large results may be rounded and may not preserve every integer digit exactly."]
]},
"quadratic-equation":{
title:"Free Quadratic Equation Solver: Real & Complex Roots | FinPulse Hub",
description:"Solve ax² + bx + c = 0 using the quadratic formula. Get real or complex roots and inspect the discriminant.",
intro:"Solve a quadratic equation in the form ax² + bx + c = 0. The calculator evaluates the discriminant to determine whether the roots are two real values, one repeated real value or a complex-conjugate pair.",
formula:"Discriminant: Δ = b² − 4ac. For a ≠ 0, roots are x = (−b ± √Δ) ÷ (2a). If Δ < 0, the roots are −b/(2a) ± i√(−Δ)/(2|a|). If a = 0, the implementation falls back to solving the linear equation bx + c = 0.",
example:"Example: x² − 5x + 6 = 0 has Δ = 25 − 24 = 1. Its roots are (5 ± 1)/2, giving x = 2 and x = 3.",
assumptions:"All three coefficients must be finite numbers. A non-zero a gives a quadratic; a = 0 triggers the linear solver. A negative discriminant is represented with complex roots.",
exclusions:"The calculator does not explain application-specific meanings of the coefficients or choose a preferred root for a real-world model. When a = 0 and b = 0, there is no unique linear solution; the solver reports the corresponding no-solution or infinitely-many-solutions condition.",
faqs:[
["How does the discriminant identify the roots?","The discriminant is Δ = b² − 4ac. A positive value gives two distinct real roots, zero gives one repeated real root, and a negative value gives two complex-conjugate roots."],
["Can a quadratic equation have complex roots?","Yes. When the discriminant is negative, the square root term is imaginary. The calculator reports the shared real part and the magnitude of the imaginary part."],
["What happens if coefficient a is zero?","The equation is no longer quadratic. The implementation falls back to solving bx + c = 0; if b is also zero, it reports no unique solution or no solution as appropriate."],
["Which formula is used?","For a non-zero a, it uses x = (−b ± √(b² − 4ac)) ÷ (2a), with a separate complex-root calculation when the discriminant is negative."]
]},
"mean-median-mode":{
title:"Free Mean Median Mode Calculator: Five Values | FinPulse Hub",
description:"Find the mean, median and mode of five values. Review the minimum, maximum and how repeated values determine the mode.",
intro:"Summarize five entered numeric values using three measures of central tendency. The calculator reports the arithmetic mean, the middle value after sorting and every value tied for the highest frequency.",
formula:"Mean = (x₁ + x₂ + x₃ + x₄ + x₅) ÷ 5. Median = the third value after sorting the five inputs. Mode = each value with the highest frequency, provided at least one value repeats.",
example:"Example: for 1, 2, 2, 4 and 6, the mean is 3, the sorted middle value (median) is 2, and the mode is 2. The minimum is 1 and maximum is 6.",
assumptions:"Exactly five finite numeric values are entered. Values are sorted numerically for the median; all values tied at the highest frequency are returned as modes. If every value occurs once, the result reports no repeated mode.",
exclusions:"This tool does not accept a variable-length dataset, calculate weighted mean, quartiles, variance or standard deviation, or infer whether the five values represent a sample or a full population.",
faqs:[
["How is the median found for five values?","Sort the five values from smallest to largest. The third value is the median because it sits in the middle."],
["Can a dataset have more than one mode?","Yes. If multiple values share the highest frequency, the calculator reports all of them."],
["What if none of the five values repeats?","The calculator reports no repeated mode when every value appears once."],
["Does this calculator accept a list of any length?","No. Its interface has five value inputs. It calculates the mean, median and mode for those five values only."]
]},
"basic-arithmetic":{
title:"Free Basic Arithmetic Calculator | FinPulse Hub",
description:"Add, subtract, multiply or divide two numbers and review the selected operation and entered values.",
intro:"Perform one arithmetic operation on two finite numbers. Choose addition, subtraction, multiplication or division and see the calculated result with both inputs.",
formula:"Addition: a + b. Subtraction: a − b. Multiplication: a × b. Division: a ÷ b, where b ≠ 0.",
example:"Example: with a = 12, b = 4 and addition selected, the result is 12 + 4 = 16.",
assumptions:"Both inputs must be finite numbers and the operation must be one of the four listed choices. Division by zero is rejected.",
exclusions:"This tool performs one operation on two values. It does not parse a multi-step expression, apply operator precedence or evaluate parentheses.",
faqs:[
["Which arithmetic operations are available?","Choose addition, subtraction, multiplication or division for the two entered numbers."],
["Can I divide by zero?","No. The calculator rejects a zero divisor because division by zero is undefined."],
["Can I enter negative numbers?","Yes. The inputs accept finite positive, negative and zero values."],
["Does it solve a full arithmetic expression?","No. It performs one selected operation on two numbers rather than parsing a longer expression."]
]},
"mixed-number":{
title:"Free Mixed Number Calculator: Convert to an Improper Fraction | FinPulse Hub",
description:"Convert a mixed number into an improper fraction and decimal, with whole-number and denominator validation.",
intro:"Convert a whole number combined with a proper fraction into an equivalent improper fraction. The calculator also displays the decimal value of that fraction.",
formula:"For a non-negative whole part: (w × d + n) ÷ d. For a negative whole part: (w × d − n) ÷ d, where 0 ≤ n < d and d > 0.",
example:"Example: 2 1/3 = (2 × 3 + 1) / 3 = 7/3, which is approximately 2.333333.",
assumptions:"The whole part and numerator must be safe integers. The numerator must be from zero up to, but not including, the denominator. The denominator must be a positive safe integer. A negative whole part is supported.",
exclusions:"The calculator does not accept an improper fractional part, a negative numerator or a zero/negative denominator. It does not convert a decimal into a mixed number.",
faqs:[
["What is a mixed number?","A mixed number combines a whole-number part with a proper fraction, such as 2 1/3."],
["How is the improper numerator calculated?","Multiply the whole-number part by the denominator and add the fractional numerator for a positive mixed number."],
["Can the whole-number part be negative?","Yes. The implementation applies the fractional part with the matching negative sign when the whole-number part is negative."],
["Can the numerator equal the denominator?","No. The fractional numerator must be non-negative and smaller than the positive denominator."]
]},
"proportion":{
title:"Free Proportion Calculator: Solve for x | FinPulse Hub",
description:"Solve the proportion a:b = c:x by cross multiplication and find the missing fourth value.",
intro:"Find the missing fourth value in a proportion written as a:b = c:x. The calculator uses cross multiplication after validating the entered terms.",
formula:"a / b = c / x. Cross multiplication gives a × x = b × c, so x = (b × c) ÷ a.",
example:"Example: 2:3 = 8:x gives x = (3 × 8) ÷ 2 = 12.",
assumptions:"A and B must be positive finite numbers. C must be a non-negative finite number. The calculated result must remain finite.",
exclusions:"A or B cannot be zero, and negative values are not accepted for these ratio terms. This tool solves only the form a:b = c:x.",
faqs:[
["What equation does the calculator solve?","It solves a:b = c:x, equivalent to a/b = c/x."],
["How is the missing value found?","Cross multiplication gives a × x = b × c, so divide b × c by a."],
["Can A or B be zero?","No. Both A and B must be greater than zero for the supported proportion form."],
["Can C be negative?","No. The third term must be zero or positive."]
]},
"percent-error":{
title:"Free Percent Error Calculator: Absolute Percentage Error | FinPulse Hub",
description:"Compare an observed value with an expected reference and calculate the absolute percent error.",
intro:"Measure how far an observed value differs from an expected reference value, expressed as a percentage of the expected value. The result is absolute, so it reports magnitude rather than direction.",
formula:"Absolute percent error = |observed − expected| ÷ |expected| × 100, where expected ≠ 0.",
example:"Example: an observed value of 48 and an expected value of 50 differ by 2. The absolute percent error is (2 ÷ 50) × 100 = 4%.",
assumptions:"Both values must be finite numbers and the expected value must not be zero. The denominator uses the absolute expected value.",
exclusions:"The result does not show whether the observed value is above or below the expected value. It is not the same as signed percentage change or percent difference between two equally weighted values.",
faqs:[
["Does percent error show whether a result is too high or too low?","No. This calculator reports absolute percent error, so the result shows the size of the difference without a positive or negative direction."],
["Which value is used as the percentage baseline?","The expected reference value is the baseline; its absolute value is used in the denominator."],
["Can the expected value be zero?","No. Percent error is undefined when the expected value is zero."],
["How is percent error different from percentage change?","Percent error compares an observed value with an expected reference. Percentage change compares a new value with an original starting value and can show direction."]
]},
"rounding":{
title:"Free Rounding Calculator: Decimal Places and Rounding Direction | FinPulse Hub",
description:"Round a number to a selected decimal precision using nearest, upward or downward rounding.",
intro:"Round a finite number to a chosen number of decimal places. Select nearest rounding, upward rounding (ceiling) or downward rounding (floor) to control how the value is adjusted.",
formula:"Scale by 10^p, apply the selected integer rounding operation, then divide by 10^p. Nearest uses Math.round; up uses Math.ceil; down uses Math.floor.",
example:"Example: 123.4567 rounded to 2 decimal places using nearest rounding is 123.46. At the same precision, downward rounding gives 123.45.",
assumptions:"The input must be finite. Decimal places must be a whole number from 0 through 12. The method must be nearest, up or down. Up and down mean toward positive and negative infinity, respectively.",
exclusions:"Binary floating-point representation can affect values close to a rounding boundary. The calculator does not provide arbitrary-precision decimal arithmetic or custom tie-breaking rules.",
faqs:[
["How many decimal places can I select?","The supported range is from 0 through 12 decimal places."],
["What does upward rounding mean?","It uses the ceiling operation on the scaled value, moving toward positive infinity. For negative values, this can move closer to zero."],
["What does downward rounding mean?","It uses the floor operation on the scaled value, moving toward negative infinity. For negative values, this can move farther from zero."],
["How does nearest rounding handle an exact half?","It follows JavaScript Math.round behavior, which rounds an exact half toward positive infinity. Floating-point representation can affect values near a tie."]
]},
"scientific-notation":{
title:"Free Scientific Notation Converter: Significant Figures | FinPulse Hub",
description:"Convert a finite number to normalized scientific notation with a selected number of significant figures.",
intro:"Express a finite number in scientific notation as a coefficient multiplied by a power of ten. Choose the significant-figure count to control the displayed coefficient precision.",
formula:"Scientific notation has the form m × 10^e, where 1 ≤ |m| < 10 for non-zero values. The converter formats the value using the selected significant figures.",
example:"Example: 1,250,000 expressed to 6 significant figures is 1.25000 × 10^6 (displayed as 1.25000e+6).",
assumptions:"The value must be finite and the significant-figure count must be a whole number from 1 through 15. Positive, negative and zero values are supported.",
exclusions:"The converter does not determine measurement uncertainty or decide how many significant figures are scientifically appropriate. Numeric display is limited by JavaScript number precision.",
faqs:[
["What is scientific notation?","It writes a number as a coefficient multiplied by a power of ten, making very large or very small values easier to read."],
["How many significant figures are supported?","Choose a whole-number count from 1 through 15."],
["Can negative numbers be converted?","Yes. The sign is retained in the scientific-notation result."],
["What happens when the input is zero?","Zero is supported and is formatted in exponential notation using the selected precision."]
]},
"exponent":{
title:"Free Exponent Calculator: Calculate Powers | FinPulse Hub",
description:"Raise a finite base to a selected exponent and check that the result is within the supported numeric range.",
intro:"Calculate a power by raising a base number to an exponent. The calculator supports finite numeric inputs and rejects results that cannot be represented as finite JavaScript numbers.",
formula:"Power = base^exponent.",
example:"Example: 2^10 = 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 = 1,024.",
assumptions:"The base and exponent must both be finite numbers. The calculated result must also be finite. Inputs that produce a non-finite result are rejected.",
exclusions:"The calculator does not provide symbolic algebra, arbitrary-precision exponentiation or complex-number powers. Negative bases with fractional exponents that produce a non-real JavaScript result are rejected.",
faqs:[
["What does an exponent represent?","For a positive whole-number exponent, it indicates how many times the base is used as a factor."],
["Can the exponent be negative or fractional?","Yes, finite negative and fractional exponents are accepted when the resulting JavaScript number is finite."],
["What happens if the result is too large?","The calculator rejects a result outside JavaScript's finite numeric range."],
["Can a negative base have a fractional exponent?","Only cases that produce a finite real JavaScript number are supported. Non-real results are rejected."]
]},
"cube-root":{
title:"Free Cube Root Calculator: Positive and Negative Values | FinPulse Hub",
description:"Find the real cube root of a positive, zero or negative number and review the result for real-number calculations.",
intro:"Calculate the real cube root of a finite number. Unlike an even root, a cube root is defined for negative real inputs as well as zero and positive values.",
formula:"y = ∛x. For negative x, y = −(|x|)^(1/3); for non-negative x, y = x^(1/3).",
example:"Example: ∛(−125) = −5 because (−5) × (−5) × (−5) = −125.",
assumptions:"The input must be a finite real number. The cube-root index is fixed at 3, so negative values are valid.",
exclusions:"This tool calculates only the real cube root. It does not list the other complex cube roots of a number.",
faqs:[
["Can the cube root of a negative number be real?","Yes. The cube root is an odd root, so a negative input has a negative real cube root."],
["What is the cube root of 125?","It is 5 because 5 × 5 × 5 equals 125."],
["What is the cube root of zero?","The cube root of zero is zero."],
["Does this calculator show complex cube roots?","No. It returns the real cube root only."]
]},
"nth-root":{
title:"Free Nth Root Calculator: Real Root Solver | FinPulse Hub",
description:"Calculate a real nth root using an integer root index from 1 to 99, with negative-value validation.",
intro:"Find a real root for a finite value using a selected positive integer index. Odd roots can accept negative inputs; even roots of negative values are rejected because they are not real.",
formula:"y^n = x. For x ≥ 0, y = x^(1/n). For x < 0 and odd n, y = −(|x|)^(1/n).",
example:"Example: the fourth root of 256 is 4 because 4^4 = 256.",
assumptions:"The value must be finite. The root index must be a whole number from 1 through 99. Negative values are supported only when the index is odd.",
exclusions:"The calculator returns a real root only. It does not calculate complex roots for negative inputs with even indices or list all roots of unity.",
faqs:[
["Which root indices are supported?","The index must be a whole number from 1 through 99."],
["Can I find an odd root of a negative number?","Yes. For example, the cube root of −125 is −5."],
["Why is an even root of a negative number rejected?","An even power of a real number cannot be negative, so the calculator does not return a real even root for a negative input."],
["What does an index of 1 do?","The first root returns the original value unchanged."]
]},
"gcd":{
title:"Free GCD Calculator: Greatest Common Divisor | FinPulse Hub",
description:"Find the greatest common divisor of two safe integers using the Euclidean algorithm.",
intro:"Calculate the greatest common divisor (GCD) of two whole-number inputs. The calculator applies the Euclidean algorithm and uses the absolute values of negative inputs.",
formula:"gcd(a, b) = gcd(b, a mod b), repeated until the remainder is zero. The returned value is non-negative.",
example:"Example: gcd(48, 18) = gcd(18, 12) = gcd(12, 6) = 6.",
assumptions:"Both inputs must be safe integers. Negative values are converted to their absolute values before the Euclidean algorithm is applied. The implementation returns 0 for gcd(0, 0).",
exclusions:"Inputs outside JavaScript's safe-integer range are rejected. This tool calculates GCD only; it does not calculate the least common multiple or factorize the inputs.",
faqs:[
["What does GCD mean?","The greatest common divisor is the largest non-negative integer that divides both inputs without a remainder."],
["Can I enter negative integers?","Yes. The calculator uses the absolute values, so the sign does not change the GCD."],
["What is the GCD of 48 and 18?","It is 6, the largest positive integer that divides both 48 and 18."],
["What happens if both inputs are zero?","The current implementation returns 0 for gcd(0, 0), a special case that is not a positive divisor."]
]}
,"lcm":{
title:"Free LCM Calculator: Least Common Multiple of Two Integers | FinPulse Hub",
description:"Find the least common multiple of two safe integers, including negative inputs and zero. See how the LCM relates to the greatest common divisor.",
intro:"Find the least common multiple (LCM) of two integers: the smallest non-negative integer that is divisible by both. The calculator accepts negative safe integers and returns zero when either input is zero.",
formula:"For non-zero integers, lcm(a, b) = |a × b| ÷ gcd(a, b). If either input is zero, lcm(a, b) = 0.",
example:"Example: gcd(12, 18) = 6, so lcm(12, 18) = |12 × 18| ÷ 6 = 36. Both 12 and 18 divide 36 exactly.",
assumptions:"Both inputs must be safe integers. The result is non-negative; if either input is zero, the result is zero.",
exclusions:"Decimal inputs and results outside JavaScript's safe-integer range are rejected. This calculator does not list prime factors or calculate a schedule of repeating events.",
faqs:[
["What is the least common multiple?","The LCM is the smallest non-negative integer that is a multiple of each input integer."],
["How is LCM related to GCD?","For two non-zero integers, their LCM is the absolute product of the inputs divided by their greatest common divisor."],
["What is the LCM of 12 and 18?","It is 36: both 12 and 18 divide 36 without a remainder."],
["What happens if one input is zero?","The calculator returns zero when either input is zero, matching the implementation's LCM convention."]
]},
"prime-checker":{
title:"Free Prime Number Checker: Test Integer Primality | FinPulse Hub",
description:"Check whether an integer is prime using trial division. Review the definition, the treatment of values below two and the supported input limit.",
intro:"Check whether a whole number is prime. A prime integer is greater than 1 and has exactly two positive divisors: 1 and itself.",
formula:"An integer n is prime when n > 1 and no integer divisor d from 2 through √n divides n evenly. The implementation checks 2, then odd divisors up to the square root.",
example:"Example: 97 is prime because no integer from 2 through √97 divides it evenly. The value 1 is not prime because it has only one positive divisor.",
assumptions:"The input must be a safe integer no greater than 1,000,000,000,000. Integers below 2 are classified as not prime.",
exclusions:"This is a primality check, not a prime-factorization or prime-list generator. Values above the supported limit are rejected.",
faqs:[
["Is 1 a prime number?","No. A prime number must be greater than 1 and have exactly two positive divisors."],
["Are negative integers prime?","No. Integers below 2, including negative values and zero, are classified as not prime."],
["How does the checker test a number?","It handles 2 separately, rejects other even numbers, then tests odd divisors up to the square root of the input."],
["What is the largest supported input?","The implementation supports safe integer inputs up to 1,000,000,000,000 and rejects larger values."]
]},
"prime-factorization":{
title:"Free Prime Factorization Calculator: Prime Factors & Powers | FinPulse Hub",
description:"Break an integer into prime factors and their exponents. Check the supported range and see how the factors multiply back to the input.",
intro:"Express an integer as a product of prime numbers. The calculator groups repeated prime factors as powers, making the factorization easier to read.",
formula:"For an integer n ≥ 2, prime factorization writes n = p₁^e₁ × p₂^e₂ × …, where each p is prime and each exponent counts how many times that prime divides n.",
example:"Example: 360 = 2 × 2 × 2 × 3 × 3 × 5 = 2³ × 3² × 5. Multiplying the prime powers gives the original integer, 360.",
assumptions:"The input must be a safe integer from 2 through 1,000,000,000,000. The algorithm tests candidate divisors and records each prime's exponent.",
exclusions:"Inputs below 2 or above the supported limit are rejected. The calculator does not factor arbitrary-precision integers or provide a proof certificate for very large primes.",
faqs:[
["What is prime factorization?","Prime factorization expresses an integer greater than 1 as a product of prime numbers, including repeated factors."],
["What is the prime factorization of 360?","It is 2³ × 3² × 5, which multiplies to 360."],
["Why are some factors written with exponents?","An exponent records how many times a prime factor occurs. For example, 2³ means 2 × 2 × 2."],
["What input range is supported?","The calculator accepts safe integers from 2 through 1,000,000,000,000. Values outside that range are rejected."]
]},
"modulo":{
title:"Free Modulo / Remainder Calculator: Positive Remainder for Any Sign | FinPulse Hub",
description:"Calculate the modulo remainder for finite dividends and non-zero divisors. See how negative inputs are normalized to a non-negative remainder.",
intro:"Calculate the modulo result after division. Unlike a signed remainder in some programming languages, this calculator normalizes the result to a non-negative value using the divisor's absolute value.",
formula:"r = ((a mod |b|) + |b|) mod |b|, where a is the dividend and b is a non-zero divisor. The result is in the range 0 ≤ r < |b|.",
example:"Example: 29 modulo 6 is 5. For a negative dividend, −29 modulo 6 is 1 because −29 = (−5 × 6) + 1.",
assumptions:"The dividend and divisor must be finite numbers, and the divisor cannot be zero. The returned remainder is normalized to a non-negative value.",
exclusions:"This calculator does not perform integer division or return a quotient. Floating-point inputs follow JavaScript number precision and are not exact decimal arithmetic.",
faqs:[
["What does modulo calculate?","Modulo returns the remainder associated with division, normalized here to a value from zero up to but not including the absolute divisor."],
["Can the dividend be negative?","Yes. For example, −29 modulo 6 returns 1 under this calculator's non-negative remainder convention."],
["Can the divisor be negative?","Yes. The implementation uses the divisor's absolute value when normalizing the remainder."],
["What happens if the divisor is zero?","The calculation is rejected because modulo by zero is undefined."]
]},
"pythagorean":{
title:"Free Pythagorean Theorem Calculator: Find the Hypotenuse | FinPulse Hub",
description:"Find the hypotenuse of a right triangle from its two perpendicular sides. Review the Pythagorean formula and non-negative side-length limits.",
intro:"Calculate the hypotenuse of a right triangle when the lengths of its two perpendicular sides are known. The result is the straight-line side opposite the right angle.",
formula:"c = √(a² + b²), where a and b are the perpendicular side lengths and c is the hypotenuse.",
example:"Example: if the perpendicular sides are 3 and 4 units, c = √(3² + 4²) = √25 = 5 units.",
assumptions:"Both side lengths must be finite and non-negative, and at least one must be greater than zero. The inputs must describe perpendicular sides of a right triangle.",
exclusions:"The calculator does not solve for an unknown leg, test whether three supplied lengths form a right triangle, or account for measurement uncertainty.",
faqs:[
["What is the Pythagorean theorem formula?","For a right triangle, the square of the hypotenuse equals the sum of the squares of the two perpendicular sides: c² = a² + b²."],
["Which sides should I enter?","Enter the two sides that meet at the right angle. The calculator returns the hypotenuse opposite that angle."],
["Can a side length be zero?","Inputs cannot be negative, and the two entered sides cannot both be zero. At least one side must be positive."],
["Does this work for any triangle?","No. The formula applies to right triangles, where the two entered side lengths are perpendicular."]
]},
"circle":{
title:"Free Circle Calculator: Area, Circumference & Diameter | FinPulse Hub",
description:"Calculate a circle's area, circumference and diameter from its radius. Review the three formulas and the supported non-negative radius input.",
intro:"Calculate three common measurements of a circle from its radius: diameter across the centre, circumference around the edge, and area enclosed by the circle.",
formula:"Diameter = 2r; circumference = 2πr; area = πr², where r is the circle's radius and π is approximately 3.14159.",
example:"Example: with a radius of 5 units, the diameter is 10 units, circumference is about 31.416 units, and area is about 78.540 square units.",
assumptions:"The radius must be finite and non-negative. The circle is treated as a perfect Euclidean circle; displayed results use JavaScript floating-point arithmetic.",
exclusions:"The calculator does not model measurement tolerance, sectors, arcs, rings, or three-dimensional spheres. Extremely large values that produce non-finite measurements are rejected.",
faqs:[
["How do I calculate the area of a circle?","Multiply π by the radius squared: A = πr²."],
["How do I calculate circumference?","Multiply the radius by 2π. Circumference is the distance around the circle."],
["What is the difference between radius and diameter?","The radius runs from the centre to the edge. The diameter crosses the circle through its centre and equals twice the radius."],
["Can I enter a zero radius?","Yes. A zero radius produces zero diameter, circumference and area. Negative or non-finite radii are rejected."]
]},
"triangle-area":{
title:"Free Triangle Area Calculator: Base & Perpendicular Height | FinPulse Hub",
description:"Calculate triangle area from a base and its perpendicular height. Check the area formula and why the height must meet the base at a right angle.",
intro:"Find the area of a triangle when its base and perpendicular height are known. The height is the shortest perpendicular distance from the selected base to the opposite vertex or its extension.",
formula:"Area = (base × perpendicular height) ÷ 2.",
example:"Example: a triangle with a base of 10 units and a perpendicular height of 6 units has area = (10 × 6) ÷ 2 = 30 square units.",
assumptions:"The base and perpendicular height must be finite and non-negative. Both measurements must use the same linear unit; the resulting area is in that unit squared.",
exclusions:"This version does not calculate area from three side lengths or two sides and an included angle. It does not infer a perpendicular height from a diagram.",
faqs:[
["What is the formula for triangle area?","Multiply the base by its perpendicular height, then divide by two."],
["Does the height have to be perpendicular?","Yes. Use the distance at a right angle to the selected base, not the length of a sloping side."],
["Which units should I use?","Use the same linear unit for the base and height. The area is expressed in the corresponding square unit."],
["Can I enter a zero base or height?","Yes. The formula returns zero area if either input is zero. Negative or non-finite measurements are rejected."]
]},
"linear-equation":{
title:"Free Linear Equation Solver: Solve ax + b = 0 | FinPulse Hub",
description:"Solve a one-variable linear equation in the form ax + b = 0. Review the solution and how zero coefficients affect whether a unique answer exists.",
intro:"Solve a linear equation in one variable when it is written as ax + b = 0. The calculator finds x when the coefficient of x is non-zero.",
formula:"ax + b = 0, therefore x = −b ÷ a when a ≠ 0.",
example:"Example: for 2x − 8 = 0, x = −(−8) ÷ 2 = 4. Substituting 4 gives 2 × 4 − 8 = 0.",
assumptions:"Both coefficients must be finite numbers. A unique solution is returned only when the coefficient a is non-zero and the computed solution is finite.",
exclusions:"This tool solves only one linear equation in one variable. It does not solve inequalities, systems of equations, or symbolic expressions.",
faqs:[
["How do I solve ax + b = 0?","Move b to the other side and divide by a: x = −b/a, provided a is not zero."],
["What if the coefficient a is zero?","If a is zero and b is non-zero, there is no solution. If both are zero, every value satisfies the equation, so there is no unique solution."],
["Can coefficients be negative or decimal values?","Yes. The engine accepts finite numeric coefficients, including negative and decimal values."],
["How can I check the answer?","Substitute the returned value for x in the original equation. The left-hand side should evaluate to zero, subject to floating-point precision."]
]},
"simultaneous-equations":{
title:"Free Simultaneous Equations Solver: Two Linear Equations | FinPulse Hub",
description:"Solve two linear equations with two unknowns using determinants. Review the coefficient matrix, unique-solution condition and worked example.",
intro:"Find x and y for a pair of simultaneous linear equations in two variables. The calculator uses the determinant of the coefficient matrix and returns a solution only when it is non-zero.",
formula:"For ax + by = c and dx + ey = g, determinant Δ = ae − bd. When Δ ≠ 0: x = (ce − bg)/Δ and y = (ag − cd)/Δ.",
example:"Example: solve 2x + y = 5 and x − y = 1. The determinant is −3, giving x = 2 and y = 1; both values satisfy the two equations.",
assumptions:"All six coefficients and right-hand-side values must be finite. A unique finite solution exists only when the coefficient determinant is non-zero.",
exclusions:"The calculator does not classify dependent systems as having infinitely many solutions or inconsistent systems as having no solution; both are rejected when the determinant is zero.",
faqs:[
["What are simultaneous equations?","They are equations that share unknown variables and must be satisfied by the same values. This tool solves two linear equations in x and y."],
["How does the calculator solve the pair?","It uses the two-by-two determinant formulas to calculate x and y when the coefficient determinant is non-zero."],
["What happens when the determinant is zero?","The system has no unique solution. It may be inconsistent or dependent, and this implementation rejects that case rather than classifying it further."],
["Can I use negative coefficients?","Yes. The inputs may be any finite numbers, including negative coefficients and right-hand-side values."]
]},
"polynomial-calculator":{
title:"Free Polynomial Calculator: Evaluate a Cubic & Derivative | FinPulse Hub",
description:"Evaluate a polynomial up to degree three and calculate its first derivative at x. See the coefficient form, worked example and scope limits.",
intro:"Evaluate a polynomial of degree three or lower at a chosen x value, and calculate its first derivative at the same point. The tool reports a value, not polynomial roots.",
formula:"P(x) = ax³ + bx² + cx + d. Its first derivative is P′(x) = 3ax² + 2bx + c.",
example:"Example: for P(x) = x³ − 2x² + 3x + 4 at x = 2, P(2) = 10 and P′(2) = 7.",
assumptions:"The four coefficients and evaluation point must be finite numbers. At least one polynomial coefficient must be non-zero, and both the polynomial value and derivative must remain finite.",
exclusions:"This calculator evaluates the polynomial and its first derivative only. It does not find roots, factor expressions, integrate, or handle symbolic variables.",
faqs:[
["What degree of polynomial is supported?","The calculator supports a polynomial up to degree three: ax³ + bx² + cx + d. Setting the leading coefficients to zero gives a lower-degree polynomial."],
["Does it calculate polynomial roots?","No. It evaluates the polynomial and its first derivative at the entered x value; it does not solve for roots."],
["How is the derivative calculated?","For ax³ + bx² + cx + d, the first derivative is 3ax² + 2bx + c."],
["Can coefficients be negative or zero?","Yes. Individual coefficients may be negative or zero, but they cannot all be zero because the implementation requires a non-zero polynomial."]
]}

,
"logarithm":{
title:"Free Logarithm Calculator: Calculate Any Valid Base | FinPulse Hub",
description:"Calculate a real logarithm for a positive value and positive base other than one. Review the change-of-base formula and domain limits.",
intro:"Calculate the logarithm of a positive value using a selected positive base. The result answers the question: to what power must the base be raised to produce the entered value?",
formula:"log_b(x) = ln(x) ÷ ln(b), where x > 0, b > 0 and b ≠ 1.",
example:"Example: log₂(8) = 3 because 2³ = 8. Likewise, log₁₀(100) = 2 because 10² = 100.",
assumptions:"The value and base must be finite and positive, and the base cannot equal 1. Results are real logarithms calculated with JavaScript floating-point arithmetic.",
exclusions:"Zero and negative values or bases are rejected. This tool does not calculate complex logarithms, solve logarithmic equations or simplify symbolic expressions.",
faqs:[
["What does a logarithm tell me?","A logarithm gives the exponent needed to raise a base to a chosen positive value. For example, log₂(8) is 3 because 2³ = 8."],
["Which bases are allowed?","Any positive finite base is allowed except 1. The value must also be positive."],
["How is a logarithm calculated for a different base?","The calculator uses the change-of-base identity: log_b(x) = ln(x) divided by ln(b)."],
["Can I calculate the logarithm of zero or a negative number?","No. This calculator returns real logarithms and requires a positive value and a positive base other than 1."]
]},
"matrix-operations":{
title:"Free Matrix Operations Calculator: Add, Subtract & Multiply 2×2 Matrices | FinPulse Hub",
description:"Add, subtract or multiply two 2×2 matrices. Enter all eight elements and review the resulting matrix and multiplication order.",
intro:"Perform addition, subtraction or matrix multiplication on two 2×2 matrices. Enter each element of matrices A and B, then choose the operation.",
formula:"Addition/subtraction are performed element by element. For multiplication, (AB)ᵢⱼ = Σₖ AᵢₖBₖⱼ; the displayed result is A × B.",
example:"Example: [[1, 2], [3, 4]] × [[5, 6], [7, 8]] = [[19, 22], [43, 50]].",
assumptions:"All eight matrix entries must be finite numbers. Both matrices are exactly 2×2, and multiplication is performed in the order A × B.",
exclusions:"This tool does not support matrices larger than 2×2, scalar multiplication, transpose, determinant or inverse operations. Results outside the finite numeric range are rejected.",
faqs:[
["Which matrix sizes are supported?","Both inputs must be 2×2 matrices, with four finite numeric entries in each matrix."],
["How does matrix addition work?","Each entry in the result is the sum of the entries in the same position in matrices A and B."],
["Does matrix multiplication order matter?","Yes. The calculator multiplies A by B in that order. In general, A × B may differ from B × A."],
["Can matrix entries be negative or decimal values?","Yes. Each entry may be any finite number, including negative and decimal values."]
]},
"matrix-determinant":{
title:"Free Matrix Determinant Calculator: 2×2 Matrix Determinant | FinPulse Hub",
description:"Calculate the determinant of a 2×2 matrix using ad − bc. Check whether the matrix is singular and whether an inverse can exist.",
intro:"Calculate the determinant of a 2×2 matrix. The determinant is a single number that helps identify whether the matrix is singular.",
formula:"For A = [[a, b], [c, d]], det(A) = ad − bc.",
example:"Example: for [[1, 2], [3, 4]], det(A) = (1 × 4) − (2 × 3) = −2.",
assumptions:"All four matrix entries must be finite numbers. The determinant is calculated using standard JavaScript numeric arithmetic.",
exclusions:"This calculator handles 2×2 matrices only. It does not calculate determinants of larger matrices or perform symbolic algebra.",
faqs:[
["What is a matrix determinant?","The determinant is a scalar value associated with a square matrix. For a 2×2 matrix, it is the product of the main diagonal minus the product of the other diagonal."],
["What is the formula for a 2×2 determinant?","For [[a, b], [c, d]], the determinant is ad − bc."],
["What does a zero determinant mean?","A zero determinant means the matrix is singular and has no inverse."],
["Can the determinant be negative?","Yes. A determinant can be positive, negative or zero depending on the matrix entries."]
]},
"matrix-inverse":{
title:"Free Matrix Inverse Calculator: Find the Inverse of a 2×2 Matrix | FinPulse Hub",
description:"Find the inverse of a non-singular 2×2 matrix. Review its determinant, inverse formula and why a zero determinant prevents inversion.",
intro:"Find the inverse of a 2×2 matrix when its determinant is non-zero. The inverse matrix multiplied by the original matrix gives the identity matrix, subject to numeric precision.",
formula:"For A = [[a, b], [c, d]], A⁻¹ = (1 ÷ (ad − bc)) × [[d, −b], [−c, a]], provided ad − bc ≠ 0.",
example:"Example: the inverse of [[4, 7], [2, 6]] is [[0.6, −0.7], [−0.2, 0.4]], because its determinant is 10.",
assumptions:"All four entries must be finite, and the determinant must be non-zero. Each inverse entry must remain finite.",
exclusions:"Only 2×2 matrices are supported. Singular matrices, larger matrices and symbolic inverse calculations are not supported.",
faqs:[
["When does a 2×2 matrix have an inverse?","It has an inverse when its determinant ad − bc is not zero."],
["Why can a matrix be singular?","A matrix is singular when its determinant is zero. In that case, no inverse matrix exists."],
["What is the inverse formula?","Swap the diagonal entries, negate the off-diagonal entries, then divide every entry by the determinant."],
["How can I check the inverse?","Multiply the original matrix by the calculated inverse. The product should be the 2×2 identity matrix, allowing for floating-point rounding."]
]},
"complex-number":{
title:"Free Complex Number Calculator: Add, Subtract, Multiply & Divide | FinPulse Hub",
description:"Perform addition, subtraction, multiplication or division on two complex numbers. Review real and imaginary parts of the result.",
intro:"Calculate with two complex numbers in the form a + bi. Enter each number's real and imaginary parts, then choose an arithmetic operation.",
formula:"For z₁ = a + bi and z₂ = c + di: addition and subtraction combine corresponding parts; multiplication uses (ac − bd) + (ad + bc)i.",
example:"Example: (3 + 2i) × (1 − 4i) = 11 − 10i.",
assumptions:"All four real and imaginary components must be finite numbers. Division is allowed only when the second complex number is not zero.",
exclusions:"This tool does not calculate complex roots, powers, logarithms, polar form or symbolic expressions. Results outside the finite numeric range are rejected.",
faqs:[
["What is a complex number?","A complex number has a real part and an imaginary part and is written a + bi, where i² = −1."],
["How do I multiply two complex numbers?","Multiply the terms and use i² = −1. The result is (ac − bd) + (ad + bc)i."],
["Can I divide by zero?","No. Division by the complex number 0 + 0i is rejected."],
["Can the real or imaginary part be negative?","Yes. Each component may be any finite positive, negative or zero value."]
]},
"sequence-calculator":{
title:"Free Arithmetic & Geometric Sequence Calculator: Find the nth Term | FinPulse Hub",
description:"Find a selected term in an arithmetic or geometric sequence. Enter the first term, common difference or ratio, and term number.",
intro:"Find the nth term of an arithmetic sequence with a constant difference or a geometric sequence with a constant ratio. Select the sequence type and enter its first term and step value.",
formula:"Arithmetic: aₙ = a₁ + (n − 1)d. Geometric: aₙ = a₁ × rⁿ⁻¹, where n is the term number.",
example:"Example: an arithmetic sequence starting at 3 with common difference 2 has 21 as its 10th term. A geometric sequence starting at 2 with ratio 3 has 54 as its 4th term.",
assumptions:"The first term and difference/ratio must be finite. The term number must be a whole number from 1 through 100,000, and the calculated term must remain finite.",
exclusions:"The calculator finds one selected term, not a closed-form sum or a proof of a pattern from arbitrary data. Results exceeding the numeric range are rejected.",
faqs:[
["What is an arithmetic sequence?","An arithmetic sequence changes by the same common difference between consecutive terms."],
["What is a geometric sequence?","A geometric sequence multiplies each term by the same common ratio to produce the next term."],
["How do I find the nth arithmetic term?","Add (n − 1) times the common difference to the first term: aₙ = a₁ + (n − 1)d."],
["What term numbers are supported?","Enter a whole-number term index from 1 through 100,000. The result must also fit within the finite numeric range."]
]},
"series-sum":{
title:"Free Series Sum Calculator: Arithmetic & Geometric Series | FinPulse Hub",
description:"Sum a finite arithmetic or geometric series. Enter the first term, common difference or ratio, and number of terms.",
intro:"Calculate the sum of the first n terms in a finite arithmetic or geometric series. Choose the series type and enter its first term, common difference or ratio, and term count.",
formula:"Arithmetic: Sₙ = n[2a₁ + (n − 1)d] ÷ 2. Geometric: Sₙ = a₁(1 − rⁿ) ÷ (1 − r) when r ≠ 1; if r = 1, Sₙ = na₁.",
example:"Example: the first four terms of the arithmetic series 2, 5, 8, 11 sum to 26. The first four terms of 2, 4, 8, 16 sum to 30.",
assumptions:"The first term and difference/ratio must be finite. The term count must be a whole number from 1 through 100,000, and both the sum and last term must remain finite.",
exclusions:"This calculator sums a finite selected number of terms. It does not test infinite-series convergence or calculate symbolic series.",
faqs:[
["What is an arithmetic series?","It is the sum of terms from an arithmetic sequence, where consecutive terms differ by a constant amount."],
["What is a geometric series?","It is the sum of terms from a geometric sequence, where each term is the previous term multiplied by a constant ratio."],
["What happens when the geometric ratio is 1?","Every term equals the first term, so the sum is the first term multiplied by the number of terms."],
["How many terms can I sum?","The calculator accepts a whole-number count from 1 through 100,000, provided the resulting sum and last term remain finite."]
]},
"permutation":{
title:"Free Permutation Calculator: Ordered Arrangements of n and r | FinPulse Hub",
description:"Calculate the number of ordered arrangements when selecting r objects from n. Enter whole numbers and review the permutation formula.",
intro:"Count ordered arrangements of r selected objects from n distinct objects. A permutation treats different orders as different outcomes.",
formula:"P(n, r) = n! ÷ (n − r)!, where 0 ≤ r ≤ n.",
example:"Example: selecting and arranging 2 objects from 5 gives P(5, 2) = 5 × 4 = 20 arrangements.",
assumptions:"Both inputs must be safe whole numbers with 0 ≤ r ≤ n ≤ 170. The calculation counts arrangements without replacement.",
exclusions:"This tool does not model repeated selections, probability weighting or arrangements with indistinguishable objects. Values outside the supported range are rejected.",
faqs:[
["What is a permutation?","A permutation is an arrangement in which order matters. Changing the order creates a different arrangement."],
["What is the permutation formula?","P(n, r) = n! divided by (n − r)!, for whole numbers where 0 ≤ r ≤ n."],
["How many permutations are there when choosing 2 from 5?","There are 20 ordered arrangements: five choices for the first position and four for the second."],
["What input range is supported?","Both inputs must be safe whole numbers, r cannot exceed n, and n cannot exceed 170."]
]},
"combination":{
title:"Free Combination Calculator: Unordered Selections of n and r | FinPulse Hub",
description:"Calculate the number of unordered selections when choosing r objects from n. Enter whole numbers and review the combination formula.",
intro:"Count ways to select r objects from n distinct objects when order does not matter. Each group is counted once regardless of the order in which its members are chosen.",
formula:"C(n, r) = n! ÷ [r!(n − r)!], where 0 ≤ r ≤ n.",
example:"Example: choosing 2 objects from 5 gives C(5, 2) = 10 unique groups.",
assumptions:"Both inputs must be safe whole numbers with 0 ≤ r ≤ n ≤ 170. The calculation counts selections without replacement and ignores order.",
exclusions:"This tool does not count ordered arrangements, repeated selections or weighted outcomes. Values outside the supported range are rejected.",
faqs:[
["What is a combination?","A combination is a selection where order does not matter. The same group is counted once even if its members are listed in a different order."],
["What is the combination formula?","C(n, r) = n! divided by r! times (n − r)!, for whole numbers where 0 ≤ r ≤ n."],
["How many combinations are there when choosing 2 from 5?","There are 10 unique groups of two objects selected from five."],
["How is a combination different from a permutation?","A permutation counts different orders separately; a combination counts each selected group once, regardless of order."]
]},
"probability":{
title:"Free Probability Calculator: AND, OR & Neither for Independent Events | FinPulse Hub",
description:"Calculate AND, inclusive OR or neither probabilities for two independent events. Enter each probability from zero to one.",
intro:"Combine the probabilities of two independent events using AND, inclusive OR or neither mode. Enter each event probability as a decimal between 0 and 1.",
formula:"For independent events A and B: P(A and B) = P(A)P(B); P(A or B) = P(A) + P(B) − P(A)P(B); P(neither) = [1 − P(A)][1 − P(B)].",
example:"Example: if P(A) = 0.4 and P(B) = 0.3, P(A and B) = 0.12 and P(A or B) = 0.58.",
assumptions:"Both inputs must be probabilities from 0 through 1. The AND, inclusive OR and neither formulas assume the two events are independent.",
exclusions:"This tool does not infer probabilities from data, model dependent events or calculate conditional probability. Entered probabilities are treated as exact inputs for the calculation.",
faqs:[
["What does AND probability mean?","For independent events, AND is the probability that both occur: multiply P(A) by P(B)."],
["Does OR mean one event only?","No. This calculator uses inclusive OR, meaning A, B or both occur. It subtracts the overlap P(A)P(B)."],
["What does neither probability mean?","It is the probability that neither event occurs: multiply [1 − P(A)] by [1 − P(B)] for independent events."],
["Do the events have to be independent?","Yes. The formulas used here assume independence. They are not valid for arbitrary dependent events."]
]}
,

  "variance-standard-deviation": {
    "title": "Free Variance & Standard Deviation Calculator: Sample and Population | FinPulse Hub",
    "description": "Calculate population or sample variance and standard deviation. Compare the n and n−1 formulas and review the mean and data spread.",
    "intro": "Measure how values are spread around their arithmetic mean. Choose population mode when the entered values are the full group of interest, or sample mode when they represent a sample from a larger population.",
    "formula": "Population variance = Σ(x − μ)² / n. Sample variance = Σ(x − x̄)² / (n − 1). Standard deviation is the square root of the selected variance.",
    "example": "Example: for 1, 2, 3, 4 and 5, the population variance is 2 and population standard deviation is √2 (about 1.414). In sample mode, the variance is 2.5 and standard deviation is √2.5 (about 1.581).",
    "assumptions": "All entered observations are finite numbers. Population mode divides squared deviations by n; sample mode uses n−1 and requires at least two observations. The tool accepts up to 10,000 values.",
    "exclusions": "This calculator does not decide whether a dataset is a population or sample, assess sampling bias, or infer a study design. Select the data type that matches your analysis.",
    "faqs": [
      [
        "What is the difference between population and sample variance?",
        "Population variance divides the sum of squared deviations by n. Sample variance divides by n−1 to account for estimating the population mean from a sample."
      ],
      [
        "How is standard deviation calculated?",
        "Standard deviation is the square root of variance, so it is expressed in the same units as the original observations."
      ],
      [
        "When should I use sample variance?",
        "Use sample mode when your observations are a sample intended to estimate variability in a larger population. It requires at least two values."
      ],
      [
        "Can I enter only one value?",
        "Population variance can be calculated for one value and is zero. Sample variance requires at least two observations."
      ]
    ]
  },
  "z-score": {
    "title": "Free Z-Score Calculator: Standardize a Value | FinPulse Hub",
    "description": "Calculate a z-score from an observed value, mean and positive standard deviation. See how far the value is from the mean.",
    "intro": "Convert an observation into a z-score to describe its distance from the mean in standard-deviation units. A positive score is above the mean, a negative score is below it, and zero is exactly at the mean.",
    "formula": "z = (x − μ) / σ, where x is the observed value, μ is the mean and σ is the positive standard deviation.",
    "example": "Example: with an observed value of 85, a mean of 70 and standard deviation of 10, z = (85 − 70) / 10 = 1.5. The observation is 1.5 standard deviations above the mean.",
    "assumptions": "The observed value and mean must be finite, and standard deviation must be greater than zero. The result is a standardized distance, not a probability by itself.",
    "exclusions": "A z-score alone does not establish a percentile or probability without a distribution model. This tool does not test normality or estimate the mean and standard deviation from raw data.",
    "faqs": [
      [
        "What does a z-score of 1.5 mean?",
        "It means the observed value is 1.5 standard deviations above the supplied mean."
      ],
      [
        "Can a z-score be negative?",
        "Yes. A negative z-score means the observed value is below the mean."
      ],
      [
        "Why must standard deviation be positive?",
        "The formula divides by standard deviation. A zero value would make the z-score undefined."
      ],
      [
        "Does a z-score give a probability?",
        "No. It gives a standardized distance. Converting it to a probability requires an appropriate distribution assumption, such as a standard normal model."
      ]
    ]
  },
  "correlation": {
    "title": "Free Pearson Correlation Calculator: Measure Linear Association | FinPulse Hub",
    "description": "Calculate Pearson's r for paired X and Y observations. Review the direction and strength of a linear relationship without implying causation.",
    "intro": "Measure the direction and strength of a linear association between paired X and Y values using Pearson's correlation coefficient. Enter corresponding observations in matched pairs; the coefficient ranges from −1 to +1.",
    "formula": "Pearson r = Σ[(x − x̄)(y − ȳ)] / √(Σ(x − x̄)² × Σ(y − ȳ)²).",
    "example": "Example: X values 1, 2, 3, 4, 5 paired with Y values 2, 4, 6, 8, 10 have Pearson correlation r = 1, a perfect positive linear association.",
    "assumptions": "At least two matched pairs of finite X and Y values are required, up to 10,000 pairs. Both variables must vary; correlation is undefined if either variable is constant.",
    "exclusions": "Correlation measures linear association, not causation. It does not establish that one variable causes another, identify confounding variables, or describe every possible nonlinear relationship.",
    "faqs": [
      [
        "What does Pearson r = 1 mean?",
        "It indicates a perfect positive linear relationship in the entered pairs."
      ],
      [
        "What does a negative correlation mean?",
        "A negative coefficient indicates that larger values of one variable tend to occur with smaller values of the other in a linear pattern."
      ],
      [
        "Does correlation prove causation?",
        "No. Correlation alone cannot establish cause and effect or rule out confounding factors."
      ],
      [
        "Why can the calculator reject my data?",
        "The inputs must contain matched finite pairs, and neither variable can be constant because Pearson correlation would be undefined."
      ]
    ]
  },
  "linear-regression": {
    "title": "Free Linear Regression Calculator: Least-Squares Line & R² | FinPulse Hub",
    "description": "Fit a simple least-squares regression line to paired X and Y values. Calculate slope, intercept and R-squared for a linear model.",
    "intro": "Fit a simple straight-line model to paired observations using ordinary least squares. The calculator reports the slope, intercept and R-squared so you can inspect the fitted relationship.",
    "formula": "ŷ = b₀ + b₁x. The slope b₁ = Σ[(x − x̄)(y − ȳ)] / Σ(x − x̄)²; the intercept b₀ = ȳ − b₁x̄.",
    "example": "Example: paired values X = 1, 2, 3, 4, 5 and Y = 3, 5, 7, 9, 11 produce the fitted line ŷ = 2x + 1 with R² = 1.",
    "assumptions": "At least two matched finite X/Y pairs are required, up to 10,000. X values must vary so a finite slope can be calculated. The fitted model is a simple linear least-squares regression.",
    "exclusions": "A fitted line does not prove causation or guarantee accurate predictions outside the observed range. This calculator does not diagnose residual assumptions, influential points or model suitability.",
    "faqs": [
      [
        "What does the slope mean?",
        "The slope estimates the change in the fitted Y value for a one-unit increase in X."
      ],
      [
        "What does the intercept mean?",
        "The intercept is the fitted Y value when X equals zero, which may or may not be meaningful for the data context."
      ],
      [
        "What does R-squared show?",
        "R-squared summarizes the proportion of variation in Y explained by the fitted linear model for the entered observations."
      ],
      [
        "Can all X values be the same?",
        "No. If X has no variation, the slope denominator is zero and the fitted line is undefined."
      ]
    ]
  },
  "confidence-interval": {
    "title": "Free Confidence Interval Calculator: Z-Based Mean Interval | FinPulse Hub",
    "description": "Estimate a two-sided z confidence interval for a sample mean using standard deviation, sample size and a 90%, 95% or 99% level.",
    "intro": "Estimate a two-sided confidence interval around a sample mean using a z critical value. Enter the mean, positive standard deviation, sample size and one of the supported confidence levels.",
    "formula": "Confidence interval = x̄ ± z* × s / √n, where z* is the selected standard-normal critical value.",
    "example": "Example: for mean 50, standard deviation 8 and sample size 64, the standard error is 1. At 95% confidence, the margin is about 1.96 and the interval is approximately 48.04 to 51.96.",
    "assumptions": "The sample size must be an integer of at least 2 and standard deviation must be positive. Supported confidence levels are 90%, 95% and 99%. This implementation uses z critical values.",
    "exclusions": "This is not a t-based interval. When population standard deviation is unknown, especially with a small sample, a t method may be more appropriate. The calculator does not assess sampling design or distribution assumptions.",
    "faqs": [
      [
        "Is this a z interval or a t interval?",
        "It is a z-based interval using fixed standard-normal critical values for 90%, 95% and 99% confidence."
      ],
      [
        "What does a 95% confidence level mean?",
        "In repeated sampling under the method's assumptions, about 95% of intervals constructed this way would contain the population parameter."
      ],
      [
        "Why must sample size be at least two?",
        "The tool requires at least two observations represented by the sample size to calculate the interval."
      ],
      [
        "When might a t interval be more appropriate?",
        "A t interval is often considered when population standard deviation is unknown and is estimated from a small sample. This calculator does not implement that method."
      ]
    ]
  },
  "age-calculator": {
    "title": "Free Age Calculator: Years, Months & Days Between Dates | FinPulse Hub",
    "description": "Calculate calendar age in completed years, months and days between a birth date and a reference date, including leap-day anniversaries.",
    "intro": "Find calendar age between a date of birth and a chosen reference date. The result separates completed years, remaining calendar months and days, and also reports total elapsed days.",
    "formula": "Calendar age = completed year anniversaries + completed month anniversaries + remaining calendar days.",
    "example": "Example: from 2000-02-29 to 2021-02-28, the engine treats the anniversary as February 28 in a common year and returns 21 years, 0 months and 0 days.",
    "assumptions": "Both inputs must be valid Gregorian dates, and the reference date cannot be earlier than the birth date. Month-end and leap-day anniversaries are clamped to the final valid day of the target month.",
    "exclusions": "This is a calendar-date calculation, not a medical assessment, identity check or legal determination of age. Rules for official age records may depend on jurisdiction.",
    "faqs": [
      [
        "How does the calculator determine age?",
        "It compares calendar anniversaries to count completed years, then completed months and remaining days."
      ],
      [
        "Can I calculate age on a past date?",
        "Yes. Choose any valid reference date on or after the birth date."
      ],
      [
        "How is a February 29 birthday handled in a common year?",
        "The engine clamps the anniversary to February 28 when the target year has no February 29."
      ],
      [
        "Does total elapsed days equal years times 365?",
        "No. Total elapsed days uses the actual calendar dates, including leap days."
      ]
    ]
  },
  "date-difference": {
    "title": "Free Date Difference Calculator: Days, Weeks & Direction | FinPulse Hub",
    "description": "Find elapsed calendar days and weeks between two dates. See whether the end date is later or earlier without inclusive endpoint counting.",
    "intro": "Calculate the signed elapsed time between two Gregorian calendar dates. The result includes the absolute day count, equivalent weeks and whether the end date is earlier, later or the same day.",
    "formula": "Elapsed days = (end date − start date) measured in UTC calendar days; weeks = elapsed days / 7.",
    "example": "Example: the elapsed difference from 2026-11-30 to 2026-12-31 is 31 days, or about 4.43 weeks. The start date itself is not counted as an additional inclusive day.",
    "assumptions": "Both values must be valid YYYY-MM-DD Gregorian dates. Date arithmetic uses UTC midnights to avoid daylight-saving clock changes affecting the calendar-day difference.",
    "exclusions": "This is elapsed-date arithmetic, not an inclusive count of both endpoints and not a business-day count. Weekends and public holidays are not removed.",
    "faqs": [
      [
        "Is the start date included?",
        "No. The result measures elapsed days from the start date to the end date; it does not count both endpoints inclusively."
      ],
      [
        "Can the end date be before the start date?",
        "Yes. The signed result indicates the direction, while the headline also shows the absolute number of days."
      ],
      [
        "Does it count business days?",
        "No. It counts calendar days, including weekends and holidays."
      ],
      [
        "Why use UTC for date differences?",
        "UTC calendar-midnight arithmetic avoids daylight-saving clock changes creating partial-day differences."
      ]
    ]
  },
  "add-days": {
    "title": "Free Add Days Calculator: Add or Subtract Calendar Days | FinPulse Hub",
    "description": "Add a positive or negative whole-day offset to a Gregorian date. Calculate the resulting date with UTC calendar arithmetic.",
    "intro": "Move a starting date forward or backward by a whole number of calendar days. Enter a positive offset to add days or a negative offset to subtract them.",
    "formula": "Resulting date = starting Gregorian date + signed whole-day offset.",
    "example": "Example: adding 1 day to 2026-12-31 gives 2027-01-01. Entering −1 instead subtracts one day.",
    "assumptions": "The starting value must be a valid Gregorian date. The day offset must be a whole number within ±1,000,000, and the resulting year must remain between 0001 and 9999.",
    "exclusions": "This tool changes calendar dates only. It does not add business days, skip holidays or preserve a particular local time of day.",
    "faqs": [
      [
        "Can I subtract days with this calculator?",
        "Yes. Enter a negative whole number as the day offset to move backward."
      ],
      [
        "Can I enter zero?",
        "Yes. A zero offset returns the starting date unchanged."
      ],
      [
        "Does it account for weekends or public holidays?",
        "No. It adds or subtracts calendar days, including weekends and holidays."
      ],
      [
        "Why is the calculation based on UTC dates?",
        "UTC date arithmetic prevents daylight-saving clock changes from shifting the calendar result."
      ]
    ]
  },
  "subtract-days": {
    "title": "Free Subtract Days Calculator: Count Back from a Date | FinPulse Hub",
    "description": "Subtract a non-negative whole number of calendar days from a date and find the resulting Gregorian date, including month and year changes.",
    "intro": "Count backward from a starting date by a selected number of whole calendar days. The calculator returns the resulting date and keeps the number subtracted visible.",
    "formula": "Resulting date = starting Gregorian date − non-negative whole-day amount.",
    "example": "Example: subtracting 1 day from 2027-01-01 returns 2026-12-31, crossing the year boundary correctly.",
    "assumptions": "The starting date must be valid and the amount to subtract must be a non-negative whole number within the shared date engine's ±1,000,000-day offset limit. Result dates must remain in years 0001–9999.",
    "exclusions": "The tool subtracts calendar days, not working days. It does not automatically exclude weekends, public holidays or organization-specific closures.",
    "faqs": [
      [
        "Can I subtract zero days?",
        "Yes. Zero returns the original starting date."
      ],
      [
        "Can I subtract more than a month?",
        "Yes. Enter any supported whole-day amount; the result can cross month and year boundaries."
      ],
      [
        "Are weekends excluded?",
        "No. This calculator subtracts calendar days, including weekends and public holidays."
      ],
      [
        "Does daylight saving time affect the result?",
        "No. Date-only arithmetic uses UTC calendar days rather than local clock hours."
      ]
    ]
  },
  "business-days": {
    "title": "Free Business Days Calculator: Weekends & Custom Holidays | FinPulse Hub",
    "description": "Count business days between dates with selectable weekend patterns and a manual holiday list. Public holidays are not fetched automatically.",
    "intro": "Count eligible weekdays between two dates by choosing a weekend pattern and entering any holidays to exclude. The start date is excluded and the end date is counted in the direction of the range.",
    "formula": "Business days = signed count of dates after the start through the end, excluding selected weekend weekdays and supplied holiday dates.",
    "example": "Example: from Monday 2026-11-30 through Friday 2026-12-04, with Saturday and Sunday as weekends and no holidays entered, the result is 4 business days.",
    "assumptions": "Choose one of the supported weekend patterns: Saturday–Sunday, Friday–Saturday, Friday only or Sunday only. Enter holidays as valid YYYY-MM-DD dates. Date ranges cannot exceed 1,000,000 days.",
    "exclusions": "Public holidays are not fetched or inferred from country settings. Enter the holidays relevant to your country, employer or organization manually; half-days and local closures are not modeled.",
    "faqs": [
      [
        "Are public holidays included automatically?",
        "No. Enter relevant public holiday dates in the holiday field; the calculator does not automatically fetch a national holiday calendar."
      ],
      [
        "Can I choose a Friday–Saturday weekend?",
        "Yes. Select the Friday–Saturday weekend pattern."
      ],
      [
        "Is the start date counted?",
        "No. The engine counts dates after the start date through the end date, with the range direction preserved."
      ],
      [
        "Can I calculate a reversed date range?",
        "Yes. A range where the end precedes the start is counted in reverse and produces a signed result."
      ]
    ]
  },
  "working-days": {
    "title": "Free Working Days Calculator: Workweek & Holiday Exclusions | FinPulse Hub",
    "description": "Count working days using a selectable workweek and manually entered holidays. Choose Mon–Fri, Sun–Thu, Mon–Sat or Sun–Fri.",
    "intro": "Estimate working days between two dates using the workweek pattern that matches your schedule. Add organization or country holidays manually to exclude them from the count.",
    "formula": "Working days = signed count of dates after the start through the end, excluding configured non-working weekdays and supplied holidays.",
    "example": "Example: Monday 2026-11-30 through Friday 2026-12-04 with a Monday–Friday workweek and no holidays gives 4 working days.",
    "assumptions": "Supported workweeks are Monday–Friday, Sunday–Thursday, Monday–Saturday and Sunday–Friday. Holiday entries must be valid dates. The start date is excluded and the end date is included.",
    "exclusions": "Holidays are user supplied and are not fetched automatically. The result does not model paid leave, half-days, shift schedules or organization-specific exceptions.",
    "faqs": [
      [
        "Can I use a Sunday–Thursday workweek?",
        "Yes. Select the Sunday–Thursday option to exclude Friday and Saturday."
      ],
      [
        "Are holidays automatically detected?",
        "No. Add the relevant holiday dates manually; the calculator does not retrieve country-specific calendars."
      ],
      [
        "Does it count the first date?",
        "No. Dates after the start through the end are counted, subject to the selected workweek and holiday list."
      ],
      [
        "How is it different from business days?",
        "This tool offers workweek presets such as Monday–Friday or Sunday–Thursday, while the business-days tool offers weekend exclusion patterns."
      ]
    ]
  },
  "iso-week": {
    "title": "Free ISO Week Number Calculator: Week & Week-Year | FinPulse Hub",
    "description": "Find the ISO-8601 week number and week-based year for a date. Check dates near New Year when the ISO year can differ.",
    "intro": "Convert a Gregorian date into its ISO-8601 week number and week-based year. ISO weeks begin on Monday, and week 1 is the week containing the first Thursday of the year.",
    "formula": "ISO week-year is the year containing the week's Thursday; ISO week number counts seven-day weeks from the first Thursday-based week.",
    "example": "Example: 2021-01-01 belongs to ISO week 53 of ISO week-year 2020, even though its calendar year is 2021.",
    "assumptions": "The input must be a valid Gregorian YYYY-MM-DD date. The calculator follows ISO-8601 Monday-first week numbering and reports the ISO week-year separately.",
    "exclusions": "ISO week numbering is not the same as every country's local week-number convention. The tool does not apply custom week starts or fiscal calendars.",
    "faqs": [
      [
        "When does an ISO week start?",
        "An ISO week starts on Monday and ends on Sunday."
      ],
      [
        "What is ISO week 1?",
        "ISO week 1 is the week that contains the first Thursday of the calendar year."
      ],
      [
        "Can the ISO week-year differ from the calendar year?",
        "Yes. Dates near New Year can belong to the final ISO week of the previous year or the first ISO week of the next year."
      ],
      [
        "Is ISO week numbering the same worldwide?",
        "ISO-8601 defines a consistent week-numbering system, but local calendars and business reporting may use different conventions."
      ]
    ]
  },
  "day-of-year": {
    "title": "Free Day of Year Calculator: Ordinal Date & Days Remaining | FinPulse Hub",
    "description": "Find the ordinal day number for a Gregorian date and see how many days remain in its year, including leap-year handling.",
    "intro": "Find where a date falls within its calendar year. The calculator reports the ordinal day number, total days in the year and days remaining after the selected date.",
    "formula": "Day of year = elapsed calendar days since January 1 + 1. Days remaining = days in year − day number.",
    "example": "Example: March 1, 2024 is day 61 of a 366-day leap year, leaving 305 days after that date.",
    "assumptions": "The input must be a valid Gregorian date. The selected date counts as an elapsed day, so January 1 is day 1. Leap years use the Gregorian rule.",
    "exclusions": "The result is a calendar ordinal date, not a working-day count or day number in a fiscal year. No holidays or custom year start are applied.",
    "faqs": [
      [
        "Does January 1 count as day 1?",
        "Yes. The selected date itself is included in the ordinal day count."
      ],
      [
        "Does the calculator account for leap years?",
        "Yes. It uses 366 days for Gregorian leap years and 365 days for common years."
      ],
      [
        "What is March 1 in a leap year?",
        "March 1 is day 61 because February has 29 days in a leap year."
      ],
      [
        "Are days remaining inclusive of the selected date?",
        "No. Days remaining is the number of calendar days after the selected date until the end of the year."
      ]
    ]
  },
  "days-in-month": {
    "title": "Free Days in Month Calculator: Gregorian Month Length | FinPulse Hub",
    "description": "Find the number of days in any Gregorian month and year. February length is calculated with the century-aware leap-year rule.",
    "intro": "Choose a calendar year and month to find the exact number of days. The calculator follows the Gregorian calendar, including its special rule for century leap years.",
    "formula": "Month length = number of valid Gregorian dates in the selected year and month.",
    "example": "Example: February 2024 has 29 days because 2024 is divisible by 4 and is not a century year.",
    "assumptions": "Enter an integer year from 1 through 9999 and a month from 1 through 12. Month length follows the proleptic Gregorian calendar rules used by the date engine.",
    "exclusions": "The tool does not calculate lunar months, fiscal periods or historical calendar transitions before the Gregorian calendar was adopted in a particular region.",
    "faqs": [
      [
        "How many days are in February during a leap year?",
        "February has 29 days in a Gregorian leap year."
      ],
      [
        "Why is 1900 not a leap year?",
        "Century years must be divisible by 400. Since 1900 is not, it is a common year."
      ],
      [
        "Is 2000 a leap year?",
        "Yes. The year 2000 is divisible by 400, so it has 366 days."
      ],
      [
        "What year range is supported?",
        "The calculator accepts whole calendar years from 1 through 9999."
      ]
    ]
  },
  "leap-year": {
    "title": "Free Leap Year Checker: Gregorian Calendar Rule | FinPulse Hub",
    "description": "Check whether a year is a Gregorian leap year. Apply the divisible-by-4, century and divisible-by-400 rules.",
    "intro": "Check whether a calendar year has 366 days under the Gregorian leap-year rule. The calculator handles ordinary years and century exceptions.",
    "formula": "A year is a leap year if it is divisible by 4 and either is not divisible by 100 or is divisible by 400.",
    "example": "Example: 2000 is a leap year because it is divisible by 400. 1900 is not a leap year because it is divisible by 100 but not by 400.",
    "assumptions": "Enter a whole year from 1 through 9999. The calculator applies the Gregorian calendar rule consistently.",
    "exclusions": "This tool does not model Julian calendar rules, regional historical adoption dates or non-Gregorian calendars.",
    "faqs": [
      [
        "Is every year divisible by 4 a leap year?",
        "No. Century years are common years unless they are also divisible by 400."
      ],
      [
        "Is 2000 a leap year?",
        "Yes. It is divisible by 400, so it has 366 days."
      ],
      [
        "Is 1900 a leap year?",
        "No. It is a century year but is not divisible by 400."
      ],
      [
        "How many days does a leap year have?",
        "A Gregorian leap year has 366 days, including February 29."
      ]
    ]
  },
  "calendar-month": {
    "title": "Free Calendar Month View: Monday or Sunday Start | FinPulse Hub",
    "description": "Generate a Gregorian month calendar with Monday-first or Sunday-first columns. View the month dates and blank cells outside the month.",
    "intro": "Build a month grid for a selected year and month. Choose whether the calendar week begins on Monday or Sunday; blank cells mark positions outside the selected month.",
    "formula": "Calendar grid = leading weekday blanks + dates 1 through the month's final day + trailing blanks to complete seven-day rows.",
    "example": "Example: November 2026 begins on Sunday. In a Monday-first calendar, six blank cells appear before November 1.",
    "assumptions": "Choose a valid year from 1 through 9999, a month from 1 through 12 and either Monday-first or Sunday-first layout. The grid uses seven columns.",
    "exclusions": "This is a basic Gregorian month view. It does not include public holidays, events, alternate calendars or locale-specific week numbering.",
    "faqs": [
      [
        "Can I make Sunday the first day of the week?",
        "Yes. Choose Sunday-first to place Sunday in the first calendar column."
      ],
      [
        "Why are there blank cells before day 1?",
        "They align the first date under its correct weekday column."
      ],
      [
        "Does the calendar include dates from the previous or next month?",
        "No. Blank cells represent positions outside the selected month rather than showing adjacent-month dates."
      ],
      [
        "Are holidays shown automatically?",
        "No. This view displays the month grid and does not load holiday or event data."
      ]
    ]
  },
  "recurring-date": {
    "title": "Free Recurring Date Calculator: Repeat Dates by Interval | FinPulse Hub",
    "description": "List dates recurring every set number of days, weeks, months or years. Review month-end clamping and the 1,000-occurrence limit.",
    "intro": "Generate a sequence of dates from an initial occurrence through an end date. Select a repeat interval in days, weeks, months or years to preview each occurrence.",
    "formula": "Occurrence k = original start date advanced by k selected intervals; month and year dates are clamped to the last valid day when needed.",
    "example": "Example: a monthly schedule beginning 2024-01-31 produces January 31, February 29, March 31 and April 30 in the 2024 leap year.",
    "assumptions": "The end date must be on or after the start date. The repeat interval must be a whole number from 1 to 1,000. The tool returns at most 1,000 occurrences.",
    "exclusions": "This calculator creates calendar-date occurrences, not payment instructions or reminders. It does not adjust dates for weekends, holidays or business-day conventions.",
    "faqs": [
      [
        "What happens when a monthly date falls in a shorter month?",
        "The occurrence is clamped to that month's final valid day, such as February 29 in a leap year."
      ],
      [
        "Does a clamped date permanently shift later occurrences?",
        "No. Each month or year occurrence is calculated from the original start date, so a later month can return to the original day number."
      ],
      [
        "Which repeat units are supported?",
        "You can repeat by days, weeks, months or years."
      ],
      [
        "How many dates can be listed?",
        "The preview supports up to 1,000 occurrences. Use a shorter range or longer interval if the limit is exceeded."
      ]
    ]
  },
  "term-duration": {
    "title": "Free Term Duration Calculator: Inclusive or Elapsed Days | FinPulse Hub",
    "description": "Calculate calendar days and weeks between a term start and end date. Choose whether to count the end date as a full day.",
    "intro": "Measure the calendar duration of a school, work or project term. Choose whether the end date should count as a full day, then review total days, weeks and approximate months.",
    "formula": "Term days = end date − start date; add 1 when inclusive-end mode is selected.",
    "example": "Example: January 1 through January 7, 2026 is 6 elapsed days. With the end date included as a full day, the duration is 7 days.",
    "assumptions": "Both dates must be valid Gregorian dates and the end date cannot precede the start date. Approximate months are calculated using 30.4375 days per month.",
    "exclusions": "This is calendar duration, not a school-day or working-day count. It does not subtract weekends, holidays, breaks or non-working periods.",
    "faqs": [
      [
        "What is the difference between inclusive and elapsed duration?",
        "Elapsed duration measures the time between dates. Inclusive mode adds one to count both the start and end dates as full calendar days."
      ],
      [
        "Can the end date be before the start date?",
        "No. The end date must be on or after the start date."
      ],
      [
        "Are the weeks exact?",
        "Weeks are calculated as the final day count divided by seven and may include a decimal fraction."
      ],
      [
        "How are approximate months calculated?",
        "The calculator divides the final day count by 30.4375, an average Gregorian month length."
      ]
    ]
  },
  "time-duration": {
    "title": "Free Time Duration Calculator: Elapsed Hours, Minutes & Seconds | FinPulse Hub",
    "description": "Calculate elapsed time between two date-time values. Review total minutes and seconds, local-time interpretation and daylight-saving validation.",
    "intro": "Find the signed elapsed duration between two date-and-time inputs. Values without an explicit offset use the device's local time zone; inputs with a UTC offset identify a specific instant.",
    "formula": "Elapsed seconds = parsed end instant − parsed start instant. The result is formatted as hours, minutes and seconds.",
    "example": "Example: from 2026-01-01 09:00 UTC to 2026-01-02 10:30 UTC is 25 hours and 30 minutes.",
    "assumptions": "Inputs must use the supported ISO date-time format. The engine validates calendar and clock fields, supports explicit UTC offsets and rejects nonexistent local clock times during daylight-saving transitions.",
    "exclusions": "This is a duration calculation, not a time-zone conversion or recurring timer. Offset-free date-times depend on the device's configured time zone.",
    "faqs": [
      [
        "Can I calculate an overnight duration?",
        "Yes. Enter the actual end date on the following day to calculate the full elapsed time."
      ],
      [
        "Does the calculator use my local time zone?",
        "Date-times without an explicit UTC offset are interpreted in the device's local time zone."
      ],
      [
        "Can I enter a UTC offset?",
        "Yes. Supported ISO date-time values can include Z or an explicit numeric UTC offset."
      ],
      [
        "Why might a local date-time be rejected?",
        "Some clock times do not exist during daylight-saving spring-forward changes. The engine rejects such local times rather than silently adjusting them."
      ]
    ]
  },
  "time-difference": {
    "title": "Free Time Difference Calculator: Clock Times & Overnight Mode | FinPulse Hub",
    "description": "Find the difference between two clock times, including overnight intervals. Enable next-day mode when the end time is earlier.",
    "intro": "Calculate the elapsed time between two clock readings. If the end clock time is earlier than the start, enable next-day mode to treat it as the following day.",
    "formula": "Clock difference = end seconds since midnight − start seconds since midnight; add 86,400 seconds when next-day mode is enabled and the end is earlier.",
    "example": "Example: from 22:30 to 06:15 with next-day mode enabled, the elapsed clock difference is 7 hours and 45 minutes.",
    "assumptions": "Enter both times as HH:MM or HH:MM:SS. Next-day mode adds 24 hours only when the end time is earlier than the start time.",
    "exclusions": "This calculator uses clock times only and does not accept calendar dates or time zones. Without next-day mode, an earlier end time is rejected.",
    "faqs": [
      [
        "Can I calculate an overnight shift?",
        "Yes. Enable the option that marks the end time as the next day when the end clock reading is earlier."
      ],
      [
        "What time format is accepted?",
        "Enter a 24-hour clock value as HH:MM or HH:MM:SS."
      ],
      [
        "What happens if the end time is earlier and next-day mode is off?",
        "The calculator reports a validation error rather than assuming an overnight interval."
      ],
      [
        "Does next-day mode always add 24 hours?",
        "No. It adds one day only when the end time is earlier than the start time."
      ]
    ]
  }
,

  "add-time": {
    "title": "Free Add Time Calculator: Add Hours, Minutes & Seconds | FinPulse Hub",
    "description": "Add hours, minutes and seconds to a clock time. See the wrapped result and how many calendar days the duration crosses.",
    "intro": "Add a duration to a starting clock time and see the resulting 24-hour clock reading. If the duration crosses midnight, the calculator reports the signed day offset as well.",
    "formula": "Total seconds = start seconds since midnight + hours × 3,600 + minutes × 60 + seconds. Result clock = total seconds modulo 86,400.",
    "example": "Example: adding 2 hours and 45 minutes to 09:30 gives 12:15:00 with a day offset of 0. Adding 26 hours to 09:30 wraps to the next day.",
    "assumptions": "Enter a valid 24-hour time as HH:MM or HH:MM:SS. Duration components must be finite, and the absolute total seconds must remain within the tool's supported limit.",
    "exclusions": "This is clock arithmetic, not a date-time or time-zone conversion. The result clock wraps at midnight; use the day offset to track crossed calendar days.",
    "faqs": [
      [
        "Can I add more than 24 hours?",
        "Yes. The displayed clock wraps into a 24-hour day and the day offset reports how many calendar days were crossed."
      ],
      [
        "What time format is accepted?",
        "Enter a 24-hour clock time as HH:MM or HH:MM:SS."
      ],
      [
        "What does a positive day offset mean?",
        "It means the added duration moved the result into a later calendar day."
      ],
      [
        "Does the calculator account for daylight saving time?",
        "No. It adds a duration to a clock reading and does not apply a time zone or daylight-saving rules."
      ]
    ]
  },
  "subtract-time": {
    "title": "Free Subtract Time Calculator: Subtract Hours, Minutes & Seconds | FinPulse Hub",
    "description": "Subtract a duration from a 24-hour clock time. Review the wrapped clock result and previous-day offset when subtraction crosses midnight.",
    "intro": "Subtract hours, minutes and seconds from a starting clock reading. When the result crosses midnight, the clock wraps to the previous day and the day offset shows that change.",
    "formula": "Remaining clock seconds = start seconds since midnight − hours × 3,600 − minutes × 60 − seconds; normalize modulo 86,400.",
    "example": "Example: subtracting 1 hour from 00:30 gives 23:30:00 with a day offset of −1, indicating the previous day.",
    "assumptions": "The starting time must be valid HH:MM or HH:MM:SS. The duration components must be finite and non-negative.",
    "exclusions": "This is clock-only subtraction. It does not use calendar dates, time zones or daylight-saving transitions, and it does not skip non-working hours.",
    "faqs": [
      [
        "Can the result be on the previous day?",
        "Yes. If the subtraction crosses midnight, the clock wraps and the day offset is negative."
      ],
      [
        "Can I subtract zero?",
        "Yes. A zero duration returns the starting clock time unchanged."
      ],
      [
        "Can I enter a negative duration?",
        "No. The tool expects non-negative hours, minutes and seconds to subtract."
      ],
      [
        "Does it account for time zones?",
        "No. It subtracts elapsed clock seconds from a time reading without applying time-zone rules."
      ]
    ]
  },
  "countdown-timer": {
    "title": "Free Countdown Timer Calculator: Time Until a Date & Time | FinPulse Hub",
    "description": "Calculate days, hours, minutes and seconds remaining between a reference date-time and a target. Expired targets show zero remaining.",
    "intro": "Calculate the time remaining until a selected target date and time from a reference date-time. The result is a snapshot based on the values entered, including an expired status when the target has passed.",
    "formula": "Remaining time = max(0, target instant − reference instant), split into whole days, hours, minutes and seconds.",
    "example": "Example: from 2026-11-30 14:20 to 2026-12-31 23:59, the calculated remaining time is 31 days, 9 hours and 39 minutes.",
    "assumptions": "Both values must be valid ISO date-time inputs. Values without a UTC offset use the device's local time zone; explicit UTC offsets identify the intended instant.",
    "exclusions": "This is not a continuously running background timer. It recalculates when the reference time or other inputs change; it does not send notifications or alarms.",
    "faqs": [
      [
        "Does the countdown update every second automatically?",
        "No. It calculates the remaining time from the entered target and reference date-time when the inputs are calculated."
      ],
      [
        "What happens after the target time passes?",
        "The countdown marks the target as expired and clamps the displayed remaining time to zero."
      ],
      [
        "Can I use a date-time with a UTC offset?",
        "Yes. Supported ISO date-time inputs can include Z or a numeric UTC offset."
      ],
      [
        "Does the countdown use my local time zone?",
        "Offset-free date-time values are interpreted in the device's local time zone."
      ]
    ]
  },
  "event-countdown": {
    "title": "Free Event Date Countdown Calculator: Days Until a Date | FinPulse Hub",
    "description": "Count calendar days from a reference date to an event. See upcoming, today or past-event status and the signed date difference.",
    "intro": "Find the number of calendar days between a reference date and an event date. The result identifies whether the event is upcoming, today or in the past.",
    "formula": "Signed days until event = event date − reference date, measured as UTC calendar days.",
    "example": "Example: from 2026-11-30 to an event on 2026-12-31 is 31 calendar days. The event date itself is not added as an inclusive extra day.",
    "assumptions": "Both inputs must be valid Gregorian dates. The headline shows positive days for future events, zero for today and zero for past events while the signed difference remains available.",
    "exclusions": "This is a calendar-day countdown, not an hours-and-minutes timer. It does not count the event date inclusively or remove weekends and public holidays.",
    "faqs": [
      [
        "Does it count the event date as a full extra day?",
        "No. It reports the elapsed calendar-day difference from the reference date to the event date."
      ],
      [
        "What happens when the event date has passed?",
        "The headline displays zero days and the status identifies a past event; the signed difference remains negative."
      ],
      [
        "Can I choose a reference date?",
        "Yes. The reference date can be changed instead of relying only on the current date."
      ],
      [
        "Does it count business days?",
        "No. It counts calendar days, including weekends and public holidays."
      ]
    ]
  },
  "date-to-unix": {
    "title": "Free Date to Unix Timestamp Converter: Seconds & Milliseconds | FinPulse Hub",
    "description": "Convert an ISO date-time into Unix seconds or milliseconds since 1970-01-01 UTC. Offset-free inputs use your device time zone.",
    "intro": "Convert a date and time into a Unix timestamp measured from 1970-01-01T00:00:00Z. Choose seconds or milliseconds and review the normalized UTC instant.",
    "formula": "Unix milliseconds = epoch milliseconds. Unix seconds = floor(epoch milliseconds ÷ 1,000).",
    "example": "Example: 1970-01-01T00:00:00Z is Unix timestamp 0 in both seconds and milliseconds. One second after the epoch is 1 second or 1,000 milliseconds.",
    "assumptions": "Enter a valid supported ISO date-time. If no UTC offset is included, the date-time is interpreted in the device's local time zone; explicit offsets and Z identify an instant.",
    "exclusions": "The output is a timestamp, not a formatted local calendar appointment. The tool does not guess whether a numeric timestamp should be seconds or milliseconds; choose the unit explicitly.",
    "faqs": [
      [
        "What is a Unix timestamp?",
        "It is the count of seconds or milliseconds from the Unix epoch, 1970-01-01T00:00:00Z."
      ],
      [
        "What is the difference between seconds and milliseconds?",
        "A millisecond is one-thousandth of a second, so the millisecond timestamp is 1,000 times the second timestamp."
      ],
      [
        "Does an input without an offset use UTC?",
        "No. An offset-free date-time is interpreted in the device's local time zone."
      ],
      [
        "Can I enter a UTC offset?",
        "Yes. The supported ISO date-time format accepts Z or a numeric UTC offset."
      ]
    ]
  },
  "unix-to-date": {
    "title": "Free Unix Timestamp to Date Converter: UTC & Local Time | FinPulse Hub",
    "description": "Convert a Unix timestamp in seconds or milliseconds into ISO UTC, UTC text and browser-local date-time formats.",
    "intro": "Turn a Unix timestamp into a readable date and time. Select whether the number represents seconds or milliseconds, then compare the UTC result with the browser's local display.",
    "formula": "For seconds: epoch milliseconds = timestamp × 1,000. For milliseconds: epoch milliseconds = timestamp.",
    "example": "Example: Unix timestamp 0 seconds converts to 1970-01-01T00:00:00.000Z, the start of the Unix epoch.",
    "assumptions": "The timestamp must be finite and within JavaScript's supported date range. Select the correct unit; seconds and milliseconds represent different instants when confused.",
    "exclusions": "The tool does not infer the timestamp unit from the number of digits. The local display depends on the browser's configured time zone and locale.",
    "faqs": [
      [
        "How do I know whether my timestamp is seconds or milliseconds?",
        "Unix seconds are often around 10 digits and milliseconds around 13 digits, but select the unit based on the source system rather than digit count alone."
      ],
      [
        "What is the UTC ISO output?",
        "It is a standardized date-time string ending in Z, which represents UTC."
      ],
      [
        "Why does local time differ from UTC?",
        "The browser formats the same instant using the configured local time zone and its offset."
      ],
      [
        "What happens if the timestamp is outside the supported range?",
        "The calculator rejects values that cannot be represented as a valid JavaScript date."
      ]
    ]
  },
  "world-clock": {
    "title": "Free World Clock: Current Time in an IANA Time Zone | FinPulse Hub",
    "description": "View the device's current instant in a selected IANA time zone, including its local date, clock time and current UTC offset.",
    "intro": "Display the current device-clock instant in a selected IANA time zone. The result includes the local date and time plus the zone's UTC offset for that instant.",
    "formula": "Selected-zone time = format(current UTC instant, selected IANA time zone).",
    "example": "Example: 2026-01-01T00:00:00Z is 06:00:00 on January 1 in Asia/Dhaka, which uses UTC+06:00.",
    "assumptions": "Choose a valid IANA time-zone identifier. The tool reads the device clock and uses the browser's time-zone database to apply date-specific offset and daylight-saving rules.",
    "exclusions": "The result depends on the device clock being accurate. This tool does not compare multiple cities, schedule meetings or refresh continuously in the background.",
    "faqs": [
      [
        "Does the world clock handle daylight saving time?",
        "Yes. The browser's IANA time-zone database determines the offset for the current instant."
      ],
      [
        "Why should I refresh the page?",
        "The tool reads the device clock when it calculates. Refreshing or recalculating obtains a newer instant."
      ],
      [
        "What is an IANA time zone?",
        "It is a named time-zone identifier such as Asia/Dhaka or Europe/London, with regional historical and daylight-saving rules."
      ],
      [
        "Does the clock show a different instant?",
        "No. It formats the same instant in another time zone; only the local date, clock reading and offset change."
      ]
    ]
  },
  "timezone-converter": {
    "title": "Free Time Zone Converter: Convert Date & Time Between Zones | FinPulse Hub",
    "description": "Convert a local date-time from a selected source IANA zone to a destination zone. Apply date-specific UTC offsets and DST rules.",
    "intro": "Convert a wall-clock date and time from a selected source IANA time zone into a destination time zone. Both outputs represent the same UTC instant, even when the local date changes.",
    "formula": "Destination local time = format(source-zone UTC instant, destination IANA time zone).",
    "example": "Example: 12:00 on January 1, 2026 in Asia/Dhaka corresponds to 06:00 on January 1 in Europe/London.",
    "assumptions": "Select valid source and destination IANA zones and enter a valid local date-time. The engine resolves the source zone's offset for the chosen date and rejects nonexistent spring-forward local times.",
    "exclusions": "The tool does not infer participant availability or select a best meeting time. Ambiguous or unusual regional transitions should be checked against the selected zone's official time rules.",
    "faqs": [
      [
        "Does the converter apply daylight saving time?",
        "Yes. It uses the IANA time-zone rules for the selected date in the source and destination zones."
      ],
      [
        "Can the destination date be different?",
        "Yes. Converting the same instant can move the local calendar date forward or backward."
      ],
      [
        "Which time zone does the source input use?",
        "It uses the selected source IANA zone, not automatically the device's local time zone."
      ],
      [
        "Why can a local time be rejected?",
        "Some local clock readings do not exist during a spring-forward daylight-saving transition; the engine rejects those inputs."
      ]
    ]
  },
  "utc-offset": {
    "title": "Free UTC Offset Calculator: Time Zone Offset by Date | FinPulse Hub",
    "description": "Find the UTC offset for a selected IANA time zone at a specific instant. Review offset hours, minutes and local date-time.",
    "intro": "Find the UTC offset that applies to a selected IANA time zone for a particular date and time. The offset can vary by date because of daylight-saving and historical time-zone rules.",
    "formula": "UTC offset minutes = selected-zone wall-clock representation − the same UTC instant.",
    "example": "Example: Asia/Dhaka uses UTC+06:00 on January 1, 2026, which is an offset of +360 minutes.",
    "assumptions": "Choose a valid IANA time-zone identifier and a valid date-time. The input date-time is interpreted in the device's local time zone to identify the instant being checked.",
    "exclusions": "A zone's current offset is not necessarily its offset on another date. This calculator does not provide a full time-zone history or infer the device's location.",
    "faqs": [
      [
        "What does UTC+06:00 mean?",
        "The selected zone's local clock is six hours ahead of UTC at the specified instant."
      ],
      [
        "Can a time zone's UTC offset change?",
        "Yes. Some regions change offsets for daylight saving, and historical rules may also differ."
      ],
      [
        "Is the offset the same for every date?",
        "Not always. Use the date and time that matter because the offset is date-specific."
      ],
      [
        "Does the input date-time use the selected zone?",
        "The date-time is interpreted in the device's local time zone; the selected IANA zone is the zone whose offset is reported."
      ]
    ]
  },
  "meeting-time-planner": {
    "title": "Free Meeting Time Planner: Compare Three Time Zones | FinPulse Hub",
    "description": "Convert one meeting time across three distinct IANA time zones. Compare local dates, clock times and UTC offsets before inviting attendees.",
    "intro": "Choose a meeting date and time in a source time zone, then compare that same instant in three different destination time zones. Use the local results to coordinate across regions.",
    "formula": "Each destination time = format(one source-zone UTC instant, destination IANA time zone).",
    "example": "Example: a meeting at 12:00 on January 1, 2026 in Asia/Dhaka is 06:00 in Europe/London and 01:00 in America/New_York.",
    "assumptions": "The source and three destination IANA zones must be valid. The three destination zones must be distinct. All displayed local times represent one identical UTC instant.",
    "exclusions": "The tool does not infer participant working hours, availability, holidays or the best meeting slot. Review local schedules before sending an invitation.",
    "faqs": [
      [
        "Does the planner find the best meeting time automatically?",
        "No. It converts one selected meeting instant into three time zones; it does not infer availability or working hours."
      ],
      [
        "Can I compare the same destination zone more than once?",
        "No. The three destination zones must be distinct."
      ],
      [
        "Does it handle daylight saving time?",
        "Yes. The IANA time-zone database determines each destination offset for the selected date."
      ],
      [
        "Can the local date differ between participants?",
        "Yes. The same instant can fall on different local calendar dates in different time zones."
      ]
    ]
  },
  "length-converter": {
    "title": "Free Length Converter: Metric, Imperial & Nautical Units | FinPulse Hub",
    "description": "Convert millimeters, centimeters, meters, kilometers, inches, feet, yards, miles and nautical miles using standard length factors.",
    "intro": "Convert a length measurement between metric, imperial and nautical units. The calculator uses meters as its reference unit and supports reversing the conversion direction.",
    "formula": "Destination value = input value × source meter factor ÷ destination meter factor.",
    "example": "Example: 10 meters equals approximately 32.8084 feet. The same factors support conversions between millimeters, kilometers, inches, yards, miles and nautical miles.",
    "assumptions": "Enter a finite numeric value and choose supported source and destination units. The displayed value is rounded to a maximum of 10 fraction digits and 12 significant digits.",
    "exclusions": "This tool converts length only. It does not convert area or volume, and it does not account for measurement uncertainty or instrument calibration.",
    "faqs": [
      [
        "Which length units are supported?",
        "Supported units include mm, cm, m, km, inches, feet, yards, miles and nautical miles."
      ],
      [
        "How is the conversion calculated?",
        "The input is converted to meters using the source factor, then divided by the destination unit's meter factor."
      ],
      [
        "Can I reverse the conversion?",
        "Yes. Use the reverse direction to exchange the source and destination units."
      ],
      [
        "Are results rounded?",
        "The displayed result is rounded for readability; the conversion uses the defined factors internally."
      ]
    ]
  },
  "mass-converter": {
    "title": "Free Weight / Mass Converter: Kilograms, Pounds, Ounces & More | FinPulse Hub",
    "description": "Convert milligrams, grams, kilograms, tonnes, ounces, pounds and stone through standard kilogram reference factors.",
    "intro": "Convert mass values between metric and common imperial units. Although the tool label may use everyday weight wording, the conversion factors describe mass units.",
    "formula": "Destination mass = input value × source kilogram factor ÷ destination kilogram factor.",
    "example": "Example: 1 kilogram is approximately 2.20462262 pounds. A 500-gram mass is approximately 17.637 ounces.",
    "assumptions": "Enter a finite numeric value and select supported mass units. The calculator converts through kilograms and rounds the displayed result.",
    "exclusions": "Mass and force are different physical quantities. This converter does not calculate gravitational force or adjust mass for local gravity.",
    "faqs": [
      [
        "Which mass units are included?",
        "The converter supports milligrams, grams, kilograms, tonnes, ounces, pounds and stone."
      ],
      [
        "Is weight the same as mass?",
        "In physics, mass and weight are different: mass is measured in kilograms, while weight is a force. This tool converts mass units."
      ],
      [
        "How many pounds are in a kilogram?",
        "One kilogram is approximately 2.20462262 pounds using the converter's defined factor."
      ],
      [
        "Can I convert pounds back to kilograms?",
        "Yes. Use reverse direction or choose pounds as the source and kilograms as the destination."
      ]
    ]
  },
  "temperature-converter": {
    "title": "Free Temperature Converter: Celsius, Fahrenheit & Kelvin | FinPulse Hub",
    "description": "Convert Celsius, Fahrenheit and Kelvin using scale offsets and multipliers. Inputs below absolute zero are rejected.",
    "intro": "Convert a temperature reading between Celsius, Fahrenheit and Kelvin. Unlike simple scale-factor conversions, temperature conversion uses both offsets and multipliers.",
    "formula": "F = C × 9/5 + 32. K = C + 273.15. Convert the source to Celsius first, then calculate the destination scale.",
    "example": "Example: 0°C equals 32°F and 273.15 K. Temperatures below absolute zero are invalid, and Kelvin cannot be negative.",
    "assumptions": "Enter a finite value and choose Celsius, Fahrenheit or Kelvin for both units. The converter validates that the physical temperature is not below absolute zero.",
    "exclusions": "This tool converts temperature scales only. It does not model heat energy, thermal expansion, sensor accuracy or weather conditions.",
    "faqs": [
      [
        "What is 0°C in Fahrenheit?",
        "Zero degrees Celsius equals 32 degrees Fahrenheit."
      ],
      [
        "What is absolute zero in Kelvin?",
        "Absolute zero is 0 K; Kelvin values below zero are rejected."
      ],
      [
        "Can Celsius and Fahrenheit be negative?",
        "Yes. Negative Celsius or Fahrenheit values can be valid as long as the temperature is not below absolute zero."
      ],
      [
        "Why is temperature conversion not a simple ratio?",
        "Celsius, Fahrenheit and Kelvin have different zero points, so conversion requires offsets as well as scale factors."
      ]
    ]
  },
  "area-converter": {
    "title": "Free Area Unit Converter: Square Meters, Acres, Hectares & More | FinPulse Hub",
    "description": "Convert square millimeters, centimeters, meters, kilometers, hectares, acres, square feet and square yards through m².",
    "intro": "Convert area measurements between metric, land and imperial units. The calculator uses square meters as its reference unit and applies area-specific factors.",
    "formula": "Destination area = input value × source square-meter factor ÷ destination square-meter factor.",
    "example": "Example: 1 hectare equals 10,000 square meters. One acre is approximately 4,046.8564 square meters.",
    "assumptions": "Enter a finite numeric value and select supported area units. Conversion factors represent area, so they are squared-length factors rather than linear length factors.",
    "exclusions": "This tool converts area units only. It does not calculate a property's legal land area, survey boundaries or measurement uncertainty.",
    "faqs": [
      [
        "Which area units are supported?",
        "The converter includes mm², cm², m², km², hectares, acres, square feet and square yards."
      ],
      [
        "How many square meters are in a hectare?",
        "One hectare equals exactly 10,000 square meters in the conversion table."
      ],
      [
        "Is an acre the same as a hectare?",
        "No. One acre is approximately 4,046.8564 square meters, while one hectare is 10,000 square meters."
      ],
      [
        "Can I convert square feet to acres?",
        "Yes. Select square feet as the source and acres as the destination."
      ]
    ]
  },
  "volume-converter": {
    "title": "Free Volume Unit Converter: Liters, Milliliters, US & Imperial Gallons | FinPulse Hub",
    "description": "Convert liters, milliliters, cubic meters, US kitchen measures, US gallons and Imperial gallons without mixing systems.",
    "intro": "Convert volume measurements between metric, US customary and Imperial units. US and Imperial liquid measures are kept separate because their gallon sizes differ.",
    "formula": "Destination volume = input value × source cubic-meter factor ÷ destination cubic-meter factor.",
    "example": "Example: 1 US gallon equals 3.785411784 liters, while 1 Imperial gallon equals 4.54609 liters.",
    "assumptions": "Enter a finite numeric value and select supported volume units. The converter uses cubic meters as its reference unit, including the listed US kitchen measures.",
    "exclusions": "Volume is not mass. The converter does not infer ingredient weight because density varies by material, and it does not convert dry bulk measures beyond the listed units.",
    "faqs": [
      [
        "Are US and Imperial gallons the same?",
        "No. A US gallon is approximately 3.7854 liters, while an Imperial gallon is approximately 4.5461 liters."
      ],
      [
        "Which metric units are supported?",
        "The converter includes milliliters, liters and cubic meters."
      ],
      [
        "Are kitchen measures included?",
        "Yes. Supported US teaspoon, tablespoon, cup, fluid ounce, pint and quart measures are available."
      ],
      [
        "Does one cup have a fixed weight?",
        "No. This tool converts volume. Ingredient mass depends on the ingredient's density."
      ]
    ]
  },
  "speed-converter": {
    "title": "Free Speed Converter: km/h, mph, m/s, ft/s & Knots | FinPulse Hub",
    "description": "Convert speed between kilometers per hour, miles per hour, meters per second, feet per second and knots.",
    "intro": "Convert speed readings between common metric, imperial and nautical units. The calculator uses meters per second as its reference unit.",
    "formula": "Destination speed = input value × source meters-per-second factor ÷ destination meters-per-second factor.",
    "example": "Example: 100 kilometers per hour equals approximately 27.7778 meters per second or 62.1371 miles per hour.",
    "assumptions": "Enter a finite numeric value and choose supported speed units. The converter applies fixed unit factors and rounds the displayed result.",
    "exclusions": "This is a unit conversion, not a travel-time estimator. It does not account for route distance, traffic, acceleration or changing speed.",
    "faqs": [
      [
        "Which speed units are available?",
        "The converter supports meters per second, kilometers per hour, miles per hour, feet per second and knots."
      ],
      [
        "How many meters per second is 100 km/h?",
        "100 kilometers per hour is approximately 27.7778 meters per second."
      ],
      [
        "What is a knot?",
        "A knot is one nautical mile per hour and is commonly used in marine and aviation contexts."
      ],
      [
        "Can I convert mph to km/h?",
        "Yes. Select miles per hour as the source and kilometers per hour as the destination."
      ]
    ]
  },
  "pressure-converter": {
    "title": "Free Pressure Converter: Pa, kPa, bar, atm, psi & mmHg | FinPulse Hub",
    "description": "Convert pascals, kilopascals, megapascals, bar, atmospheres, psi and millimeters of mercury using pascals as the base unit.",
    "intro": "Convert pressure measurements between SI, engineering and common reference units. The calculator uses pascals as its reference unit.",
    "formula": "Destination pressure = input value × source pascal factor ÷ destination pascal factor.",
    "example": "Example: 1 standard atmosphere equals 101,325 pascals or 101.325 kilopascals.",
    "assumptions": "Enter a finite numeric value and select supported pressure units. The conversion uses the fixed factors in the existing unit table.",
    "exclusions": "This tool changes pressure units only. It does not interpret medical readings, assess equipment safety or provide engineering design approval.",
    "faqs": [
      [
        "Which pressure units are supported?",
        "The converter includes Pa, kPa, MPa, bar, standard atmosphere, psi and mmHg."
      ],
      [
        "How many pascals are in one atmosphere?",
        "One standard atmosphere equals 101,325 pascals."
      ],
      [
        "Is bar the same as atmosphere?",
        "No. One bar is 100,000 pascals, while one standard atmosphere is 101,325 pascals."
      ],
      [
        "Does this tool interpret a pressure reading medically?",
        "No. It converts units and does not provide medical interpretation or diagnosis."
      ]
    ]
  },
  "energy-converter": {
    "title": "Free Energy Converter: Joules, Calories, kWh, BTU & More | FinPulse Hub",
    "description": "Convert joules, kilojoules, megajoules, calories, kilocalories, watt-hours, kilowatt-hours, BTU and electronvolts.",
    "intro": "Convert energy quantities between SI, thermal, electrical and particle-physics units. The calculator uses joules as its reference unit.",
    "formula": "Destination energy = input value × source joule factor ÷ destination joule factor.",
    "example": "Example: 1 kilowatt-hour equals 3,600,000 joules. One kilocalorie equals 4,184 joules using the listed factor.",
    "assumptions": "Enter a finite numeric value and choose supported energy units. The converter applies the existing joule factors and rounds the displayed result.",
    "exclusions": "Energy is an amount, while power is a rate of energy transfer. This tool does not calculate electricity cost, efficiency or power demand.",
    "faqs": [
      [
        "How many joules are in a kilowatt-hour?",
        "One kilowatt-hour equals 3,600,000 joules."
      ],
      [
        "Are calories and kilocalories different?",
        "Yes. One kilocalorie equals 1,000 small calories; food labels often use the word calorie for a kilocalorie."
      ],
      [
        "Is energy the same as power?",
        "No. Energy is an amount, while power measures energy transferred per unit time."
      ],
      [
        "Can I convert BTU to joules?",
        "Yes. Select BTU as the source and joules as the destination."
      ]
    ]
  },
  "power-converter": {
    "title": "Free Power Converter: Watts, Kilowatts, Horsepower & BTU/h | FinPulse Hub",
    "description": "Convert watts, kilowatts, megawatts, mechanical horsepower, metric horsepower and BTU per hour through watts.",
    "intro": "Convert power ratings between SI units and common mechanical or thermal power units. The calculator uses watts as its reference unit and distinguishes mechanical from metric horsepower.",
    "formula": "Destination power = input value × source watt factor ÷ destination watt factor.",
    "example": "Example: 1 mechanical horsepower equals approximately 745.6999 watts. One metric horsepower uses a different factor of approximately 735.49875 watts.",
    "assumptions": "Enter a finite numeric value and choose supported power units. The conversion uses the existing watt factors, including separate mechanical and metric horsepower definitions.",
    "exclusions": "Power is not energy. This converter does not calculate energy consumption over time, fuel use or equipment performance.",
    "faqs": [
      [
        "Which power units are supported?",
        "The converter includes W, kW, MW, mechanical horsepower, metric horsepower and BTU per hour."
      ],
      [
        "Are mechanical and metric horsepower the same?",
        "No. Mechanical horsepower is approximately 745.7 watts, while metric horsepower is approximately 735.5 watts."
      ],
      [
        "How many watts are in one kilowatt?",
        "One kilowatt equals 1,000 watts."
      ],
      [
        "Is a kilowatt-hour a power unit?",
        "No. A kilowatt-hour is a unit of energy; kilowatt is a unit of power."
      ]
    ]
  },
  "frequency-converter": {
    "title": "Free Frequency Converter: Hz, kHz, MHz, GHz & RPM | FinPulse Hub",
    "description": "Convert hertz, kilohertz, megahertz, gigahertz and revolutions per minute using cycles per second as the reference.",
    "intro": "Convert frequency values across common SI scales and rotational speed. The calculator uses hertz, or cycles per second, as its reference unit.",
    "formula": "Destination frequency = input value × source hertz factor ÷ destination hertz factor. 1 rpm = 1/60 Hz.",
    "example": "Example: 60 revolutions per minute equals 1 hertz because one revolution per minute is one-sixtieth of a cycle per second.",
    "assumptions": "Enter a finite numeric value and choose supported frequency units. The converter includes Hz, kHz, MHz, GHz and rpm.",
    "exclusions": "This is a frequency conversion, not a measurement of motor speed under load or signal quality. It does not infer the number of poles or cycles in a device.",
    "faqs": [
      [
        "What does hertz measure?",
        "One hertz means one cycle per second."
      ],
      [
        "How do I convert rpm to hertz?",
        "Divide revolutions per minute by 60 to obtain cycles per second."
      ],
      [
        "Which frequency scales are supported?",
        "The converter supports Hz, kHz, MHz, GHz and revolutions per minute."
      ],
      [
        "Is rpm always equal to hertz?",
        "No. One rpm is 1/60 Hz; 60 rpm equals 1 Hz."
      ]
    ]
  

  },
  "angle-converter": {
    "title": "Free Angle Converter: Degrees, Radians, Gradians & More | FinPulse Hub",
    "description": "Convert degrees, radians, gradians, turns, arcminutes and arcseconds with a selectable direction and standard angular-unit factors.",
    "intro": "Convert an angle between common mathematical and surveying units. The converter uses radians as its reference and supports reverse conversion.",
    "formula": "Destination angle = input value × source radians per unit ÷ destination radians per unit. 180° = π radians.",
    "example": "Example: 180 degrees equals π radians, and one full turn equals 360 degrees or 2π radians.",
    "assumptions": "Enter a finite angle and choose from radians, degrees, gradians, turns, arcminutes or arcseconds. Negative angles are allowed.",
    "exclusions": "This tool converts angle units only. It does not calculate trigonometric functions, bearings from coordinates or physical rotation speed.",
    "faqs": [
      [
        "Which angle units are supported?",
        "Radians, degrees, gradians, turns, arcminutes and arcseconds are supported."
      ],
      [
        "How many radians are in 180 degrees?",
        "180 degrees equals π radians."
      ],
      [
        "Can I convert a negative angle?",
        "Yes. Finite negative angle values are accepted."
      ],
      [
        "What is one full turn?",
        "One full turn is 360 degrees, 400 gradians or 2π radians."
      ]
    ]
  },
  "fuel-economy-converter": {
    "title": "Free Fuel Economy Converter: km/L, MPG & L/100 km | FinPulse Hub",
    "description": "Convert fuel economy between kilometers per liter, liters per 100 km and US or Imperial miles per gallon using regional factors.",
    "intro": "Compare fuel economy readings across metric and regional mileage units. The converter accounts for the reciprocal relationship of liters per 100 kilometers and distinguishes US from Imperial gallons.",
    "formula": "L/100 km = 100 ÷ km/L. US mpg and Imperial mpg use their respective gallon-to-liter factors.",
    "example": "Example: 10 km/L equals 10 L/100 km; higher km/L means lower fuel use per 100 km.",
    "assumptions": "Enter a positive finite fuel-economy value and select km/L, L/100 km, US mpg or Imperial mpg. US and Imperial gallon definitions are kept separate.",
    "exclusions": "This is a unit converter, not a vehicle fuel-consumption test. Actual mileage varies with driving conditions, vehicle condition, load and measurement method.",
    "faqs": [
      [
        "Why is L/100 km reciprocal to km/L?",
        "L/100 km measures fuel used over a fixed distance, so its value moves in the opposite direction to km/L."
      ],
      [
        "Are US and Imperial mpg the same?",
        "No. They use different gallon sizes and therefore produce different conversion results."
      ],
      [
        "Does a higher km/L mean better economy?",
        "Yes. More kilometers per liter indicates less fuel used for the same distance."
      ],
      [
        "Can I enter zero fuel economy?",
        "No. The conversion requires a positive finite value because reciprocal conversions divide by the input."
      ]
    ]
  },
  "density-converter": {
    "title": "Free Density Converter: kg/m³, g/cm³, g/mL & More | FinPulse Hub",
    "description": "Convert density between kg/m³, g/cm³, g/mL, kg/L and imperial units through a consistent mass-per-volume reference.",
    "intro": "Convert density measurements between metric and imperial units using kilograms per cubic meter as the reference. Equivalent units such as g/cm³ and g/mL share the same numeric scale.",
    "formula": "Destination density = input value × source kg/m³ factor ÷ destination kg/m³ factor.",
    "example": "Example: 1 g/cm³ equals 1,000 kg/m³ and has the same numeric value as 1 g/mL.",
    "assumptions": "Enter a finite density value and select one of the supported density units. The converter applies fixed unit factors without identifying a substance.",
    "exclusions": "The result does not identify materials, infer purity or temperature effects, or assess whether a measured density is safe or suitable for an application.",
    "faqs": [
      [
        "What is density?",
        "Density is mass divided by volume."
      ],
      [
        "Are g/cm³ and g/mL numerically equal?",
        "Yes. One cubic centimeter equals one milliliter, so these units have the same numeric scale."
      ],
      [
        "Which reference unit is used?",
        "The converter uses kilograms per cubic meter as its internal reference."
      ],
      [
        "Can this identify a material?",
        "No. It converts a supplied density value and does not compare it with a material database."
      ]
    ]
  },
  "cooking-measurement-converter": {
    "title": "Free Cooking Measurement Converter: Cups, Tbsp, Tsp & mL | FinPulse Hub",
    "description": "Convert common US and metric kitchen volume measures including cups, tablespoons, teaspoons, fluid ounces, liters and milliliters.",
    "intro": "Convert recipe volume measurements between US customary and metric kitchen units. The tool converts volume, so it does not assume that different ingredients have the same mass per cup.",
    "formula": "Destination volume in milliliters = input value × source milliliters per unit ÷ destination milliliters per unit.",
    "example": "Example: one US cup is approximately 236.588 mL, while one metric cup is 250 mL.",
    "assumptions": "Choose supported US or metric volume units and enter a finite measurement. US customary and metric cup sizes are treated as distinct units.",
    "exclusions": "This converter does not convert ingredient weight, account for ingredient density, or replace recipe-specific measurement guidance.",
    "faqs": [
      [
        "Does one cup always weigh the same?",
        "No. A cup is a volume measure; ingredient mass depends on density and packing."
      ],
      [
        "Are US and metric cups identical?",
        "No. The supported US cup is approximately 236.588 mL and the metric cup is 250 mL."
      ],
      [
        "Can I convert tablespoons to milliliters?",
        "Yes. US and metric teaspoons and tablespoons are included."
      ],
      [
        "Does this convert grams to cups?",
        "No. It converts volume units only and does not infer ingredient-specific density."
      ]
    ]
  },
  "data-storage-converter": {
    "title": "Free Data Storage Converter: Bytes, KB, MB, GB, GiB & More | FinPulse Hub",
    "description": "Convert storage values between decimal SI units and binary IEC units, keeping KB and KiB definitions separate and explicit.",
    "intro": "Convert digital storage quantities between bytes, decimal SI prefixes and binary IEC prefixes. The calculator keeps the two standards separate to avoid treating GB and GiB as interchangeable.",
    "formula": "Decimal SI: 1 KB = 1,000 B. Binary IEC: 1 KiB = 1,024 B. Destination = input bytes ÷ destination bytes per unit.",
    "example": "Example: 1 GB is 1,000,000,000 bytes, while 1 GiB is 1,073,741,824 bytes.",
    "assumptions": "Enter a finite non-negative value and select supported byte, decimal or binary storage units. SI prefixes use powers of 1,000; IEC prefixes use powers of 1,024.",
    "exclusions": "This is a unit conversion, not a disk-capacity scanner. It does not measure available storage, file-system overhead or a device's advertised capacity.",
    "faqs": [
      [
        "Are KB and KiB the same?",
        "No. KB is decimal and equals 1,000 bytes; KiB is binary and equals 1,024 bytes."
      ],
      [
        "How many bytes are in one GB?",
        "One decimal GB is 1,000,000,000 bytes."
      ],
      [
        "How many bytes are in one GiB?",
        "One binary GiB is 1,073,741,824 bytes."
      ],
      [
        "Why can a drive show less space than advertised?",
        "Manufacturers often use decimal units, while some operating systems display binary-based quantities; formatting and system overhead can also affect usable space."
      ]
    ]
  },
  "data-transfer-speed-converter": {
    "title": "Free Data Transfer Speed Converter: Mbps, MB/s, Gbps & More | FinPulse Hub",
    "description": "Convert network throughput between bits per second and bytes per second across kilo, mega and giga decimal prefixes.",
    "intro": "Convert data-transfer rates across common network and file-transfer units. The calculator distinguishes bits from bytes and applies decimal SI prefixes.",
    "formula": "Bytes per second = bits per second ÷ 8. Destination rate = input bits per second ÷ destination bits per second factor.",
    "example": "Example: 100 Mbps equals 12.5 MB/s because one byte contains eight bits.",
    "assumptions": "Enter a finite non-negative throughput value and choose supported bit/s or byte/s units. Kilo, mega and giga prefixes use decimal multiples of 1,000.",
    "exclusions": "This converter does not measure an active connection or predict real network throughput, latency, congestion or protocol overhead.",
    "faqs": [
      [
        "What is the difference between Mbps and MB/s?",
        "Mbps means megabits per second; MB/s means megabytes per second. One byte contains eight bits."
      ],
      [
        "How do I convert Mbps to MB/s?",
        "Divide the Mbps value by eight when both use the same decimal prefix."
      ],
      [
        "Are network prefixes decimal?",
        "Yes. The supported Kbps, Mbps and Gbps scales use multiples of 1,000."
      ],
      [
        "Does this test my internet speed?",
        "No. It converts a value you enter and does not run a network speed test."
      ]
    ]
  },
  "download-time-estimator": {
    "title": "Free Download Time Estimator: File Size & Internet Speed | FinPulse Hub",
    "description": "Estimate ideal download duration from file size and connection speed, with decimal file units, bit and byte rates, and practical limits.",
    "intro": "Estimate how long a file transfer would take at a stated sustained connection rate. The result is an idealized calculation and real downloads can take longer.",
    "formula": "Ideal seconds = file size in bytes × 8 ÷ connection speed in bits per second.",
    "example": "Example: a 1 GB decimal file at 100 Mbps takes about 80 seconds under the idealized constant-speed assumption.",
    "assumptions": "Enter a positive file size in decimal MB, GB or TB and a positive connection rate in Kbps, Mbps, Gbps or MB/s. The estimate is limited to ten years.",
    "exclusions": "The estimate does not include protocol overhead, Wi-Fi variation, server limits, congestion, throttling or interruptions; it is not a guarantee of completion time.",
    "faqs": [
      [
        "Is the estimated download time exact?",
        "No. It assumes a sustained advertised rate and excludes network overhead, congestion and server limitations."
      ],
      [
        "Why does MB/s differ from Mbps?",
        "MB/s measures bytes per second and Mbps measures bits per second; one byte equals eight bits."
      ],
      [
        "Are file sizes decimal or binary?",
        "The estimator uses decimal MB, GB and TB definitions based on powers of 1,000."
      ],
      [
        "Does it measure my internet connection?",
        "No. Enter your own connection speed; the tool calculates an idealized duration without testing the network."
      ]
    ]
  },
  "number-base-converter": {
    "title": "Free Number Base Converter: Binary, Octal, Decimal & Hex | FinPulse Hub",
    "description": "Convert whole integers between binary, octal, decimal and hexadecimal using exact BigInt arithmetic without floating-point rounding.",
    "intro": "Convert non-negative whole integers between bases 2, 8, 10 and 16. The tool uses exact integer arithmetic so large values are not rounded to JavaScript floating-point precision.",
    "formula": "Positional integer value = Σ digitᵢ × sourceBaseⁿ⁻ⁱ; the value is then represented using the destination base.",
    "example": "Example: binary 101101 equals decimal 45 and hexadecimal 2D.",
    "assumptions": "Enter 1–128 digits valid for the selected source base. Only whole non-negative integers are accepted; hexadecimal input may use upper- or lowercase digits.",
    "exclusions": "Fractions, negative numbers, prefixes such as 0x and bases other than 2, 8, 10 and 16 are not supported.",
    "faqs": [
      [
        "Which number bases are supported?",
        "Binary (2), octal (8), decimal (10) and hexadecimal (16) are supported."
      ],
      [
        "Are large integers exact?",
        "Yes. BigInt arithmetic avoids floating-point precision loss for supported whole integers."
      ],
      [
        "Can I convert decimal fractions?",
        "No. This converter accepts whole non-negative integers only."
      ],
      [
        "Can I include a 0x prefix?",
        "No. Enter only digits valid for the selected source base, without a prefix."
      ]
    ]
  },
  "roman-numeral-converter": {
    "title": "Free Roman Numeral Converter: Convert Numbers to Roman Numerals | FinPulse Hub",
    "description": "Encode integers as canonical Roman numerals or decode valid Roman numeral strings within the conventional range from 1 to 3,999.",
    "intro": "Convert whole numbers to Roman numerals or decode a Roman numeral into a decimal integer. The tool uses conventional subtractive notation and rejects non-canonical strings.",
    "formula": "Canonical Roman notation combines descending values with subtractive pairs such as IV, IX, XL, XC, CD and CM.",
    "example": "Example: 2026 is MMXXVI; 1994 is MCMXCIV.",
    "assumptions": "Choose encode or decode mode. Encoding accepts integers from 1 through 3,999; decoding accepts valid canonical Roman numeral strings in the same range.",
    "exclusions": "Zero, negative values, fractions, values above 3,999 and non-standard extended Roman notation are not supported.",
    "faqs": [
      [
        "What number range is supported?",
        "The converter supports conventional Roman numerals from 1 (I) through 3,999 (MMMCMXCIX)."
      ],
      [
        "Does it use subtractive notation?",
        "Yes. Canonical pairs such as IV, IX, XL, XC, CD and CM are supported."
      ],
      [
        "Is IIII a valid canonical numeral?",
        "No. Four is represented as IV in the canonical notation used here."
      ],
      [
        "Can Roman numerals represent zero?",
        "No. The supported conventional notation has no zero symbol."
      ]
    ]
  },
  "paper-size-converter": {
    "title": "Free Paper Size Converter: ISO A4, A3, Letter, Legal & More | FinPulse Hub",
    "description": "Compare ISO A-series and B-series paper dimensions with Letter, Legal, Tabloid and Executive sizes in portrait or landscape orientation.",
    "intro": "Look up standard paper dimensions and switch between portrait and landscape. The converter includes ISO A and B series plus common North American paper sizes.",
    "formula": "Landscape width = portrait height; landscape height = portrait width. Inches = millimeters ÷ 25.4; area = width × height.",
    "example": "Example: ISO A4 portrait measures 210 × 297 mm; landscape measures 297 × 210 mm.",
    "assumptions": "Select a supported ISO A-series or B-series size, or Letter, Legal, Tabloid or Executive, then choose portrait or landscape.",
    "exclusions": "The tool reports nominal standard dimensions. It does not select printer margins, bleed, paper weight or regional printer settings.",
    "faqs": [
      [
        "Which ISO sizes are included?",
        "A0 through A10 and B0 through B10 are supported."
      ],
      [
        "Are US paper sizes included?",
        "Yes. Letter, Legal, Tabloid and Executive are included."
      ],
      [
        "Can I switch to landscape?",
        "Yes. Landscape swaps the standard portrait width and height."
      ],
      [
        "How are inches calculated?",
        "Millimeter dimensions are divided by 25.4 to convert to inches."
      ]
    ]
  },
  "word-counter": {
    "title": "Free Word Counter: Count Words, Unique Words & Text | FinPulse Hub",
    "description": "Count words and unique words in pasted text using Unicode-aware letter and number tokens, with a quick overview of text length.",
    "intro": "Count words in text that includes letters, numbers and common contractions. The counter uses Unicode letter and number matching and also reports unique words.",
    "formula": "Word count = number of Unicode letter/number tokens; unique words = distinct tokens after case normalization.",
    "example": "Example: “Don't stop—keep going; 123 items.” contains six counted tokens.",
    "assumptions": "Paste non-empty text up to 50,000 characters. Tokens are sequences of Unicode letters or numbers and internal apostrophes are retained.",
    "exclusions": "The result is a rule-based token count, not a language-specific linguistic analysis. Hyphenated expressions and punctuation may be split into separate tokens.",
    "faqs": [
      [
        "How are words separated?",
        "The counter identifies sequences of Unicode letters and numbers, retaining common internal apostrophes."
      ],
      [
        "Are repeated words counted?",
        "Yes. Total words include every occurrence; unique words count each case-normalized token once."
      ],
      [
        "Does it support Bangla text?",
        "Yes. Unicode letters and numbers in Bangla and other scripts are included."
      ],
      [
        "Is the count always the same as a word processor?",
        "Not necessarily. Different applications use different rules for hyphens, punctuation and language-specific word boundaries."
      ]
    ]
  },
  "character-counter": {
    "title": "Free Character Counter: Characters, Words, UTF-8 Bytes & More | FinPulse Hub",
    "description": "Count grapheme clusters, Unicode code points, UTF-16 units and UTF-8 bytes to understand text length across scripts and emoji.",
    "intro": "Measure text length using several definitions. Grapheme clusters approximate user-perceived characters, while code points, UTF-16 units and UTF-8 bytes describe different technical representations.",
    "formula": "Graphemes = Intl.Segmenter cluster count when available; UTF-8 bytes = TextEncoder byte length.",
    "example": "Example: the family emoji may display as one grapheme while containing multiple Unicode code points and UTF-16 units.",
    "assumptions": "Paste non-empty text up to 50,000 characters. Grapheme counting uses Intl.Segmenter where available and falls back to Unicode code points.",
    "exclusions": "Counts can differ across browsers when grapheme segmentation support differs. This tool does not enforce a platform-specific character limit.",
    "faqs": [
      [
        "What is a grapheme?",
        "A grapheme is a user-perceived text character, which may contain multiple Unicode code points."
      ],
      [
        "Why are character counts different?",
        "Graphemes, code points, UTF-16 units and UTF-8 bytes measure different aspects of text."
      ],
      [
        "How are emoji counted?",
        "A joined emoji sequence may count as one grapheme while containing multiple code points and bytes."
      ],
      [
        "What is a UTF-8 byte count useful for?",
        "It helps estimate encoded text size for storage, APIs and systems that limit payload bytes."
      ]
    ]
  },
  "sentence-counter": {
    "title": "Free Sentence Counter: Count Sentences in Any Text | FinPulse Hub",
    "description": "Estimate sentence count from common English and Unicode sentence punctuation, alongside word and character totals for the same text.",
    "intro": "Estimate how many sentence-like segments appear in a text block. The counter recognizes common terminal punctuation, including full stops, question marks and exclamation marks.",
    "formula": "Sentence count = number of non-empty text segments ending in recognized sentence punctuation or the final text boundary.",
    "example": "Example: “One. Two! Three?” is counted as three sentence-like segments.",
    "assumptions": "Paste non-empty text up to 50,000 characters. The tool uses punctuation-based segmentation and reports an estimate rather than a grammatical parse.",
    "exclusions": "Abbreviations, decimals, ellipses, quotations and language-specific punctuation conventions can affect heuristic counts.",
    "faqs": [
      [
        "Can sentence counts be exact?",
        "Not for every text. The tool uses punctuation heuristics, so abbreviations and unusual punctuation may affect results."
      ],
      [
        "Which punctuation is recognized?",
        "Common full stops, question marks and exclamation marks, including several Unicode forms, are recognized."
      ],
      [
        "Does it support Bangla punctuation?",
        "Yes. The sentence detector includes the Bangla danda character."
      ],
      [
        "Are abbreviations handled linguistically?",
        "No. The counter does not maintain a language-specific abbreviation dictionary."
      ]
    ]
  },
  "paragraph-counter": {
    "title": "Free Paragraph Counter: Count Text Paragraphs & Lines | FinPulse Hub",
    "description": "Count non-empty text blocks separated by blank lines and review total lines and words in the same input.",
    "intro": "Count paragraphs using blank-line separation. Consecutive blank lines are treated as one separator, and whitespace-only blocks are ignored.",
    "formula": "Paragraph count = number of non-empty blocks after splitting on one or more blank lines.",
    "example": "Example: “First paragraph.\\n\\nSecond paragraph.” contains two paragraphs.",
    "assumptions": "Paste non-empty text up to 50,000 characters. Lines may use Windows or Unix line endings; blank lines separate paragraph blocks.",
    "exclusions": "A single line break does not start a new paragraph unless a blank line separates the blocks. Formatting metadata from word processors is not interpreted.",
    "faqs": [
      [
        "How are paragraphs detected?",
        "A paragraph is a non-empty block separated from the next block by one or more blank lines."
      ],
      [
        "Do multiple blank lines count as multiple paragraphs?",
        "No. Consecutive blank lines form one separator and do not create empty paragraphs."
      ],
      [
        "Does a line break always start a new paragraph?",
        "No. A blank line is required between paragraph blocks."
      ],
      [
        "Are word and line totals included?",
        "Yes. The result also reports line and word totals for the input."
      ]
    ]
  },
  "reading-time-calculator": {
    "title": "Free Reading Time Calculator: Estimate Minutes from Word Count | FinPulse Hub",
    "description": "Estimate reading duration from a text's word count and a user-selected reading speed between 30 and 1,500 words per minute.",
    "intro": "Estimate how long the supplied text may take to read by dividing its word count by the reading speed you enter. The tool reports a rounded minute estimate and the calculated seconds.",
    "formula": "Estimated seconds = ceil(word count ÷ words per minute × 60); displayed minutes = max(1, ceil(word count ÷ words per minute)).",
    "example": "Example: six words at 200 words per minute produce a calculated duration of about two seconds and a displayed estimate of one minute.",
    "assumptions": "Paste non-empty text up to 50,000 characters and choose a reading speed from 30 to 1,500 words per minute. The default is 200 wpm.",
    "exclusions": "This is an estimate, not a measured reading session. Reading speed varies with familiarity, language, complexity, accessibility needs and interruptions.",
    "faqs": [
      [
        "Is the duration guaranteed?",
        "No. It is a mathematical estimate based on the word count and selected reading speed."
      ],
      [
        "What reading speed can I enter?",
        "The supported range is 30 to 1,500 words per minute."
      ],
      [
        "What is the default speed?",
        "The default reading speed is 200 words per minute, and you can change it."
      ],
      [
        "Does the calculator track my reading?",
        "No. It estimates duration from text and does not monitor reading activity."
      ]
    ]
  },
  "case-converter": {
    "title": "Free Case Converter: Uppercase, Lowercase, Title & camelCase | FinPulse Hub",
    "description": "Convert text to uppercase, lowercase, title case, sentence case, camelCase, snake_case or kebab-case with Unicode-aware handling.",
    "intro": "Transform pasted text into common writing and identifier styles. Choose a case mode and review the result without changing the original input.",
    "formula": "Output is produced by locale-aware case mapping; identifier modes extract Unicode letter/number tokens and join them using the selected convention.",
    "example": "Example: “FinPulse Hub Tools” becomes “finpulseHubTools” in camelCase or “finpulse_hub_tools” in snake_case.",
    "assumptions": "Paste non-empty text up to 50,000 characters and select one of seven supported output modes.",
    "exclusions": "Identifier modes omit punctuation and spacing. Case mapping can vary by locale and is not a substitute for language-specific editorial capitalization.",
    "faqs": [
      [
        "Which case modes are available?",
        "Uppercase, lowercase, title, sentence, camelCase, snake_case and kebab-case are supported."
      ],
      [
        "What happens to punctuation in camelCase?",
        "Identifier modes extract letter and number tokens and omit punctuation and separators."
      ],
      [
        "Does it support Unicode text?",
        "Yes. Case mapping and token matching use browser Unicode and locale-aware string functions."
      ],
      [
        "Will title case follow every style guide?",
        "No. It applies a simple word-initial capitalization rule rather than a publication-specific style guide."
      ]
    ]
  },
  "text-reverser": {
    "title": "Free Text Reverser: Reverse Characters or Word Order | FinPulse Hub",
    "description": "Reverse text by grapheme clusters or reverse the order of whitespace-separated words while preserving each word's spelling.",
    "intro": "Reverse the sequence of characters or the order of words in a text block. Character mode uses grapheme segmentation where supported so joined emoji are less likely to split.",
    "formula": "Character mode reverses grapheme clusters; word mode splits on whitespace, reverses the tokens and joins them with single spaces.",
    "example": "Example: “Hello world” becomes “dlrow olleH” in character mode or “world Hello” in word mode.",
    "assumptions": "Paste non-empty text up to 50,000 characters and choose character or word mode.",
    "exclusions": "Word mode normalizes whitespace between words. The tool does not reverse sentences, preserve rich-text formatting or perform language-aware reading-order transformations.",
    "faqs": [
      [
        "Will emoji remain intact?",
        "Character mode reverses grapheme clusters when Intl.Segmenter is available; older fallback behavior may count code points."
      ],
      [
        "Can I reverse word order only?",
        "Yes. Choose word mode to reverse whitespace-separated tokens while leaving each token unchanged."
      ],
      [
        "Does word mode preserve multiple spaces?",
        "No. It joins reversed words with single spaces."
      ],
      [
        "Does this change the original input?",
        "No. The tool produces a separate reversed output from the text you enter."
      ]
    ]
  },
  "duplicate-line-remover": {
    "title": "Free Duplicate Line Remover: Remove Repeated Text Lines | FinPulse Hub",
    "description": "Remove duplicate lines while keeping the first occurrence, with exact, case-insensitive or trimmed comparison modes.",
    "intro": "Clean repeated lines from a text block while preserving the order of first occurrences. Choose whether lines should match exactly, ignore letter case or be compared after trimming surrounding spaces.",
    "formula": "Keep the first line for each comparison key; later lines with an already-seen key are omitted.",
    "example": "Example: exact mode keeps “Apple” and “apple” as separate lines, while case-insensitive mode treats them as duplicates.",
    "assumptions": "Paste non-empty text up to 50,000 characters and select exact, case-insensitive or trimmed comparison.",
    "exclusions": "The tool does not sort lines, merge similar phrases or remove duplicates based on semantic meaning. In trimmed mode the original retained line text is preserved.",
    "faqs": [
      [
        "Which duplicate rule is used?",
        "You choose exact, case-insensitive or trimmed comparison."
      ],
      [
        "Does it keep the first occurrence?",
        "Yes. The first line for each comparison key is retained in its original position."
      ],
      [
        "Does case-insensitive mode change letter case?",
        "No. It compares using lowercase keys but preserves the original text of the first retained line."
      ],
      [
        "Can it find similar but not identical sentences?",
        "No. It removes repeated lines according to the selected comparison rule, not semantic similarity."
      ]
    ]
  },
  "text-compare-diff": {
    "title": "Free Text Compare / Diff Tool: Find Added and Removed Lines | FinPulse Hub",
    "description": "Compare two text blocks and identify unchanged, added and removed lines using a bounded line-based longest common subsequence diff.",
    "intro": "Compare an original text block with an updated version to see which lines were added, removed or left unchanged. The tool uses a line-based longest common subsequence algorithm.",
    "formula": "The diff uses dynamic programming to find a longest common subsequence, with O(n × m) time and a maximum of 200 lines per input.",
    "example": "Example: comparing “Line one\\nLine two” with “Line one\\nLine three” reports one removed line and one added line.",
    "assumptions": "Enter non-empty original and updated text, with no more than 200 lines in either input. Comparison is line-based and preserves line order.",
    "exclusions": "This is not a character-level or syntax-aware diff. Very large files and more than 200 lines per input are outside the supported scope.",
    "faqs": [
      [
        "How are changes identified?",
        "A longest common subsequence algorithm matches unchanged lines and marks remaining lines as added or removed."
      ],
      [
        "Does it compare individual characters?",
        "No. The comparison is line-based; changed lines appear as removed and added lines."
      ],
      [
        "How large can each input be?",
        "Each text block is limited to 200 lines."
      ],
      [
        "Can it compare source code?",
        "Yes, as plain text lines, but it does not parse programming languages or understand syntax."
      ]
    ]
  },
  "whitespace-cleaner": {
    "title": "Free Whitespace Cleaner: Trim Spaces, Blank Lines & Line Endings | FinPulse Hub",
    "description": "Clean pasted text by trimming each line, collapsing repeated spaces, removing blank lines, normalizing line endings or trimming all edges.",
    "intro": "Apply one targeted whitespace transformation to pasted text. Select the cleanup mode to control whether leading/trailing spaces, repeated spaces, blank lines or line-ending differences are changed.",
    "formula": "Output = selected transformation applied to the input text; only the chosen whitespace rule is applied.",
    "example": "Example: trim-lines converts “  alpha  ” and “  beta  ” into “alpha” and “beta” on separate lines.",
    "assumptions": "Paste non-empty text up to 50,000 characters and select one of five cleanup modes.",
    "exclusions": "The tool does not rewrite wording, normalize Unicode characters or infer paragraph structure beyond the selected whitespace operation.",
    "faqs": [
      [
        "Does cleaning alter words?",
        "No. The selected operation changes whitespace only; it does not rewrite text content."
      ],
      [
        "Which cleanup modes are available?",
        "Trim lines, collapse repeated spaces, remove blank lines, normalize line endings and trim all outer whitespace."
      ],
      [
        "Can I preserve line breaks?",
        "Yes. Choose a mode that targets spaces only, or normalize line endings to retain separate lines."
      ],
      [
        "Does it remove every blank line?",
        "Only remove-blank-lines mode removes empty or whitespace-only lines. Other modes leave line breaks according to their rules."
      ]
    ]
  }
,
  "line-sorter": {
    "title": "Free Line Sorter | FinPulse Hub",
    "description": "Sort pasted lines alphabetically or numerically with locale-aware ordering, optional de-duplication and preserved line content.",
    "intro": "Arrange one item per line for alphabetic or numeric review. Choose the sorting mode and whether exact duplicate lines should be removed; the first matching line is retained when de-duplication is enabled.",
    "formula": "Output = sort(input lines, selected locale-aware or numeric comparator); optional exact de-duplication keeps the first occurrence.",
    "example": "Example: numeric input lines 10, 2 and 1 sort to 1, 2 and 10; alphabetical mode instead compares each line as locale-aware text.",
    "assumptions": "Enter non-empty text within the utility's 50,000-character limit. Each line is treated as one item; blank-line handling follows the selected options.",
    "exclusions": "Sorting is not semantic ranking. Numeric mode does not parse arbitrary units, dates or mixed natural-language values; de-duplication is based on the configured exact comparison rule.",
    "faqs": [
      [
        "Can I sort numbers correctly?",
        "Choose numeric sorting for numeric line values; alphabetical sorting compares text according to locale-aware ordering."
      ],
      [
        "Are duplicate lines removed automatically?",
        "No. De-duplication is optional and uses the selected exact comparison behavior."
      ],
      [
        "Does sorting rewrite each line?",
        "No. It changes line order; it does not rewrite the text inside a line."
      ],
      [
        "Can I sort mixed text and numbers?",
        "Yes, but the selected comparator determines ordering; mixed values are not interpreted as a custom data schema."
      ]
    ]
  },
  "text-to-slug-generator": {
    "title": "Free Text-to-Slug Generator | FinPulse Hub",
    "description": "Turn titles into lowercase URL-friendly slugs using Unicode normalization, punctuation cleanup and hyphen-separated words.",
    "intro": "Create a compact slug from a heading or phrase for use in a URL path. The local transformation normalizes Unicode, lowercases text, removes combining marks and joins letter or number groups with hyphens.",
    "formula": "Slug = lowercase(NFKD(input)); remove combining marks and apostrophes; replace non-letter/number runs with hyphens; trim edge hyphens.",
    "example": "Example: “Café résumé tools” becomes “cafe-resume-tools” after diacritic normalization.",
    "assumptions": "Provide non-empty text within the text utility's input limit. Output contains Unicode letters and numbers separated by hyphens where supported by the source algorithm.",
    "exclusions": "A generated slug is not checked against a website's existing URLs, reserved paths, routing rules or database records; uniqueness is not guaranteed.",
    "faqs": [
      [
        "Does the generator remove accents?",
        "It applies NFKD normalization and removes combining marks, so many accented Latin characters become their base letters."
      ],
      [
        "Are spaces converted to hyphens?",
        "Yes. Runs of characters outside Unicode letters and numbers become a single hyphen."
      ],
      [
        "Are generated slugs unique?",
        "No. The tool transforms text only and does not check an existing site's URL inventory."
      ],
      [
        "Can it create a slug from Bangla text?",
        "Unicode letters and script marks are retained, including Bengali vowel signs; confirm that the destination platform supports the resulting URL."
      ]
    ]
  },
  "html-entity-encoder-decoder": {
    "title": "Free HTML Entity Encoder / Decoder | FinPulse Hub",
    "description": "Encode reserved HTML characters or decode supported HTML entities in text, with local processing and no server upload.",
    "intro": "Convert text between literal characters and supported HTML entity references. Encoding is useful when displaying reserved characters as text; decoding converts recognized references back into characters.",
    "formula": "Encode maps reserved characters such as &, <, >, quotes and apostrophes to supported entity forms; decode reverses supported entity references.",
    "example": "Example: the text “A & B” becomes “A &amp; B” in encode mode so the ampersand is represented as an HTML entity.",
    "assumptions": "Paste non-empty text within the utility's size limit and choose encode or decode. Decoding recognizes the entity forms implemented by this utility.",
    "exclusions": "This is not a complete HTML sanitizer, parser or security boundary. Encoding selected characters does not make arbitrary markup safe in every output context.",
    "faqs": [
      [
        "Which characters are encoded?",
        "The encoder handles reserved HTML characters including ampersand, angle brackets, quotation marks and apostrophes."
      ],
      [
        "Does decoding support every HTML entity?",
        "It decodes the supported entity references implemented by the utility; it is not a complete browser entity database."
      ],
      [
        "Does encoding sanitize HTML?",
        "No. It is a text conversion helper, not a complete HTML sanitizer or security control."
      ],
      [
        "Is my text sent to a server?",
        "No. The conversion runs locally in your browser."
      ]
    ]
  },
  "url-encoder-decoder": {
    "title": "Free URL Encoder / Decoder | FinPulse Hub",
    "description": "Encode or decode URL components with percent-encoding validation, including Unicode text, without changing a full URL structure.",
    "intro": "Encode a value for use as a URL component or decode a percent-encoded component back into text. The tool uses the browser's component-level URI functions and reports malformed encoding rather than guessing.",
    "formula": "Encode = encodeURIComponent(input); Decode = decodeURIComponent(input).",
    "example": "Example: encoding the query value “red shoes” as a component produces “red%20shoes”; the full URL separators are not encoded as part of this value.",
    "assumptions": "Enter a non-empty component value within the input limit. Decoding requires valid percent escapes and valid URI component encoding.",
    "exclusions": "Do not apply component encoding blindly to an entire URL containing separators such as : / ? # &. This tool does not validate destinations, domains or URL safety.",
    "faqs": [
      [
        "Should I encode a whole URL?",
        "No. Encode individual path or query components; encoding the full URL would also encode structural separators."
      ],
      [
        "Why does decoding show an error?",
        "Malformed percent escapes or invalid component encoding are rejected instead of being silently repaired."
      ],
      [
        "Does it support Unicode?",
        "Yes. The browser URI component functions encode and decode Unicode text through UTF-8 percent sequences."
      ],
      [
        "Does encoding make a link safe?",
        "No. Encoding is not a destination safety check, URL validator or phishing protection."
      ]
    ]
  },
  "base64-encoder-decoder": {
    "title": "Free Base64 Encoder / Decoder | FinPulse Hub",
    "description": "Encode UTF-8 text to Base64 or decode valid padded Base64 back to UTF-8, with strict validation and local processing.",
    "intro": "Convert text to a Base64 representation or decode Base64 data into UTF-8 text. The encoder first converts text to UTF-8 bytes; the decoder checks Base64 structure and rejects invalid UTF-8 output.",
    "formula": "Encode: UTF-8 bytes are grouped into 6-bit values and mapped to the Base64 alphabet. Decode reverses the mapping and validates UTF-8.",
    "example": "Example: “Hello World” encodes to “SGVsbG8gV29ybGQ=”.",
    "assumptions": "Choose encode or decode and provide non-empty text. Decoding requires correctly padded Base64 and valid UTF-8 bytes; whitespace is ignored by the decoder.",
    "exclusions": "Base64 is an encoding format, not encryption, hashing or compression. It does not protect confidential information.",
    "faqs": [
      [
        "Does Base64 encrypt my text?",
        "No. Base64 is a reversible text encoding and provides no confidentiality or access control."
      ],
      [
        "Can it encode Bangla and emoji?",
        "Yes. The encoder converts Unicode text to UTF-8 bytes before Base64 encoding."
      ],
      [
        "Why is decoded output rejected?",
        "The decoder requires valid padded Base64 and valid UTF-8 text; malformed input or invalid byte sequences produce an error."
      ],
      [
        "Is data uploaded?",
        "No. Encoding and decoding are performed locally in the browser."
      ]
    ]
  },
  "json-formatter-validator": {
    "title": "Free JSON Formatter & Validator | FinPulse Hub",
    "description": "Validate JSON syntax, format it with indentation or compact it into one line, with clear errors for malformed input.",
    "intro": "Paste a JSON value to check whether it follows JSON syntax, then choose readable pretty output or compact output. The formatter parses the input before serializing it again.",
    "formula": "Parsed value = JSON.parse(input); output = JSON.stringify(parsed value, null, indentation) for pretty mode or compact JSON for compact mode.",
    "example": "Example: {\"name\":\"Ada\",\"active\":true} can be pretty-printed with indentation while retaining the same JSON values.",
    "assumptions": "Provide non-empty JSON within the tool's 100,000-character input limit. Input must be valid JSON; choose pretty or compact output.",
    "exclusions": "This checks JSON syntax, not an application's schema, API contract, business rules or security. JavaScript object literals with comments or trailing commas are not JSON.",
    "faqs": [
      [
        "Does JSON allow comments?",
        "No. Standard JSON does not include comments; comment syntax causes parsing to fail."
      ],
      [
        "Can it remove whitespace?",
        "Yes. Compact mode serializes the parsed JSON without optional formatting whitespace."
      ],
      [
        "Does valid JSON mean the data is correct?",
        "No. Syntax validation does not verify required fields, types or application-specific rules."
      ],
      [
        "How large can the input be?",
        "The tool accepts JSON text up to 100,000 characters."
      ]
    ]
  },
  "html-formatter": {
    "title": "Free HTML Formatter | FinPulse Hub",
    "description": "Reformat HTML-like markup by separating adjacent tags onto readable lines, without running or rendering the supplied source.",
    "intro": "Make compact markup easier to scan by inserting line breaks between adjacent tags. This lightweight formatter changes layout whitespace; it is not a full HTML parser or standards validator.",
    "formula": "Formatted output = source markup with adjacent tag boundaries separated by line breaks according to the formatter's simple transformation.",
    "example": "Example: compact “<div><p>Hello</p></div>” markup is split into separate tag lines for easier reading.",
    "assumptions": "Paste non-empty markup within the input limit. The formatter applies a deterministic tag-spacing transformation to the supplied text.",
    "exclusions": "It does not build a DOM, repair malformed HTML, validate accessibility, preserve every whitespace-sensitive text-node nuance or guarantee browser-equivalent formatting.",
    "faqs": [
      [
        "Does the formatter validate HTML?",
        "No. It inserts readable line breaks between markup tags but does not implement full HTML conformance validation."
      ],
      [
        "Will it execute scripts in the input?",
        "No. The supplied source is processed as text and is not executed."
      ],
      [
        "Can it fix broken tags?",
        "No. Malformed markup is not repaired by a standards-aware parser."
      ],
      [
        "Will the output always render identically?",
        "Whitespace can matter in some HTML contexts, so review formatted output before using it in production."
      ]
    ]
  },
  "css-formatter": {
    "title": "Free CSS Formatter | FinPulse Hub",
    "description": "Format compact CSS with readable rule and declaration spacing after basic delimiter checks, without changing styles intentionally.",
    "intro": "Improve the readability of compact CSS by placing selectors, braces and declarations on separate lines. The utility performs lightweight formatting and checks balanced delimiters before returning output.",
    "formula": "Formatted CSS = source text transformed with rule and declaration line breaks after a basic balanced-delimiter check.",
    "example": "Example: “h1{color:red;font-size:2rem}” is laid out as a selector block with one declaration per line.",
    "assumptions": "Enter non-empty CSS within the text limit. The formatter checks common delimiter balance and applies simple formatting rules to the source.",
    "exclusions": "This is not a complete CSS parser, validator, autoprefixer or optimizer. It does not guarantee preservation of every unusual syntax construct or custom property formatting.",
    "faqs": [
      [
        "Does formatting minify CSS?",
        "No. It adds readable spacing and line breaks; use the minifier for conservative whitespace reduction."
      ],
      [
        "Does it validate all CSS syntax?",
        "No. It performs basic delimiter checks, not full CSS grammar or browser compatibility validation."
      ],
      [
        "Will formatting change how styles work?",
        "The tool is designed for formatting, but review output because lightweight transformations are not a formal semantics-preserving compiler."
      ],
      [
        "Is the input executed?",
        "No. CSS is processed as text in the browser and is not applied as a live stylesheet."
      ]
    ]
  },
  "javascript-formatter": {
    "title": "Free JavaScript Formatter | FinPulse Hub",
    "description": "Add readable line breaks to JavaScript source using conservative formatting and delimiter checks; the supplied code is never executed.",
    "intro": "Make compact JavaScript easier to inspect with conservative line breaks around common syntax boundaries. The tool checks strings, comments and delimiters at a basic lexical level and never evaluates the supplied code.",
    "formula": "Formatted output = source text with conservative line breaks after lexical checks for balanced delimiters, strings and block comments.",
    "example": "Example: a compact function body can be split into readable statements and braces without running the function.",
    "assumptions": "Paste non-empty JavaScript source within the text limit. The formatter supports common lexical constructs and rejects unclosed strings, comments or delimiters.",
    "exclusions": "This is not a full ECMAScript parser, transpiler, linter or AST formatter. Complex syntax and formatting edge cases may need a dedicated development tool.",
    "faqs": [
      [
        "Does the formatter execute my JavaScript?",
        "No. It treats the source as text and does not evaluate or run it."
      ],
      [
        "Does it understand every JavaScript syntax feature?",
        "No. It uses conservative lexical checks and line-break transformations rather than a complete ECMAScript parser."
      ],
      [
        "Can it detect every syntax error?",
        "No. Balanced delimiters do not prove that source code is syntactically valid."
      ],
      [
        "Should I review the formatted output?",
        "Yes. Verify the result with your project's parser, tests and linting tools before using it."
      ]
    ]
  },
  "html-css-js-minifier": {
    "title": "Free HTML/CSS/JS Minifier | FinPulse Hub",
    "description": "Apply conservative whitespace and comment reduction to HTML, CSS or JavaScript source without compiler-level optimization.",
    "intro": "Create a more compact text version of selected HTML, CSS or JavaScript source. The tool applies conservative comment and whitespace reduction, with language-specific handling and basic delimiter checks where supported.",
    "formula": "Minified output = source after the selected language's conservative comment and whitespace reduction rules; no AST or compiler optimization is performed.",
    "example": "Example: indentation and some comments in a small CSS rule may be removed to reduce the source text length.",
    "assumptions": "Choose HTML, CSS or JavaScript mode and paste non-empty source within the input limit. The utility uses lightweight text transformations, not a complete language compiler.",
    "exclusions": "It does not guarantee smaller output or full semantic preservation for every edge case. It does not rename variables, optimize expressions, bundle dependencies or transpile code.",
    "faqs": [
      [
        "Does minification always reduce file size?",
        "No. Short inputs or source with little removable whitespace may not become smaller."
      ],
      [
        "Does it perform compiler optimization?",
        "No. It only applies conservative text-level comment and whitespace reductions."
      ],
      [
        "Can I use the output without testing?",
        "No. Review and test the result in your target environment, especially for scripts and whitespace-sensitive markup."
      ],
      [
        "Are scripts executed during minification?",
        "No. Source is processed as text and is never executed by the tool."
      ]
    ]
  },
  "uuid-generator": {
    "title": "Free UUID Generator | FinPulse Hub",
    "description": "Generate one, five or ten UUID version 4 identifiers locally with the Web Crypto API and selectable lowercase or uppercase output.",
    "intro": "Generate random UUID version 4 identifiers for test data, local development and non-secret record IDs. The tool uses the browser Web Crypto API to create random bytes and sets the version and variant bits required by UUID v4.",
    "formula": "UUID v4 uses 128 random bits with the version and variant bit fields set according to the UUID format.",
    "example": "Example: a generated identifier follows the 8-4-4-4-12 hexadecimal group pattern, such as xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx.",
    "assumptions": "Choose 1, 5 or 10 identifiers and lowercase or uppercase display. Generation requires browser support for cryptographic random bytes.",
    "exclusions": "Uniqueness is probabilistic, not mathematically guaranteed. UUIDs are not passwords, authentication tokens or a substitute for a system's security design.",
    "faqs": [
      [
        "Which UUID version is generated?",
        "The tool generates version 4 UUIDs using the browser Web Crypto API."
      ],
      [
        "Can UUID collisions happen?",
        "Yes, but collisions are extremely unlikely with correctly generated UUID v4 values."
      ],
      [
        "How many IDs can I generate at once?",
        "Choose 1, 5 or 10 identifiers."
      ],
      [
        "Are UUIDs suitable as passwords?",
        "No. Use a dedicated secure credential-generation and storage process for passwords or authentication secrets."
      ]
    ]
  },
  "regex-tester": {
    "title": "Free Regex Tester (safe local matching) | FinPulse Hub",
    "description": "Test a bounded regular-expression pattern against short local text, with supported flags and conservative rejection of risky constructs.",
    "intro": "Check how a regular expression matches a short sample of text. Matching runs locally in the browser, with limits on pattern and sample size plus conservative checks that reject several commonly risky constructs.",
    "formula": "Matches = ECMAScript regular-expression results for the selected flags, subject to input limits and pre-checks.",
    "example": "Example: the pattern “\\d+” finds digit sequences such as “123” in a sample string.",
    "assumptions": "Use a pattern up to 128 characters and sample text up to 2,000 characters. Choose from the supported g, i and m flag combinations.",
    "exclusions": "Pattern checks are heuristic and are not a formal ReDoS guarantee. Unsupported constructs, browser regex behavior and catastrophic patterns are not exhaustively analyzed.",
    "faqs": [
      [
        "Does matching happen on a server?",
        "No. The regular expression is compiled and tested locally in your browser."
      ],
      [
        "Does the tester guarantee protection from ReDoS?",
        "No. It rejects common risky patterns and limits input size, but cannot prove every pattern safe."
      ],
      [
        "Which flags are available?",
        "Supported combinations use global, case-insensitive and multiline flags: g, i and m."
      ],
      [
        "Why might a pattern be rejected?",
        "The utility blocks selected unsupported or potentially expensive constructs and reports invalid regular-expression syntax."
      ]
    ]
  },
  "color-code-converter": {
    "title": "Free Color Code Converter (HEX/RGB/HSL) | FinPulse Hub",
    "description": "Convert opaque color values between HEX, RGB and HSL notation, with channel and percentage range validation.",
    "intro": "Convert an opaque color from HEX, RGB or HSL notation and review its equivalent values in the other formats. The converter validates channel ranges and rounds the displayed HSL values.",
    "formula": "HEX channels map to RGB values from 0–255; RGB is normalized to 0–1 and converted to HSL using hue, saturation and lightness relationships.",
    "example": "Example: HEX #23805a corresponds to RGB 35, 128, 90 and an approximately equivalent HSL color.",
    "assumptions": "Enter a valid three- or six-digit HEX value, RGB channels from 0 to 255, or HSL hue 0–360 with saturation and lightness 0–100%.",
    "exclusions": "Only opaque colors are supported. Alpha transparency, named CSS colors, color profiles, gamut mapping and perceptual color difference are outside the tool's scope.",
    "faqs": [
      [
        "Which color formats are supported?",
        "The converter accepts HEX, RGB and HSL notation."
      ],
      [
        "Can it convert transparent colors?",
        "No. The tool handles opaque color values and does not preserve alpha transparency."
      ],
      [
        "Are HSL values exact?",
        "Displayed HSL values are rounded, so converting back may produce small rounding differences."
      ],
      [
        "Does it support CSS color names?",
        "No. Enter a supported HEX, RGB or HSL value rather than a named color."
      ]
    ]
  },
  "unix-timestamp-unit-helper": {
    "title": "Free Unix Timestamp Unit Helper | FinPulse Hub",
    "description": "Scale safe-integer Unix timestamp quantities between seconds and milliseconds without converting dates or time zones.",
    "intro": "Convert a numeric timestamp quantity between seconds and milliseconds when an API or data field uses a different unit. This helper performs unit scaling only; it does not interpret the value as a calendar date.",
    "formula": "Milliseconds = seconds × 1,000; seconds = milliseconds ÷ 1,000.",
    "example": "Example: 1,735,689,600 seconds scales to 1,735,689,600,000 milliseconds.",
    "assumptions": "Enter a non-negative safe integer and select seconds-to-milliseconds or milliseconds-to-seconds. The converted result must remain within the supported safe integer range.",
    "exclusions": "No calendar date, timezone, daylight-saving adjustment or timestamp validity range is calculated. The tool does not determine whether a source system uses seconds or milliseconds.",
    "faqs": [
      [
        "Does this convert a timestamp into a date?",
        "No. It only multiplies or divides a numeric quantity by 1,000."
      ],
      [
        "Can I enter decimal values?",
        "No. Input must be a safe integer."
      ],
      [
        "How do I know which unit my API expects?",
        "Check the API documentation or data contract; the helper cannot infer the unit reliably."
      ],
      [
        "Can conversion overflow?",
        "Yes. Values outside the supported safe-integer range are rejected."
      ]
    ]
  },
  "markdown-previewer": {
    "title": "Free Markdown Previewer | FinPulse Hub",
    "description": "Preview a supported Markdown subset with headings, paragraphs, lists and horizontal rules; raw HTML is escaped, not executed.",
    "intro": "Preview simple Markdown content in the browser or switch to plain-text mode. The renderer supports headings, paragraphs, unordered lists and horizontal rules, while escaping raw HTML rather than executing it.",
    "formula": "Preview HTML = safe local rendering of supported Markdown blocks; raw HTML characters are escaped before display.",
    "example": "Example: “# Title” becomes a heading, and lines beginning with a hyphen become list items in rendered mode.",
    "assumptions": "Enter non-empty Markdown within the 12,000-character limit and choose rendered or plain mode. Only the documented subset is formatted.",
    "exclusions": "Tables, fenced code blocks, nested Markdown, inline emphasis and full CommonMark/GFM compatibility are not guaranteed. Raw HTML is not rendered as active markup.",
    "faqs": [
      [
        "Is raw HTML executed?",
        "No. Raw HTML is escaped and displayed as text rather than inserted as active markup."
      ],
      [
        "Which Markdown features are supported?",
        "Headings, paragraphs, unordered lists and horizontal rules are supported by the small local parser."
      ],
      [
        "Does it support GitHub Flavored Markdown tables?",
        "No. The previewer does not claim full GFM or CommonMark compatibility."
      ],
      [
        "Can I view the original text?",
        "Yes. Select plain mode to show the source as escaped plain text."
      ]
    ]
  },
  "gpa-calculator": {
    "title": "Free GPA Calculator | FinPulse Hub",
    "description": "Calculate credit-weighted term GPA from grade rows using illustrative US 4.0 or Bangladesh 5.0 grade-point mappings.",
    "intro": "Estimate a term GPA by entering one grade and credit value per course. Select the illustrative US 4.0 or Bangladesh 5.0 mapping, then review the weighted grade-point total and credit sum.",
    "formula": "GPA = Σ(grade points × course credits) ÷ Σ(course credits).",
    "example": "Example: on the illustrative US 4.0 profile, A (3 credits), B+ (3) and A− (2) give (4.0×3 + 3.3×3 + 3.7×2) ÷ 8 = 3.66 GPA.",
    "assumptions": "Enter rows in GRADE,CREDITS format, using supported grade labels and positive credits. Select one grade profile and use it consistently for every course.",
    "exclusions": "Grade mappings, plus/minus rules, repeat-course treatment, rounding and credit exclusions vary by institution. The built-in profiles are examples, not official determinations.",
    "faqs": [
      [
        "Which GPA scales are included?",
        "The calculator includes illustrative US 4.0 and Bangladesh 5.0 grade-point mappings."
      ],
      [
        "Are all courses weighted equally?",
        "No. Each grade-point value is multiplied by its course credits before the total is divided by total credits."
      ],
      [
        "Can I mix 4.0 and 5.0 grades?",
        "No. Choose one profile and apply it consistently to all rows."
      ],
      [
        "Will this match my university transcript exactly?",
        "Not necessarily. Confirm your institution's grade points, repeat rules and rounding policy."
      ]
    ]
  },
  "cgpa-calculator": {
    "title": "Free CGPA Calculator | FinPulse Hub",
    "description": "Update cumulative GPA using previous CGPA, completed credits, semester GPA and new credits on the same 4.0 or 5.0 scale.",
    "intro": "Combine an existing cumulative GPA with a new semester GPA using credit-weighted averaging. Both GPA values must use the same selected maximum scale, and the calculation assumes all credits count equally.",
    "formula": "New CGPA = (previous CGPA × completed credits + semester GPA × semester credits) ÷ (completed credits + semester credits).",
    "example": "Example: (3.2×45 + 3.7×15) ÷ 60 = 3.325 updated CGPA after a 3.7 semester across 15 new credits.",
    "assumptions": "Enter valid previous and semester GPA values within the selected 4.0 or 5.0 scale, plus positive completed and semester credits.",
    "exclusions": "Institution-specific grade replacement, excluded courses, transfer credits, pass/fail credits and rounding policies are not modeled.",
    "faqs": [
      [
        "Is CGPA a simple average of two GPA values?",
        "No. Each GPA is weighted by its associated credits before calculating the combined average."
      ],
      [
        "Can I combine a 4.0 GPA with a 5.0 GPA?",
        "No. Both values must use the same maximum GPA scale."
      ],
      [
        "Are repeated courses handled?",
        "No. The calculation assumes all entered credits count in the combined credit total."
      ],
      [
        "Why does my official CGPA differ?",
        "Your institution may apply course exclusions, repeat rules, credit weighting or rounding not represented here."
      ]
    ]
  },
  "grade-calculator": {
    "title": "Free Grade Calculator | FinPulse Hub",
    "description": "Convert earned marks into a percentage and an illustrative US A–F or Bangladesh letter grade profile.",
    "intro": "Enter marks earned and maximum marks to calculate a percentage, then select an illustrative US or Bangladesh letter-grade profile. The result shows the numeric percentage and the profile's mapped grade.",
    "formula": "Percentage = earned marks ÷ maximum marks × 100; the selected example profile maps that percentage to a letter grade.",
    "example": "Example: 76 marks out of 100 equals 76%; on the built-in Bangladesh example profile this maps to grade A, while other institutions may use different thresholds.",
    "assumptions": "Earned marks must be between zero and the positive maximum. The selected profile uses fixed example thresholds and does not apply a curve.",
    "exclusions": "The thresholds are not universal and may not match a school, examination board, university or course syllabus. No moderation, scaling or weighted components are applied.",
    "faqs": [
      [
        "Are the grade thresholds official?",
        "No. The US and Bangladesh profiles are illustrative examples; check the applicable institution or examination board."
      ],
      [
        "Can earned marks exceed the maximum?",
        "No. The calculator rejects earned marks greater than the total marks."
      ],
      [
        "Does it calculate weighted coursework?",
        "No. It converts one marks total; use a weighted-grade calculation for separate component weights."
      ],
      [
        "Does it apply a grading curve?",
        "No. The percentage is mapped directly to the selected example thresholds."
      ]
    ]
  },
  "exam-percentage-calculator": {
    "title": "Free Exam Percentage Calculator | FinPulse Hub",
    "description": "Calculate exam percentage from marks obtained and total marks, with selectable zero, one or two decimal places.",
    "intro": "Find the percentage represented by marks obtained in an exam or assessment. Choose the number of decimal places for display; the tool reports a numeric percentage and does not assign a letter grade.",
    "formula": "Exam percentage = marks obtained ÷ total marks × 100.",
    "example": "Example: 76 marks out of 100 gives 76%; 63 out of 80 gives 78.75% before display rounding.",
    "assumptions": "Enter non-negative marks obtained and a positive total. Earned marks cannot exceed the maximum, and display precision is 0, 1 or 2 decimal places.",
    "exclusions": "No grade threshold, weighting, moderation, penalty, curve or institution-specific policy is applied.",
    "faqs": [
      [
        "Does the calculator assign a letter grade?",
        "No. It returns a numeric percentage only."
      ],
      [
        "Can I choose decimal places?",
        "Yes. Choose zero, one or two decimal places for the displayed result."
      ],
      [
        "Can marks obtained exceed total marks?",
        "No. The calculator rejects that input."
      ],
      [
        "How do I calculate a weighted course grade?",
        "Use the Weighted Grade Calculator when separate components have different percentage weights."
      ]
    ]
  },
  "marks-required-calculator": {
    "title": "Free Marks Required Calculator | FinPulse Hub",
    "description": "Calculate additional marks needed on remaining assessments to reach a target overall percentage and check whether it is attainable.",
    "intro": "Estimate how many marks are needed from the remaining available points to reach a target overall percentage. The tool compares the required points with the remaining maximum and identifies when the target cannot be reached.",
    "formula": "Required additional marks = target percentage × (earned marks + remaining maximum) − earned marks.",
    "example": "Example: with 320 marks already earned and 200 marks remaining, a 75% target requires 70 additional marks.",
    "assumptions": "Enter non-negative marks already earned, a positive remaining maximum and a target from 0% to 100%. All marks are treated as one combined points total.",
    "exclusions": "The tool does not model weighted assessment categories, grade caps, bonus marks, dropped assignments or different denominators across components.",
    "faqs": [
      [
        "What if the required marks exceed the remaining maximum?",
        "The result indicates that the target is not attainable from the remaining marks alone."
      ],
      [
        "What if I have already reached the target?",
        "The additional marks required are zero."
      ],
      [
        "Are assessment weights included?",
        "No. It assumes one combined points total; separate weights require a weighted grade model."
      ],
      [
        "Does this predict my final grade?",
        "No. It calculates the marks threshold implied by the entered totals and target percentage."
      ]
    ]
  },
  "weighted-grade-calculator": {
    "title": "Free Weighted Grade Calculator | FinPulse Hub",
    "description": "Calculate a course percentage from four component scores and weights, validating that all component weights total 100%.",
    "intro": "Combine up to four assessment component percentages using their course weights. Enter each component score and weight, then review the weighted contribution and overall grade; the weights must total 100%.",
    "formula": "Weighted grade = Σ(component score × component weight) ÷ 100, with total component weight = 100%.",
    "example": "Example: scores of 88%, 78%, 92% and 85% with weights of 20%, 20%, 30% and 30% produce a weighted course grade of 86.30%.",
    "assumptions": "Enter four component scores from 0% to 100% and non-negative weights from 0% to 100%. The four weights must total exactly 100% within the tool's validation tolerance.",
    "exclusions": "The tool does not convert raw marks into percentages, apply grade curves, handle bonus points or infer missing component weights.",
    "faqs": [
      [
        "Why must weights total 100%?",
        "The calculator expects a complete course weighting plan, so the component weights must add to 100%."
      ],
      [
        "Can I enter raw marks directly?",
        "Enter each component as a percentage first; raw marks with different maxima are not normalized automatically."
      ],
      [
        "Can a component have zero weight?",
        "Yes. A zero-weight component contributes nothing, but the four weights must still total 100%."
      ],
      [
        "Does the result include a letter grade?",
        "No. It calculates the combined weighted percentage."
      ]
    ]
  },
  "final-exam-grade-calculator": {
    "title": "Free Final Exam Grade Calculator | FinPulse Hub",
    "description": "Estimate the final-exam percentage needed to reach a target overall grade from the current grade and final exam weight.",
    "intro": "Calculate the score required on a final exam to reach a desired overall percentage. The calculation treats the current grade as the weighted result for completed work and uses the entered final-exam share.",
    "formula": "Required final score = [target overall grade − current grade × (1 − final exam weight)] ÷ final exam weight.",
    "example": "Example: a current grade of 84%, a final worth 30% and a target of 90% require a 104% final score, so the target is not attainable through the final alone.",
    "assumptions": "Enter current grade, target and final weight as percentages from 0% to 100%; final weight must be greater than zero.",
    "exclusions": "The calculator does not model extra credit, category weighting inside completed work, dropped scores, grade curves or institutional rounding.",
    "faqs": [
      [
        "What does current grade mean?",
        "Enter the weighted grade for all completed coursework before the final exam."
      ],
      [
        "What if the required final score is over 100%?",
        "The target is not attainable from the final exam alone under the entered assumptions."
      ],
      [
        "Can final exam weight be zero?",
        "No. A positive final weight is required to solve for the needed score."
      ],
      [
        "Does it include extra credit?",
        "No. Extra credit and special grading rules are outside this simplified weighted-average model."
      ]
    ]
  },
  "semester-gpa-planner": {
    "title": "Free Semester GPA Planner | FinPulse Hub",
    "description": "Estimate the GPA required across upcoming credits to reach a target cumulative GPA on a selected 4.0 or 5.0 scale.",
    "intro": "Plan a future semester or group of credits by solving for the average GPA needed to reach a target cumulative GPA. The calculation uses the current CGPA, completed credits and upcoming credits on one selected scale.",
    "formula": "Required upcoming GPA = [target CGPA × (completed credits + upcoming credits) − current CGPA × completed credits] ÷ upcoming credits.",
    "example": "Example: with a 3.2 CGPA over 45 credits and 15 upcoming credits, reaching 3.5 overall requires a 4.40 GPA across those credits—above a 4.0 scale maximum.",
    "assumptions": "Enter a current CGPA and target within the selected scale, positive completed credits and positive upcoming credits. All credits are assumed to count equally.",
    "exclusions": "Course repeats, grade replacement, transfer-credit rules, variable credit weighting and institutional exclusions are not modeled.",
    "faqs": [
      [
        "Can the required GPA be higher than the scale maximum?",
        "Yes. The output can show that a target requires more than the selected scale allows."
      ],
      [
        "Does the planner assume all credits count?",
        "Yes. It assumes completed and upcoming credits are included equally in the cumulative average."
      ],
      [
        "Can I mix 4.0 and 5.0 scales?",
        "No. Current CGPA, target and required GPA must use the same selected scale."
      ],
      [
        "Are course-repeat rules included?",
        "No. Verify your institution's repeat, replacement and transfer-credit rules separately."
      ]
    ]
  },
  "attendance-percentage-calculator": {
    "title": "Free Attendance Percentage Calculator | FinPulse Hub",
    "description": "Calculate current class attendance and estimate how many remaining classes must be attended to reach a target percentage.",
    "intro": "Calculate attendance from classes attended and held, then estimate the number of remaining classes that must be attended to reach a target rate. The model assumes each class has equal weight.",
    "formula": "Current attendance = attended ÷ held × 100. Future classes needed = ceil(target% × (held + remaining) − attended).",
    "example": "Example: 32 of 40 classes attended is 80%; with 10 classes remaining, a 90% target would require 13 more attendances and is therefore unattainable.",
    "assumptions": "Enter a positive number of classes held, attended classes no greater than held, remaining classes and a target percentage from 0% to 100%.",
    "exclusions": "Institutional rules for excused absences, course sessions, late arrivals, weighted labs and minimum attendance exceptions are not represented.",
    "faqs": [
      [
        "Can the target be unattainable?",
        "Yes. If the required number of future attended classes exceeds the remaining schedule, the target cannot be reached."
      ],
      [
        "Are all classes weighted equally?",
        "Yes. Each class is treated as one equal attendance unit."
      ],
      [
        "Are excused absences handled specially?",
        "No. Enter the attendance counts according to the policy that applies to your course."
      ],
      [
        "Does it predict future attendance?",
        "No. It shows how many remaining classes would need to be attended under the entered schedule."
      ]
    ]
  },
  "study-time-planner": {
    "title": "Free Study Time Planner | FinPulse Hub",
    "description": "Divide a total study-time goal across available days and sessions, with break time reported separately from focused study.",
    "intro": "Turn a total study-hours target into a daily and per-session time allocation. Set the number of available days, sessions per day and optional break minutes to review the planned schedule.",
    "formula": "Minutes per session = total study hours × 60 ÷ (days × sessions per day). Total break minutes = days × (sessions per day − 1) × break minutes.",
    "example": "Example: 20 study hours across 5 days and 2 sessions per day gives 120 minutes of focused study per session.",
    "assumptions": "Enter positive study hours, whole-number days and sessions per day, and a break duration from zero to 60 minutes.",
    "exclusions": "This is a time-allocation calculator, not a learning-outcome predictor. It does not model subject difficulty, fatigue, spaced repetition or personal schedules.",
    "faqs": [
      [
        "Are breaks included in study hours?",
        "No. Break time is calculated and displayed separately from focused study time."
      ],
      [
        "Can I plan several sessions per day?",
        "Yes. Enter the number of sessions per day within the supported range."
      ],
      [
        "Does the plan guarantee better results?",
        "No. It divides time mathematically and does not measure learning or retention."
      ],
      [
        "Can I use a fractional number of days?",
        "No. The number of days and sessions per day must be whole numbers."
      ]
    ]
  },
  "reading-schedule-planner": {
    "title": "Free Reading Schedule Planner | FinPulse Hub",
    "description": "Plan pages per day and estimated reading time from a total page count, available days, reading pace and daily sessions.",
    "intro": "Create a simple reading plan from a book or document's page count. Enter the days available, estimated pages per hour and sessions per day to calculate daily and per-session page targets and time.",
    "formula": "Pages per day = total pages ÷ days. Minutes per day = (pages per day ÷ pages per hour) × 60. Pages per session = pages per day ÷ sessions.",
    "example": "Example: 240 pages over 12 days and 2 sessions per day gives 20 pages per day or 10 pages per session; at 30 pages per hour, that is about 40 minutes daily.",
    "assumptions": "Enter a positive page count, whole-number days and sessions per day, and a positive reading speed in pages per hour.",
    "exclusions": "The estimate assumes a constant average pace and does not account for page density, diagrams, note-taking, comprehension checks or review time.",
    "faqs": [
      [
        "Are all pages assumed to take the same time?",
        "Yes. The estimate uses one average pages-per-hour pace for the entire reading plan."
      ],
      [
        "Can I divide the daily target into sessions?",
        "Yes. The daily page target is divided by the selected number of sessions."
      ],
      [
        "Does the plan include revision time?",
        "No. Review, note-taking and comprehension activities are not included."
      ],
      [
        "What if my actual pace changes?",
        "Update the pages-per-hour value or available days and recalculate the plan."
      ]
    ]
  },
  "assignment-grade-tracker": {
    "title": "Free Assignment Grade Tracker | FinPulse Hub",
    "description": "Track assignment marks from named rows and calculate the pooled percentage from total earned and maximum points.",
    "intro": "Summarize assignment results by entering one row per task in NAME,EARNED,MAXIMUM format. The tracker checks row values and duplicate names, then pools all earned points against all possible points.",
    "formula": "Combined percentage = Σ(earned marks) ÷ Σ(maximum marks) × 100.",
    "example": "Example: an essay scored 85/100 and a quiz scored 18/20 combine to 103/120, or approximately 85.83%.",
    "assumptions": "Enter up to 50 uniquely named rows. Each row needs a name, earned marks and positive maximum marks; earned marks cannot exceed the row maximum.",
    "exclusions": "This is a pooled raw-points calculation, not an equal-weight average. It does not apply category weights, dropped assignments, late penalties or bonus-point rules.",
    "faqs": [
      [
        "Are all assignments equally weighted?",
        "No. Raw points are pooled, so an assignment with a larger maximum score contributes more to the total."
      ],
      [
        "Can assignment names repeat?",
        "No. Names must be unique after case normalization."
      ],
      [
        "Can I track weighted categories?",
        "Use the Weighted Grade Calculator for explicit percentage weights across components."
      ],
      [
        "What happens if earned marks exceed the maximum?",
        "The row is rejected so the combined percentage is not calculated from invalid marks."
      ]
    ]
  },
  "concrete-volume-calculator": {
    "title": "Free Concrete Volume Calculator | FinPulse Hub",
    "description": "Estimate rectangular concrete volume for a slab, footing or beam, with a user-entered waste allowance and metric or imperial dimensions.",
    "intro": "Estimate the geometric concrete volume for a rectangular slab, footing or beam. Select the dimension unit, enter length, width and thickness or depth, then add an optional waste allowance to the order estimate.",
    "formula": "Base volume = length × width × thickness. Order estimate = base volume × (1 + waste allowance ÷ 100), converted to cubic metres when dimensions are in feet.",
    "example": "Example: a 6 m × 4 m slab at 0.15 m thickness has a base volume of 3.6 m³ before any waste allowance.",
    "assumptions": "Enter positive rectangular dimensions, select metres or feet and choose a waste percentage within the tool's supported range.",
    "exclusions": "This is a volume estimate only. It does not design reinforcement, structural dimensions, foundations, mix strength, formwork or construction methods.",
    "faqs": [
      [
        "Can I calculate slabs, footings and beams?",
        "Yes. The project type is a label; the calculation uses the entered rectangular dimensions."
      ],
      [
        "Does it include a waste allowance?",
        "Yes. Enter a percentage to increase the base geometric volume for an order estimate."
      ],
      [
        "Does it calculate reinforcement steel?",
        "No. Reinforcement and structural design are outside the calculator's scope."
      ],
      [
        "Should I order the exact calculated volume?",
        "Verify dimensions, site conditions, supplier rounding and project specifications before ordering."
      ]
    ]
  },
  "brick-quantity-estimator": {
    "title": "Free Brick Quantity Estimator | FinPulse Hub",
    "description": "Estimate brick count from net wall area, brick dimensions, mortar joint thickness and a user-entered waste allowance.",
    "intro": "Estimate the number of bricks for a uniform rectangular wall. The calculator subtracts openings, includes the entered mortar-joint dimensions in the brick module area and rounds the quantity up after waste.",
    "formula": "Net wall area = wall length × wall height − openings. Module area = (brick length + joint) × (brick height + joint). Quantity = ceil(net area ÷ module area × (1 + waste%)).",
    "example": "Example: a 5 m × 3 m wall with 1.5 m² of openings has 13.5 m² net area; 19×9 cm bricks with 10 mm joints and 5% waste estimate 709 bricks.",
    "assumptions": "Enter positive wall and brick dimensions, openings smaller than gross wall area, joint thickness and a waste allowance within supported limits.",
    "exclusions": "The estimate does not calculate mortar volume, bond pattern, lintels, piers, cuts, breakage by location or structural requirements.",
    "faqs": [
      [
        "Are mortar joints included?",
        "Yes. The joint thickness is added to brick length and height to form the repeating module area."
      ],
      [
        "Does the calculator estimate mortar quantity?",
        "No. It estimates brick count only."
      ],
      [
        "Can openings exceed the wall area?",
        "No. Openings must be smaller than the gross rectangular wall area."
      ],
      [
        "Are brick dimensions standardized?",
        "No. Enter the actual brick dimensions and joint size for the project."
      ]
    ]
  },
  "cement-sand-aggregate-estimator": {
    "title": "Free Cement / Sand / Aggregate Estimator | FinPulse Hub",
    "description": "Estimate cement, sand and coarse aggregate quantities from wet volume, a user-entered mix ratio, dry-volume factor and bag mass.",
    "intro": "Estimate ingredient quantities for a nominal concrete mix by entering wet volume, cement:sand:aggregate parts, dry-volume factor and cement bag mass. The tool allocates dry volume by the selected parts and estimates cement bags.",
    "formula": "Dry volume = wet volume × dry-volume factor. Each material volume = dry volume × its ratio parts ÷ total parts. Cement mass uses the configured density before rounding bags up.",
    "example": "Example: 1 m³ wet volume at a 1.54 dry factor and 1:2:4 ratio gives 1.54 m³ dry volume: 0.22 m³ cement, 0.44 m³ sand and 0.88 m³ aggregate; at 1,440 kg/m³, that is about 317 kg cement.",
    "assumptions": "Enter positive wet volume, valid positive mix parts, a dry-volume factor from the supported range and a positive cement bag mass.",
    "exclusions": "This is a nominal quantity estimate, not a structural mix design or a specification for strength, water-cement ratio, admixtures, grading, moisture correction or site quality control.",
    "faqs": [
      [
        "Does a 1:2:4 ratio suit every project?",
        "No. Follow the project's engineer-approved mix design and applicable construction standards."
      ],
      [
        "Why is dry volume larger than wet volume?",
        "Loose ingredients contain voids; the selected dry-volume factor estimates the additional loose material volume."
      ],
      [
        "How are cement bags calculated?",
        "The estimated cement volume is converted using the tool's assumed cement density and divided by the entered bag mass, then rounded up."
      ],
      [
        "Are sand and aggregate moisture corrections included?",
        "No. Supplier-specific bulk density, moisture and material grading are not modeled."
      ]
    ]
  },
  "paint-quantity-calculator": {
    "title": "Free Paint Quantity Calculator | FinPulse Hub",
    "description": "Estimate paint litres from net surface area, manufacturer coverage, number of coats and a user-entered waste allowance.",
    "intro": "Estimate the paint volume for a surface by combining its net paintable area, coverage per litre and number of coats. Add a waste allowance to account for the chosen purchasing margin.",
    "formula": "Paint litres = net area × number of coats ÷ coverage per litre × (1 + waste percentage ÷ 100).",
    "example": "Example: 45 m² at 10 m² per litre with two coats and 10% allowance requires about 9.9 litres.",
    "assumptions": "Enter positive paintable area and coverage, a positive whole number of coats and a waste percentage within the supported range.",
    "exclusions": "Coverage varies with paint type, substrate, surface texture, application method and preparation. The estimate does not guarantee finish quality or account for primer unless included in the inputs.",
    "faqs": [
      [
        "How is paint quantity calculated?",
        "The calculator multiplies area by coats, divides by coverage per litre and adds the selected waste allowance."
      ],
      [
        "Does it account for rough surfaces?",
        "Only through the coverage value you enter; use the paint manufacturer's guidance for the actual surface."
      ],
      [
        "Are multiple coats included?",
        "Yes. Enter the number of coats to multiply the required paint volume."
      ],
      [
        "Is the result a guaranteed amount?",
        "No. It is a purchasing estimate; site conditions and product coverage can change actual usage."
      ]
    ]
  },
  "tile-quantity-calculator": {
    "title": "Free Tile Quantity Calculator | FinPulse Hub",
    "description": "Estimate tile count from the area to cover, tile length and width, plus a cutting and breakage allowance.",
    "intro": "Estimate the number of tiles needed for a measured floor or wall area. The tool converts tile dimensions from centimetres to square metres, calculates the base count and rounds up after the selected waste allowance.",
    "formula": "Tile area (m²) = length (cm) ÷ 100 × width (cm) ÷ 100. Tile count = ceil(net area ÷ tile area × (1 + waste% ÷ 100)).",
    "example": "Example: each 60 cm × 60 cm tile covers 0.36 m²; for 10 m² with 10% allowance, the estimate rounds up to 31 tiles.",
    "assumptions": "Enter positive net tiled area and tile dimensions, plus a waste percentage within the supported range.",
    "exclusions": "The estimate does not plan tile layout, grout joints, pattern offsets, room geometry, pack rounding or supplier-specific spare-tile recommendations.",
    "faqs": [
      [
        "Are tile dimensions entered in centimetres?",
        "Yes. The tool converts the entered length and width from centimetres to square metres."
      ],
      [
        "Does it include cutting waste?",
        "Yes. Add a waste percentage for cuts, breakage and layout allowance."
      ],
      [
        "Does it calculate whole packs?",
        "No. It estimates tile count; check the supplier's pack quantity and round to whole packs separately."
      ],
      [
        "Does tile pattern affect the estimate?",
        "Yes. Diagonal layouts, room shape and pattern matching can require additional tiles beyond a simple area estimate."
      ]
    ]
  },
  "flooring-material-estimator": {
    "title": "Free Flooring Material Estimator | FinPulse Hub",
    "description": "Estimate flooring packs from net floor area, pack coverage and a waste allowance, with selectable flooring material type.",
    "intro": "Estimate how many flooring packs are needed for a measured area. Enter the coverage stated on the pack and a waste allowance; the tool rounds up to whole packs and labels the selected material type.",
    "formula": "Required packs = ceil(net floor area × (1 + waste allowance ÷ 100) ÷ coverage per pack).",
    "example": "Example: 35 m² of flooring at 2.2 m² per pack with 8% allowance requires 18 packs after rounding up.",
    "assumptions": "Enter positive floor area and pack coverage, a supported waste allowance and one of the available flooring material labels.",
    "exclusions": "The estimate does not assess subfloor condition, underlay, adhesives, installation direction, thresholds, stairs, pack color batches or manufacturer installation requirements.",
    "faqs": [
      [
        "How are packs rounded?",
        "The adjusted area is divided by pack coverage and rounded up to the next whole pack."
      ],
      [
        "Which flooring types can I select?",
        "The tool includes laminate, vinyl, engineered wood and carpet tile labels."
      ],
      [
        "Does material type change the formula?",
        "No. The estimate uses area and pack coverage; the type is recorded as a selected material label."
      ],
      [
        "Does it include underlay or adhesive?",
        "No. Those materials need separate quantities based on product instructions and site conditions."
      ]
    ]
  },
  "roofing-area-calculator": {
    "title": "Free Roofing Area Calculator | FinPulse Hub",
    "description": "Estimate sloped rectangular roof area from building dimensions, rise and run, overhang and a material allowance.",
    "intro": "Estimate a simple sloped roof surface from a rectangular building footprint. The tool applies a pitch slope factor to the footprint including overhang, then adds the entered material allowance.",
    "formula": "Slope factor = √(1 + (rise ÷ run)²). Adjusted roof area = (length + 2 × overhang) × (width + 2 × overhang) × slope factor × (1 + waste% ÷ 100).",
    "example": "Example: a 12 m × 8 m rectangular footprint with a 4:12 pitch has about 101.19 m² of sloped roof area before overhang and waste.",
    "assumptions": "Enter positive building dimensions, roof rise and horizontal run, non-negative overhang and a supported material allowance.",
    "exclusions": "The model assumes a simple rectangular roof plane and does not measure hips, valleys, dormers, multiple slopes, penetrations, structural capacity or safe installation requirements.",
    "faqs": [
      [
        "How does roof pitch affect area?",
        "The rise-to-run ratio determines a slope factor that increases surface area above the horizontal footprint."
      ],
      [
        "Are overhangs included?",
        "Yes. The entered overhang is added to both sides of each footprint dimension."
      ],
      [
        "Does it handle hip or valley roofs?",
        "No. Complex roof shapes and multiple planes require separate measurements."
      ],
      [
        "Can I use this for structural design?",
        "No. It is an area estimate only; use qualified project measurements and specifications for construction decisions."
      ]
    ]
  },
  "room-area-calculator": {
    "title": "Free Room Area Calculator | FinPulse Hub",
    "description": "Calculate rectangular room floor area and perimeter using consistent metre or foot dimensions.",
    "intro": "Calculate the floor area and perimeter of a rectangular room from its length and width. Select metres or feet and keep both dimensions in the same unit.",
    "formula": "Area = length × width. Perimeter = 2 × (length + width).",
    "example": "Example: a 5 m by 4 m rectangular room has 20 m² of floor area and a 18 m perimeter.",
    "assumptions": "Enter positive room length and width in the same selected unit. The formula assumes a rectangle with perpendicular sides.",
    "exclusions": "Irregular, L-shaped or angled rooms are not modeled as one rectangle; split them into simpler shapes and add the areas separately.",
    "faqs": [
      [
        "Does it calculate a rectangular room?",
        "Yes. It multiplies length by width and calculates the perimeter of the rectangle."
      ],
      [
        "Can I use feet instead of metres?",
        "Yes. Select feet and enter both dimensions in feet."
      ],
      [
        "How do I calculate an L-shaped room?",
        "Divide the floor plan into non-overlapping rectangles, calculate each area and add them."
      ],
      [
        "Does it include wall thickness?",
        "No. It calculates the floor dimensions entered and does not add wall thickness or alcoves."
      ]
    ]
  },
  "wall-area-calculator": {
    "title": "Free Wall Area Calculator | FinPulse Hub",
    "description": "Estimate gross wall area and net paintable or finish area after subtracting measured door and window openings.",
    "intro": "Estimate the surface area of one or more equivalent wall runs and subtract the combined area of doors and windows. Enter total wall length, height, number of runs and opening area.",
    "formula": "Gross wall area = combined wall length × wall height × wall runs. Net wall area = gross wall area − total openings.",
    "example": "Example: 18 m of wall length at 2.8 m height gives 50.4 m² gross area; subtracting 5 m² of openings leaves 45.4 m² net.",
    "assumptions": "Enter positive combined wall length and height, a positive number of equivalent runs and opening area no greater than gross wall area.",
    "exclusions": "This is an area calculation, not a material take-off or structural assessment. It does not infer openings, irregular wall shapes, reveals or surface preparation.",
    "faqs": [
      [
        "What is gross wall area?",
        "It is combined wall length multiplied by height and the number of equivalent wall runs."
      ],
      [
        "How is net wall area calculated?",
        "The total measured door and window area is subtracted from gross wall area."
      ],
      [
        "Can openings be larger than the wall area?",
        "No. The input must leave a non-negative net area."
      ],
      [
        "Does it include wall returns or reveals?",
        "No. Measure and add those surfaces separately if they are relevant to the project."
      ]
    ]
  },
  "gravel-volume-calculator": {
    "title": "Free Gravel Volume Calculator | FinPulse Hub",
    "description": "Estimate gravel volume and approximate mass from length, width, depth, waste allowance and editable bulk density.",
    "intro": "Estimate the quantity of gravel for a rectangular layer such as a path or base. Convert the entered depth from centimetres to metres, add the selected allowance and estimate mass using the entered bulk density.",
    "formula": "Volume = length × width × (depth in cm ÷ 100) × (1 + allowance ÷ 100). Mass (tonnes) = volume × bulk density ÷ 1,000.",
    "example": "Example: an 8 m × 3 m area at 10 cm depth has a 2.4 m³ base volume before allowance.",
    "assumptions": "Enter positive length, width, depth and bulk density, plus a supported extra allowance. Bulk density is editable and should reflect supplier material.",
    "exclusions": "The calculator does not design sub-bases, drainage, compaction, retaining structures or load capacity. Bulk density changes with aggregate size, moisture and compaction.",
    "faqs": [
      [
        "How is depth converted?",
        "Depth is entered in centimetres and divided by 100 to convert it to metres."
      ],
      [
        "How is gravel mass estimated?",
        "The adjusted volume is multiplied by the entered bulk density and divided by 1,000 to give tonnes."
      ],
      [
        "Is the default bulk density universal?",
        "No. It is an editable example; ask the supplier for the material's actual bulk density."
      ],
      [
        "Does this specify a safe base design?",
        "No. It estimates quantity only and does not provide drainage, compaction or structural design."
      ]
    ]
  },
  "fence-material-estimator": {
    "title": "Free Fence Material Estimator | FinPulse Hub",
    "description": "Estimate fence posts, rail length and picket count from total run, gate openings, post spacing and picket dimensions.",
    "intro": "Estimate basic material quantities for one straight fence run. Subtract gate openings, calculate sections from the maximum post spacing, then estimate posts, horizontal rails and pickets from the entered dimensions.",
    "formula": "Fence length = total run − gate openings. Sections = ceil(fence length ÷ post spacing). Posts = sections + 1. Rail length = fence length × rail rows. Pickets = ceil(fence length ÷ (picket width + gap)).",
    "example": "Example: a 30 m straight run with 3 m of gate openings leaves 27 m; at 3 m maximum post spacing, that is 9 sections and 10 posts.",
    "assumptions": "Enter a positive total run, gate width no greater than the run, positive maximum post spacing, rail-row count and picket width and gap.",
    "exclusions": "The model assumes one straight run and does not design corner bracing, terminal posts, gate hardware, footing depth, wind loading or structural suitability.",
    "faqs": [
      [
        "Are gate openings deducted?",
        "Yes. Their combined width is removed from the total fence run before estimating fence materials."
      ],
      [
        "How are posts estimated?",
        "The remaining fence length is divided by maximum spacing, rounded up to sections, then one post is added."
      ],
      [
        "Does it include corners and gate posts?",
        "No. The simple straight-run estimate may need additional posts for corners, ends, gates and bracing."
      ],
      [
        "Is this a structural fence design?",
        "No. It is a quantity estimate; site layout, loads and local requirements need separate review."
      ]
    ]
  },
  "fuel-cost-calculator": {
    "title": "Free Fuel Cost Calculator | FinPulse Hub",
    "description": "Estimate trip fuel quantity and cost from distance, fuel economy and a manually entered price using metric or US mpg units.",
    "intro": "Estimate the fuel needed and its cost for a trip using a distance, vehicle fuel-economy figure and a price you enter. Select compatible distance and economy units; no current fuel price is fetched automatically.",
    "formula": "L/100 km: litres = distance in km × economy ÷ 100. km/L: litres = distance in km ÷ economy. US mpg: gallons = distance in miles ÷ mpg. Cost = fuel quantity × entered unit price.",
    "example": "Example: a 250 km trip at 8 L/100 km uses 20 litres; at an entered price of 1.50 per litre, estimated fuel cost is 30 currency units.",
    "assumptions": "Enter positive trip distance, fuel economy and price. Use price per litre with L/100 km or km/L, and price per US gallon with US mpg.",
    "exclusions": "Actual consumption varies with traffic, vehicle condition, load, terrain, weather and driving style. The calculator does not fetch live fuel prices or include tolls and maintenance.",
    "faqs": [
      [
        "Does it fetch current fuel prices?",
        "No. Enter the price manually from a current local source."
      ],
      [
        "Which fuel economy units are supported?",
        "The tool supports L/100 km, km/L and US miles per gallon."
      ],
      [
        "Which price unit should I enter?",
        "Use a price per litre for metric fuel-economy modes and a price per US gallon for US mpg."
      ],
      [
        "Will actual fuel use match the estimate?",
        "Not necessarily. Driving conditions, load, traffic and vehicle efficiency affect real consumption."
      ]
    ]
  },
  "electricity-bill-estimator": {
    "title": "Free Electricity Bill Estimator | FinPulse Hub",
    "description": "Estimate an electricity bill from entered kWh usage, a manual per-unit tariff, fixed charge and tax or surcharge percentage.",
    "intro": "Estimate an electricity bill from energy consumption and the tariff values you provide. Enter kWh usage, a manual tariff, any fixed charge and a tax or surcharge percentage; the displayed currency is a formatting choice.",
    "formula": "Energy charge = kWh × entered tariff. Subtotal = energy charge + fixed charge. Estimated total = subtotal × (1 + tax or surcharge percentage ÷ 100).",
    "example": "Example: 250 kWh at 0.12 per kWh plus a 5 fixed charge gives 35 before a 5% surcharge, or 36.75 currency units total.",
    "assumptions": "Enter non-negative kWh usage, tariff, fixed charge and tax or surcharge values within supported ranges. Use a tariff and currency consistent with your bill.",
    "exclusions": "The estimate does not fetch official tariffs or model tiered slabs, time-of-use pricing, meter rent, fuel adjustments, subsidies or provider-specific taxes unless included manually.",
    "faqs": [
      [
        "Does the tool fetch my electricity tariff?",
        "No. Enter the current tariff from your bill or electricity provider; the tool does not assume an official rate."
      ],
      [
        "Are tiered tariffs included?",
        "No. The formula uses one entered per-kWh tariff and one fixed charge."
      ],
      [
        "Can I use Bangladesh taka?",
        "Yes. Select BDT as the display currency and enter the tariff and fixed charge in the same currency."
      ],
      [
        "Will the result match my utility bill?",
        "Not always. Provider rules, slabs, meter rent, taxes and adjustments may differ from this simplified estimate."
      ]
    ]
  },
"bill-split-calculator":{"title":"Free Bill Split Calculator | FinPulse Hub","description":"Split a shared bill equally or by positive custom weights. Review each participant share and the total allocation.","intro":"Bill Split Calculator on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. For a $120 bill split equally among four people, each share is $30 before any separately entered adjustments.","formula":"Equal share = bill total ÷ participant count. Weighted share = total × participant weight ÷ sum of all weights.","example":"For a $120 bill split equally among four people, each share is $30 before any separately entered adjustments.","assumptions":"Equal mode assumes every participant pays the same amount. Weighted mode normalizes positive weights across the participant list.","exclusions":"Taxes, tips, service charges and payment obligations are included only if they are part of the entered bill total; the tool does not determine who legally owes what.","faqs":[["How does weighted splitting work?","Each participant receives a share proportional to their positive entered weight; weights are normalized against their sum."],["Does the total include a tip?","Only if the tip or service charge is included in the bill total you enter."],["How are equal and weighted bill shares calculated?","Equal share = bill total ÷ participant count. Weighted share = total × participant weight ÷ sum of all weights."],["How are participant weights applied to the total?","Equal mode assumes every participant pays the same amount. Weighted mode normalizes positive weights across the participant list."]]},
"unit-price-comparator":{"title":"Free Unit Price Comparator | FinPulse Hub","description":"Compare two products using normalized price per kilogram, litre or item. Both quantities must use the same basis.","intro":"Unit Price Comparator on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. A 750 g product priced at 5.50 costs about 7.33 per kg; a 1,000 g product priced at 6.20 costs 6.20 per kg.","formula":"Normalized unit price = entered price ÷ quantity expressed in the selected common unit.","example":"A 750 g product priced at 5.50 costs about 7.33 per kg; a 1,000 g product priced at 6.20 costs 6.20 per kg.","assumptions":"Both products must use the same selected quantity basis and comparable currency values.","exclusions":"Quality, brand, freshness, discounts, pack condition and product suitability are not assessed.","faqs":[["Can I compare grams with kilograms?","Yes. The tool normalizes supported mass and volume quantities to a common kilogram or litre basis."],["Does the lower unit price always mean better value?","It means a lower price per comparable unit only; quality, freshness and suitability still matter."],["How is price per common unit calculated?","Normalized unit price = entered price ÷ quantity expressed in the selected common unit."],["What must match before two unit prices can be compared?","Both products must use the same selected quantity basis and comparable currency values."]]},
"sales-commission-calculator":{"title":"Free Sales Commission Calculator | FinPulse Hub","description":"Estimate commission from eligible sales and an entered rate, with an optional fixed bonus at a defined threshold.","intro":"Sales Commission Calculator on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. At 25,000 eligible sales and a 5% flat rate, estimated commission is 1,250 before any deductions.","formula":"Flat commission = eligible sales × entered rate ÷ 100. Threshold mode adds the entered fixed bonus when sales meet or exceed the threshold.","example":"At 25,000 eligible sales and a 5% flat rate, estimated commission is 1,250 before any deductions.","assumptions":"The rate applies to the full eligible sales amount; the threshold option is a fixed bonus, not a tiered marginal commission schedule.","exclusions":"Employer-specific eligibility, clawbacks, tax, payroll deductions and contract terms are not modeled.","faqs":[["Is the threshold bonus tiered?","No. The entered fixed bonus is added when the threshold is met; the percentage applies to the full eligible sales amount."],["Does the estimate show take-home pay?","No. Taxes, deductions and employer payroll rules are outside this commission estimate."],["How are flat commission and threshold bonuses calculated?","Flat commission = eligible sales × entered rate ÷ 100. Threshold mode adds the entered fixed bonus when sales meet or exceed the threshold."],["Is the threshold bonus fixed or marginal across sales bands?","The rate applies to the full eligible sales amount; the threshold option is a fixed bonus, not a tiered marginal commission schedule."]]},
"study-topic-organizer":{"title":"Free Study Topic Organizer | FinPulse Hub","description":"Organize distinct user-entered topics into sequential or round-robin revision sessions without ranking topic importance.","intro":"Organize a list of revision topics into user-selected study sessions. Choose sequential blocks to keep adjacent topics together or round-robin grouping to distribute successive topics across sessions; every accepted topic is assigned once.","formula":"Topics are assigned in entered order using either sequential blocks or round-robin distribution across the requested sessions.","example":"With five topics—Fractions, Decimals, Percentages, Ratios and Averages—and three sequential sessions, the groups are: Session 1: Fractions, Decimals; Session 2: Percentages, Ratios; Session 3: Averages.","assumptions":"Each non-empty topic line is treated as one item; duplicate topics are rejected and the number of sessions is user-selected.","exclusions":"The organizer does not rank topic importance, estimate study time or guarantee learning outcomes.","faqs":[["Are topics repeated across sessions?","Each accepted topic is assigned once; duplicate topic lines are rejected."],["What is the difference between grouping modes?","Sequential blocks keep adjacent topics together; round-robin distributes successive topics across sessions."],["How are topics distributed across the selected sessions?","Topics are assigned in entered order using either sequential blocks or round-robin distribution across the requested sessions."],["How do sequential and round-robin modes differ?","Each non-empty topic line is treated as one item; duplicate topics are rejected and the number of sessions is user-selected."]]},
"qr-code-generator":{"title":"Free QR Code Generator | FinPulse Hub","description":"Create a downloadable QR image from entered text or a URL in the browser, with selectable error correction and image size.","intro":"QR Code Generator on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. A short website URL can be entered, rendered as a QR code and downloaded at the selected image size.","formula":"The entered UTF-8 text is encoded as a QR symbol using the selected error-correction level, then rendered as a local PNG image.","example":"A short website URL can be entered, rendered as a QR code and downloaded at the selected image size.","assumptions":"Content length and QR capacity depend on character encoding and error-correction level; higher correction adds redundancy and can reduce capacity.","exclusions":"A generated image is not proof that a destination is safe. Scan and verify the code before distributing it; no QR generation API is used.","faqs":[["Does the entered content leave my browser?","The QR generation flow encodes the entered content locally in the browser; no QR generation API is required."],["What does error correction change?","It adds redundancy so some damage may be recoverable, but higher levels reduce the amount of content a symbol can hold."],["How is the entered text encoded into a QR image?","The entered UTF-8 text is encoded as a QR symbol using the selected error-correction level, then rendered as a local PNG image."],["How do error-correction level and text length affect QR capacity?","Content length and QR capacity depend on character encoding and error-correction level; higher correction adds redundancy and can reduce capacity."]]},
"sleep-duration-calculator":{"title":"Free Sleep Duration Calculator | FinPulse Hub","description":"Calculate elapsed time between entered sleep and wake timestamps, including intervals that cross midnight.","intro":"Sleep Duration Calculator on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. An entered interval from 23:00 to 07:00 the next day is eight elapsed hours.","formula":"Elapsed interval = wake-up timestamp − sleep-start timestamp, converted from milliseconds to hours and minutes.","example":"An entered interval from 23:00 to 07:00 the next day is eight elapsed hours.","assumptions":"The entered local date-times define the interval; the calculation does not measure time actually asleep or awakenings.","exclusions":"Sleep quality, sleep stages, sleep disorders and personal sleep needs are not evaluated; this is not medical advice.","faqs":[["How does the calculator measure the interval between sleep and wake-up?","Elapsed interval = wake-up timestamp − sleep-start timestamp, converted from milliseconds to hours and minutes."],["Does the elapsed interval represent time actually asleep?","The entered local date-times define the interval; the calculation does not measure time actually asleep or awakenings."],["Can the tool assess sleep quality or sleep disorders?","Sleep quality, sleep stages, sleep disorders and personal sleep needs are not evaluated; this is not medical advice."],["Does this tool track sleep automatically?","No. It only calculates the interval between the date-times you enter; it does not record sleep or detect awakenings."]]},
"bedtime-planner":{"title":"Free Bedtime Planner | FinPulse Hub","description":"Calculate a planned bedtime by subtracting a user-entered duration and optional wind-down allowance from wake-up time.","intro":"Bedtime Planner on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. For a 07:00 wake-up and an entered eight-hour interval plus 30 minutes, the planned clock time is 22:30 on the prior day.","formula":"Planned bedtime = target wake-up clock time − entered duration − optional wind-down allowance.","example":"For a 07:00 wake-up and an entered eight-hour interval plus 30 minutes, the planned clock time is 22:30 on the prior day.","assumptions":"Duration and optional wind-down are user-selected scheduling inputs; clock arithmetic wraps across midnight.","exclusions":"The result is not a personalized sleep recommendation and does not model sleep latency, awakenings or circadian factors.","faqs":[["How does the planner calculate a bedtime from the target wake-up time?","Planned bedtime = target wake-up clock time − entered duration − optional wind-down allowance."],["What happens when the planned bedtime crosses midnight?","Duration and optional wind-down are user-selected scheduling inputs; clock arithmetic wraps across midnight."],["Does the planner recommend a personal sleep duration?","The result is not a personalized sleep recommendation and does not model sleep latency, awakenings or circadian factors."],["Does the estimate account for sleep latency or night awakenings?","No. It uses only the duration and optional wind-down values you enter; it does not model sleep latency, awakenings or circadian factors."]]},
"wake-up-time-planner":{"title":"Free Wake-up Time Planner | FinPulse Hub","description":"Add user-selected elapsed-time intervals to a bedtime and display the resulting clock times and date offsets.","intro":"Wake-up Time Planner on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. Adding eight hours to a 22:30 bedtime gives 06:30 on the following day.","formula":"Wake-up clock time = entered bedtime + each user-selected elapsed interval.","example":"Adding eight hours to a 22:30 bedtime gives 06:30 on the following day.","assumptions":"Intervals are examples supplied by the user; date offsets are calculated using the entered bedtime date.","exclusions":"The tool cannot predict sleep cycles, sleep quality or an ideal wake-up time.","faqs":[["How does the planner generate wake-up times from a bedtime?","Wake-up clock time = entered bedtime + each user-selected elapsed interval."],["Are the time intervals selected by the user?","Intervals are examples supplied by the user; date offsets are calculated using the entered bedtime date."],["Can the planner identify ideal sleep-cycle timing?","The tool cannot predict sleep cycles, sleep quality or an ideal wake-up time."],["Does the output measure sleep quality?","No. It adds the user-selected intervals to the entered bedtime; it does not measure sleep cycles, sleep quality or an ideal wake-up time."]]},
"sleep-schedule-consistency-tracker":{"title":"Free Sleep Schedule Consistency Tracker | FinPulse Hub","description":"Summarize variation in entered bedtime clock times against a chosen reference, including overnight clock wrap.","intro":"Sleep Schedule Consistency Tracker on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. Entries near midnight are compared using the shorter clock-time distance, so 23:55 and 00:05 are ten minutes apart.","formula":"Each HH:MM entry is converted to minutes after midnight; the shortest circular difference from the selected reference is summarized.","example":"Entries near midnight are compared using the shorter clock-time distance, so 23:55 and 00:05 are ten minutes apart.","assumptions":"The result describes only the supplied sample and reference time; travel, shift patterns and daylight-saving transitions are not inferred.","exclusions":"A small sample does not establish healthy or unhealthy sleep and is not a clinical assessment.","faqs":[["How does the tracker compare recorded clock times?","Each HH:MM entry is converted to minutes after midnight; the shortest circular difference from the selected reference is summarized."],["How are times on opposite sides of midnight compared?","The result describes only the supplied sample and reference time; travel, shift patterns and daylight-saving transitions are not inferred."],["Can a small sample establish healthy or unhealthy sleep?","A small sample does not establish healthy or unhealthy sleep and is not a clinical assessment."],["Does it adjust for travel, shifts or daylight-saving changes?","No. It summarizes only the supplied times and reference; it does not infer travel, shift patterns or daylight-saving transitions."]]},
"sleep-log-summary":{"title":"Free Sleep Log Summary | FinPulse Hub","description":"Summarize entered sleep-duration records with count, mean, minimum, maximum and range; no quality score is inferred.","intro":"Sleep Log Summary on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. For entries of 7.5, 8 and 6.5 hours, the mean is 7.33 hours, with a minimum of 6.5 and maximum of 8.","formula":"Mean duration = sum of valid entered hour values ÷ observation count; minimum, maximum and range describe the sample.","example":"For entries of 7.5, 8 and 6.5 hours, the mean is 7.33 hours, with a minimum of 6.5 and maximum of 8.","assumptions":"Only the supplied records are included; missing days, naps and awake periods are not inferred.","exclusions":"The summary does not evaluate sleep quality, diagnose a sleep problem or compare results with medical standards.","faqs":[["How are average sleep duration and range calculated?","Mean duration = sum of valid entered hour values ÷ observation count; minimum, maximum and range describe the sample."],["Which sleep records are included in the summary?","Only the supplied records are included; missing days, naps and awake periods are not inferred."],["Does the summary evaluate sleep quality or diagnose a problem?","The summary does not evaluate sleep quality, diagnose a sleep problem or compare results with medical standards."],["Are missing days, naps or awake periods added automatically?","No. The summary uses only the records you enter; missing days, naps and awake periods are not inferred."]]},
"running-pace-calculator":{"title":"Free Running Pace Calculator | FinPulse Hub","description":"Calculate average running time per kilometre or mile from an entered distance and elapsed time.","intro":"Running Pace Calculator on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. Five kilometres in 30 minutes gives an average pace of six minutes per kilometre.","formula":"Average pace = elapsed seconds ÷ distance in the selected pace unit.","example":"Five kilometres in 30 minutes gives an average pace of six minutes per kilometre.","assumptions":"Distance is converted to the requested pace unit and elapsed time is treated as the entered total.","exclusions":"Terrain, elevation, stops, weather and effort changes are not modeled; the result is not a training prescription.","faqs":[["How is average running pace calculated from distance and time?","Average pace = elapsed seconds ÷ distance in the selected pace unit."],["How is distance converted to the selected pace unit?","Distance is converted to the requested pace unit and elapsed time is treated as the entered total."],["Does the result account for terrain, stops or weather?","Terrain, elevation, stops, weather and effort changes are not modeled; the result is not a training prescription."],["Is the calculated pace a training prescription?","No. It is an arithmetic average based on the entered distance and elapsed time; it does not model route conditions or prescribe training."]]},
"running-speed-calculator":{"title":"Free Running Speed Calculator | FinPulse Hub","description":"Calculate average running speed in kilometres or miles per hour from distance and elapsed time.","intro":"Running Speed Calculator on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. Five kilometres in 30 minutes gives an average speed of 10 km/h.","formula":"Average speed = distance ÷ elapsed time after converting both values to consistent units.","example":"Five kilometres in 30 minutes gives an average speed of 10 km/h.","assumptions":"The calculation uses total entered distance and elapsed time; output units are selected by the user.","exclusions":"It does not show moment-to-moment speed, route conditions or a safe exercise intensity.","faqs":[["How does the calculator derive average running speed?","Average speed = distance ÷ elapsed time after converting both values to consistent units."],["Why must distance and elapsed time use compatible units?","The calculation uses total entered distance and elapsed time; output units are selected by the user."],["Does the result show changes in speed during the run?","It does not show moment-to-moment speed, route conditions or a safe exercise intensity."],["Does it recommend an exercise intensity?","No. It reports average speed from the entered totals and does not assess fitness, moment-to-moment pace or a safe exercise intensity."]]},
"distance-time-pace-calculator":{"title":"Free Distance-Time-Pace Calculator | FinPulse Hub","description":"Solve for distance, elapsed time or pace from the other two values using consistent distance units.","intro":"Distance-Time-Pace Calculator on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. At six minutes per kilometre for 30 minutes, the corresponding distance is five kilometres.","formula":"Distance = time ÷ pace; time = distance × pace; pace = time ÷ distance, with matching distance units.","example":"At six minutes per kilometre for 30 minutes, the corresponding distance is five kilometres.","assumptions":"The selected mode treats the other two values as known and requires compatible units and positive denominators.","exclusions":"Acceleration, pauses, route measurement error and physiological factors are not modeled.","faqs":[["Which value can be solved when the other two are entered?","Distance = time ÷ pace; time = distance × pace; pace = time ÷ distance, with matching distance units."],["What equations connect distance, time and pace?","The selected mode treats the other two values as known and requires compatible units and positive denominators."],["What unit and input conditions does each mode require?","Acceleration, pauses, route measurement error and physiological factors are not modeled."],["Does the calculator model acceleration or route conditions?","No. It solves one arithmetic relationship from two entered values; acceleration, pauses and route measurement error are not modeled."]]},
"race-finish-time-predictor":{"title":"Free Race Finish Time Predictor | FinPulse Hub","description":"Estimate a target-distance time from a reference performance using an adjustable Riegel-style exponent; results are approximate.","intro":"Estimate a target-distance finish time from a reference performance with an adjustable Riegel-style exponent. The calculator scales the entered time by the ratio between target and reference distances; it does not predict an individual's race result.","formula":"Riegel-style estimate: T₂ = T₁ × (D₂ ÷ D₁)^k, where k is the user-entered model exponent.","example":"Using the default exponent 1.06, a 25:00 reference time for 5 km scales to an estimated 52 min 7 sec for 10 km; this is a simplified model, not an individual prediction.","assumptions":"The default exponent is an empirical simplification and the estimate assumes comparable conditions and performance capacity.","exclusions":"It is not an individual race prediction, performance guarantee or training recommendation.","faqs":[["Which formula is used to estimate a race finish time?","Riegel-style estimate: T₂ = T₁ × (D₂ ÷ D₁)^k, where k is the user-entered model exponent."],["How does the selected exponent affect the estimate?","The default exponent is an empirical simplification and the estimate assumes comparable conditions and performance capacity."],["What conditions are assumed when comparing race distances?","It is not an individual race prediction, performance guarantee or training recommendation."],["Is the result a guaranteed race prediction?","No. It is a model-based estimate using the entered performance and exponent; actual conditions and performance can differ, and it is not a training recommendation."]]},
"race-split-calculator":{"title":"Free Race Split Calculator | FinPulse Hub","description":"Divide a target distance and elapsed time into equal segments to inspect even-split distance and time.","intro":"Race Split Calculator on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. A 10 km target divided into five equal segments gives 2 km per segment; a 50-minute target gives 10 minutes per segment.","formula":"Equal split time = total elapsed seconds ÷ segment count; distance per split = total distance ÷ segment count.","example":"A 10 km target divided into five equal segments gives 2 km per segment; a 50-minute target gives 10 minutes per segment.","assumptions":"Segments are equal by arithmetic and use the total distance and time entered by the user.","exclusions":"Course profile, stops, changing pace and actual race conditions are not modeled.","faqs":[["How are equal-time race splits calculated?","Equal split time = total elapsed seconds ÷ segment count; distance per split = total distance ÷ segment count."],["Can the calculator also divide total distance into equal segments?","Segments are equal by arithmetic and use the total distance and time entered by the user."],["Does it account for course profile or pace changes?","Course profile, stops, changing pace and actual race conditions are not modeled."],["Should every real race split match the calculated split?","No. The output divides the totals evenly for planning; actual splits can vary with course profile, stops and pacing."]]},
"walking-pace-calculator":{"title":"Free Walking Pace Calculator | FinPulse Hub","description":"Calculate average walking pace and speed from entered distance and elapsed time, without setting an activity target.","intro":"Walking Pace Calculator on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. Three kilometres in 36 minutes gives an average pace of 12 minutes per kilometre and a speed of 5 km/h.","formula":"Average pace = elapsed time ÷ entered distance; average speed = distance ÷ elapsed time.","example":"Three kilometres in 36 minutes gives an average pace of 12 minutes per kilometre and a speed of 5 km/h.","assumptions":"Distance and elapsed time must be positive and expressed in compatible units.","exclusions":"The result does not assess health, route conditions or an appropriate activity level.","faqs":[["How is average walking pace derived from distance and time?","Average pace = elapsed time ÷ entered distance; average speed = distance ÷ elapsed time."],["Can the same inputs also produce average speed?","Distance and elapsed time must be positive and expressed in compatible units."],["Which input values must be positive?","The result does not assess health, route conditions or an appropriate activity level."],["Does the calculator assess health or suggest an activity level?","No. It calculates pace and speed from entered values only; it does not assess health or recommend an activity level."]]},
"hiking-time-estimator":{"title":"Free Hiking Time Estimator | FinPulse Hub","description":"Estimate route time from entered distance, elevation gain and user-selected pace assumptions; terrain conditions are not modeled.","intro":"Estimate a rough hiking route duration from horizontal distance, total ascent, a user-selected terrain multiplier and planned breaks using a Naismith-style heuristic. The result does not model actual trail or weather conditions.","formula":"Estimated route time is calculated from entered distance and elevation using the tool's displayed pace assumptions and adjustment rule.","example":"With 8 km horizontal distance, 600 m ascent, a terrain multiplier of 1.0 and 30 minutes of breaks, the Naismith-style estimate is 3.1 hours (about 3 h 6 min), before real-world route conditions.","assumptions":"The calculation is a simplified model based only on entered route values and selected assumptions.","exclusions":"Trail surface, weather, navigation, stops, load, individual ability and safety conditions are not modeled.","faqs":[["Which route inputs are used by the hiking-time estimate?","Estimated route time is calculated from entered distance and elevation using the tool's displayed pace assumptions and adjustment rule."],["How do distance and elevation affect the simplified estimate?","The calculation is a simplified model based only on entered route values and selected assumptions."],["Which trail and environmental factors are excluded?","Trail surface, weather, navigation, stops, load, individual ability and safety conditions are not modeled."],["Is the displayed time a safe route-time guarantee?","No. It is a simplified estimate based on the entered route values; trail surface, weather, navigation, stops, load and individual ability can change actual time."]]},
"cycling-speed-calculator":{"title":"Free Cycling Speed Calculator | FinPulse Hub","description":"Calculate average cycling speed from entered distance and elapsed time, with kilometre or mile output.","intro":"Cycling Speed Calculator on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. A 20 km ride completed in one hour has an average speed of 20 km/h.","formula":"Average cycling speed = entered distance ÷ elapsed time, after converting to a common unit.","example":"A 20 km ride completed in one hour has an average speed of 20 km/h.","assumptions":"The calculation uses total distance and elapsed time, including any stops represented in that time.","exclusions":"It does not model gradients, wind, traffic, equipment or momentary speed.","faqs":[["How is average cycling speed calculated?","Average cycling speed = entered distance ÷ elapsed time, after converting to a common unit."],["Are stops included when they are part of elapsed time?","The calculation uses total distance and elapsed time, including any stops represented in that time."],["Does the calculation account for wind, gradients or traffic?","It does not model gradients, wind, traffic, equipment or momentary speed."],["Can it show speed at each point on a route?","No. It uses total distance and elapsed time to calculate an average; it does not model route conditions or momentary speed."]]},
"cycling-time-distance-calculator":{"title":"Free Cycling Time & Distance Calculator | FinPulse Hub","description":"Solve a missing cycling distance, elapsed time or average speed from the other two entered values.","intro":"Cycling Time & Distance Calculator on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. At an average speed of 20 km/h for 90 minutes, the calculated distance is 30 km.","formula":"Distance = speed × time; time = distance ÷ speed; speed = distance ÷ time, using consistent units.","example":"At an average speed of 20 km/h for 90 minutes, the calculated distance is 30 km.","assumptions":"The selected mode solves one unknown from two user-entered values and requires positive time or speed where used as a divisor.","exclusions":"Stops, elevation, weather, traffic and changes in speed are not predicted.","faqs":[["How can the calculator solve for distance, time or speed?","Distance = speed × time; time = distance ÷ speed; speed = distance ÷ time, using consistent units."],["What unit conversions are applied to the inputs?","The selected mode solves one unknown from two user-entered values and requires positive time or speed where used as a divisor."],["What input conditions apply when time or speed is a divisor?","Stops, elevation, weather, traffic and changes in speed are not predicted."],["Does it predict stops, terrain or travel delays?","No. It solves one value from two entered values; stops, elevation, weather, traffic and changes in speed are not predicted."]]},
"swimming-pace-calculator":{"title":"Free Swimming Pace Calculator | FinPulse Hub","description":"Calculate average swim pace per selected pool-distance unit from entered distance and elapsed time.","intro":"Swimming Pace Calculator on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. A 1,000 m swim completed in 20 minutes averages two minutes per 100 metres.","formula":"Average swim pace = elapsed seconds ÷ entered distance, scaled to the selected pool-distance unit.","example":"A 1,000 m swim completed in 20 minutes averages two minutes per 100 metres.","assumptions":"The entered distance, time and output unit define the calculation; turns and pool conditions are not adjusted.","exclusions":"The result is a descriptive pace calculation, not a swim workout or performance assessment.","faqs":[["How is swimming pace scaled to the selected distance unit?","Average swim pace = elapsed seconds ÷ entered distance, scaled to the selected pool-distance unit."],["Which inputs determine the average swim pace?","The entered distance, time and output unit define the calculation; turns and pool conditions are not adjusted."],["Does the result adjust for turns or pool conditions?","The result is a descriptive pace calculation, not a swim workout or performance assessment."],["Is this a workout or performance assessment?","No. It is a descriptive pace calculation from the entered distance and time; it does not evaluate technique or training suitability."]]},
"swimming-interval-planner":{"title":"Free Swimming Split Calculator | FinPulse Hub","description":"Divide an entered swim distance and elapsed time into equal segments for a mathematical split summary.","intro":"Swimming Split Calculator on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. A 1,000 m total split into ten equal segments gives 100 m per segment.","formula":"Distance per segment = total distance ÷ segment count; time per segment = total elapsed time ÷ segment count.","example":"A 1,000 m total split into ten equal segments gives 100 m per segment.","assumptions":"Segments are equal by arithmetic and use only the entered total distance, time and count.","exclusions":"Turns, pool length, pace changes and training suitability are not modeled.","faqs":[["How are equal swimming split distances and times calculated?","Distance per segment = total distance ÷ segment count; time per segment = total elapsed time ÷ segment count."],["What determines the number of swimming segments?","Segments are equal by arithmetic and use only the entered total distance, time and count."],["Does the planner account for turns or pace changes?","Turns, pool length, pace changes and training suitability are not modeled."],["Does it assess whether a swim workout is suitable?","No. It divides the entered totals into equal segments; turns, pool length, pace changes and training suitability are not modeled."]]},
"rowing-pace-calculator":{"title":"Free Rowing Pace Calculator | FinPulse Hub","description":"Calculate average rowing pace per 500 metres or kilometre from entered distance and elapsed time.","intro":"Rowing Pace Calculator on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. Two thousand metres in eight minutes corresponds to two minutes per 500 metres.","formula":"Pace per 500 m = elapsed seconds ÷ distance in metres × 500; an alternate per-kilometre basis scales the same ratio.","example":"Two thousand metres in eight minutes corresponds to two minutes per 500 metres.","assumptions":"Distance is converted to metres and elapsed time to seconds before scaling to the selected basis.","exclusions":"Stroke rate, power, technique, machine calibration and environmental conditions are not evaluated.","faqs":[["How does the calculator express rowing pace per 500 metres?","Pace per 500 m = elapsed seconds ÷ distance in metres × 500; an alternate per-kilometre basis scales the same ratio."],["Can the same distance-time ratio be shown per kilometre?","Distance is converted to metres and elapsed time to seconds before scaling to the selected basis."],["Which units are normalized before pace is calculated?","Stroke rate, power, technique, machine calibration and environmental conditions are not evaluated."],["Does the calculator assess stroke rate or rowing technique?","No. It scales entered distance and time to a pace unit; stroke rate, power, technique and machine calibration are not evaluated."]]},
"exercise-session-duration-calculator":{"title":"Free Session Duration Calculator | FinPulse Hub","description":"Add user-entered time-block durations and gaps to calculate total elapsed session time.","intro":"Session Duration Calculator on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. Blocks of 10, 15 and 20 minutes with two five-minute gaps total 55 minutes.","formula":"Total elapsed time = sum of entered block minutes + sum of entered gap minutes.","example":"Blocks of 10, 15 and 20 minutes with two five-minute gaps total 55 minutes.","assumptions":"Each non-negative line is treated as a duration in minutes; only entered blocks and gaps are counted.","exclusions":"The calculator does not select activities, prescribe intensity or recommend a session length.","faqs":[["How does the calculator total session blocks and gaps?","Total elapsed time = sum of entered block minutes + sum of entered gap minutes."],["Which duration entries are included in the total?","Each non-negative line is treated as a duration in minutes; only entered blocks and gaps are counted."],["Does the calculator choose activities or intensity?","The calculator does not select activities, prescribe intensity or recommend a session length."],["Does it recommend how long a session should last?","No. It only adds the durations you enter; it does not select activities, prescribe intensity or recommend a session length."]]},
"interval-training-timer":{"title":"Free Interval Schedule Calculator | FinPulse Hub","description":"Calculate the total duration of a user-defined repeating interval pattern; this is a schedule estimate, not a live timer.","intro":"Interval Schedule Calculator on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. Eight 30-second segments with seven 30-second gaps total 7.5 minutes before any optional lead-in or final time.","formula":"Total elapsed time = lead-in + repeats × segment duration + (repeats − 1) × gap duration + final time.","example":"Eight 30-second segments with seven 30-second gaps total 7.5 minutes before any optional lead-in or final time.","assumptions":"The final gap is omitted from the total unless represented in the tool's inputs; all durations and repeat counts are user-entered.","exclusions":"This is a schedule estimate, not a live timer, activity prescription or medical guidance.","faqs":[["How is total time for an interval schedule calculated?","Total elapsed time = lead-in + repeats × segment duration + (repeats − 1) × gap duration + final time."],["How do repeats and gap durations affect the total?","The final gap is omitted from the total unless represented in the tool's inputs; all durations and repeat counts are user-entered."],["Does the schedule run as a live timer?","This is a schedule estimate, not a live timer, activity prescription or medical guidance."],["Does it prescribe a workout or activity plan?","No. It estimates a schedule from user-entered intervals and repeats; it is not a live timer or activity prescription."]]},
"rest-interval-planner":{"title":"Free Gap Duration Calculator | FinPulse Hub","description":"Calculate total gaps between generic time segments using user-entered gap length and segment count.","intro":"Gap Duration Calculator on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. Five segments with a 60-second gap between each segment have four minutes of gaps.","formula":"Gap total = gap duration × included break count + additional entered gap minutes.","example":"Five segments with a 60-second gap between each segment have four minutes of gaps.","assumptions":"The default break count is one fewer than the segment count unless the user includes a final break.","exclusions":"No rest duration is recommended and recovery or activity safety is not assessed.","faqs":[["How does the planner calculate total gap time between segments?","Gap total = gap duration × included break count + additional entered gap minutes."],["How does including a final break change the total?","The default break count is one fewer than the segment count unless the user includes a final break."],["Does the planner recommend a rest interval?","No rest duration is recommended and recovery or activity safety is not assessed."],["Does it evaluate recovery or exercise safety?","No. It totals the break values you enter; it does not recommend recovery duration or assess exercise safety."]]},
"workout-session-planner-time-only":{"title":"Free Time Block Planner | FinPulse Hub","description":"Arrange user-entered time blocks and transition gaps into a simple schedule without selecting activities or intensity.","intro":"Time Block Planner on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. Blocks of 8, 12 and 10 minutes with two-minute transitions total 34 minutes.","formula":"Total schedule time = sum of entered block minutes + transition minutes × (block count − 1).","example":"Blocks of 8, 12 and 10 minutes with two-minute transitions total 34 minutes.","assumptions":"All blocks, transitions and optional start time are supplied by the user; the planner preserves entered order.","exclusions":"No activity, intensity, frequency or health target is selected or recommended.","faqs":[["How is total time for the entered blocks calculated?","Total schedule time = sum of entered block minutes + transition minutes × (block count − 1)."],["Are time blocks kept in the order entered?","All blocks, transitions and optional start time are supplied by the user; the planner preserves entered order."],["Does the planner assign activities or intensity?","No activity, intensity, frequency or health target is selected or recommended."],["Can it recommend a workout or health target?","No. It adds user-defined blocks and transitions only; no activity, intensity, frequency or health target is selected or recommended."]]},
"weekly-activity-minutes-tracker":{"title":"Free Weekly Time Log Summary | FinPulse Hub","description":"Summarize seven user-entered daily time records as a weekly total and daily average.","intro":"Weekly Time Log Summary on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. Daily entries of 20, 30, 0, 15, 25, 10 and 0 minutes total 100 minutes, averaging about 14.29 minutes per day.","formula":"Weekly total = sum of seven daily minute entries; daily average = weekly total ÷ 7.","example":"Daily entries of 20, 30, 0, 15, 25, 10 and 0 minutes total 100 minutes, averaging about 14.29 minutes per day.","assumptions":"Exactly seven non-negative daily values represent Monday through Sunday; a day without a recorded value should be entered as zero.","exclusions":"No activity target, minimum or health-status judgment is provided.","faqs":[["How are the weekly total and daily average calculated?","Weekly total = sum of seven daily minute entries; daily average = weekly total ÷ 7."],["How many daily values are included in the weekly summary?","Exactly seven non-negative daily values represent Monday through Sunday; a day without a recorded value should be entered as zero."],["How should a day with no recorded minutes be entered?","No activity target, minimum or health-status judgment is provided."],["Does the tracker compare the total with an activity target?","No. It summarizes the seven values you enter and does not provide an activity target, minimum or health-status judgment."]]},
"activity-goal-progress-tracker":{"title":"Free User-Defined Progress Calculator | FinPulse Hub","description":"Compare a user-entered completed value with their own target and calculate percentage progress and remaining amount.","intro":"User-Defined Progress Calculator on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. A completed value of 90 against a user-entered target of 150 represents 60% progress and 60 remaining units.","formula":"Progress percentage = completed value ÷ user-entered goal × 100; remaining amount = max(goal − completed, 0).","example":"A completed value of 90 against a user-entered target of 150 represents 60% progress and 60 remaining units.","assumptions":"The target and period label are user-defined; progress can exceed 100% when the completed value exceeds the target.","exclusions":"The tool does not recommend a target or assess whether a goal is suitable.","faqs":[["How is progress measured against a user-defined goal?","Progress percentage = completed value ÷ user-entered goal × 100; remaining amount = max(goal − completed, 0)."],["What happens when completed progress exceeds the entered goal?","The target and period label are user-defined; progress can exceed 100% when the completed value exceeds the target."],["Who chooses the target and period label?","The tool does not recommend a target or assess whether a goal is suitable."],["Does the calculator decide whether the goal is suitable?","No. The target is supplied by the user; the calculator reports arithmetic progress and does not recommend or assess the goal."]]},
"step-to-distance-converter":{"title":"Free Step-to-Distance Converter | FinPulse Hub","description":"Estimate distance from a step count and user-entered stride length, with kilometre or mile output.","intro":"Step-to-Distance Converter on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. Five thousand steps at a user-entered 70 cm stride length represent an estimated 3.5 km.","formula":"Estimated distance = step count × user-entered stride length, converted from centimetres to the selected distance unit.","example":"Five thousand steps at a user-entered 70 cm stride length represent an estimated 3.5 km.","assumptions":"Stride length is supplied by the user and treated as constant for the calculation.","exclusions":"Actual stride may vary; the tool does not infer personal measurements or recommend a step target.","faqs":[["How does the converter estimate distance from a step count?","Estimated distance = step count × user-entered stride length, converted from centimetres to the selected distance unit."],["How is stride length used in the distance calculation?","Stride length is supplied by the user and treated as constant for the calculation."],["Does the tool measure or infer a personal stride length?","Actual stride may vary; the tool does not infer personal measurements or recommend a step target."],["Does it set a recommended step count?","No. The estimate uses the stride length you enter and does not measure personal stride or recommend a step target."]]},
"distance-to-step-estimator":{"title":"Free Distance-to-Step Estimator | FinPulse Hub","description":"Estimate step count from entered distance and a user-supplied stride length; the result assumes a constant stride.","intro":"Distance-to-Step Estimator on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. Three kilometres divided by a 70 cm stride length gives an estimate of about 4,286 steps.","formula":"Estimated steps = entered distance converted to centimetres ÷ user-entered stride length in centimetres.","example":"Three kilometres divided by a 70 cm stride length gives an estimate of about 4,286 steps.","assumptions":"A single positive stride length is assumed for the entire entered distance.","exclusions":"The result is not a measured step count and does not set a health or activity target.","faqs":[["How does the estimator convert distance into an estimated step count?","Estimated steps = entered distance converted to centimetres ÷ user-entered stride length in centimetres."],["Why is one constant stride length used for the estimate?","A single positive stride length is assumed for the entire entered distance."],["Is the output a measured step count?","The result is not a measured step count and does not set a health or activity target."],["Does the tool recommend a daily activity target?","No. It estimates steps from distance and the entered stride length; it is not a measured count and does not set a health target."]]},
"elevation-gain-rate-calculator":{"title":"Free Elevation Gain Rate Calculator | FinPulse Hub","description":"Calculate average elevation gain per elapsed hour from entered ascent and duration.","intro":"Elevation Gain Rate Calculator on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. Six hundred metres of ascent over two hours gives an average gain rate of 300 m/h.","formula":"Average elevation gain rate = total positive ascent ÷ elapsed time in hours.","example":"Six hundred metres of ascent over two hours gives an average gain rate of 300 m/h.","assumptions":"The entered ascent and elapsed time are treated as aggregate values; descent is not subtracted.","exclusions":"GPS or barometer error, terrain difficulty and travel safety are not evaluated.","faqs":[["How is average elevation gain rate calculated?","Average elevation gain rate = total positive ascent ÷ elapsed time in hours."],["Is descent subtracted from the positive ascent total?","The entered ascent and elapsed time are treated as aggregate values; descent is not subtracted."],["Which ascent and elapsed-time values are used?","GPS or barometer error, terrain difficulty and travel safety are not evaluated."],["Does the calculator assess terrain difficulty or route safety?","No. It calculates an average rate from entered ascent and time; it does not evaluate GPS accuracy, terrain difficulty or travel safety."]]},
"hiking-elevation-pace-calculator":{"title":"Free Hiking Elevation Pace Calculator | FinPulse Hub","description":"Summarize ascent per route distance and average elevation gain rate from entered route measurements.","intro":"Hiking Elevation Pace Calculator on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. Five hundred metres of ascent over eight kilometres is 62.5 metres of ascent per kilometre.","formula":"Ascent density = total ascent ÷ horizontal distance; ascent rate = total ascent ÷ elapsed hours.","example":"Five hundred metres of ascent over eight kilometres is 62.5 metres of ascent per kilometre.","assumptions":"Distance is normalized to kilometres and time to hours; total ascent remains separate from descent.","exclusions":"The summary does not estimate route difficulty, weather, trail conditions or safe travel time.","faqs":[["What does ascent density show for a hiking route?","Ascent density = total ascent ÷ horizontal distance; ascent rate = total ascent ÷ elapsed hours."],["How is ascent rate calculated over elapsed time?","Distance is normalized to kilometres and time to hours; total ascent remains separate from descent."],["How are distance and time normalized for the calculation?","The summary does not estimate route difficulty, weather, trail conditions or safe travel time."],["Does the summary estimate route difficulty or safe travel time?","No. It summarizes ascent relative to distance and time; it does not estimate route difficulty, weather, trail conditions or safe travel time."]]},
"breathing-exercise-timer":{"title":"Free Pattern Duration Calculator | FinPulse Hub","description":"Calculate total duration from two user-entered timing intervals and a cycle count; no breathing method is prescribed.","intro":"Pattern Duration Calculator on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. Two user-entered intervals of four and six seconds repeated five times total 50 seconds.","formula":"Pattern duration = (first interval + second interval) × cycle count.","example":"Two user-entered intervals of four and six seconds repeated five times total 50 seconds.","assumptions":"Only the two supplied intervals and cycle count are included; pauses or other phases are not inferred.","exclusions":"No breathing technique, rate or health intervention is recommended; this is time arithmetic only.","faqs":[["How is the duration of one breathing pattern calculated?","Pattern duration = (first interval + second interval) × cycle count."],["How does the cycle count change total pattern time?","Only the two supplied intervals and cycle count are included; pauses or other phases are not inferred."],["Are pauses or additional phases inferred?","No breathing technique, rate or health intervention is recommended; this is time arithmetic only."],["Does the calculator recommend a breathing method or rate?","No. It totals the two intervals and cycle count you enter; it does not recommend a breathing technique, rate or health intervention."]]},
"meditation-session-planner":{"title":"Free Meditation Session Planner | FinPulse Hub","description":"Add user-selected session and break durations to create a simple schedule with an optional start time.","intro":"Meditation Session Planner on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. Three 10-minute sessions with two-minute breaks total 34 minutes.","formula":"Total elapsed time = session count × session duration + (session count − 1) × break duration.","example":"Three 10-minute sessions with two-minute breaks total 34 minutes.","assumptions":"Session count, duration, break and optional start time are user-selected inputs.","exclusions":"No meditation method, frequency or health benefit is promised; this is a scheduling aid only.","faqs":[["How is total time for the meditation schedule calculated?","Total elapsed time = session count × session duration + (session count − 1) × break duration."],["How do session count and break duration affect the schedule?","Session count, duration, break and optional start time are user-selected inputs."],["Does the planner recommend a meditation method or frequency?","No meditation method, frequency or health benefit is promised; this is a scheduling aid only."],["Does the result promise a health benefit?","No. It calculates a schedule from user-selected sessions and breaks; it does not prescribe a method or promise a health benefit."]]},
"hydration-log-tracker":{"title":"Free Hydration Log Tracker | FinPulse Hub","description":"Summarize user-entered beverage quantities and averages without setting a daily intake target or recommending fluid amounts.","intro":"Hydration Log Tracker on FinPulse Hub provides a focused, browser-based calculation using the values and options shown on the page. Entries of 250, 300, 200 and 250 mL total 1,000 mL, averaging 250 mL per entry.","formula":"Logged total = sum of entered beverage amounts; average entry = total ÷ number of entries.","example":"Entries of 250, 300, 200 and 250 mL total 1,000 mL, averaging 250 mL per entry.","assumptions":"Only recorded quantities are summarized; entries may represent different beverages or time periods.","exclusions":"No daily target, body-based estimate, electrolyte advice, fluid recommendation or hydration-status assessment is provided.","faqs":[["How are total and average logged beverage amounts calculated?","Logged total = sum of entered beverage amounts; average entry = total ÷ number of entries."],["Which recorded quantities are included in the summary?","Only recorded quantities are summarized; entries may represent different beverages or time periods."],["Does the tracker set a daily fluid-intake target?","No daily target, body-based estimate, electrolyte advice, fluid recommendation or hydration-status assessment is provided."],["Can the summary assess hydration status or recommend fluid intake?","No. It summarizes recorded quantities only; it does not set a target, assess hydration status or recommend fluid intake."]]},
"currency":{"title":"Free Currency Converter | FinPulse Hub","description":"Convert an entered amount with a published reference or manual exchange rate, then account for the entered provider fee to estimate the received amount.","intro":"Convert a source amount into a recipient currency using the entered reference or manual rate. The result separates the gross converted value, provider fee and estimated amount received.","formula":"Gross converted amount = source amount × exchange rate. Estimated fee = gross amount × fee percentage ÷ 100. Estimated received amount = gross amount − fee.","example":"Example: 1,000 units at a rate of 1.08 gives 1,080 recipient units before fees. A 1% fee is 10.80, leaving an estimated 1,069.20.","assumptions":"The rate is expressed as recipient-currency units per one source-currency unit; the fee is applied to the gross converted amount.","exclusions":"Reference rates are not executable bank quotes. Spreads, recipient fees, transfer timing, card charges and provider-specific rounding may differ.","faqs":[["How does the Currency Converter calculate its result?","Gross converted amount = source amount × exchange rate. Estimated fee = gross amount × fee percentage ÷ 100. Estimated received amount = gross amount − fee."],["How is the entered exchange rate and conversion fee applied?","The rate is expressed as recipient-currency units per one source-currency unit; the fee is applied to the gross converted amount."],["Are bank spreads, recipient fees and transfer timing included?","Reference rates are not executable bank quotes. Spreads, recipient fees, transfer timing, card charges and provider-specific rounding may differ."],["What should I compare before choosing a money-transfer provider?","Compare an executable provider rate, fixed and percentage fees, recipient charges, funding method and delivery time; reference rates are not bank quotes."]]},
"tip":{"title":"Free Tip Calculator | FinPulse Hub","description":"Calculate a bill tip, final total and equal per-person share from the bill amount, tip percentage and number of people.","intro":"Estimate a tip and divide the resulting bill evenly. Enter the bill, a tip percentage and a positive number of people to see both the group total and per-person amount.","formula":"Tip = bill × tip percentage ÷ 100. Total = bill + tip. Per-person share = total ÷ rounded person count.","example":"Example: an 80.00 bill with a 15% tip adds 12.00, for a 92.00 total; split evenly between two people, the share is 46.00 each.","assumptions":"The calculator treats the entered bill as the pre-tip amount and rounds the people count to a whole number of at least one.","exclusions":"It does not apply local service charges, tax rules, automatic gratuity, item-level splits or a venue's rounding policy.","faqs":[["How does the Tip Calculator calculate its result?","Tip = bill × tip percentage ÷ 100. Total = bill + tip. Per-person share = total ÷ rounded person count."],["Is the entered bill amount treated as the pre-tip amount?","The calculator treats the entered bill as the pre-tip amount and rounds the people count to a whole number of at least one."],["Are automatic gratuity, tax rules and item-level splits included?","It does not apply local service charges, tax rules, automatic gratuity, item-level splits or a venue's rounding policy."],["What should I check before splitting a restaurant bill?","Confirm whether tax, service charge or automatic gratuity is already included in the bill; the calculator only uses the amount entered."]]},
"car":{"title":"Free Auto / Car Loan Calculator | FinPulse Hub","description":"Estimate a vehicle loan payment after down payment, trade-in value and financed fees, with an optional extra monthly payment.","intro":"Estimate the financed vehicle balance and fixed-rate monthly repayment. Enter the price, down payment, trade-in, annual rate, term and any fees added to the loan.","formula":"Financed principal = vehicle price − down payment − trade-in value + financed fees. The fixed-rate payment uses the amortizing-loan formula with monthly rate = annual rate (%) ÷ 1,200; extra payments reduce the modeled balance faster.","example":"Example: a 32,000 vehicle, 5,000 down payment, no trade-in and 500 financed fees creates a 27,500 balance. At 7% annual interest over 5 years, the estimated payment is about 544.53 per month before separately paid taxes or charges.","assumptions":"The rate is fixed, payments are monthly and entered fees are added to principal; the model floors the financed principal at zero.","exclusions":"Sales tax, title and registration rules, dealer add-ons, negative equity treatment, insurance and lender-specific fees are not independently determined.","faqs":[["How does the Auto / Car Loan Calculator calculate its result?","Financed principal = vehicle price − down payment − trade-in value + financed fees. The fixed-rate payment uses the amortizing-loan formula with monthly rate = annual rate (%) ÷ 1,200; extra payments reduce the modeled balance faster."],["How do down payment and trade-in value change financed principal?","The rate is fixed, payments are monthly and entered fees are added to principal; the model floors the financed principal at zero."],["Are sales tax, title, registration, dealer add-ons and insurance included?","Sales tax, title and registration rules, dealer add-ons, negative equity treatment, insurance and lender-specific fees are not independently determined."],["What should I compare before accepting an auto-loan offer?","Compare the lender's APR, total interest, financed fees, taxes, title, registration, insurance and dealer add-ons before making a decision."]]},
"amortization":{"title":"Free Loan Amortization Calculator | FinPulse Hub","description":"Break down a fixed-rate loan payment into principal and interest by month, and compare the schedule with extra monthly payments.","intro":"Review how a fixed-rate loan balance changes over time. The schedule separates each payment into interest and principal and can model an additional monthly amount.","formula":"Monthly interest = opening balance × (annual rate (%) ÷ 1,200). Principal paid = scheduled payment plus extra amount − interest, capped at the remaining amount due; closing balance = opening balance − principal paid.","example":"Example: on a 200,000 balance at 6% over 20 years, the scheduled payment is about 1,432.86. Adding 100 each month gives a modeled total payment of about 1,532.86 and pays the balance off in about 212 months rather than 240.","assumptions":"The model uses a constant annual rate, monthly periods and the same extra payment in each modeled month.","exclusions":"It does not reproduce lender-specific daily accrual, payment-date effects, fees, escrow, rate resets or contractual prepayment restrictions.","faqs":[["How does the Loan Amortization Calculator calculate its result?","Monthly interest = opening balance × (annual rate (%) ÷ 1,200). Principal paid = scheduled payment plus extra amount − interest, capped at the remaining amount due; closing balance = opening balance − principal paid."],["Does the schedule keep the interest rate and extra payment constant?","The model uses a constant annual rate, monthly periods and the same extra payment in each modeled month."],["Does it reproduce daily accrual, escrow, rate resets and lender-specific fees?","It does not reproduce lender-specific daily accrual, payment-date effects, fees, escrow, rate resets or contractual prepayment restrictions."],["What should I check against my lender's amortization schedule?","Compare payment dates, daily accrual, fees, escrow, rate changes and how extra payments are allocated to principal."]]},
"freelance":{"title":"Free Freelance Hourly Rate Calculator | FinPulse Hub","description":"Estimate an hourly billing rate from a take-home income goal, annual business costs, tax reserve and billable working time.","intro":"Translate an annual income goal and business costs into a planning rate. The estimate accounts for a user-entered tax reserve and the number of hours that can actually be billed.","formula":"Revenue target = (desired take-home income + annual costs) ÷ (1 − tax reserve (%) ÷ 100). Hourly rate = revenue target ÷ (billable hours per week × working weeks).","example":"Example: a 60,000 take-home goal, 8,000 annual costs, 20% reserve and 25 billable hours across 46 weeks imply a modeled rate near 73.91 per hour.","assumptions":"The reserve is a simple percentage of target revenue, and all weekly hours and working weeks are assumed billable as entered.","exclusions":"It does not calculate jurisdiction-specific taxes, benefits, unpaid leave, bad debts, business structure or market pricing.","faqs":[["How does the Freelance Hourly Rate Calculator calculate its result?","Revenue target = (desired take-home income + annual costs) ÷ (1 − tax reserve (%) ÷ 100). Hourly rate = revenue target ÷ (billable hours per week × working weeks)."],["How are weekly billable hours converted into an hourly rate?","The reserve is a simple percentage of target revenue, and all weekly hours and working weeks are assumed billable as entered."],["Does the rate include unpaid leave, benefits, bad debts and local taxes?","It does not calculate jurisdiction-specific taxes, benefits, unpaid leave, bad debts, business structure or market pricing."],["What should I include before setting a freelance hourly rate?","Account for non-billable time, unpaid leave, benefits, taxes, overhead and market pricing; the estimate only uses the inputs shown."]]},
"margin":{"title":"Free Profit Margin Calculator | FinPulse Hub","description":"Calculate revenue less costs, then compare profit margin on revenue with markup on the entered cost amount.","intro":"Compare two common ways to express profit. Enter revenue or selling price and total costs to see profit, margin and markup using their distinct denominators.","formula":"Profit = revenue − costs. Profit margin = profit ÷ revenue × 100. Markup = profit ÷ costs × 100; either ratio is undefined when its denominator is zero.","example":"Example: revenue of 12,000 and costs of 7,800 produce 4,200 profit, a 35% margin and about 53.85% markup.","assumptions":"The inputs are treated as one matching period and one currency; costs are aggregated into a single amount.","exclusions":"It does not classify accounting costs, calculate tax, reconcile cash flow or decide whether revenue recognition is appropriate.","faqs":[["How does the Profit Margin Calculator calculate its result?","Profit = revenue − costs. Profit margin = profit ÷ revenue × 100. Markup = profit ÷ costs × 100; either ratio is undefined when its denominator is zero."],["Are revenue and costs treated as one period and one currency?","The inputs are treated as one matching period and one currency; costs are aggregated into a single amount."],["Does the calculator classify accounting costs or reconcile cash flow and tax?","It does not classify accounting costs, calculate tax, reconcile cash flow or decide whether revenue recognition is appropriate."],["What should I reconcile before using this margin result for reporting?","Match the reporting period and currency, and include all relevant cost categories under your accounting policy; the calculator does not classify them."]]},
"affordability":{"title":"Free Mortgage Affordability Calculator | FinPulse Hub","description":"Estimate a home-price ceiling from income, debts, down payment, mortgage rate, term and entered housing-cost limits.","intro":"Estimate borrowing capacity using the lower of a housing-cost ratio and a total debt-to-income limit. Property tax, insurance and HOA costs reduce the amount available for principal and interest.","formula":"Maximum housing budget = min(monthly income × housing ratio (%) ÷ 100, monthly income × debt-to-income limit (%) ÷ 100 − other monthly debts). Principal budget = housing budget − tax − insurance − HOA; loan capacity is the present value of that payment stream using monthly rate = annual mortgage rate (%) ÷ 1,200.","example":"Example: with 8,000 gross monthly income, 650 debts and a 36% total-debt cap, the debt-based housing allowance is 2,230 before tax, insurance and HOA deductions.","assumptions":"The result uses the ratios, monthly costs and fixed rate entered; the home-price estimate adds the available down payment to modeled loan capacity.","exclusions":"Lender underwriting, credit score, mortgage insurance, closing costs, property-specific taxes, maintenance and local lending limits are not assessed.","faqs":[["How does the Mortgage Affordability Calculator calculate its result?","Maximum housing budget = min(monthly income × housing ratio (%) ÷ 100, monthly income × debt-to-income limit (%) ÷ 100 − other monthly debts). Principal budget = housing budget − tax − insurance − HOA; loan capacity is the present value of that payment stream using monthly rate = annual mortgage rate (%) ÷ 1,200."],["How do housing-cost and debt-to-income limits constrain loan capacity?","The result uses the ratios, monthly costs and fixed rate entered; the home-price estimate adds the available down payment to modeled loan capacity."],["Does the estimate include credit score, mortgage insurance and closing costs?","Lender underwriting, credit score, mortgage insurance, closing costs, property-specific taxes, maintenance and local lending limits are not assessed."],["What should I confirm before treating this home-price estimate as affordable?","Check lender underwriting, credit score, mortgage insurance, property taxes, maintenance, closing costs and local lending limits."]]},
"payoff":{"title":"Free Mortgage Payoff & Extra Payment Calculator | FinPulse Hub","description":"Compare a standard mortgage schedule with extra monthly principal payments to estimate interest saved and months removed.","intro":"Compare the entered mortgage balance under its standard fixed-rate schedule and a second schedule with the same extra principal amount each month.","formula":"Both schedules use the amortizing payment formula, with monthly rate = annual rate (%) ÷ 1,200. Interest each month is opening balance × monthly rate; extra principal reduces the closing balance and later interest.","example":"Example: a 280,000 balance at 6.5% over 25 years has a modeled scheduled payment of about 1,890.58. Adding 200 monthly reduces the modeled payoff period from 300 to 240 months and saves about 66,893.94 in interest.","assumptions":"The interest rate and scheduled payment remain fixed, and extra payments are assumed to reduce principal monthly.","exclusions":"It does not model lender prepayment penalties, recast options, escrow, irregular payment dates or changing rates.","faqs":[["How does the Mortgage Payoff & Extra Payment Calculator calculate its result?","Both schedules use the amortizing payment formula, with monthly rate = annual rate (%) ÷ 1,200. Interest each month is opening balance × monthly rate; extra principal reduces the closing balance and later interest."],["How do extra principal payments change the modeled payoff schedule?","The interest rate and scheduled payment remain fixed, and extra payments are assumed to reduce principal monthly."],["Are prepayment penalties, recast options and irregular payment dates modeled?","It does not model lender prepayment penalties, recast options, escrow, irregular payment dates or changing rates."],["What should I verify before making extra mortgage payments?","Confirm how your lender allocates extra payments, and check prepayment penalties, recast rules, payment dates and rate terms."]]},
"refinance":{"title":"Free Mortgage Refinance Comparison | FinPulse Hub","description":"Compare current and proposed mortgage payments, closing costs, total interest and a simple payment-savings break-even estimate.","intro":"Compare the remaining current loan with a hypothetical new fixed-rate loan. Closing costs are added to the modeled refinance balance, and payment savings are compared with those costs.","formula":"Current and new payments use the fixed-rate amortization formula with each annual percentage rate converted to a monthly rate by dividing by 1,200. Simple break-even months = closing costs ÷ positive monthly payment savings; if savings are not positive, no break-even is shown.","example":"Example: if modeled monthly savings are 150 and closing costs are 4,500, simple payment break-even is 30 months, before considering term and total-interest differences.","assumptions":"The comparison assumes fixed rates and applies entered closing costs to the new financed balance; the old and new terms may differ.","exclusions":"It excludes taxes, points, appraisal and title details not entered, opportunity cost, rate-lock risk, future moves and lender-specific refinance terms.","faqs":[["How does the Mortgage Refinance Comparison calculate its result?","Current and new payments use the fixed-rate amortization formula with each annual percentage rate converted to a monthly rate by dividing by 1,200. Simple break-even months = closing costs ÷ positive monthly payment savings; if savings are not positive, no break-even is shown."],["How is the simple refinance break-even month calculated?","The comparison assumes fixed rates and applies entered closing costs to the new financed balance; the old and new terms may differ."],["Does the comparison include opportunity cost, rate-lock risk and future moves?","It excludes taxes, points, appraisal and title details not entered, opportunity cost, rate-lock risk, future moves and lender-specific refinance terms."],["What should I compare before deciding whether to refinance?","Include closing costs, points, taxes, opportunity cost, expected time in the home, rate-lock terms and possible future moves."]]},
"personal-loan":{"title":"Free Personal Loan Calculator | FinPulse Hub","description":"Estimate a fixed-rate personal loan payment, origination fee deducted from proceeds and a fee-adjusted annualized borrowing-cost estimate.","intro":"Estimate repayment on a requested personal-loan principal while showing how an origination fee changes the cash received. An optional extra payment changes the payoff schedule.","formula":"Scheduled payment uses the fixed-rate amortization formula with monthly rate = annual rate (%) ÷ 1,200. Net proceeds = requested principal − origination fee; the fee-adjusted annualized cost is solved from the base payment stream and net proceeds.","example":"Example: a 15,000 loan with a 3% fee has a 450 fee and estimated net proceeds of 14,550; interest and payment are still calculated on the requested principal.","assumptions":"The origination fee is assumed deducted upfront and the base payment schedule is used for the fee-adjusted cost estimate.","exclusions":"It is not a lender APR disclosure and may omit other fees, variable rates, late charges, insurance and jurisdiction-specific consumer-credit rules.","faqs":[["How does the Personal Loan Calculator calculate its result?","Scheduled payment uses the fixed-rate amortization formula with monthly rate = annual rate (%) ÷ 1,200. Net proceeds = requested principal − origination fee; the fee-adjusted annualized cost is solved from the base payment stream and net proceeds."],["Is the origination fee assumed to be deducted before proceeds are paid?","The origination fee is assumed deducted upfront and the base payment schedule is used for the fee-adjusted cost estimate."],["Is the result an official lender APR disclosure with every fee included?","It is not a lender APR disclosure and may omit other fees, variable rates, late charges, insurance and jurisdiction-specific consumer-credit rules."],["What should I check before comparing this estimate with a lender offer?","Compare the official APR, all upfront and ongoing fees, variable-rate terms, late charges, insurance and local consumer-credit rules."]]},
"student-loan":{"title":"Free Student Loan Repayment Calculator | FinPulse Hub","description":"Compare standard fixed-rate student-loan repayment with an extra monthly payment, including estimated interest and time saved.","intro":"Model a student-loan balance under a standard fixed-rate schedule and an accelerated schedule with an extra monthly amount. Review payment, interest and payoff-time differences.","formula":"Each schedule applies monthly interest = opening balance × (annual rate (%) ÷ 1,200), then subtracts the scheduled and any extra payment; interest saved is the difference between schedule totals.","example":"Example: a 32,000 balance at 5.5% over 10 years has a modeled payment of about 347.28. Adding 75 monthly raises the payment to about 422.28, shortens payoff from 120 to 94 months and saves about 2,273.26 in interest.","assumptions":"The model assumes one fixed-rate balance, monthly payments and a constant extra amount throughout repayment.","exclusions":"It does not model income-driven plans, forgiveness, subsidies, deferment, capitalization, grace periods or government program eligibility.","faqs":[["How does the Student Loan Repayment Calculator calculate its result?","Each schedule applies monthly interest = opening balance × (annual rate (%) ÷ 1,200), then subtracts the scheduled and any extra payment; interest saved is the difference between schedule totals."],["Which repayment inputs determine the modeled student-loan schedule?","The model assumes one fixed-rate balance, monthly payments and a constant extra amount throughout repayment."],["Does the estimate model income-driven plans, forgiveness and servicer-specific rules?","It does not model income-driven plans, forgiveness, subsidies, deferment, capitalization, grace periods or government program eligibility."],["What should I verify before relying on a student-loan repayment estimate?","Check the current servicer rate, repayment plan, income-driven eligibility, forgiveness rules and any fees; the calculator is only a scenario estimate."]]},
"simple-interest":{"title":"Free Simple Interest Calculator | FinPulse Hub","description":"Calculate interest on the original principal using an annual rate, elapsed days and a selectable 360-, 365- or 366-day basis.","intro":"Calculate non-compounding interest for a stated number of days. Choose the day-count basis and compare the simple-interest total with an illustrative annual-compounding equivalent.","formula":"Simple interest = principal × annual rate ÷ 100 × (days ÷ selected day-count basis). Total = principal + simple interest.","example":"Example: 10,000 at 6% for 180 days on a 365-day basis earns about 295.89 simple interest, for a total near 10,295.89.","assumptions":"Interest is calculated only on the original principal; the selected day basis is 360, 365 or 366.","exclusions":"It does not model bank-specific accrual conventions, compounding during the period, fees, taxes or contractual interest rules.","faqs":[["How does the Simple Interest Calculator calculate its result?","Simple interest = principal × annual rate ÷ 100 × (days ÷ selected day-count basis). Total = principal + simple interest."],["Does this simple-interest calculation use a 360-, 365- or 366-day basis?","Interest is calculated only on the original principal; the selected day basis is 360, 365 or 366."],["Are bank-specific accrual conventions, fees and compounding included?","It does not model bank-specific accrual conventions, compounding during the period, fees, taxes or contractual interest rules."],["What should I confirm with a lender before relying on this interest estimate?","Confirm the lender's day-count convention, accrual dates, fees and compounding terms; this tool applies the selected basis to original principal only."]]},
"retirement":{"title":"Free Retirement Savings Calculator | FinPulse Hub","description":"Project retirement savings from a current balance, monthly contributions, assumed return and inflation, with an alternate return scenario.","intro":"Illustrate how current savings and recurring contributions may grow over a selected number of years. The result also expresses the projected balance in today's purchasing-power terms.","formula":"Each month: balance = opening balance × (1 + annual return (%) ÷ 1,200) + month-end contribution. Inflation-adjusted value = future balance ÷ (1 + inflation rate (%) ÷ 100)^years.","example":"Example: 25,000 currently saved plus 500 at each month-end, earning an assumed 6% annual return for 25 years, grows to about 458,121.23 before inflation. At an assumed 2.5% annual inflation rate, that is about 247,106.28 in today's purchasing-power terms; neither value is guaranteed.","assumptions":"Returns and inflation are constant assumptions, compounding is monthly and contributions are added at month end.","exclusions":"It does not model asset allocation, volatility, fees, taxes, contribution limits, employer plans or personal retirement suitability.","faqs":[["How does the Retirement Savings Calculator calculate its result?","Each month: balance = opening balance × (1 + annual return (%) ÷ 1,200) + month-end contribution. Inflation-adjusted value = future balance ÷ (1 + inflation rate (%) ÷ 100)^years."],["Which contribution and return assumptions drive the retirement projection?","Returns and inflation are constant assumptions, compounding is monthly and contributions are added at month end."],["Does the projection include taxes, inflation, fees or guaranteed returns?","It does not model asset allocation, volatility, fees, taxes, contribution limits, employer plans or personal retirement suitability."],["What should I verify before relying on a retirement projection?","Review contribution timing, return assumptions, fees, inflation, taxes and withdrawal plans; investment outcomes are not guaranteed."]]},
"401k":{"title":"Free 401k Contribution Calculator | FinPulse Hub","description":"Estimate employee 401(k) contributions, an employer match under entered plan rules and illustrative account growth over time.","intro":"Estimate annual employee contributions and an employer match based on the salary percentage eligible for matching. Projected growth uses a constant assumed return and monthly contributions.","formula":"Employee contribution = salary × employee contribution rate (%) ÷ 100. Annual match = salary × min(employee contribution rate (%), eligible salary limit (%)) ÷ 100 × employer match rate (%) ÷ 100. Monthly deposits are the combined annual contributions divided by 12; monthly growth uses annual return (%) ÷ 1,200.","example":"Example: a 75,000 salary with an 8% employee rate, 50% match and 6% eligible salary limit gives 6,000 employee contributions and 2,250 estimated annual match.","assumptions":"The entered match is assumed to apply to the lower of the employee contribution rate and the eligible salary percentage.","exclusions":"IRS contribution limits, catch-up rules, vesting, plan fees, taxes, employer-specific caps and investment risk are not modeled.","faqs":[["How does the 401k Contribution Calculator calculate its result?","Employee contribution = salary × employee contribution rate (%) ÷ 100. Annual match = salary × min(employee contribution rate (%), eligible salary limit (%)) ÷ 100 × employer match rate (%) ÷ 100. Monthly deposits are the combined annual contributions divided by 12; monthly growth uses annual return (%) ÷ 1,200."],["Which employee contribution and employer-match assumptions are used?","The entered match is assumed to apply to the lower of the employee contribution rate and the eligible salary percentage."],["Does the calculator enforce IRS limits, vesting and employer plan rules?","IRS contribution limits, catch-up rules, vesting, plan fees, taxes, employer-specific caps and investment risk are not modeled."],["What should I confirm in my employer plan before using this 401(k) estimate?","Check current contribution limits, match formula, vesting schedule, eligible compensation and plan-specific rules."]]},
"ira":{"title":"Free Roth vs Traditional IRA Comparison | FinPulse Hub","description":"Compare simplified Roth and Traditional IRA balances using an annual contribution budget, assumed return and current and future tax rates.","intro":"Compare two simplified contribution paths under one gross annual budget. The Roth path reduces contributions by the current tax rate; the Traditional path applies the future tax rate to its projected balance.","formula":"Let r = annual return (%) ÷ 1,200. Monthly growth applies opening balance × (1 + r), then adds one-twelfth of the annual contribution. Roth monthly contributions are reduced by current tax rate (%) ÷ 100; Traditional after-tax value = projected balance × (1 − future tax rate (%) ÷ 100).","example":"Example: a 7,000 annual budget over 25 years at a 6% assumed return can be compared under equal current and future tax-rate assumptions.","assumptions":"Contributions are spread evenly across months and the current tax savings from Traditional contributions are not reinvested.","exclusions":"Eligibility, contribution limits, deduction phase-outs, distribution rules, penalties, state taxes and future law changes are excluded.","faqs":[["How does the Roth vs Traditional IRA Comparison calculate its result?","Let r = annual return (%) ÷ 1,200. Monthly growth applies opening balance × (1 + r), then adds one-twelfth of the annual contribution. Roth monthly contributions are reduced by current tax rate (%) ÷ 100; Traditional after-tax value = projected balance × (1 − future tax rate (%) ÷ 100)."],["Which current and future tax-rate assumptions drive the Roth-versus-Traditional comparison?","Contributions are spread evenly across months and the current tax savings from Traditional contributions are not reinvested."],["Does the comparison account for state tax, early-withdrawal penalties and eligibility?","Eligibility, contribution limits, deduction phase-outs, distribution rules, penalties, state taxes and future law changes are excluded."],["What should I verify before choosing between Roth and Traditional IRA treatment?","Check contribution eligibility, annual limits, current and future tax rates, state tax and withdrawal rules for your situation."]]},
"inflation":{"title":"Free Inflation Calculator | FinPulse Hub","description":"Estimate a future cost and the purchasing power of a current amount under a constant annual inflation assumption.","intro":"See how a selected amount changes after repeated annual inflation, and compare the amount's equivalent purchasing power after the same period.","formula":"Let r = annual inflation rate (%) ÷ 100. Future cost = current amount × (1 + r)^years. Equivalent purchasing power = current amount ÷ (1 + r)^years.","example":"Example: 1,000 compounded at a constant 3% annual inflation assumption for 10 years becomes about 1,343.92 in future cost.","assumptions":"The entered annual rate is held constant and compounded once per year for the selected whole or fractional year value.","exclusions":"It does not forecast actual inflation, personal spending baskets, wage growth, interest earned or changes in purchasing habits.","faqs":[["How does the Inflation Calculator calculate its result?","Let r = annual inflation rate (%) ÷ 100. Future cost = current amount × (1 + r)^years. Equivalent purchasing power = current amount ÷ (1 + r)^years."],["Is the entered inflation rate assumed constant throughout the projection?","The entered annual rate is held constant and compounded once per year for the selected whole or fractional year value."],["Does the calculator forecast inflation or model changing price baskets?","It does not forecast actual inflation, personal spending baskets, wage growth, interest earned or changes in purchasing habits."],["How should I interpret the inflation-adjusted future value?","It is a scenario using the rate you enter, not an inflation forecast; actual prices can change at different rates across categories and time."]]},
"cd":{"title":"Free CD Calculator | FinPulse Hub","description":"Estimate a certificate-of-deposit maturity value and interest from an opening deposit, fixed APY and whole-month term.","intro":"Estimate the maturity value of a deposit held for a selected number of months at a fixed annual percentage yield. The result separates the original deposit from modeled interest.","formula":"Maturity value = principal × (1 + APY ÷ 100)^(term months ÷ 12). Interest earned = maturity value − principal.","example":"Example: 10,000 at a fixed 4.5% APY for 12 months produces an estimated maturity value of 10,450 before any taxes or penalties.","assumptions":"The APY is assumed to remain fixed for the full term, and the deposit is held until maturity.","exclusions":"Early-withdrawal penalties, tiered rates, compounding contract details, taxes, fees and renewal terms are excluded.","faqs":[["How does the CD Calculator calculate its result?","Maturity value = principal × (1 + APY ÷ 100)^(term months ÷ 12). Interest earned = maturity value − principal."],["Does the CD projection assume a fixed APY and holding the deposit to maturity?","The APY is assumed to remain fixed for the full term, and the deposit is held until maturity."],["Are early-withdrawal penalties, taxes, fees and renewal terms included?","Early-withdrawal penalties, tiered rates, compounding contract details, taxes, fees and renewal terms are excluded."],["What should I check before opening a certificate of deposit?","Confirm the institution's APY, compounding, term, early-withdrawal penalty, fees, renewal terms and deposit-insurance coverage."]]},
"apy":{"title":"Free APY Calculator | FinPulse Hub","description":"Convert a nominal annual interest rate and compounding frequency into annual percentage yield and one-year interest.","intro":"Convert a stated nominal annual rate into an effective annual yield based on the number of compounding periods. The principal is used to show the corresponding one-year balance.","formula":"Let q = nominal annual rate (%) ÷ 100 ÷ periods per year. APY = [(1 + q)^(periods per year) − 1] × 100. One-year balance = principal × (1 + q)^(periods per year).","example":"Example: a 4.25% nominal annual rate compounded monthly produces an APY slightly above 4.25%, because interest is periodically added to the balance.","assumptions":"The nominal rate is fixed for one year and the selected compounding frequency is a whole number of periods.","exclusions":"Fees, minimum balances, changing rates, taxes, deposit timing and institution-specific APY disclosures are not included.","faqs":[["How does the APY Calculator calculate its result?","Let q = nominal annual rate (%) ÷ 100 ÷ periods per year. APY = [(1 + q)^(periods per year) − 1] × 100. One-year balance = principal × (1 + q)^(periods per year)."],["Does the APY calculation hold the nominal rate and compounding frequency constant?","The nominal rate is fixed for one year and the selected compounding frequency is a whole number of periods."],["Are account fees, minimum balances and changing rates included?","Fees, minimum balances, changing rates, taxes, deposit timing and institution-specific APY disclosures are not included."],["What should I compare when reviewing a savings product's APY?","Check fees, minimum balances, tiered rates, rate variability and the institution's APY disclosure before comparing products."]]},
"tax":{"title":"Free Tax Calculator | FinPulse Hub","description":"Estimate tax on an entered taxable amount using one flat rate and credits, with the effective rate and after-tax amount shown.","intro":"Apply one user-entered tax rate to a taxable amount, then subtract entered credits up to the calculated tax. This is a simple arithmetic estimate rather than a tax return.","formula":"Gross tax = taxable amount × rate ÷ 100. Estimated tax = max(0, gross tax − credits). After-tax amount = taxable amount − estimated tax.","example":"Example: 50,000 at a 20% flat rate creates 10,000 gross tax; 1,000 in credits reduces the modeled tax to 9,000.","assumptions":"The entered amount is treated as taxable and the same flat rate applies to the full amount.","exclusions":"Progressive brackets, deductions, exemptions, payroll contributions, local taxes, credit eligibility and filing status are not modeled.","faqs":[["How does the Tax Calculator calculate its result?","Gross tax = taxable amount × rate ÷ 100. Estimated tax = max(0, gross tax − credits). After-tax amount = taxable amount − estimated tax."],["Does this basic tax estimate apply one flat rate to the taxable amount?","The entered amount is treated as taxable and the same flat rate applies to the full amount."],["Are progressive brackets, deductions, payroll contributions and local taxes modeled?","Progressive brackets, deductions, exemptions, payroll contributions, local taxes, credit eligibility and filing status are not modeled."],["What should I verify before using this flat-rate tax estimate?","Confirm the relevant jurisdiction, tax year, progressive bands, deductions, credits, local taxes and filing status; this is not a filed return."]]},
"income-tax":{"title":"Free Income Tax Calculator | FinPulse Hub","description":"Estimate income tax using a selected supported 2026 jurisdiction profile, progressive brackets and entered eligible deductions.","intro":"Estimate tax using the jurisdiction and filing profile selected in the calculator. The tool applies the available progressive tax bands and shows taxable income, effective rate and bracket breakdown.","formula":"For each progressive band, tax = the income portion within that band × bracket rate (%) ÷ 100. Total tax is the sum of band taxes after profile-specific allowances or modeled credits.","example":"Example: an entered income is divided across the selected profile's tax bands; only the portion within each band is charged at that band's rate.","assumptions":"The estimate depends on the selected 2026 profile, entered deductions and any available state or status selection.","exclusions":"It is not a filed return. Special credits, local levies, exemptions, social contributions and individual eligibility rules may be absent; some profile notes disclose known limitations.","faqs":[["How does the Income Tax Calculator calculate its result?","For each progressive band, tax = the income portion within that band × bracket rate (%) ÷ 100. Total tax is the sum of band taxes after profile-specific allowances or modeled credits."],["Which 2026 tax profile and deduction inputs affect this estimate?","The estimate depends on the selected 2026 profile, entered deductions and any available state or status selection."],["Does the estimate include all local levies, special credits and eligibility rules?","It is not a filed return. Special credits, local levies, exemptions, social contributions and individual eligibility rules may be absent; some profile notes disclose known limitations."],["What should I verify before relying on a 2026 income-tax estimate?","Confirm the jurisdiction, tax year, filing status, deductions, credits and current official rules; this is an estimate, not a filed return."]]},
"sales-tax":{"title":"Free Sales Tax Calculator | FinPulse Hub","description":"Calculate a discounted checkout amount with sales tax, supporting both tax-added subtotal and tax-inclusive input modes.","intro":"Estimate checkout arithmetic after a percentage discount. Choose whether the starting subtotal is before tax or already includes tax, then review the discount, taxable amount and final total.","formula":"For tax-added mode, discount = subtotal × discount rate (%) ÷ 100; tax = (subtotal − discount) × tax rate (%) ÷ 100. For tax-inclusive mode, pre-tax base = gross subtotal ÷ [1 + tax rate (%) ÷ 100], then apply the discount to that base and recalculate tax.","example":"Example: a 120 pre-tax subtotal with a 10% discount and 8.25% tax produces a discounted base of 108 and an estimated total of 116.91.","assumptions":"The discount is applied before tax; tax-inclusive mode first extracts the entered rate from the gross subtotal.","exclusions":"Exemptions, multiple tax jurisdictions, item-specific rates, shipping taxability, coupons and retailer rounding policies are not modeled.","faqs":[["How does the Sales Tax Calculator calculate its result?","For tax-added mode, discount = subtotal × discount rate (%) ÷ 100; tax = (subtotal − discount) × tax rate (%) ÷ 100. For tax-inclusive mode, pre-tax base = gross subtotal ÷ [1 + tax rate (%) ÷ 100], then apply the discount to that base and recalculate tax."],["Does the sales-tax discount apply before the tax rate?","The discount is applied before tax; tax-inclusive mode first extracts the entered rate from the gross subtotal."],["Are exemptions, shipping taxability and multiple jurisdictions modeled?","Exemptions, multiple tax jurisdictions, item-specific rates, shipping taxability, coupons and retailer rounding policies are not modeled."],["What should I check if the calculated sales tax differs from checkout?","Check product taxability, shipping, discount eligibility, local jurisdiction and retailer rounding; those rules can change the final checkout amount."]]},
"vat-gst":{"title":"Free VAT / GST Calculator | FinPulse Hub","description":"Add VAT or GST to a net amount or extract the included tax from a gross amount using the entered rate.","intro":"Choose whether the entered amount is net of tax or already tax-inclusive. The calculator shows the tax portion and total for the selected add or remove operation.","formula":"Add mode: tax = net amount × VAT/GST rate (%) ÷ 100; gross total = net amount + tax. Remove mode: net base = gross amount ÷ [1 + VAT/GST rate (%) ÷ 100]; tax = gross amount − net base.","example":"Example: adding 15% VAT to 1,000 gives 150 tax and a 1,150 total; removing 15% from 1,150 extracts 150 tax.","assumptions":"The same entered rate applies to the full amount, and the remove mode treats the input as tax-inclusive.","exclusions":"Place-of-supply rules, registration thresholds, exemptions, input credits, reduced rates and jurisdiction-specific VAT/GST treatment are excluded.","faqs":[["How does the VAT / GST Calculator calculate its result?","Add mode: tax = net amount × VAT/GST rate (%) ÷ 100; gross total = net amount + tax. Remove mode: net base = gross amount ÷ [1 + VAT/GST rate (%) ÷ 100]; tax = gross amount − net base."],["Does remove mode treat the entered amount as VAT/GST-inclusive?","The same entered rate applies to the full amount, and the remove mode treats the input as tax-inclusive."],["Are place-of-supply rules, registration thresholds and input credits calculated?","Place-of-supply rules, registration thresholds, exemptions, input credits, reduced rates and jurisdiction-specific VAT/GST treatment are excluded."],["What should a business verify before using this VAT/GST amount on an invoice?","Confirm place of supply, registration status, applicable rate, exemptions and input-credit rules for the relevant jurisdiction."]]},
"tax-refund":{"title":"Free Tax Refund Estimator | FinPulse Hub","description":"Compare estimated total tax liability with withholding and additional credits to estimate a refund or remaining amount due.","intro":"Compare a user-entered estimated tax liability with amounts already withheld or paid and additional credits. The result displays either an estimated refund or an amount still due.","formula":"Total paid = withholding + additional credits. Difference = total paid − estimated liability. A positive difference is a modeled refund; a negative difference is an amount due.","example":"Example: 10,500 withheld against 9,000 estimated liability and no extra credits gives a modeled 1,500 refund.","assumptions":"The liability is supplied by the user and withholding and credits are treated as amounts already paid toward it.","exclusions":"It does not calculate tax liability, validate credits, account for penalties or interest, or predict the tax authority's final assessment.","faqs":[["How does the Tax Refund Estimator calculate its result?","Total paid = withholding + additional credits. Difference = total paid − estimated liability. A positive difference is a modeled refund; a negative difference is an amount due."],["Are withholding and additional credits treated as amounts already paid?","The liability is supplied by the user and withholding and credits are treated as amounts already paid toward it."],["Does the estimator calculate tax liability or validate credits and penalties?","It does not calculate tax liability, validate credits, account for penalties or interest, or predict the tax authority's final assessment."],["What should I check before expecting the displayed refund amount?","Verify your actual tax liability, withholding records, credit eligibility, penalties, interest and the tax authority's final assessment."]]},
"salary":{"title":"Free Salary Take-Home Calculator | FinPulse Hub","description":"Estimate annual, monthly and per-paycheck take-home pay from salary, selected tax profile, deductions and pay frequency.","intro":"Estimate take-home pay using the selected 2026 income-tax profile and the calculator's modeled employee contributions. Review gross pay, deductions and the resulting pay-period amount.","formula":"The tool estimates income tax from the selected profile, applies the entered retirement and benefit deductions, and divides the resulting annual net amount by the selected pay periods.","example":"Example: changing the pay frequency from 12 to 26 changes the per-paycheck display while the annual salary and modeled annual deductions remain the same.","assumptions":"The result depends on the selected jurisdiction, deductions, contribution rate, insurance and other monthly deductions entered.","exclusions":"It is not a payroll statement. Local taxes, all statutory contributions, tax credits, benefit treatment and individual withholding elections may not be fully represented.","faqs":[["How does the Salary Take-Home Calculator calculate its result?","The tool estimates income tax from the selected profile, applies the entered retirement and benefit deductions, and divides the resulting annual net amount by the selected pay periods."],["Which jurisdiction, contribution and deduction inputs affect take-home pay?","The result depends on the selected jurisdiction, deductions, contribution rate, insurance and other monthly deductions entered."],["Does the estimate include every statutory contribution, local tax and withholding election?","It is not a payroll statement. Local taxes, all statutory contributions, tax credits, benefit treatment and individual withholding elections may not be fully represented."],["What should I verify against a real salary payslip?","Compare local statutory contributions, tax credits, benefit treatment, withholding elections and employer-specific payroll deductions."]]},
"paycheck":{"title":"Free Paycheck Calculator | FinPulse Hub","description":"Estimate one pay period's gross and net pay from hourly hours, overtime multiplier, bonus and entered deductions.","intro":"Estimate one paycheck from regular hours, overtime hours and a bonus or commission. The tool subtracts the entered withholding, retirement percentage and fixed deductions.","formula":"Regular pay = hourly rate × regular hours. Overtime pay = hourly rate × overtime hours × overtime multiplier. Net pay = gross pay − gross pay × withholding rate (%) ÷ 100 − gross pay × retirement rate (%) ÷ 100 − benefits − other deductions.","example":"Example: 30 per hour for 80 regular hours plus 5 overtime hours at 1.5× creates 2,625 gross pay before bonus and deductions.","assumptions":"All hours and rates apply to one pay period; withholding and retirement percentages are applied to gross pay.","exclusions":"It does not determine legal overtime eligibility, jurisdiction-specific tax withholding, employer contributions or benefit-plan rules.","faqs":[["How does the Paycheck Calculator calculate its result?","Regular pay = hourly rate × regular hours. Overtime pay = hourly rate × overtime hours × overtime multiplier. Net pay = gross pay − gross pay × withholding rate (%) ÷ 100 − gross pay × retirement rate (%) ÷ 100 − benefits − other deductions."],["Are withholding and retirement percentages applied to gross pay for the period?","All hours and rates apply to one pay period; withholding and retirement percentages are applied to gross pay."],["Does the calculator determine statutory overtime eligibility or employer benefit rules?","It does not determine legal overtime eligibility, jurisdiction-specific tax withholding, employer contributions or benefit-plan rules."],["What should I verify before relying on the net-pay estimate?","Check pay-period rules, legal overtime eligibility, withholding, retirement deductions, benefits and employer contributions against payroll records."]]},
"payroll":{"title":"Free Payroll Calculator | FinPulse Hub","description":"Estimate monthly and annual employer payroll cost from employee count, average gross pay, employer tax rate and benefits.","intro":"Estimate employer-side payroll costs using an employee count and average monthly pay. The total includes modeled employer contributions, benefits per employee and other monthly costs.","formula":"Gross payroll = employee count × average monthly pay. Employer tax = gross payroll × employer tax rate (%) ÷ 100. Total monthly cost = gross payroll + employer tax + employee benefits + other costs.","example":"Example: 8 employees at 4,000 average monthly pay create 32,000 gross payroll before employer contributions, benefits and other costs.","assumptions":"The average salary and entered employer contribution rate are assumed identical for every employee.","exclusions":"It does not calculate employee net pay, jurisdiction-specific payroll obligations, workers' compensation, paid leave or benefits not entered.","faqs":[["How does the Payroll Calculator calculate its result?","Gross payroll = employee count × average monthly pay. Employer tax = gross payroll × employer tax rate (%) ÷ 100. Total monthly cost = gross payroll + employer tax + employee benefits + other costs."],["Does the estimate use one average salary and employer rate for all employees?","The average salary and entered employer contribution rate are assumed identical for every employee."],["Does it calculate employee net pay or all jurisdiction-specific payroll obligations?","It does not calculate employee net pay, jurisdiction-specific payroll obligations, workers' compensation, paid leave or benefits not entered."],["What should an employer add before treating this as total payroll cost?","Include workers' compensation, paid leave, local statutory obligations, salary differences, payroll taxes and benefits not entered."]]},
"overtime":{"title":"Free Overtime Pay Calculator | FinPulse Hub","description":"Estimate regular earnings, overtime earnings and total gross pay using entered hours, hourly rate and overtime multiplier.","intro":"Separate regular and overtime hours to estimate gross earnings for one period. The overtime multiplier is supplied by the user rather than inferred from employment law.","formula":"Regular earnings = hourly rate × regular hours. Overtime earnings = hourly rate × overtime hours × multiplier. Gross pay = regular earnings + overtime earnings.","example":"Example: 25 per hour for 40 regular hours and 8 overtime hours at 1.5× gives 1,000 regular pay plus 300 overtime pay, or 1,300 gross.","assumptions":"The entered overtime hours and multiplier are accepted as the applicable scenario and no tax deductions are applied.","exclusions":"It does not determine statutory overtime eligibility, weekly workweek boundaries, exemptions, collective agreements or net pay.","faqs":[["How does the Overtime Pay Calculator calculate its result?","Regular earnings = hourly rate × regular hours. Overtime earnings = hourly rate × overtime hours × multiplier. Gross pay = regular earnings + overtime earnings."],["Are overtime hours and the multiplier treated as the user's selected scenario?","The entered overtime hours and multiplier are accepted as the applicable scenario and no tax deductions are applied."],["Does the calculator determine legal eligibility, exemptions or net pay?","It does not determine statutory overtime eligibility, weekly workweek boundaries, exemptions, collective agreements or net pay."],["What should I check before calculating statutory overtime pay?","Confirm workweek boundaries, employee exemptions, contract or collective-agreement terms and the law in the applicable jurisdiction."]]},
"discount":{"title":"Free Discount Calculator | FinPulse Hub","description":"Apply a percentage discount and a second coupon, then estimate tax and shipping to calculate the checkout total.","intro":"Model sequential discounts and checkout additions. The coupon is applied to the price remaining after the first discount, then tax is calculated on the discounted subtotal before shipping is added.","formula":"First discount = price × discount rate (%) ÷ 100. Coupon discount = price after first discount × coupon rate (%) ÷ 100. Tax = discounted subtotal × tax rate (%) ÷ 100. Total = discounted subtotal + tax + shipping.","example":"Example: a 120 item with a 20% discount and 5% coupon has a 91.20 discounted subtotal before tax and shipping.","assumptions":"The coupon is applied after the first discount; tax is charged on the discounted subtotal and shipping is added last.","exclusions":"Store-specific coupon eligibility, tax on shipping, stacked-offer restrictions, rebates and retailer rounding rules may differ.","faqs":[["How does the Discount Calculator calculate its result?","First discount = price × discount rate (%) ÷ 100. Coupon discount = price after first discount × coupon rate (%) ÷ 100. Tax = discounted subtotal × tax rate (%) ÷ 100. Total = discounted subtotal + tax + shipping."],["Is the coupon applied after the first discount, with tax before shipping?","The coupon is applied after the first discount; tax is charged on the discounted subtotal and shipping is added last."],["Are retailer coupon restrictions, tax on shipping and rounding rules included?","Store-specific coupon eligibility, tax on shipping, stacked-offer restrictions, rebates and retailer rounding rules may differ."],["What should I verify before expecting the displayed checkout total?","Check coupon eligibility, tax on shipping, rebates, offer-stacking restrictions and retailer rounding policies."]]},
"exchange-fees":{"title":"Free Exchange Fee & Markup Calculator | FinPulse Hub","description":"Estimate the recipient amount and total exchange cost after a rate markup, percentage transfer fee and fixed provider fee.","intro":"Estimate how a transfer provider's exchange-rate markup and fees affect the amount converted. Review the customer rate, fixed and percentage fee, recipient amount and estimated cost.","formula":"Transfer fee = fixed fee + send amount × fee percentage (%) ÷ 100. Customer rate = mid-market rate × [1 − markup percentage (%) ÷ 100]. Converted amount = (send amount − fee) × customer rate.","example":"Example: sending 1,000 at a 1.08 reference rate with a 2% markup and 1% fee plus a fixed 5 fee gives an estimated recipient amount based on a 1.0584 customer rate.","assumptions":"The entered mid-market rate is treated as the comparison benchmark; percentage and fixed fees are deducted from the send amount before conversion.","exclusions":"Provider quotes, recipient-bank fees, intermediary charges, delivery speed, card funding fees and rate changes are excluded.","faqs":[["How does the Exchange Fee & Markup Calculator calculate its result?","Transfer fee = fixed fee + send amount × fee percentage (%) ÷ 100. Customer rate = mid-market rate × [1 − markup percentage (%) ÷ 100]. Converted amount = (send amount − fee) × customer rate."],["Are fixed and percentage fees deducted before currency conversion?","The entered mid-market rate is treated as the comparison benchmark; percentage and fixed fees are deducted from the send amount before conversion."],["Does the estimate include live provider quotes or recipient-bank charges?","Provider quotes, recipient-bank fees, intermediary charges, delivery speed, card funding fees and rate changes are excluded."],["What should I compare before choosing an exchange provider?","Compare the provider's executable quote, spread, recipient and intermediary fees, delivery time and card-funding charges."]]},
"transfer-compare":{"title":"Free International Money Transfer Cost Calculator | FinPulse Hub","description":"Compare two hypothetical transfer providers by estimated recipient amount after fixed fees, percentage fees and exchange-rate markups.","intro":"Compare two fee structures using one entered reference exchange rate and a common send amount. The result identifies which hypothetical provider returns the larger modeled recipient amount.","formula":"For each provider, transfer fee = fixed fee + send amount × fee percentage (%) ÷ 100. Customer rate = reference rate × [1 − markup percentage (%) ÷ 100]. Recipient amount = (send amount − transfer fee) × customer rate.","example":"Example: Provider A and Provider B can be compared using the same 1,000 send amount and 1.08 reference rate; lower fees do not always mean a higher recipient amount if markups differ.","assumptions":"Both providers use the same entered reference rate and only the fee and markup inputs differ.","exclusions":"It does not fetch provider quotes or compare delivery times, recipient-side fees, guaranteed rates, transfer limits or service reliability.","faqs":[["How does the International Money Transfer Cost Calculator calculate its result?","For each provider, transfer fee = fixed fee + send amount × fee percentage (%) ÷ 100. Customer rate = reference rate × [1 − markup percentage (%) ÷ 100]. Recipient amount = (send amount − transfer fee) × customer rate."],["Do both transfer scenarios use the same entered reference rate?","Both providers use the same entered reference rate and only the fee and markup inputs differ."],["Does the comparison fetch live quotes or compare delivery times and recipient fees?","It does not fetch provider quotes or compare delivery times, recipient-side fees, guaranteed rates, transfer limits or service reliability."],["What should I verify before choosing between transfer providers?","Compare a live provider quote, recipient-side fees, delivery speed, transfer limits, funding method and service reliability."]]},
"freelance-project":{"title":"Free Freelance Project Pricing Calculator | FinPulse Hub","description":"Build a project quote from estimated labor hours, hourly rate, expenses, contingency allowance and target gross margin.","intro":"Estimate a project price by combining labor and direct expenses, adding a contingency allowance and grossing the resulting cost up to a target margin.","formula":"Labor = hours × hourly rate. Cost base = labor + expenses. Contingency = cost base × contingency rate (%) ÷ 100. Quote = total modeled cost ÷ [1 − target gross margin (%) ÷ 100].","example":"Example: 40 hours at 60 per hour plus 500 expenses and 10% contingency creates 3,190 modeled cost; at a 25% target gross margin, the quote is about 4,253.33.","assumptions":"The hourly rate is applied to all entered hours, contingency is a percentage of labor plus expenses, and the target margin is below 90%.","exclusions":"It excludes tax, scope changes, payment risk, subcontractor pricing, market demand and validation of whether the hour estimate is realistic.","faqs":[["How does the Freelance Project Pricing Calculator calculate its result?","Labor = hours × hourly rate. Cost base = labor + expenses. Contingency = cost base × contingency rate (%) ÷ 100. Quote = total modeled cost ÷ [1 − target gross margin (%) ÷ 100]."],["Is contingency applied to labor and expenses before the target gross margin?","The hourly rate is applied to all entered hours, contingency is a percentage of labor plus expenses, and the target margin is below 90%."],["Does the quote include tax, scope changes, payment risk and subcontractor pricing?","It excludes tax, scope changes, payment risk, subcontractor pricing, market demand and validation of whether the hour estimate is realistic."],["What should I include before sending a fixed-price project quote?","Validate the hour estimate, expenses, scope changes, contingency, payment risk, taxes and subcontractor costs before sending a quote."]]},
"freelancer-net-income":{"title":"Free Freelancer Net Income After Costs Calculator | FinPulse Hub","description":"Estimate freelance profit and remaining income after entered business expenses and a user-selected tax reserve percentage.","intro":"Summarize gross freelance revenue, business expenses, modeled profit and a reserve applied to that profit. The reserve is a planning assumption, not a tax calculation.","formula":"Profit = revenue − expenses. Tax reserve = profit × entered tax-reserve rate (%) ÷ 100. Estimated net income = profit − reserve.","example":"Example: 60,000 revenue less 12,000 expenses leaves 48,000 modeled profit; a 20% reserve is 9,600, leaving 38,400.","assumptions":"Expenses cannot exceed revenue in this simplified model; the entered reserve is applied only to positive profit.","exclusions":"It does not calculate actual tax, deductions, social contributions, quarterly payments, business structure or personal living costs.","faqs":[["How does the Freelancer Net Income After Costs Calculator calculate its result?","Profit = revenue − expenses. Tax reserve = profit × entered tax-reserve rate (%) ÷ 100. Estimated net income = profit − reserve."],["Is the tax reserve applied to profit after expenses rather than gross revenue?","Expenses cannot exceed revenue in this simplified model; the entered reserve is applied only to positive profit."],["Does the estimate calculate actual tax, social contributions and quarterly payments?","It does not calculate actual tax, deductions, social contributions, quarterly payments, business structure or personal living costs."],["What should I set aside beyond this modeled freelancer tax reserve?","Check official taxes, social contributions, quarterly payments, business structure and personal costs; the reserve is only an entered scenario rate."]]},
"markup":{"title":"Free Markup Calculator | FinPulse Hub","description":"Calculate a markup amount and selling price from unit cost and markup percentage, and show the equivalent gross margin.","intro":"Apply a percentage markup to cost to estimate a selling price. The result also converts the markup into gross margin, which uses selling price rather than cost as its denominator.","formula":"Markup amount = cost × markup percentage ÷ 100. Selling price = cost + markup amount. Gross margin = markup amount ÷ selling price × 100.","example":"Example: an 80 unit cost with a 40% markup adds 32, producing a 112 selling price and about 28.57% gross margin.","assumptions":"The entered percentage is applied to the full unit cost, and no additional expenses are included.","exclusions":"It does not set a market price or include overhead, shipping, tax, discounts, payment fees or inventory losses.","faqs":[["How does the Markup Calculator calculate its result?","Markup amount = cost × markup percentage ÷ 100. Selling price = cost + markup amount. Gross margin = markup amount ÷ selling price × 100."],["Does the markup percentage apply to unit cost before other expenses?","The entered percentage is applied to the full unit cost, and no additional expenses are included."],["Does the selling-price estimate include overhead, shipping, tax and inventory losses?","It does not set a market price or include overhead, shipping, tax, discounts, payment fees or inventory losses."],["What should I include before setting a product's selling price?","Consider overhead, shipping, taxes, discounts, payment fees, inventory losses and market pricing before setting a final price."]]},
"break-even":{"title":"Free Break-even Calculator | FinPulse Hub","description":"Estimate the unit sales and revenue required to cover fixed costs when selling price and variable cost per unit are entered.","intro":"Estimate the sales volume at which contribution from units sold covers fixed costs. The calculator rounds the required unit count up to a whole unit.","formula":"Contribution per unit = selling price − variable cost. Exact break-even units = fixed costs ÷ contribution. Required whole units = ceiling of exact units; revenue = whole units × selling price.","example":"Example: 12,000 fixed costs, 50 selling price and 20 variable cost create 30 contribution per unit and require 400 units to break even.","assumptions":"Selling price must exceed variable cost; fixed costs and unit economics are assumed constant across the modeled volume.","exclusions":"It does not model multiple products, capacity limits, price changes, taxes, financing costs or step-fixed expenses.","faqs":[["How does the Break-even Calculator calculate its result?","Contribution per unit = selling price − variable cost. Exact break-even units = fixed costs ÷ contribution. Required whole units = ceiling of exact units; revenue = whole units × selling price."],["Does the break-even estimate assume fixed costs and unit economics stay constant?","Selling price must exceed variable cost; fixed costs and unit economics are assumed constant across the modeled volume."],["Does it model multiple products, capacity limits or step-fixed expenses?","It does not model multiple products, capacity limits, price changes, taxes, financing costs or step-fixed expenses."],["What should I verify before using the break-even unit count?","Confirm selling price, variable cost, fixed costs and available capacity; changes to any of these inputs change the break-even volume."]]},
"business-roi":{
  "title": "Free Business ROI Calculator: Simple Return on Investment | FinPulse Hub",
  "description": "Calculate simple ROI, net gain and return multiple by comparing an entered ending value with the initial investment.",
  "intro": "Compare the ending value of a completed project or investment with its initial cost. The calculator reports net gain or loss, simple percentage ROI and the ending-value multiple.",
  "formula": "Net gain or loss = ending value − initial investment. Simple ROI (%) = (net gain or loss ÷ initial investment) × 100. Return multiple = ending value ÷ initial investment.",
  "example": "Example: an initial investment of $25,000 and an ending value of $32,000 produce a $7,000 gain, 28% simple ROI and a 1.28× return multiple.",
  "assumptions": "Treats the initial investment and ending value as single point-in-time amounts. The percentage is a simple, non-annualized return and assumes the entered values use the same currency.",
  "exclusions": "Cash-flow timing, interim distributions, additional contributions, taxes, transaction costs, inflation, risk and future performance are not modeled.",
  "faqs": [
    [
      "How is simple ROI calculated?",
      "Subtract the initial investment from the ending value, divide the gain or loss by the initial investment and multiply by 100."
    ],
    [
      "Does the calculator annualize the return?",
      "No. It reports a simple, non-annualized percentage and does not use the time held or cash-flow dates."
    ],
    [
      "Can ROI be negative?",
      "Yes. If the ending value is below the initial investment, the net gain is negative and the simple ROI is below zero."
    ],
    [
      "Does this predict future investment performance?",
      "No. It compares only the two values entered and is not a forecast, recommendation or guarantee."
    ]
  ]
},
"cash-flow":{
  "title": "Free Cash Flow Projection Calculator: Monthly Balance | FinPulse Hub",
  "description": "Project monthly cash balances from opening cash, inflows, outflows and optional monthly growth assumptions.",
  "intro": "Model a sequence of month-end cash balances from an opening amount and recurring monthly inflows and outflows. Optional growth assumptions change each month's modeled amounts.",
  "formula": "For month t, closing cash = prior closing cash + base inflows × (1 + inflow growth)^(t−1) − base outflows × (1 + outflow growth)^(t−1). The next month starts with the previous closing balance.",
  "example": "Example: with $10,000 opening cash, $8,000 monthly inflows, $6,500 outflows and zero growth for 12 months, projected ending cash is $28,000.",
  "assumptions": "Uses recurring monthly inflows and outflows, compounded growth assumptions from month to month, and one of the supported projection periods: 3, 6, 12 or 24 months.",
  "exclusions": "Invoice timing, delayed collections, one-off payments, seasonality, taxes, financing, interest, currency changes and accounting adjustments are excluded.",
  "faqs": [
    [
      "How is each month's closing cash calculated?",
      "The calculator adds that month's projected inflows and subtracts projected outflows from the previous closing balance."
    ],
    [
      "What does a growth percentage change?",
      "It applies the entered monthly growth rate repeatedly to the base inflow or outflow amount for each later month."
    ],
    [
      "Can the projected balance become negative?",
      "Yes. A negative balance indicates a potential cash shortfall under the assumptions entered; it is not a financing assessment."
    ],
    [
      "Is this a full accounting cash-flow statement?",
      "No. It is a simplified scenario projection and does not model invoice timing, working-capital movements, tax or financing details."
    ]
  ]
},
"rental-yield":{
  "title": "Free Rental Yield Calculator: Gross & Net Yield | FinPulse Hub",
  "description": "Estimate gross and net rental yield from property price, monthly rent, vacancy allowance and annual operating costs.",
  "intro": "Estimate gross and net rental yield using a property purchase price, scheduled monthly rent, a vacancy allowance and annual operating costs entered by the user.",
  "formula": "Gross yield (%) = (monthly scheduled rent × 12 ÷ purchase price) × 100. Net operating income = annual rent after vacancy allowance − annual operating costs. Net yield (%) = net operating income ÷ purchase price × 100.",
  "example": "Example: a $250,000 property with $1,800 monthly rent, 5% vacancy and $4,500 annual costs has an estimated 8.64% gross yield and 6.41% net yield.",
  "assumptions": "Assumes monthly scheduled rent remains constant for a year and the vacancy percentage applies to annual scheduled rent. Only the annual operating costs entered are deducted.",
  "exclusions": "Mortgage payments, interest, acquisition and closing costs, capital expenditure, income tax, insurance not entered as a cost, appreciation and resale costs are excluded.",
  "faqs": [
    [
      "What is gross rental yield?",
      "Gross yield is annual scheduled rent divided by the property purchase price, expressed as a percentage."
    ],
    [
      "How is net rental yield estimated?",
      "The calculator reduces annual scheduled rent by the vacancy allowance and entered annual operating costs, then divides net operating income by purchase price."
    ],
    [
      "Are mortgage payments included?",
      "No. The calculation is an unlevered estimate and does not subtract loan principal or interest."
    ],
    [
      "Does the result guarantee a property's return?",
      "No. It is a simplified estimate based on user-entered values and does not predict occupancy, costs, market prices or future rent."
    ]
  ]
},
"emergency-fund":{
  "title": "Free Emergency Fund Calculator: Savings Target & Gap | FinPulse Hub",
  "description": "Estimate an emergency fund target from essential monthly expenses, chosen coverage months and current savings.",
  "intro": "Calculate an illustrative reserve target by multiplying essential monthly expenses by a selected number of coverage months, then compare the target with current savings.",
  "formula": "Target fund = essential monthly expenses × target months. Remaining gap = max(0, target fund − current savings). Current expense coverage = current savings ÷ monthly expenses.",
  "example": "Example: $2,500 in essential monthly expenses over a six-month target gives a $15,000 target. With $5,000 saved, the modeled gap is $10,000.",
  "assumptions": "Uses the monthly expense amount and coverage period entered by the user. The supported target period is up to 24 months; the progress display is capped at 100%.",
  "exclusions": "It does not assess personal risk, income stability, insurance, debt priorities, access to credit, investment products or an appropriate reserve for an individual household.",
  "faqs": [
    [
      "How is the target amount calculated?",
      "The target is essential monthly expenses multiplied by the selected number of months."
    ],
    [
      "What if current savings are above the target?",
      "The remaining gap is shown as zero and the progress percentage is capped at 100%."
    ],
    [
      "Can I choose more than 24 months?",
      "The calculator accepts a target period up to 24 months and validates values above that limit."
    ],
    [
      "Does this tell me where to keep emergency savings?",
      "No. It is arithmetic for comparing entered amounts, not a savings-product recommendation or personal financial plan."
    ]
  ]
},
"net-worth":{
  "title": "Free Net Worth Calculator: Assets Minus Liabilities | FinPulse Hub",
  "description": "Estimate net worth by adding cash, investments and property, then subtracting loans and other liabilities.",
  "intro": "Create a point-in-time balance-sheet estimate by adding the values of entered assets and subtracting mortgages, loans, card balances and other liabilities.",
  "formula": "Total assets = cash + investments + property + vehicles + other assets. Total liabilities = mortgage + other loans + credit cards + other liabilities. Net worth = total assets − total liabilities.",
  "example": "Example: $185,000 in total assets minus $120,000 in total liabilities gives an estimated net worth of $65,000.",
  "assumptions": "Treats all entered amounts as current values in the same currency and adds each asset and liability category once. Property and vehicle values are user estimates.",
  "exclusions": "Future income, pension entitlements not entered, asset-sale costs, taxes, market-value uncertainty, contingent liabilities and changes after the valuation date are excluded.",
  "faqs": [
    [
      "What is net worth?",
      "Net worth is the value of assets minus the value of liabilities at a particular point in time."
    ],
    [
      "Which assets can I include?",
      "The inputs include cash, investments, property, vehicles and other assets; enter current estimates in the same currency."
    ],
    [
      "Which debts are subtracted?",
      "The calculator subtracts mortgage balances, other loans, credit card balances and other liabilities entered."
    ],
    [
      "Is this a formal financial statement?",
      "No. It is a personal estimate based on the values entered and does not replace accounting, tax or valuation advice."
    ]
  ]
}
};
function buildToolMetadata(d){const seo=FINANCE_SEO_CONTENT[d.id];if(seo)return{title:seo.title,description:seo.description};const title="Free "+d.n+" Online Calculator | FinPulse Hub";const raw=d.desc+" Calculate an estimate online with no sign-up; review the inputs and assumptions before using the result.";let description=raw.trim();if(description.length>160)description=description.slice(0,157).replace(/\s+\S*$/,"").trim()+"...";return{title,description}}
function syncToolStructuredData(d,url){const faq=[...document.querySelectorAll("#app .seo-content details")].map(el=>({question:el.querySelector("summary")?.textContent?.trim()||"",answer:el.querySelector("p")?.textContent?.trim()||""})).filter(x=>x.question&&x.answer);const graph=[{"@type":"SoftwareApplication","name":d.n,"description":d.desc,"applicationCategory":"UtilitiesApplication","operatingSystem":"Any modern web browser","isAccessibleForFree":true,"offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"url":url,"publisher":{"@type":"Organization","name":"FinPulse Hub","url":"https://apex-global-labs.github.io/FinPulse-Hub/"}},{"@type":"FAQPage","mainEntity":faq.map(x=>({"@type":"Question","name":x.question,"acceptedAnswer":{"@type":"Answer","text":x.answer}}))}];let node=document.getElementById("tool-structured-data");if(!node){node=document.createElement("script");node.id="tool-structured-data";node.type="application/ld+json";document.head.appendChild(node)}node.textContent=JSON.stringify({"@context":"https://schema.org","@graph":graph})}
function render(d){
 ensureToolSeo(d);active=d.id;countryPresetNote="";const pageUrl=new URL(location.href);pageUrl.searchParams.set("tool",d.id);for(const key of [...pageUrl.searchParams.keys()])if(key.startsWith("v_")&&!d.f.some(f=>"v_"+f[0]===key))pageUrl.searchParams.delete(key);pageUrl.hash="tools";history.replaceState(null,"",pageUrl.pathname+pageUrl.search+pageUrl.hash);const meta=buildToolMetadata(d);document.title=meta.title;const description=document.querySelector('meta[name="description"]');if(description)description.content=meta.description;let canonical=document.querySelector('link[rel="canonical"]');if(!canonical){canonical=document.createElement("link");canonical.rel="canonical";document.head.appendChild(canonical)}const canonicalUrl=new URL(location.href);canonicalUrl.hash="";for(const key of [...canonicalUrl.searchParams.keys()])if(key.startsWith("v_"))canonicalUrl.searchParams.delete(key);canonical.href=canonicalUrl.href;
 const appMarkup='<div class="heading"><div><div class="kicker">'+d.c.toUpperCase()+'</div><h2>'+d.n+'</h2><p>'+d.desc+'</p></div></div><div class="grid"><section class="panel"><h3>Enter your details</h3><form id="form"><div class="smart-controls">'+currencyContextMarkup(d)+countryPresetMarkup(d)+taxPresetMarkup(d)+assetSelectorMarkup(d)+'</div><div class="fields">'+d.f.map(fieldMarkup).join("")+'</div>'+presetMarkup(d)+'<div class="buttons"><button type="submit" class="btn primary">'+(d.id==="currency"?"Get latest rate & calculate":"Recalculate")+'</button>'+(d.id==="currency"?'<button class="btn secondary" type="button" id="manual-rate">Use manual rate</button>':"")+'<button class="btn secondary" type="reset" id="reset">Reset</button></div></form><p class="note">'+(d.c.startsWith("Health & Wellness")?"Informational calculation only; not medical advice, diagnosis or treatment.":"Educational estimate only. Confirm important figures with your lender, provider or a qualified professional.")+'</p></section><section class="panel result"><div class="label">YOUR RESULT</div><div class="value">—</div><div class="sub">Adjust any input to update the result instantly.</div><div id="metrics"></div><p class="note" id="note"></p></section></div><section class="panel chart"><h3>Visual breakdown</h3><div id="graph" class="chart-empty">A graph appears when a time-series view adds useful context.</div></section><section class="panel schedule-panel" id="schedule-panel"><h3>Projection / amortization schedule</h3><div id="schedule-table"></div></section><section class="panel schedule-panel" id="breakdown-panel" hidden><h3>Detailed breakdown</h3><div id="breakdown-table"></div></section><section class="panel" id="preview-panel" hidden><h3>'+(d.id==="qr-code-generator"?"QR code preview":"Markdown preview")+'</h3><div id="markdown-preview" class="markdown-preview"></div></section><section class="panel formula-panel" id="formula-panel"><h3>Formula &amp; calculation steps</h3>'+formulaMarkup(d)+'</section><section class="panel related-panel" id="related-tools"><h3>Related calculators</h3>'+relatedMarkup(d)+'</section><section class="panel embed-panel"><h3>Embed this calculator</h3><p class="note">Add a responsive FinPulse Hub calculator to your website or blog.</p><textarea id="embed-code" rows="3" readonly aria-label="Calculator embed code"></textarea><div class="buttons"><button type="button" class="btn secondary" id="copy-embed">Copy embed code</button></div></section><div class="ad-slot ad-slot-bottom" aria-label="Reserved advertising space" role="complementary"></div><section class="panel tool-utilities"><h3>Copy, export &amp; history</h3><div class="buttons"><button type="button" class="btn secondary" id="copy-result">Copy result</button><button type="button" class="btn secondary" id="export-csv">Export CSV</button><button type="button" class="btn secondary" id="export-json">Export JSON</button><button type="button" class="btn secondary" id="share-link">Copy share link</button><button type="button" class="btn secondary" id="print-tool">Print / Save PDF</button></div><div id="recent-history"></div></section>'+seoMarkup(d);
 const appRoot=$("#app");appRoot.innerHTML=appMarkup;const relatedPanel=appRoot.querySelector("#related-tools");if(relatedPanel){const pageLayout=document.createElement("div"),primaryColumn=document.createElement("div"),relatedSidebar=document.createElement("aside");pageLayout.className="tool-page-layout";primaryColumn.className="tool-primary-column";relatedSidebar.className="tool-related-sidebar";relatedSidebar.setAttribute("aria-label","Related tools in this group");while(appRoot.firstChild)primaryColumn.appendChild(appRoot.firstChild);relatedSidebar.appendChild(relatedPanel);pageLayout.append(primaryColumn,relatedSidebar);appRoot.appendChild(pageLayout);relatedPanel.querySelector("h3").textContent="More in this group";}
 setTimeout(()=>syncToolStructuredData(d,canonical.href),0);
 const form=$("#form");$("#app").querySelectorAll("[data-preset]").forEach(button=>button.onclick=()=>{const sets={"mortgage":[{principal:300000,down:60000,rate:6.5,years:30,extra:0},{principal:300000,down:90000,rate:6.25,years:20,extra:0},{principal:300000,down:60000,rate:6.5,years:30,extra:250}],"amortization":[{principal:250000,rate:6,years:15,extra:0},{principal:200000,rate:6,years:20,extra:0},{principal:200000,rate:6,years:20,extra:200}],"payoff":[{balance:280000,rate:6.5,years:25,extra:0},{balance:280000,rate:6.5,years:25,extra:100},{balance:280000,rate:6.5,years:25,extra:300}],"refinance":[{balance:240000,currentRate:7,currentYears:22,newRate:5.75,newYears:20,costs:4500},{balance:240000,currentRate:7,currentYears:22,newRate:6,newYears:15,costs:4500},{balance:240000,currentRate:7,currentYears:22,newRate:6,newYears:20,costs:0}],"student-loan":[{principal:32000,rate:5.5,years:10,extra:0},{principal:32000,rate:5.5,years:10,extra:50},{principal:32000,rate:5.5,years:10,extra:100}],"compound":[{principal:5000,deposit:200,rate:5,altRate:7,years:10},{principal:5000,deposit:200,rate:7,altRate:5,years:10},{principal:5000,deposit:200,rate:10,altRate:7,years:10}],"savings":[{goal:20000,current:2500,rate:3,altRate:5,years:3},{goal:30000,current:5000,rate:5,altRate:3,years:5},{goal:15000,current:5000,rate:0,altRate:3,years:3}],"retirement":[{current:25000,monthly:500,rate:4,altRate:6,years:25,inflation:2.5},{current:25000,monthly:500,rate:6,altRate:8,years:25,inflation:2.5},{current:25000,monthly:500,rate:8,altRate:6,years:25,inflation:2.5}],"401k":[{salary:75000,employee:8,match:0,limit:6,current:18000,rate:6,years:20},{salary:75000,employee:8,match:50,limit:6,current:18000,rate:6,years:20},{salary:75000,employee:8,match:100,limit:6,current:18000,rate:6,years:20}],"cash-flow":[{opening:10000,inflows:8000,outflows:6500,inflowGrowth:0,outflowGrowth:0,periods:3},{opening:10000,inflows:8000,outflows:6500,inflowGrowth:0,outflowGrowth:0,periods:12},{opening:10000,inflows:8000,outflows:6500,inflowGrowth:0,outflowGrowth:0,periods:24}],"business-roi":[{investment:25000,value:32000},{investment:25000,value:40000},{investment:25000,value:20000}],"break-even":[{fixed:12000,price:50,variable:20},{fixed:12000,price:60,variable:25},{fixed:12000,price:45,variable:30}],"freelance-project":[{hours:40,rate:60,expenses:500,contingency:10,margin:25},{hours:60,rate:60,expenses:800,contingency:10,margin:25},{hours:40,rate:60,expenses:500,contingency:20,margin:25}],"freelancer-net-income":[{revenue:60000,expenses:12000,tax:20},{revenue:80000,expenses:15000,tax:25},{revenue:45000,expenses:5000,tax:15}],"margin":[{revenue:12000,cost:7800},{revenue:10000,cost:8000},{revenue:10000,cost:11000}],"rental-yield":[{price:250000,rent:1800,vacancy:5,costs:4500},{price:250000,rent:2100,vacancy:4,costs:4500},{price:250000,rent:1800,vacancy:5,costs:7000}],"emergency-fund":[{expenses:2500,months:3,current:5000},{expenses:2500,months:6,current:5000},{expenses:2500,months:9,current:5000}],"net-worth":[{cash:5000,investments:15000,property:150000,vehicles:12000,otherAssets:3000,mortgage:110000,loans:8000,cards:1500,otherDebt:500},{cash:8000,investments:25000,property:160000,vehicles:14000,otherAssets:5000,mortgage:105000,loans:6000,cards:1000,otherDebt:500},{cash:3000,investments:12000,property:130000,vehicles:10000,otherAssets:2000,mortgage:115000,loans:12000,cards:4000,otherDebt:2000}],"loan":[{principal:15000,rate:8,years:5,extra:0},{principal:15000,rate:8,years:5,extra:100},{principal:15000,rate:8,years:5,extra:250}],"emi":[{principal:500000,rate:10,years:3},{principal:500000,rate:10,years:5},{principal:500000,rate:10,years:7}],"car":[{price:32000,down:5000,trade:0,rate:7,years:5,fees:500,extra:0},{price:32000,down:5000,trade:0,rate:7,years:5,fees:500,extra:100},{price:32000,down:5000,trade:0,rate:7,years:5,fees:500,extra:250}],"affordability":[{income:8000,debts:650,down:60000,rate:6.25,years:30,tax:300,insurance:120,hoa:0,dti:33,housing:25},{income:8000,debts:650,down:60000,rate:6.25,years:30,tax:300,insurance:120,hoa:0,dti:36,housing:28},{income:8000,debts:650,down:60000,rate:6.25,years:30,tax:300,insurance:120,hoa:0,dti:40,housing:30}],"personal-loan":[{principal:15000,rate:11.5,years:4,fee:3,extra:0},{principal:15000,rate:11.5,years:4,fee:3,extra:100},{principal:15000,rate:11.5,years:4,fee:3,extra:250}]};const data=d.presets?.[Number(button.dataset.preset)]||sets[d.id]?.[Number(button.dataset.preset)];if(data){Object.entries(data).forEach(([key,value])=>{const input=$("#f-"+key);if(input)input.value=String(value)});calculate(d)}});
 const sharedParams=new URLSearchParams(location.search);d.f.forEach(f=>{const value=sharedParams.get("v_"+f[0]),el=$("#f-"+f[0]);if(value!==null&&el)el.value=value;});
 form.onsubmit=async e=>{e.preventDefault();if(d.id==="currency")await refreshCurrencyRate();else calculate(d)};
 form.addEventListener("input",e=>{
  const t=e.target;
  if(t.type==="range"){const n=$("#"+t.dataset.for);if(n)n.value=t.value;}
  else if(t.type==="number"&&t.value.trim()!==""){const s=$("#"+t.id+"-range");if(s){const n=Math.max(0,Number(t.value));if(Number.isFinite(n)){if(n>Number(s.max))s.max=String(Math.ceil(n*1.5));s.value=String(n);}}}
  if(d.id==="currency"&&t.id==="f-rate")currencyRateDate="";
  if(t.type==="number"||t.type==="range"||t.type==="text"||t.type==="date"||t.type==="time"||t.type==="datetime-local"||t.tagName==="TEXTAREA")calculate(d);
 });
 form.addEventListener("change",e=>{
  const t=e.target;
  if(t.id==="display-currency"){activeCurrency=t.value;if(d.id==="currency"){$("#f-to").value=t.value;refreshCurrencyRate()}else calculate(d);return;}
  if(t.id==="f-currency"){if(window.FinPulseGlobalContext)window.FinPulseGlobalContext.setCurrency(t.value);else{activeCurrency=t.value;calculate(d)}return;}
  if(t.id==="country-preset"){applyCountryPreset(d,t.value);return;}
  if(t.id==="asset-selector"){$("#asset-baseline-wrap").hidden=!t.value.startsWith("crypto:");calculate(d);return;}
  if(t.id==="tax-profile"){calculate(d);return;}
  if(t.id==="f-from"||t.id==="f-to"){if(d.id==="currency"){refreshCurrencyRate()}else calculate(d);return;}
  if(t.tagName==="SELECT")calculate(d);
 });
 if(d.id==="currency")$("#manual-rate").onclick=()=>{currencyRateDate="";calculate(d)};
 $("#reset").onclick=()=>setTimeout(()=>{const displayCurrency=$("#display-currency");if(displayCurrency)activeCurrency=displayCurrency.value;currencyRateDate="";countryPresetNote="";calculate(d)},0);
 calculate(d);
 bindUtilityActions(d);
}
async function refreshCurrencyRate(){let from=$("#f-from").value.trim().toUpperCase(),to=$("#f-to").value.trim().toUpperCase(),button=$("#form button[type=submit]");if(!/^[A-Z]{3}$/.test(from)||!/^[A-Z]{3}$/.test(to)){showCurrencyError("Enter valid three-letter currency codes, such as USD and EUR.");return}if(from===to){$("#f-rate").value="1";currencyRateDate=new Date().toISOString().slice(0,10);calculate(D.find(x=>x.id==="currency"));return}let key=from+":"+to,cached=currencyRateCache.get(key);if(cached&&Date.now()-cached.savedAt<3600000){$("#f-rate").value=String(cached.rate);currencyRateDate=cached.date;calculate(D.find(x=>x.id==="currency"));return}button.disabled=true;button.textContent="Fetching latest reference rate…";try{let controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),10000);let response;try{response=await fetch("https://api.frankfurter.dev/v2/rate/"+encodeURIComponent(from.toUpperCase())+"/"+encodeURIComponent(to.toUpperCase()),{headers:{Accept:"application/json"},signal:controller.signal,mode:"cors",cache:"no-store"})}finally{clearTimeout(timeout)}let data=await response.json().catch(()=>null);if(!response.ok||!data||!Number.isFinite(Number(data.rate))||Number(data.rate)<=0||data.base!==from||data.quote!==to)throw Error(data&&data.message?data.message:"No published reference rate was returned for this currency pair.");$("#f-rate").value=String(data.rate);currencyRateDate=data.date||"Date not supplied";currencyRateCache.set(key,{rate:Number(data.rate),date:currencyRateDate,savedAt:Date.now()});calculate(D.find(x=>x.id==="currency"))}catch(error){showCurrencyError(error.name==="AbortError"?"The rate service took too long. Please try again.":error.message||"Could not fetch the latest reference rate. You can enter a rate manually.");}finally{button.disabled=false;button.textContent="Get latest rate & calculate"}}
function showCurrencyError(message){let out=$("#app .result");$(".label",out).textContent="RATE NOT UPDATED";$(".value",out).textContent="—";$(".sub",out).textContent=message;$("#metrics").innerHTML="";$("#note").textContent="The rate field remains editable if you want to enter a rate manually."}
function values(d){let v={};d.f.forEach(f=>{let e=$("#f-"+f[0]),optionalBlank=f[3]==="optional-number"&&e.value.trim()==="";v[f[0]]=optionalBlank?"":(["text","textlong","select","currency","date","time","datetime"].includes(f[3]))?e.value:(e.value.trim()===""?NaN:Number(e.value))});if(LIFESTYLE_CURRENCY_TOOL_IDS.has(d.id)&&d.id!=="electricity-bill-estimator")v.currency=activeCurrency;return v}
function calculate(d){let out=$("#app .result"),v=values(d),chartUnit="";try{if(d.f.some(f=>typeof v[f[0]]==="number"&&(!Number.isFinite(v[f[0]])||(v[f[0]]<0&&f[3]!=="signed"))))throw Error("Complete every numeric field with a finite value. Negative values are allowed only for signed fields.");if(d.id==="currency"&&(!/^[A-Z]{3}$/.test(v.from.trim().toUpperCase())||!/^[A-Z]{3}$/.test(v.to.trim().toUpperCase())))throw Error("Enter valid three-letter currency codes.");if(d.id==="mortgage"&&v.down>v.principal)throw Error("Down payment cannot exceed the home price.");let r=d.run(v);
 if(["retirement","401k","ira"].includes(d.id)){
  const selected=$("#asset-selector").value,crypto=selected.startsWith("crypto:");
  if(crypto){const symbol=selected.slice(7),rawPrice=$("#asset-baseline-price").value,price=Number(rawPrice);
   if(rawPrice.trim()!==""&&(!Number.isFinite(price)||price<=0))throw Error("Enter a hypothetical baseline price greater than zero.");
   if(rawPrice.trim()!==""&&Number.isFinite(price)&&price>0&&Number.isFinite(r.assetValue)){
    const units=r.assetValue/price;chartUnit=symbol;r.metrics.push(["Hypothetical "+symbol+" unit equivalent",num(units,8)+" "+symbol]);
    if(Array.isArray(r.series))r.series=r.series.map(x=>x/price);
    r.note+=" Chart values are shown as hypothetical "+symbol+" unit equivalents using your entered baseline price.";
   }else r.note+=" Enter a hypothetical baseline price to show an asset-unit equivalent. No live price is available or requested.";
  }else r.note+=" Selected scenario: "+selected.slice(6)+". No asset price or return assumption is supplied by this selector.";
 }
 if(r.main===undefined||r.main===null||String(r.main).trim()===""||/^(NaN|[-+]?Infinity)$/.test(String(r.main).trim()))throw Error("These values do not produce a valid result.");$(".label",out).textContent=r.label;$(".value",out).textContent=r.main;$(".sub",out).textContent="Calculated from the values and assumptions you entered.";$("#metrics").innerHTML=r.metrics.map(m=>'<div class="metric"><span>'+m[0]+'</span><strong>'+m[1]+'</strong></div>').join("");$("#note").textContent=r.note+(countryPresetNote?" "+countryPresetNote:"");graph(r.series,r.chartUnit||chartUnit,r.chartLabels,r.chartType,r.fitSeries,r.geometry,r.calendar);renderSchedule(r.schedule);renderBreakdown(r.breakdown);const preview=$("#preview-panel");if(preview){preview.hidden=!r.previewHtml;$("#markdown-preview").innerHTML=r.previewHtml||""}$("#formula-panel").innerHTML="<h3>Formula &amp; calculation steps</h3>"+formulaMarkup(d,v,r);updateShareParams(d,v);saveRecentCalculation(d,v,r)}catch(e){$(".label",out).textContent="CHECK YOUR INPUTS";$(".value",out).textContent="—";$(".sub",out).textContent=e.message;$("#metrics").innerHTML="";$("#note").textContent="";renderSchedule(null);renderBreakdown(null);const preview=$("#preview-panel");if(preview){preview.hidden=true;$("#markdown-preview").textContent=""}graph(null)}}

function safeHistory(){try{return JSON.parse(localStorage.getItem("finpulse-history-v1")||"[]")}catch{return[]}}
function renderHistory(){const el=$("#recent-history");if(!el)return;const items=safeHistory().slice(0,5);el.innerHTML=items.length?'<h4>Recent calculations · select one to restore</h4>'+items.map((x,i)=>'<button type="button" class="history-item" data-history-index="'+i+'"><span>'+escapeHtml(x.name)+' · '+escapeHtml(new Date(x.at).toLocaleString())+'</span><strong>'+escapeHtml(x.result)+'</strong></button>').join("")+'<button type="button" class="btn secondary" id="clear-history">Clear history</button>':'<p class="note">Your recent calculations will appear here on this device.</p>';el.querySelectorAll("[data-history-index]").forEach(button=>button.onclick=()=>restoreHistory(items[Number(button.dataset.historyIndex)]));const clear=$("#clear-history");if(clear)clear.onclick=()=>{try{localStorage.removeItem("finpulse-history-v1")}catch{}renderHistory()}}
function restoreHistory(item){if(!item||!item.id||!item.inputs)return;const d=D.find(x=>x.id===item.id);if(!d)return;render(d);const ui=item.ui||{};if(ui.displayCurrency){activeCurrency=ui.displayCurrency;window.FinPulseGlobalContext?.setCurrency(ui.displayCurrency);const displayCurrency=$("#display-currency");if(displayCurrency)displayCurrency.value=ui.displayCurrency}if(ui.countryPreset&&$("#country-preset")){$("#country-preset").value=ui.countryPreset;applyCountryPreset(d,ui.countryPreset)}if(ui.taxProfile&&$("#tax-profile"))$("#tax-profile").value=ui.taxProfile;if(ui.assetSelector&&$("#asset-selector")){$("#asset-selector").value=ui.assetSelector;$("#asset-baseline-wrap").hidden=!ui.assetSelector.startsWith("crypto:")}if(ui.assetBaselinePrice!==undefined&&$("#asset-baseline-price"))$("#asset-baseline-price").value=String(ui.assetBaselinePrice);for(const f of d.f){const el=$("#f-"+f[0]);if(el&&Object.prototype.hasOwnProperty.call(item.inputs,f[0]))el.value=String(item.inputs[f[0]]??"")}calculate(d);$("#form")?.scrollIntoView({behavior:"smooth",block:"start"})}
function saveRecentCalculation(d,v,r){try{const old=safeHistory(),entry={id:d.id,name:d.n,at:Date.now(),inputs:v,ui:{displayCurrency:$("#display-currency")?.value||activeCurrency,countryPreset:$("#country-preset")?.value||"",taxProfile:$("#tax-profile")?.value||"",assetSelector:$("#asset-selector")?.value||"",assetBaselinePrice:$("#asset-baseline-price")?.value||""},result:String(r.main)};if(old[0]&&old[0].id===entry.id&&JSON.stringify(old[0].inputs)===JSON.stringify(v)&&JSON.stringify(old[0].ui||{})===JSON.stringify(entry.ui))old.shift();localStorage.setItem("finpulse-history-v1",JSON.stringify([entry,...old].slice(0,10)))}catch{}renderHistory()}
function updateShareParams(d,v){try{const u=new URL(location.href);u.searchParams.set("tool",d.id);d.f.forEach(f=>{const value=String(v[f[0]]??"");if(value.length&&value.length<300)u.searchParams.set("v_"+f[0],value);else u.searchParams.delete("v_"+f[0])});history.replaceState(null,"",u.pathname+u.search+u.hash)}catch{}}
function downloadText(name,type,content){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url)}
function bindUtilityActions(d){const copy=$("#copy-result"),csv=$("#export-csv"),json=$("#export-json"),share=$("#share-link"),print=$("#print-tool"),embed=$("#copy-embed"),embedField=$("#embed-code");if(embedField){const url=new URL(location.href);url.searchParams.set("tool",d.id);url.searchParams.set("embed","1");embedField.value='<iframe src="'+url.href+'" title="FinPulse Hub — '+d.n+'" loading="lazy" style="width:100%;min-height:720px;border:0;border-radius:12px" allow="clipboard-write"></iframe>'}if(embed)embed.onclick=()=>{navigator.clipboard?.writeText(embedField.value).then(()=>{embed.textContent="Copied"}).catch(()=>{embed.textContent="Copy unavailable"})};if(copy)copy.onclick=()=>{const text=[d.n,$(".result .value").textContent,...[...document.querySelectorAll("#metrics .metric")].map(x=>x.innerText.replace(/\s+/g," — ")),$("#note").textContent].filter(Boolean).join("\n");navigator.clipboard?.writeText(text).then(()=>{copy.textContent="Copied"}).catch(()=>{copy.textContent="Copy unavailable"})};if(csv)csv.onclick=()=>{const rows=[["Metric","Value"],["Result",$("#app .result .value").textContent],...[...document.querySelectorAll("#metrics .metric")].map(x=>{const p=x.querySelectorAll("span,strong");return[p[0]?.textContent||"",p[1]?.textContent||""]})];downloadText(d.id+"-results.csv","text/csv;charset=utf-8",rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(",")).join("\n"))};if(json)json.onclick=()=>{const v=values(d);downloadText(d.id+"-results.json","application/json",JSON.stringify({tool:d.id,name:d.n,inputs:v,result:$("#app .result .value").textContent,metrics:[...document.querySelectorAll("#metrics .metric")].map(x=>{const p=x.querySelectorAll("span,strong");return{label:p[0]?.textContent,value:p[1]?.textContent}}),note:$("#note").textContent},null,2))};if(share)share.onclick=()=>{navigator.clipboard?.writeText(location.href).then(()=>{share.textContent="Link copied"}).catch(()=>{share.textContent="Copy unavailable"})};if(print)print.onclick=()=>window.print();renderHistory()}
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key==="Enter"){e.preventDefault();$("#form")?.requestSubmit();return}if((e.ctrlKey||e.metaKey)&&e.shiftKey&&e.key.toLowerCase()==="c"){e.preventDefault();$("#copy-result")?.click();return}if(e.key==="Escape"&&!e.ctrlKey&&!e.metaKey&&!e.altKey){const reset=$("#reset");if(reset){e.preventDefault();reset.click()}}if(e.key==="Enter"&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.target.matches("#form input:not([type=checkbox]),#form select")){e.preventDefault();$("#form")?.requestSubmit()}});

function formulaMarkup(d,v,r){const specs={
"mortgage":["P = home price − down payment; PMT = P·i / (1 − (1+i)⁻ⁿ)",["Financed principal = home price minus down payment.","Monthly rate i = annual rate / 1200; n = years × 12.","For i > 0, calculate the fixed payment; at zero rate, payment = P / n.","Monthly interest = opening balance × i; principal = payment − interest.","Apply any extra principal payment and aggregate monthly rows into years."]],
"amortization":["PMT = P·i / (1 − (1+i)⁻ⁿ); interestₘ = opening balanceₘ × i",["Start from the entered principal P.","Convert annual percentage rate to monthly decimal rate i.","Calculate fixed payment across n monthly periods.","Each month split payment into interest and principal.","Reduce balance by principal and aggregate monthly rows into yearly totals."]],
"payoff":["Accelerated payment = scheduled payment + extra principal",["Calculate scheduled payment using principal, monthly rate and remaining months.","Calculate interest from each month's opening balance.","Apply scheduled payment, then extra principal.","Repeat using the reduced balance until paid off.","Compare total interest and months against the no-extra schedule."]],
"refinance":["New principal = current balance + financed closing costs; PMT = P·i / (1 − (1+i)⁻ⁿ)",["Calculate current-loan payment from its balance, rate and remaining term.","Add entered closing costs to new principal, as this model assumes they are financed.","Calculate new payment with the new rate and term.","Compare monthly payment and full-term interest.","Simple break-even = closing costs / positive monthly payment savings."]],
"student-loan":["PMT = P·i / (1 − (1+i)⁻ⁿ); accelerated = PMT + extra",["Convert annual rate to monthly rate and years to months.","Calculate fixed scheduled payment.","Calculate each month's interest from opening balance.","Apply scheduled payment and extra payment to principal.","Compare standard and accelerated repayment schedules."]],
"loan":["PMT = P·i / (1 − (1+i)⁻ⁿ); extra payment is applied to principal after scheduled payment",["Convert annual rate to monthly rate i = APR/1200.","Calculate the fixed payment from principal and term.","For each month, interest = opening balance × i.","Apply scheduled payment and any extra payment; principal is payment minus interest.","Continue until payoff and aggregate monthly rows into yearly totals."]],"emi":["EMI = P·i·(1+i)ⁿ / ((1+i)ⁿ − 1)",["Convert the annual interest rate to a monthly decimal rate.","Convert loan tenure to the number of monthly instalments.","Calculate equal instalment using the reducing-balance formula; at zero interest, EMI = principal / months.","Each instalment first covers monthly interest, then reduces principal.","Actual lender charges, dates and rounding may differ."]],"car":["Financed principal = vehicle price − down payment − trade-in + financed fees; PMT = P·i / (1 − (1+i)⁻ⁿ)",["Calculate financed principal after down payment and trade-in, adding fees entered as financed.","Convert annual interest to monthly rate and years to monthly periods.","Calculate the fixed payment from financed principal.","Each month split interest and principal; apply any extra payment to principal.","Compare standard and extra-payment payoff schedules."]],"affordability":["Maximum housing budget = min(monthly income × housing ratio, monthly income × DTI ratio − other debts)",["Calculate the housing-cost cap from gross monthly income and the entered housing ratio.","Calculate the total-debt cap and subtract existing monthly debt payments.","Use the lower cap, then subtract property tax, insurance and HOA to get principal-and-interest budget.","Discount the monthly principal-and-interest budget over the loan term to estimate maximum loan amount.","Add the available down payment to estimate home price."]],"personal-loan":["Net proceeds = principal − origination fee; fee-adjusted monthly IRR solves PV(payment stream, r) = net proceeds",["Calculate origination fee as requested principal × fee percentage.","Subtract the fee from principal to estimate cash disbursed.","Calculate the scheduled payment from the requested principal, rate and term.","Solve the monthly discount rate whose payment-stream present value equals net proceeds; annualize it as (1+r)¹²−1.","The fee-adjusted cost is an estimate, not a lender APR disclosure."]],"compound":["Bₘ = Bₘ₋₁(1 + r/1200) + D; FV = B₀(1+r/1200)ⁿ + D·(((1+r/1200)ⁿ−1)/(r/1200))",["Convert the annual assumed rate r to monthly rate r/1200.","Start with the entered opening balance.","Each month calculate interest on the opening balance.","Add the end-of-month deposit D after interest.","Repeat for n months; total growth = ending balance − starting balance − deposits."]],
"savings":["D = max(0, [G − C(1+i)ⁿ]·i / [(1+i)ⁿ−1]); i = r/1200",["Convert the annual assumed rate to monthly rate i.","Grow current savings C for n months.","Calculate the remaining future-value gap to goal G.","Solve the ordinary-annuity future-value equation for monthly deposit D; when i=0, D=gap/n.","Simulate monthly interest first, then end-of-month deposits, and aggregate by year."]],
"retirement":["Bₘ = Bₘ₋₁(1+r/1200) + monthly contribution; real value = FV/(1+inflation)ʸ",["Start with the current retirement balance.","Convert assumed annual return to a monthly rate.","Each month apply growth to opening balance, then add the contribution.","Repeat for years × 12 months and separate contributions from investment growth.","Deflate future value by (1 + annual inflation) raised to years."]],
"401k":["Employee/month = salary × employee% / 1200; match/month = salary × min(employee%, eligible%) × match% / 1200",["Calculate annual employee contribution from salary and employee percentage.","Calculate employer match using the lower of employee contribution rate and eligible salary percentage.","Convert both annual contributions to monthly amounts.","Each month grow the opening balance, then add employee and employer contributions.","Compare the projected balance with a no-match scenario; limits, vesting and fees are excluded."]],
"ira":["Roth/month = annual budget/12 × (1 − current tax rate); Traditional after-tax FV = Traditional FV × (1 − future tax rate)",["Convert annual contribution budget to a monthly amount.","Roth contributions are reduced by the current tax-rate assumption in this simplified model.","Traditional contributions are invested gross and taxed at the assumed future tax rate at the end.","Apply the same monthly assumed return to both balances.","Compare ending after-tax values; eligibility, contribution limits and reinvestment of tax savings are excluded."]],
"currency":["Received amount = amount × exchange rate × (1 − provider fee percentage)",["Use the latest published reference rate when available, or the manually entered rate.","Multiply source amount by the exchange rate to get gross converted value.","Calculate the provider fee as a percentage of gross converted value.","Subtract the fee to estimate the recipient amount.","Reference rates are not guaranteed bank or card quotes."]],"percentage":["Percentage of = A×B/100; change = (B−A)/|A|×100; reverse base = A/(B/100)",["Choose the requested calculation mode.","For percentage-of, multiply the base amount by the percentage and divide by 100.","For percentage change, subtract original from new value, divide by absolute original, then multiply by 100.","For reverse percentage, divide the known amount by the percentage expressed as a decimal.","Percentage change from zero and reverse zero percent are undefined."]],"tip":["Tip = bill × tip rate; per person = (bill + tip) / people",["Multiply bill amount by the tip percentage divided by 100.","Add the tip to the original bill.","Divide the total evenly by the rounded whole-person count.","The entered currency is illustrative; service rules and taxes may vary."]],"freelance":["Hourly rate = (desired take-home income + annual costs) / (1 − tax reserve rate) / annual billable hours",["Calculate annual billable hours = billable hours per week × working weeks.","Gross up desired income plus costs by the entered tax-reserve percentage.","Divide the annual revenue target by annual billable hours.","The result depends on user-entered utilization and tax assumptions."]],"tax":["Gross tax = taxable amount × flat rate; final tax = max(0, gross tax − credits)",["Multiply the entered taxable amount by the flat tax rate.","Subtract tax credits, but do not allow tax below zero.","After-tax amount = taxable amount − final tax.","This is not a jurisdiction-specific tax calculation."]],"sales-tax":["Taxable amount = (tax base after discount); sales tax = taxable amount × tax rate",["If the input is tax-inclusive, first extract the pre-tax base by dividing by one plus the tax rate.","Apply the entered discount to the pre-tax base.","Calculate tax on the discounted taxable amount.","Add tax to obtain the final total."]],"vat-gst":["Tax added = net amount × rate; tax extracted = gross amount × rate/(100+rate)",["For add mode, calculate tax on the entered net amount and add it to the base.","For remove mode, divide the gross amount by one plus the rate to recover the net base.","Tax is the difference between gross and net.","Registration, exemptions and place-of-supply rules are not modeled."]],"tax-refund":["Estimated refund = max(0, withholding + credits − tax liability); amount due = max(0, liability − paid)",["Add withholding and entered credits or prepayments.","Subtract estimated tax liability from total paid.","A positive difference is an estimated refund; a negative difference is an estimated amount due.","This is a planning estimate, not a filed tax return."]],"salary":["Net annual pay = gross salary − estimated tax − retirement contribution − annual insurance − other annual deductions",["Estimate income tax using the selected supported jurisdiction profile.","Calculate retirement contribution from gross salary and entered percentage.","Annualize monthly insurance and other deductions.","Subtract all modeled deductions from gross salary.","Divide annual net pay by 12 or selected pay periods."]],"paycheck":["Gross pay = regular hours×rate + overtime hours×rate×multiplier + bonus; net = gross − modeled deductions",["Calculate regular earnings and overtime earnings separately.","Add bonus or commission to get gross pay.","Calculate flat estimated withholding and retirement percentage.","Subtract benefits and other fixed deductions to estimate take-home pay.","Actual payroll withholding may differ by jurisdiction and pay-period rules."]],"payroll":["Total monthly employer cost = employee count × average gross pay + employer tax + benefits + other costs",["Multiply employee count by average monthly gross pay.","Apply the entered employer tax/contribution percentage to gross wages.","Add benefits per employee and other monthly payroll costs.","Annualize the monthly estimate by multiplying by 12.","This does not assume statutory employer contributions for any jurisdiction."]],"overtime":["Overtime pay = hourly rate × overtime hours × overtime multiplier",["Calculate regular earnings from regular hours × hourly rate.","Calculate overtime earnings from overtime hours × hourly rate × multiplier.","Add both amounts to get gross pay.","Blended hourly rate = gross pay / total hours.","Legal overtime eligibility is not determined."]],"discount":["Final price = (price − first discount − sequential coupon) + tax on discounted subtotal + shipping",["Calculate the first discount from original price.","Apply the coupon to the already-discounted price.","Calculate tax on the resulting subtotal.","Add shipping to obtain final price.","Store rules may apply discounts, taxes or shipping differently."]],"exchange-fees":["Recipient amount = (send amount − transfer fee) × mid-market rate × (1 − FX markup)",["Calculate transfer fee from fixed fee plus percentage fee.","Apply the exchange-rate markup to the mid-market rate.","Convert the amount remaining after transfer fee using the customer rate.","Compare recipient amount with the mid-market value to estimate spread cost.","Provider quotes and recipient-side fees may differ."]],"transfer-compare":["Provider recipient amount = (send amount − provider fees) × mid-market rate × (1 − provider markup)",["Calculate each provider's fixed and percentage transfer fee.","Apply each provider's exchange-rate markup to the same entered mid-market rate.","Calculate the estimated recipient amount for both providers.","Identify the higher recipient amount and the difference.","This compares hypothetical fee structures, not live provider quotes."]],"markup":["Selling price = cost × (1 + markup rate); gross margin = markup amount / selling price × 100",["Calculate markup amount = cost × markup percentage.","Add markup amount to cost to obtain selling price.","Calculate gross margin using markup amount divided by selling price.","Markup and margin use different denominators."]],"simple-interest":["I = P × (r/100) × (days/day-count basis); total = P + I",["Choose the 360-, 365- or 366-day basis.","Convert the annual rate to a decimal and days to a year fraction.","Multiply principal by rate and year fraction to calculate simple interest.","Add interest to principal for total amount.","Simple interest is calculated on original principal only."]],"inflation":["Future cost = current amount × (1 + annual inflation rate)ⁿ",["Convert annual inflation percentage to a decimal.","Raise one plus the annual rate to the number of years.","Multiply current amount by the growth factor to estimate future cost.","Purchasing power is estimated by dividing current amount by the same growth factor.","Actual inflation varies by category and year."]],"business-roi":["ROI = (ending value − initial investment) / initial investment × 100",["Calculate net gain or loss = ending value − initial investment.","Divide the gain or loss by the initial investment.","Multiply by 100 to express simple, non-annualized ROI.","Return multiple = ending value / initial investment.","Time value of money and cash-flow timing are not included."]],"break-even":["Q* = fixed costs / (selling price per unit − variable cost per unit); practical units = ceiling(Q*)",["Contribution per unit = selling price − variable cost.","Divide fixed costs by contribution per unit to obtain exact break-even volume.","Round the required unit count upward to a whole unit.","Break-even revenue = whole units × selling price.","Assumes constant price, unit cost and fixed costs."]],"freelance-project":["Labor = hours × hourly rate; quote = total cost / (1 − target gross margin)",["Calculate labor from hours multiplied by hourly rate.","Add project expenses to labor cost.","Contingency = base cost × contingency percentage.","Total cost = base cost + contingency.","Quote = total cost divided by one minus target gross margin; profit = quote − total cost."]],"freelancer-net-income":["Profit = gross revenue − business expenses; reserve = profit × tax reserve rate; net = profit − reserve",["Subtract entered business expenses from gross revenue.","Apply the user-selected reserve percentage to positive profit.","Subtract the reserve from profit to estimate net income.","Effective net rate = net income / gross revenue × 100.","This is not a jurisdiction-specific tax calculation."]],"margin":["Profit = revenue − costs; margin = profit / revenue × 100; markup = profit / costs × 100",["Subtract total costs from revenue to calculate profit.","Divide profit by revenue for gross profit margin.","Divide profit by costs for markup.","If revenue or costs are zero, the corresponding ratio is undefined.","Margin and markup use different denominators."]],"profit-margin":["Profit = revenue − costs; margin = profit / revenue × 100; markup = profit / costs × 100",["Subtract total costs from revenue to calculate profit.","Divide profit by revenue for gross profit margin.","Divide profit by costs for markup.","If revenue or costs are zero, the corresponding ratio is undefined.","Margin and markup use different denominators."]],"rental-yield":["Gross yield = annual scheduled rent / purchase price × 100; net yield = NOI / purchase price × 100",["Annual scheduled rent = monthly rent × 12.","Effective rent = scheduled rent × (1 − vacancy percentage).","Net operating income = effective rent − annual operating costs.","Gross yield uses scheduled rent; net yield uses net operating income.","Financing, capital expenditure, tax and appreciation are excluded."]],"emergency-fund":["Target = essential monthly expenses × target months; gap = max(0, target − current savings)",["Multiply essential monthly expenses by the selected number of months.","Subtract current savings from the target, with a minimum gap of zero.","Coverage months = current savings / essential monthly expenses.","Progress is capped at 100% of the target.","This is a planning illustration, not a financial product recommendation."]],"net-worth":["Total assets = cash + investments + property + vehicles + other assets; net worth = assets − liabilities",["Add all entered asset categories to calculate total assets.","Add mortgage, loans, cards and other liabilities.","Subtract total liabilities from total assets.","A negative result means entered liabilities exceed entered assets.","This is a point-in-time estimate based on user-entered values."]],"income-tax":["Tax = sum of tax by progressive bracket/component, less applicable credits where supported",["Choose the jurisdiction and tax-year profile and filing status where available.","Taxable income is calculated after entered deductions and configured allowance.","For progressive brackets, each portion is taxed at its bracket rate, not the top rate on all income.","Supported state or payroll components are added where configured.","The estimate may omit special exemptions, local taxes, credits and individual eligibility rules."]],"cash-flow":["Closing cashₘ = opening cashₘ + I₀(1+gᵢ)ᵐ⁻¹ − O₀(1+gₒ)ᵐ⁻¹",["Start with opening cash.","Monthly inflows and monthly outflows each grow by their respective user-entered monthly rates.","Calculate net cash change as inflow minus outflow.","Add net change to opening cash to obtain closing cash.","Repeat for the selected projection period; yearly totals aggregate the monthly rows."]],
"cd":["Maturity value = principal × (1 + APY/100)^(term months/12)",["Use the entered principal and fixed APY.","Convert the term from months to years.","Apply the effective annual yield for the fractional term.","Interest earned = maturity value − principal.","No fees, withdrawals or early-withdrawal penalties are included."]],
"apy":["APY = [(1 + nominal rate/(100·m))ᵐ − 1] × 100",["Convert nominal annual rate to a periodic rate by dividing by compounding frequency m.","Add one to the periodic rate.","Raise to m compounding periods for one year.","Subtract one and convert to percent.","Interest and balance are calculated for one year; fees are excluded."]]
};const spec=specs[d.id]||(d.formula&&Array.isArray(d.steps)?[d.formula,d.steps]:null);if(!spec)return "<p class='note'>A verified symbolic formula has not yet been documented for this calculator.</p>";return "<p><strong>Formula:</strong> "+escapeHtml(spec[0])+"</p><p><strong>Inputs:</strong> "+Object.entries(v||{}).map(([k,x])=>escapeHtml(k)+" = "+escapeHtml(x)).join("; ")+"</p><ol>"+spec[1].map(x=>"<li>"+escapeHtml(x)+"</li>").join("")+"</ol>"+(r?"<p><strong>Calculated result:</strong> "+escapeHtml(r.main)+"</p>":"")}
function renderBreakdown(rows){
 const panel=$("#breakdown-panel"),el=$("#breakdown-table");if(!panel||!el)return;
 if(!Array.isArray(rows)||!rows.length){panel.hidden=true;return}
 panel.hidden=false;
 const keys=Object.keys(rows[0]),labels={component:"Tax component",portion:"Taxable band amount",taxableIncome:"Taxable income",rate:"Tax rate",marginalRate:"Marginal rate",credit:"Credit",tax:"Tax due",item:"Breakdown item",value:"Amount"};
 const html="<div class='schedule-scroll' tabindex='0' role='region' aria-label='Scrollable calculation breakdown'><table><thead><tr>"+keys.map(k=>"<th>"+escapeHtml(labels[k]||k)+"</th>").join("")+"</tr></thead><tbody>"+rows.map(row=>"<tr>"+keys.map(k=>{const v=row[k];return "<td>"+(typeof v==="number"?(["rate","marginalRate"].includes(k)?num(v)+"%":fmt(v)):escapeHtml(v??"—"))+"</td>"}).join("")+"</tr>").join("")+"</tbody></table></div>";
 el.innerHTML=html;
}
function renderSchedule(schedule){
 const panel=$("#schedule-panel"),el=$("#schedule-table");if(!panel||!el)return;
 if(!schedule||!schedule.monthly||!schedule.monthly.length){panel.hidden=true;return}
 panel.hidden=false;let mode="monthly",which="primary";
 const draw=()=>{const chosen=which==="comparison"&&schedule.comparison?schedule.comparison:schedule,rows=mode==="yearly"?chosen.yearly:chosen.monthly.slice(0,12);
 const columns=chosen.columns||schedule.columns||[{key:mode==="yearly"?"year":"month",label:mode==="yearly"?"Year":"Month"},{key:"openingBalance",label:"Opening balance"},{key:"payment",label:"Payments"},{key:"principal",label:"Principal"},{key:"interest",label:"Interest"},{key:"closingBalance",label:"Closing balance"}];
 let html="<div class='buttons'><button class='btn secondary' type='button' data-mode='monthly'>Monthly</button><button class='btn secondary' type='button' data-mode='yearly'>Yearly</button>";
 if(schedule.comparison)html+="<button class='btn secondary' type='button' data-set='primary'>Primary scenario</button><button class='btn secondary' type='button' data-set='comparison'>"+escapeHtml(schedule.comparison.label||"Comparison")+"</button>";
 html+="</div><p class='note'>"+(mode==="monthly"?"First 12 monthly periods shown. Choose Yearly for annual totals.":"Yearly totals are aggregated from the monthly projection; the final year may be partial.")+"</p><div class='schedule-scroll' tabindex='0' role='region' aria-label='Scrollable calculation schedule'><table><thead><tr>"+columns.map(c=>"<th>"+escapeHtml(c.label)+"</th>").join("")+"</tr></thead><tbody>";
 html+=rows.map(row=>"<tr>"+columns.map(c=>"<td>"+(c.key==="month"||c.key==="year"?row[c.key]:fmt(row[c.key]))+"</td>").join("")+"</tr>").join("");
 html+="</tbody></table></div>";el.innerHTML=html;
 el.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{mode=b.dataset.mode;draw()});
 el.querySelectorAll("[data-set]").forEach(b=>b.onclick=()=>{which=b.dataset.set;draw()});
 };draw();
}
function relatedMarkup(d){const group=directoryMapping?.categories.find(category=>category.subcategories.some(sub=>sub.toolIds.includes(d.id)));const sub=group?.subcategories.find(item=>item.toolIds.includes(d.id));const pool=sub?sub.toolIds.map(id=>D.find(tool=>tool.id===id)).filter(tool=>tool&&tool.id!==d.id):D.filter(tool=>tool.id!==d.id&&tool.c===d.c);return pool.length?"<p class='related-context'>"+escapeHtml(sub?.name||group?.name||d.c)+"</p><ul>"+pool.map(tool=>"<li><a href='?tool="+encodeURIComponent(tool.id)+"#tools'>"+escapeHtml(tool.n)+"</a></li>").join("")+"</ul>":"<p class='note'>No other tools are listed in this subcategory yet.</p>"}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]))}
function presetMarkup(d){const sets={"mortgage":["Conventional example","Higher down payment","Extra monthly"],"amortization":["15-year example","20-year example","Extra monthly"],"payoff":["No extra","+$100 monthly","+$300 monthly"],"refinance":["Lower rate","Shorter term","No closing costs"],"student-loan":["Standard only","+$50 monthly","+$100 monthly"],"compound":["5% return","7% return","10% return"],"savings":["3-year goal","5-year goal","No interest"],"retirement":["Conservative 4%","Base 6%","Higher 8%"],"401k":["No employer match","50% match","100% match"],"cash-flow":["3 months","12 months","24 months"],"business-roi":["Base case","Higher return","Loss scenario"],"break-even":["Base costs","Higher price","Narrow margin"],"freelance-project":["Standard quote","Higher scope","Higher contingency"],"freelancer-net-income":["Base year","Higher revenue","Lower reserve"],"margin":["Base margin","Thin margin","Operating loss"],"rental-yield":["Base property","Higher rent","Higher costs"],"emergency-fund":["3 months","6 months","9 months"],"net-worth":["Current snapshot","Higher assets","Higher debt"],"loan":["Standard payment","+$100 extra","+$250 extra"],"emi":["3-year term","5-year term","7-year term"],"car":["Standard payment","+$100 extra","+$250 extra"],"affordability":["Conservative","Balanced","Higher ratio"],"personal-loan":["Standard payment","+$100 extra","+$250 extra"]};const labels=d.presets?.map(p=>p.label)||sets[d.id];return labels?'<div class="preset-buttons"><span>Quick scenarios:</span>'+labels.map((x,i)=>'<button type="button" class="btn secondary" data-preset="'+i+'">'+x+'</button>').join("")+'</div>':""}
function seoMarkup(d){const content=FINANCE_SEO_CONTENT[d.id];const batchFaqs=({"compound":[["How is compound growth calculated?","The model compounds monthly at the entered annual rate divided by 12 and adds deposits at month end."],["Are returns guaranteed?","No. The rate is an assumption for an illustration, not a guaranteed investment return."],["When are deposits added?","Deposits are added at the end of each month after that month's interest."],["Are taxes and fees included?","No. Taxes, fees and changing returns are excluded."]],"savings":[["How is the monthly deposit found?","The calculator solves the future-value annuity equation after growing current savings."],["When are deposits made?","At the end of each month in the projection."],["What if the goal is already funded?","The required monthly deposit is zero when projected current savings already meet the goal."],["Is the interest guaranteed?","No. The entered rate is an assumption."]],"retirement":[["How often is growth compounded?","Monthly, using the entered annual assumed return divided by 12."],["Are contributions made at month end?","Yes. Monthly contributions are added after that month's modeled growth."],["What is inflation-adjusted value?","Future value divided by (1 + assumed inflation rate) raised to the number of years."],["Does this predict retirement income?","No. It is an accumulation illustration and does not model withdrawals or taxes."]],"401k":[["How is the employer match calculated?","The model matches the lesser of the employee contribution rate and eligible salary percentage, multiplied by the match rate."],["Are annual contribution limits included?","No. Current IRS limits and catch-up rules are not applied."],["Does it model vesting?","No. Employer vesting, plan fees and taxes are excluded."],["Is the return guaranteed?","No. Investment return is a user-entered assumption."]],"ira":[["What is compared?","Simplified Roth and Traditional after-tax account values under the entered tax and return assumptions."],["Is the current tax saving reinvested?","No. The model explicitly excludes reinvestment of Traditional IRA tax savings."],["Are contribution limits checked?","No. Eligibility, income phase-outs and annual limits are not modeled."],["Is this tax advice?","No. It is an educational comparison, not individualized tax advice."]],"cash-flow":[["How is month-end cash calculated?","Opening cash plus that month's inflows minus that month's outflows."],["How are growth assumptions applied?","Each month's inflows and outflows grow by their separate monthly rates, compounded from the first month."],["Can the balance become negative?","Yes. Negative closing cash signals a funding gap under the entered assumptions."],["Does it replace accounting software?","No. Timing, receivables, taxes, financing and seasonality are excluded."]],"cd":[["How is maturity value estimated?","The entered APY is applied as an effective annual yield over the entered fraction of a year."],["Does the calculator include early withdrawal penalties?","No. Penalties, fees and taxes are excluded."],["Is the APY guaranteed?","Only the product terms can establish that. This calculator assumes the entered APY remains fixed."],["Does term need to be whole months?","Yes. The calculator accepts whole months only."]],"apy":[["What is APY?","Annual percentage yield expresses the effective annual return after compounding."],["How is APY derived?","It compounds the nominal periodic rate for the selected number of periods in one year."],["Does APY include fees?","No. Fees and changing rates are excluded."],["Can compounding frequency be fractional?","No. Enter a whole-number frequency within the supported range."]],"business-roi":[["What does ROI measure?","Simple ROI compares gain or loss with the initial investment."],["Is ROI annualized?","No. The calculator does not account for investment duration or cash-flow timing."],["Can ROI be negative?","Yes. An ending value below the initial investment produces a loss."],["Are future returns predicted?","No. It measures only the entered values."]],"break-even":[["What is contribution per unit?","Selling price per unit minus variable cost per unit."],["Why round up units?","The practical sales target rounds the exact break-even quantity upward to a whole unit."],["Are taxes and financing included?","No. Taxes, financing, product mix and capacity constraints are excluded."],["What if price is not above variable cost?","There is no positive contribution margin, so break-even volume cannot be calculated."]],"freelance-project":[["How is the quote calculated?","Labor and expenses are combined with contingency, then divided by one minus the target gross margin."],["Is margin the same as markup?","No. Margin is profit divided by selling price; markup is profit divided by cost."],["Does this include tax?","No. Tax, payment fees and scope changes are excluded."],["Does it recommend market rates?","No. It uses the hourly rate and assumptions you enter."]],"freelancer-net-income":[["How is net income estimated?","Revenue less expenses and a user-selected reserve on profit."],["Is the tax reserve an official tax estimate?","No. It is a user-entered planning percentage, not a jurisdictional tax calculation."],["Can expenses exceed revenue?","This simplified calculator rejects expenses above revenue."],["Are irregular income and quarterly taxes modeled?","No. It is an annual summary."]],"profit-margin":[["How is profit margin calculated?","Profit divided by revenue, multiplied by 100."],["How is markup calculated?","Profit divided by cost, multiplied by 100."],["Can margin be negative?","Yes. If costs exceed revenue, profit margin is negative."],["Does this include tax?","No. It is a simple revenue and cost calculation."]],"rental-yield":[["What is gross rental yield?","Annual scheduled rent divided by property purchase price."],["How is net operating income calculated?","Rent after vacancy allowance minus entered annual operating costs."],["Are mortgage payments included?","No. This is an unlevered operating yield estimate."],["Are capital expenses and tax included?","No. They are excluded from the simplified calculation."]],"emergency-fund":[["How is the target calculated?","Essential monthly expenses multiplied by the selected target months."],["What does coverage months mean?","Current savings divided by essential monthly expenses."],["Can the savings gap be zero?","Yes. It is zero when current savings meet or exceed the target."],["Is the target a universal rule?","No. It is a user-selected planning target, not a recommendation."]],"net-worth":[["What counts as an asset?","The calculator sums entered cash, investments, property, vehicles and other assets."],["What counts as a liability?","Entered mortgage, loans, cards and other liabilities."],["Can net worth be negative?","Yes. It is negative when entered liabilities exceed entered assets."],["How often should values be updated?","The calculator is a point-in-time snapshot; update entries when balances or values change."]],"income-tax":[["How is progressive tax calculated?","Each taxable income band is taxed at its own rate and the band taxes are added."],["Which tax year is used?","The calculator uses the selected supported 2026 jurisdiction profile."],["Are all deductions and credits included?","No. Only the configured allowances, entered deductions and supported components are modeled."],["Is this an official tax return?","No. It is an educational estimate; consult official guidance or a qualified tax professional."]],"currency":[["Where does the reference rate come from?","When available, the tool uses Frankfurter published reference rates; otherwise it can use a manually entered rate."],["Are these live bank rates?","No. Reference rates may differ from bank, card and transfer-provider quotes."],["How is the provider fee applied?","The entered percentage fee is deducted from the gross converted amount."],["Are recipient-side fees included?","No. Only the entered provider fee is modeled."]],"loan":[["How is the monthly payment calculated?","A fixed-rate reducing-balance payment is calculated from principal, monthly rate and number of months."],["How does an extra payment work?","The extra amount is applied to principal after the scheduled payment."],["Does the schedule include lender fees?","No. Fees and lender-specific payment timing are excluded unless separately entered."],["Why can the payoff take fewer months?","The extra principal reduces the balance used to calculate later interest."]],"emi":[["What does EMI mean?","Equated monthly instalment: a fixed payment for a fixed-rate reducing-balance loan."],["Does EMI include fees and insurance?","No. It models principal and interest only."],["What happens at zero interest?","The principal is divided evenly by the number of monthly instalments."],["Can actual lender EMI differ?","Yes. Fees, dates, rounding and rate changes may affect lender figures."]],"percentage":[["How do I calculate a percentage of a number?","Multiply the number by the percentage and divide by 100."],["How is percentage change calculated?","Subtract the original value from the new value, divide by the absolute original value and multiply by 100."],["Can percentage change start from zero?","No. Percentage change from zero is undefined."],["What does reverse percentage find?","It finds the base value for which the entered amount represents the selected percentage."]],"tip":[["How is the tip calculated?","Bill amount multiplied by the entered tip percentage."],["How is the bill split?","The bill plus tip is divided evenly among the rounded whole-person count."],["Does it include taxes?","Only the bill amount entered is used; tax and service rules are not inferred."],["Can I change currency?","Use the currency selector for display; the arithmetic is currency-neutral."]],"car":[["How is the vehicle loan principal calculated?","Vehicle price less down payment and trade-in, plus fees entered as financed."],["Can I model extra payments?","Yes. Extra monthly payments are applied to principal after the scheduled payment."],["Are taxes and registration included?","Only fees entered in the calculator are included."],["Does it model a balloon payment?","No. It uses a fixed-rate reducing-balance schedule."]],"freelance":[["How is the hourly rate estimated?","The annual revenue target is divided by annual billable hours."],["Are business costs included?","Yes. Entered annual costs are included in the revenue target."],["Is the tax reserve an actual tax calculation?","No. It is a user-entered planning percentage."],["Does it account for unpaid time?","Only through the billable-hours and working-weeks assumptions you enter."]],"margin":[["How is profit margin calculated?","Profit divided by revenue, multiplied by 100."],["How is markup different?","Markup divides profit by cost, while margin divides profit by revenue."],["Can profit margin be negative?","Yes. Costs above revenue produce a loss and negative margin."],["What if revenue is zero?","Margin is undefined because revenue is the denominator."]],"affordability":[["How is the housing budget estimated?","The calculator uses the lower of the housing-cost ratio and debt-to-income capacity."],["Are taxes, insurance and HOA included?","Entered monthly property tax, insurance and HOA are deducted before estimating principal-and-interest capacity."],["Does it guarantee mortgage approval?","No. Lender underwriting, credit, reserves and local costs are not modeled."],["What does maximum home price include?","The estimated maximum loan plus the available down payment."]],"personal-loan":[["How is the origination fee handled?","The fee is assumed deducted from requested principal to estimate net proceeds."],["What is fee-adjusted annualized cost?","An estimated annualized rate solved from net proceeds and the scheduled payment stream."],["Is it the lender's official APR?","No. Other charges, timing and disclosure rules may change the official APR."],["How does an extra payment affect payoff?","It reduces principal and can lower total interest and repayment time."]],"simple-interest":[["What is simple interest?","Interest calculated on the original principal, not on accumulated interest."],["How does the day-count basis affect the result?","The year fraction is days divided by the selected 360, 365 or 366 basis."],["Is the compound comparison the same method?","No. It is shown separately as an illustrative annual-compounding comparison."],["Are fees included?","No. Only principal, rate, days and day-count basis are modeled."]],"inflation":[["How is future cost estimated?","Current amount multiplied by one plus the annual inflation rate raised to the number of years."],["Is the inflation rate a forecast?","No. It is a constant user-entered scenario."],["What is purchasing power here?","The entered amount divided by the same assumed inflation growth factor."],["Does it model changing inflation by year?","No. It assumes one constant annual rate."]],"tax":[["How is tax estimated?","The entered taxable amount is multiplied by the flat rate, then entered credits are applied."],["Can credits make tax negative?","No. Estimated tax is floored at zero."],["Is this a jurisdiction-specific tax calculation?","No. It is a flat-rate illustration only."],["Are deductions automatically detected?","No. Enter the taxable amount yourself."]],"sales-tax":[["How is the discount applied?","The entered discount is applied to the pre-tax base."],["Can I enter a tax-inclusive amount?","Yes. Choose the included mode to extract the tax base before applying the discount."],["Are exemptions and local rules modeled?","No. The entered tax rate is applied as a simplified estimate."],["Is shipping taxed?","Shipping is not included in the tax base in this calculator."]],"vat-gst":[["Can I add VAT or GST?","Yes. Add mode calculates tax on the net amount and adds it."],["Can I remove tax from a gross amount?","Yes. Remove mode extracts the tax included in the entered gross amount."],["Are exemptions and registration rules included?","No. These vary by jurisdiction and transaction."],["What rate should I enter?","Use the applicable rate for your transaction after checking official local guidance."]],"tax-refund":[["How is an estimated refund calculated?","Withholding and credits are added, then estimated liability is subtracted."],["What if tax paid is below liability?","The difference is shown as an estimated amount due."],["Does this file a tax return?","No. It is only a planning calculation."],["Are penalties and interest included?","No. They are not modeled."]],"salary":[["How is take-home pay estimated?","Selected jurisdiction income tax, configured employee payroll contributions and entered deductions are subtracted from gross salary."],["Which tax profiles are supported?","Only the jurisdiction and tax-year profiles shown in the selector."],["Are all payroll exemptions included?","No. Special exemptions, year-to-date pay and pay-period rounding may differ."],["Is the result an official payslip?","No. It is an educational estimate."]],"paycheck":[["How is overtime pay calculated?","Overtime hours multiplied by hourly rate and the entered overtime multiplier."],["What deductions are included?","The entered flat withholding, retirement percentage, benefits and other deductions."],["Does it determine legal overtime eligibility?","No. Employment rules vary by jurisdiction."],["Can bonuses be included?","Yes. Enter bonus or commission for the pay period."]],"payroll":[["What employer costs are included?","Gross wages, entered employer tax percentage, per-employee benefits and other monthly costs."],["Does it calculate statutory payroll taxes?","No. It uses the employer percentage you enter."],["How is annual cost estimated?","The monthly total is multiplied by 12."],["Are contractor costs included?","Only if included in the employee count and average pay inputs."]],"overtime":[["How is overtime pay calculated?","Hourly rate multiplied by overtime hours and the selected multiplier."],["What is blended hourly rate?","Total gross earnings divided by regular plus overtime hours."],["Does this decide which hours legally qualify?","No. It uses the hour categories entered."],["Are taxes deducted?","No. The result is gross earnings before deductions."]],"discount":[["How is the coupon applied?","The coupon is applied after the first discount to the reduced price."],["When is tax calculated?","Tax is calculated on the discounted subtotal."],["Is shipping included?","Yes. The entered shipping cost is added after tax."],["Do all stores apply discounts this way?","No. Store-specific coupon, tax and shipping rules may differ."]],"exchange-fees":[["What is exchange-rate markup?","The difference between the entered mid-market rate and the customer rate applied by a provider."],["Which fees are included?","The entered fixed fee and percentage transfer fee."],["Are quotes live?","No. The calculation uses the rate and fees you enter."],["Are recipient bank fees included?","No. Recipient-side charges are excluded."]],"transfer-compare":[["How are providers compared?","Both hypothetical fee structures use the same entered mid-market rate and send amount."],["What determines the better result?","The provider with the higher estimated recipient amount."],["Are provider rates live?","No. Enter current quotes yourself for a meaningful comparison."],["Are delivery time and recipient fees included?","No. These should be checked with each provider."]],"markup":[["What is markup?","The markup amount divided by cost, expressed as a percentage."],["How is selling price calculated?","Cost multiplied by one plus the markup percentage."],["Is markup the same as gross margin?","No. Gross margin is markup amount divided by selling price."],["Can markup exceed 100%?","Yes. The engine allows up to its configured maximum."]],"mortgage":[["What does this payment include?","Principal and interest only; taxes, insurance and lender fees are excluded."],["How is the payment calculated?","The fixed-payment formula uses financed principal, monthly rate and payment count."],["Does an extra payment reduce interest?","Extra principal usually reduces future interest and payoff time."],["Why can lender figures differ?","Daily accrual, fees, payment dates and rounding may change actual figures."]],"amortization":[["What is amortization?","A schedule showing how payments repay principal and interest over time."],["Why is early interest higher?","Interest is calculated on the larger opening balance."],["How are yearly totals calculated?","Each year aggregates up to twelve monthly payment rows."],["Why can lender balances differ?","Daily interest, payment timing, fees and rounding rules may differ."]],"payoff":[["How is extra payment applied?","The model applies the extra amount to principal after the scheduled payment."],["How is interest saved calculated?","It simulates standard and accelerated schedules and compares total interest."],["Can I model a lump sum?","This version models recurring monthly extra payments only."],["Are prepayment fees included?","No. Check your lender agreement for fees and limits."]],"refinance":[["Are closing costs financed?","Yes. Entered closing costs are added to the new loan principal."],["What is break-even?","A simple estimate of closing costs divided by positive monthly payment savings."],["Can a lower payment cost more?","Yes. A longer term can lower payments but increase total interest."],["Are all refinance fees included?","Only the closing costs entered in the calculator are included."]],"student-loan":[["Does this model income-driven repayment?","No. It models fixed-rate level payments only."],["How does extra payment work?","The extra amount is assumed to reduce principal after the scheduled payment."],["Are forgiveness programs included?","No. Eligibility and forgiveness programs are not modeled."],["Why may servicer figures differ?","Accrual method, payment timing and servicer rules may change results."]]})[d.id];const fallbackFaqs=[["What does "+d.n+" calculate?",d.desc],["How do I use this calculator?","Enter the requested values, review the assumptions and adjust any input to update the result."],["Are results instant?","Yes. Calculations run in your browser and update when supported inputs change."],["Are my entries sent to a server?","No. Calculator inputs are processed in this browser; do not enter sensitive personal information."]];const faqs=content?.faqs?.length?content.faqs:(d.seo?.faqs?.length?d.seo.faqs:(batchFaqs[d.id]||fallbackFaqs));const intro=content?.intro||d.seo?.intro||d.desc;const section=(heading,value)=>value?'<h3>'+heading+'</h3><p>'+escapeHtml(value)+'</p>':"";return '<section class="panel seo-content"><h3>About this calculator</h3><p>'+escapeHtml(intro)+'</p>'+section("Formula and method",content?.formula)+section("Worked example",content?.example)+section("Assumptions",content?.assumptions)+section("What is not included",content?.exclusions)+'<h3>Frequently asked questions</h3>'+faqs.map(f=>'<details><summary>'+escapeHtml(f[0])+'</summary><p>'+escapeHtml(f[1])+'</p></details>').join("")+'</section>'}
function geometryGraph(g){const el=$("#graph");el.className="";if(g.type==="circle"){const r=62;el.innerHTML='<svg viewBox="0 0 320 220" role="img" aria-label="Circle diagram showing radius"><circle cx="150" cy="108" r="'+r+'" fill="none" stroke="#23805a" stroke-width="3"/><line x1="150" y1="108" x2="212" y2="108" stroke="#b7791f" stroke-width="3"/><circle cx="150" cy="108" r="3" fill="#23805a"/><text x="181" y="98" font-size="12" fill="currentColor">r = '+num(g.radius,4)+'</text><text x="150" y="198" text-anchor="middle" font-size="11" fill="currentColor">Illustrative diagram · not to scale</text></svg>';return}if(g.type==="right-triangle"){el.innerHTML='<svg viewBox="0 0 320 220" role="img" aria-label="Right triangle showing two perpendicular sides and hypotenuse"><path d="M65 175 L65 45 L260 175 Z" fill="rgba(35,128,90,.08)" stroke="#23805a" stroke-width="3"/><path d="M65 157 H83 V175" fill="none" stroke="#b7791f" stroke-width="2"/><text x="45" y="112" text-anchor="end" font-size="12" fill="currentColor">a = '+num(g.a,4)+'</text><text x="162" y="194" text-anchor="middle" font-size="12" fill="currentColor">b = '+num(g.b,4)+'</text><text x="178" y="95" text-anchor="middle" font-size="12" fill="currentColor">c = '+num(g.c,4)+'</text><text x="160" y="215" text-anchor="middle" font-size="10" fill="currentColor">Illustrative diagram · not to scale</text></svg>';return}if(g.type==="triangle"){el.innerHTML='<svg viewBox="0 0 320 220" role="img" aria-label="Triangle area diagram showing base and perpendicular height"><path d="M55 175 L270 175 L205 42 Z" fill="rgba(35,128,90,.08)" stroke="#23805a" stroke-width="3"/><line x1="205" y1="42" x2="205" y2="175" stroke="#b7791f" stroke-width="2" stroke-dasharray="5 4"/><path d="M193 175 V163 H205" fill="none" stroke="#b7791f" stroke-width="2"/><text x="160" y="195" text-anchor="middle" font-size="12" fill="currentColor">Base = '+num(g.base,4)+'</text><text x="215" y="112" font-size="12" fill="currentColor">h = '+num(g.height,4)+'</text><text x="160" y="215" text-anchor="middle" font-size="10" fill="currentColor">Illustrative diagram · not to scale</text></svg>';return}el.className="chart-empty";el.textContent="No diagram is needed for this calculation."}
function scatterGraph(values,xValues,fitValues){const el=$("#graph"),points=values.map((y,i)=>({x:Number(xValues[i]),y:Number(y)})).filter(p=>Number.isFinite(p.x)&&Number.isFinite(p.y));if(points.length<2){el.className="chart-empty";el.textContent="At least two finite coordinate pairs are needed for this graph.";return}const fit=Array.isArray(fitValues)?fitValues.map((y,i)=>({x:Number(xValues[i]),y:Number(y)})).filter(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)).sort((a,b)=>a.x-b.x):[];if(window.Chart){el.className="chart-canvas";el.innerHTML='<canvas id="finance-chart" role="img" aria-label="Scatter plot of paired observations and fitted line"></canvas>';const datasets=[{label:"Observed pairs",data:points,showLine:false,pointRadius:4,backgroundColor:"#23805a"}];if(fit.length>1)datasets.push({label:"Least-squares fit",data:fit,showLine:true,pointRadius:0,borderColor:"#b7791f",borderWidth:2});activeChart=new Chart($("#finance-chart").getContext("2d"),{type:"scatter",data:{datasets},options:{responsive:true,maintainAspectRatio:false,animation:false,plugins:{legend:{display:true}},scales:{x:{type:"linear",title:{display:true,text:"X"}},y:{title:{display:true,text:"Y"}}}}});return}const xs=points.map(p=>p.x),ys=points.map(p=>p.y),xmin=Math.min(...xs),xmax=Math.max(...xs),ymin=Math.min(...ys),ymax=Math.max(...ys),xr=xmax-xmin||1,yr=ymax-ymin||1,W=620,H=220,P=28,xy=p=>[P+(p.x-xmin)/xr*(W-2*P),H-P-(p.y-ymin)/yr*(H-2*P)],line=fit.length>1?'<polyline points="'+fit.map(p=>xy(p).map(v=>v.toFixed(1)).join(",")).join(" ")+'" fill="none" stroke="#b7791f" stroke-width="2"/>':"";el.className="";el.innerHTML='<svg viewBox="0 0 '+W+" "+H+'" role="img" aria-label="Scatter plot of paired observations and fitted line">'+line+points.map(p=>{const q=xy(p);return'<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="4" fill="#23805a"/>'}).join("")+"</svg>"}
function calendarGraph(c){const el=$("#graph");el.className="calendar-view";const names=c.weekStart==="monday"?["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],month=new Date(Date.UTC(c.year,c.month-1,1)).toLocaleDateString(undefined,{month:"long",timeZone:"UTC"}),cells=c.cells;let body="";for(let i=0;i<cells.length;i+=7){body+="<tr>"+cells.slice(i,i+7).map(day=>"<td>"+(day===null?"<span aria-hidden='true'> </span>":"<time datetime='"+c.year+"-"+String(c.month).padStart(2,"0")+"-"+String(day).padStart(2,"0")+"'>"+day+"</time>")+"</td>").join("")+"</tr>"}el.innerHTML="<table class='calendar-table'><caption>"+month+" "+c.year+" calendar · "+(c.weekStart==="monday"?"Monday":"Sunday")+" first</caption><thead><tr>"+names.map(n=>"<th scope='col'>"+n+"</th>").join("")+"</tr></thead><tbody>"+body+"</tbody></table>"}
function graph(s,unit,labels,type,fitSeries,geometry,calendar){let el=$("#graph");if(activeChart){activeChart.destroy();activeChart=null}if(calendar){calendarGraph(calendar);return}if(geometry){geometryGraph(geometry);return}if((type==="bar"||type==="scatter")&&!window.Chart&&!window.__finpulseChartLoading){window.__finpulseChartLoading=true;const script=document.createElement("script");script.src="https://cdn.jsdelivr.net/npm/chart.js@4.5.1/dist/chart.umd.min.js";script.integrity="sha384-jb8JQMbMoBUzgWatfe6COACi2ljcDdZQ2OxczGA3bGNeWe+6DChMTBJemed7ZnvJ";script.crossOrigin="anonymous";script.onload=()=>{window.__finpulseChartLoading=false;graph(s,unit,labels,type,fitSeries,geometry,calendar)};script.onerror=()=>{window.__finpulseChartLoading=false};document.head.appendChild(script);return}if(type==="scatter"){scatterGraph(s,labels,fitSeries);return}if(!s||s.length<2){el.className="chart-empty";el.textContent="No time-series graph is needed for this calculation. Your numerical breakdown is shown above.";return}const data=s.filter(Number.isFinite),names=labels&&labels.length===data.length?labels:data.map((_,i)=>"Period "+(i+1));if(window.Chart){el.className="chart-canvas";el.innerHTML='<canvas id="finance-chart" role="img" aria-label="Illustrative calculator chart"></canvas>';activeChart=new Chart($("#finance-chart").getContext("2d"),{type:type==="bar"?"bar":"line",data:{labels:names,datasets:[{label:unit||"Amount",data,borderColor:"#23805a",backgroundColor:type==="bar"?"rgba(35,128,90,.22)":"rgba(35,128,90,.12)",borderWidth:2,fill:type!=="bar",tension:.25,pointRadius:data.length>18?0:3}]},options:{responsive:true,maintainAspectRatio:false,animation:false,plugins:{legend:{display:false},tooltip:{callbacks:{label:ctx=>unit?num(ctx.parsed.y,4)+" "+unit:fmt(ctx.parsed.y)}}},scales:{y:{beginAtZero:false,ticks:{callback:v=>unit?num(v,3)+" "+unit:fmt(v)}}}}});return}let w=620,h=175,p=30,min=Math.min(...data),max=Math.max(...data),range=max-min||1,axis=v=>unit?num(v,4)+" "+unit:new Intl.NumberFormat(activeCurrency==="BDT"?"en-BD":undefined,{style:"currency",currency:displayCurrencyCode(),notation:"compact",maximumFractionDigits:1}).formatToParts(v).map(p=>p.type==="currency"?Smart.currencySymbol(displayCurrencyCode()):p.value).join(""),pts=data.map((v,i)=>[p+i*(w-2*p)/(data.length-1),h-p-(v-min)/range*(h-2*p)]),path=pts.map((x,i)=>(i?"L":"M")+x[0].toFixed(1)+" "+x[1].toFixed(1)).join(" ");el.className="";el.innerHTML='<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="Illustrative balance trend"><path d="M'+p+' '+p+'H'+(w-p)+' M'+p+' '+h/2+'H'+(w-p)+' M'+p+' '+(h-p)+'H'+(w-p)+'" stroke="#e4ece5" stroke-dasharray="4 5" fill="none"/><path d="'+path+'" fill="none" stroke="#23805a" stroke-width="3" stroke-linecap="round"/><text x="'+p+'" y="13" fill="#53675b" font-size="10">'+axis(max)+'</text><text x="'+p+'" y="'+(h-3)+'" fill="#53675b" font-size="10">'+axis(min)+'</text><text x="'+(w-p)+'" y="'+(h-3)+'" text-anchor="end" fill="#53675b" font-size="10">Time →</text></svg>'}

if(window.FinPulseGlobalContext){window.addEventListener("finpulse:global-context-change",event=>{const code=event.detail?.currencyCode;if(code)activeCurrency=code;const d=D.find(tool=>tool.id===active);const currencyInput=$("#f-currency");if(currencyInput&&active==="electricity-bill-estimator"&&code)currencyInput.value=code;const note=$("#currency-context-note");if(note&&usesGlobalCurrency(d))note.textContent="Displayed currency: "+activeCurrency+". Amount inputs are interpreted in this currency; changing it does not convert existing numbers.";if(d&&usesGlobalCurrency(d))calculate(d)})}
if(new URLSearchParams(location.search).get("embed")==="1")document.body.classList.add("embed-mode");
function applyTheme(theme){const next=theme==="dark"?"dark":"light";document.documentElement.dataset.theme=next;const button=$("#theme-toggle");if(button){button.textContent=next==="dark"?"Light mode":"Dark mode";button.setAttribute("aria-pressed",String(next==="dark"))}try{localStorage.setItem("finpulse-theme-v1",next)}catch{}}
const savedTheme=(()=>{try{return localStorage.getItem("finpulse-theme-v1")}catch{return null}})();applyTheme(savedTheme==="dark"?"dark":"light");$("#theme-toggle")?.addEventListener("click",()=>applyTheme(document.documentElement.dataset.theme==="dark"?"light":"dark"));
$("#search").addEventListener("input",list);$("#year").textContent=new Date().getFullYear();categories();if(requestedTool){list()}else{loadDirectoryMapping().then(()=>list()).catch(error=>{console.error(error);list()})};
})();