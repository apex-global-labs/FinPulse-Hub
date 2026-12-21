(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.FinPulseMath=api})(typeof globalThis!=="undefined"?globalThis:this,function(){"use strict";
const finite=(x,n="Value")=>{if(!Number.isFinite(x))throw Error(n+" must be finite");return x};
const nonnegative=(x,n="Value")=>{finite(x,n);if(x<0)throw Error(n+" must not be negative");return x};
const positive=(x,n="Value")=>{finite(x,n);if(x<=0)throw Error(n+" must be greater than zero");return x};
const integer=(x,n="Value")=>{finite(x,n);if(!Number.isSafeInteger(x))throw Error(n+" must be a safe whole number");return x};
function arithmetic(a,b,op){finite(a,"First number");finite(b,"Second number");let out;if(op==="+")out=a+b;else if(op==="-")out=a-b;else if(op==="×")out=a*b;else if(op==="÷"){if(b===0)throw Error("Cannot divide by zero");out=a/b}else throw Error("Choose a valid operation");return finite(out,"Arithmetic result")}
function fraction(n,d){integer(n,"Numerator");integer(d,"Denominator");if(d===0)throw Error("Denominator cannot be zero");let a=Math.abs(n),b=Math.abs(d);while(b){const t=a%b;a=b;b=t}const g=a||1;return{numerator:n/g*(d<0?-1:1),denominator:Math.abs(d)/g,value:n/d}}
function mixed(w,n,d){integer(w,"Whole number");integer(n,"Numerator");positive(d,"Denominator");integer(d,"Denominator");if(n<0||n>=d)throw Error("Numerator must be from 0 to less than denominator");const signed=w<0?-1:1;return fraction(signed*(Math.abs(w)*d+n),d)}
function decimalFraction(x,maxDen=10000){finite(x);positive(maxDen);integer(maxDen);if(maxDen>1000000)throw Error("Maximum denominator is too large");let bestN=Math.round(x),bestD=1,best=Math.abs(x-bestN),iterations=0;for(let d=1;d<=maxDen;d++){const n=Math.round(x*d),e=Math.abs(x-n/d);iterations++;if(e<best){best=e;bestN=n;bestD=d}if(best<1e-12)break}const reduced=fraction(bestN,bestD);return{...reduced,approximationError:best,relativeError:x===0?0:best/Math.abs(x),maxDen,iterations,exact:best<=Number.EPSILON*Math.max(1,Math.abs(x)),method:"bounded denominator search (continued-fraction diagnostic compatible)"}}
function ratio(a,b){integer(a,"First term");integer(b,"Second term");nonnegative(a,"First term");nonnegative(b,"Second term");if(a===0&&b===0)throw Error("At least one ratio term must be non-zero");let x=a,y=b;while(y){const t=x%y;x=y;y=t}const g=x||1;return{first:a/g,second:b/g}}
function proportion(a,b,c,equation="a/b=c/x"){positive(a,"A");positive(b,"B");nonnegative(c,"C");let value;if(equation==="a/b=c/x")value=c*b/a;else if(equation==="a/b=x/c"){positive(c,"C");value=a*c/b}else throw Error("Choose a supported proportion equation");return{value:finite(value,"Proportion result"),equation,steps:["Cross-multiply the proportion","Isolate the unknown","Check the result against the original ratio"]}}
function average(values){if(!Array.isArray(values)||!values.length)throw Error("Enter at least one value");values.forEach((v)=>finite(v));let sum=0,compensation=0;for(const v of values){const y=v-compensation,t=sum+y;compensation=(t-sum)-y;sum=t}return finite(sum/values.length,"Average")}
function percentageChange(oldValue,newValue){finite(oldValue,"Original value");finite(newValue,"New value");if(oldValue===0)throw Error("Percentage change is undefined when the original value is zero");return finite((newValue-oldValue)/Math.abs(oldValue)*100,"Percentage change")}
function percentError(actual,expected){finite(actual,"Actual value");finite(expected,"Expected value");if(expected===0)throw Error("Percent error is undefined when the expected value is zero");return finite(Math.abs(actual-expected)/Math.abs(expected)*100,"Percent error")}
function roundTo(value,places=0,mode="nearest"){finite(value);integer(places,"Decimal places");if(places<0||places>12)throw Error("Decimal places must be from 0 to 12");const f=10**places,x=value*f;if(!Number.isFinite(x))throw Error("Rounded value exceeds numeric range");let out;if(mode==="up")out=Math.ceil(x)/f;else if(mode==="down")out=Math.floor(x)/f;else if(mode==="truncate")out=Math.trunc(x)/f;else if(mode==="half-up"||mode==="nearest")out=(Math.sign(x)*Math.floor(Math.abs(x)+0.5))/f;else if(mode==="half-even"){const ax=Math.abs(x),lo=Math.floor(ax),frac=ax-lo,rounded=frac<0.5?lo:frac>0.5?lo+1:lo%2===0?lo:lo+1;out=Math.sign(x)*rounded/f}else throw Error("Choose nearest, half-up, half-even, up, down or truncate rounding");return finite(out,"Rounded value")}
function significant(value,figures=3){finite(value);integer(figures,"Significant figures");if(figures<1||figures>15)throw Error("Significant figures must be from 1 to 15");if(value===0)return 0;return Number(value.toPrecision(figures))}
function scientific(value,figures=6){finite(value);integer(figures,"Significant figures");if(figures<1||figures>15)throw Error("Significant figures must be from 1 to 15");return value.toExponential(figures-1)}
function power(base,exponent){finite(base,"Base");finite(exponent,"Exponent");const x=base**exponent;if(!Number.isFinite(x))throw Error("Result is outside the supported numeric range");return x}
function nthRoot(value,n=2){finite(value);integer(n,"Root index");if(n<1||n>99)throw Error("Root index must be from 1 to 99");if(value<0&&n%2===0)throw Error("Even root of a negative number is not real");const out=value<0?-Math.pow(-value,1/n):Math.pow(value,1/n);return finite(out,"Root result")}
function factorial(n){integer(n,"Number");if(n<0||n>170)throw Error("Factorial input must be an integer from 0 to 170");let x=1;for(let i=2;i<=n;i++)x*=i;return x}
function gcd(a,b){integer(a,"First integer");integer(b,"Second integer");a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t}return a}
function lcm(a,b){integer(a,"First integer");integer(b,"Second integer");if(a===0||b===0)return 0;const x=Math.abs(a/gcd(a,b)*b);if(!Number.isSafeInteger(x))throw Error("Result exceeds safe integer range");return x}
function isPrime(n){integer(n,"Number");if(n>1e12)throw Error("Number exceeds the supported primality-check limit");if(n<2)return false;if(n%2===0)return n===2;for(let i=3;i<=Math.sqrt(n);i+=2)if(n%i===0)return false;return true}
function primeFactors(n){integer(n,"Number");if(n<2)throw Error("Enter an integer of at least 2");if(n>1e12)throw Error("Number exceeds the supported factorization limit");const out=[];let x=n;for(let p=2;p<=Math.sqrt(x);p+=(p===2?1:2)){let e=0;while(x%p===0){x/=p;e++}if(e)out.push([p,e])}if(x>1)out.push([x,1]);return out}
function modulo(a,b){finite(a,"Dividend");finite(b,"Divisor");if(b===0)throw Error("Divisor cannot be zero");return((a%b)+Math.abs(b))%Math.abs(b)}
function pythagorean(a,b){nonnegative(a,"Side A");nonnegative(b,"Side B");if(a===0&&b===0)throw Error("At least one side must be positive");return Math.hypot(a,b)}
function circle(r){nonnegative(r,"Radius");const out={diameter:2*r,circumference:2*Math.PI*r,area:Math.PI*r*r};Object.values(out).forEach(x=>finite(x,"Circle measurement"));return out}
function triangleArea(base,height){nonnegative(base,"Base");nonnegative(height,"Height");return finite(base*height/2,"Triangle area")}
function arithmeticBreakdown(a,b,op){const value=arithmetic(a,b,op);return{value,inputs:{a,b,op},formula:op==="+"?"a + b":op==="-"?"a - b":op==="×"?"a × b":"a ÷ b",steps:["Validate both finite inputs and the operation.","Apply the selected arithmetic operation.","Confirm the result is finite."]}}
function fractionBreakdown(n,d){const value=fraction(n,d);return{...value,inputs:{numerator:n,denominator:d},formula:"n/d reduced by gcd(|n|,|d|)",steps:["Validate integer numerator and non-zero integer denominator.","Find the greatest common divisor.","Reduce and normalize the denominator sign."]}}
function mixedBreakdown(w,n,d){const value=mixed(w,n,d);return{...value,inputs:{whole:w,numerator:n,denominator:d},formula:"sign(whole) × (|whole| × denominator + numerator) / denominator",steps:["Validate the whole number and proper fraction.","Apply the whole-number sign to the fractional part.","Convert to and reduce an improper fraction."]}}
function ratioBreakdown(a,b){const value=ratio(a,b);return{...value,inputs:{a,b},formula:"a:b = (a/g):(b/g), g=gcd(a,b)",steps:["Validate non-negative integer terms.","Reject 0:0.","Divide both terms by their GCD."]}}
function proportionBreakdown(a,b,c,equation="a/b=c/x"){const value=proportion(a,b,c,equation);return{...value,inputs:{a,b,c,equation},formula:equation==="a/b=c/x"?"x=(b×c)/a":"x=(a×c)/b",steps:value.steps}}
function averageBreakdown(values){const value=average(values);return{value,count:values.length,sum:finite(value*values.length,"Average sum"),inputs:values.slice(),formula:"mean = sum(values)/count",steps:["Validate each value as finite.","Sum the values.","Divide by the number of values."]}}
function percentageChangeBreakdown(oldValue,newValue){const value=percentageChange(oldValue,newValue);return{value,inputs:{oldValue,newValue},difference:newValue-oldValue,formula:"(new−old)/|old|×100",steps:["Validate the original and new values.","Find their difference.","Divide by the absolute original value and multiply by 100."]}}
function percentErrorBreakdown(actual,expected){const value=percentError(actual,expected);return{value,inputs:{actual,expected},absoluteDifference:Math.abs(actual-expected),formula:"|actual−expected|/|expected|×100",steps:["Validate actual and expected values.","Find the absolute difference.","Divide by the absolute expected value and multiply by 100."]}}
function precisionResidual(expected,actual){
finite(expected,"Expected value");finite(actual,"Calculated value");
const delta=actual-expected,overflow=!Number.isFinite(delta),absoluteResidual=overflow?null:Math.abs(delta),scale=Math.max(1,Math.abs(expected)),tolerance=Number.EPSILON*scale*8;
return{absoluteResidual,relativeResidual:overflow?null:absoluteResidual/scale,tolerance,withinTolerance:!overflow&&absoluteResidual<=tolerance,overflow,note:"Residuals use IEEE-754 floating-point arithmetic; tolerance is a scale-aware diagnostic, not a proof of exactness."}
}
function rootResidual(value,root,index){
finite(value,"Radicand");finite(root,"Root");integer(index,"Root index");
if(index<1||index>99)throw Error("Root index must be from 1 to 99");
if(value<0&&index%2===0)throw Error("Even root of a negative number is not real");
const reconstructed=Math.pow(root,index);
if(!Number.isFinite(reconstructed))return{reconstructed:null,absoluteResidual:null,relativeResidual:null,tolerance:null,withinTolerance:false,overflow:true,note:"Reconstruction overflowed; the root result itself remains subject to floating-point precision."};
return{reconstructed,...precisionResidual(value,reconstructed),overflow:false,note:"Reconstruction residual measures floating-point round-trip error; it does not change the real-root domain guard."}
}
function powerDiagnostics(base,exponent,result){
finite(base,"Base");finite(exponent,"Exponent");finite(result,"Power result");
const underflow=base!==0&&result===0;
return{underflow,overflow:false,note:underflow?"The finite result underflowed to zero at JavaScript Number precision.":"The result is finite; IEEE-754 rounding still applies. Overflow and non-finite results are rejected by power()."}
}
function complexityNotes(tool){
const notes={
"significant-figures":{complexity:"O(1)",note:"Uses native decimal precision formatting; binary floating-point representation can affect the final decimal digit.",guard:"1–15 integer significant figures; finite input."},
"scientific-notation":{complexity:"O(1)",note:"Uses native exponential formatting; output is text and finite Number precision remains limited.",guard:"1–15 integer significant figures; finite input."},
"exponent":{complexity:"Engine-dependent",note:"Uses native exponentiation; finite overflow is rejected and very small non-zero results may underflow to zero.",guard:"Finite base and exponent; result must remain finite."},
"square-root":{complexity:"Engine-dependent O(1) primitive",note:"Uses native power evaluation; round-trip reconstruction can differ by floating-point residual.",guard:"Finite non-negative radicand."},
"cube-root":{complexity:"Engine-dependent O(1) primitive",note:"Uses native power evaluation with sign restoration for negative values.",guard:"Finite radicand; negative values remain valid."},
"nth-root":{complexity:"Engine-dependent O(1) primitive",note:"Uses native power evaluation; high root indices can be sensitive to floating-point rounding.",guard:"Index 1–99 integer; negative radicands require odd index."},
"factorial":{complexity:"O(n) time, O(1) space",note:"Iterative multiplication; precision grows rapidly and the upper bound prevents non-finite factorial output.",guard:"Integer n from 0 through 170."},
"gcd":{complexity:"O(log(min(|a|,|b|))) time, O(1) space",note:"Euclidean remainder algorithm; gcd(0,0) intentionally returns 0.",guard:"Both inputs must be safe integers."},
"lcm":{complexity:"O(log(min(|a|,|b|))) time, O(1) space",note:"Computes division before multiplication and rejects results outside the safe-integer range; either zero input returns 0.",guard:"Both inputs must be safe integers; output must be safe integer."},
"prime-checker":{complexity:"O(√n) time, O(1) space",note:"Odd-divisor trial division; at the 10^12 ceiling the worst-case scan is about 500,000 odd candidates.",guard:"Safe integer n; values above 10^12 are rejected."}
};
return notes[tool]||null;
}
const toolExportParity={"significant-figures":"significant","scientific-notation":"scientific","exponent":"power","square-root":"nthRoot","cube-root":"nthRoot","nth-root":"nthRoot","factorial":"factorial","gcd":"gcd","lcm":"lcm","prime-checker":"isPrime"};
const api={arithmetic,fraction,mixed,decimalFraction,ratio,proportion,average,percentageChange,percentError,roundTo,significant,scientific,power,nthRoot,factorial,gcd,lcm,isPrime,primeFactors,modulo,pythagorean,circle,triangleArea,arithmeticBreakdown,fractionBreakdown,mixedBreakdown,ratioBreakdown,proportionBreakdown,averageBreakdown,percentageChangeBreakdown,percentErrorBreakdown,precisionResidual,rootResidual,powerDiagnostics,complexityNotes,toolExportParity};
for(const [id,key] of Object.entries(toolExportParity)){if(typeof api[key]!=="function")throw Error("Missing math core export for "+id)}
return api;
});