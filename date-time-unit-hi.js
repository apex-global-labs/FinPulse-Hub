/* Hindi localization for Date & Time and Unit & Data Converters. Calculation functions and stored option values remain untouched. */
(()=>{"use strict";
const root=window, names={
"age-calculator":["आयु कैलकुलेटर","किसी भी संदर्भ तिथि पर वर्ष, महीने और दिनों में कैलेंडर आयु की गणना करें।"],
"date-difference":["तिथि अंतर कैलकुलेटर","दो तिथियों के बीच कैलेंडर दिनों, सप्ताहों और दिशा का अंतर जानें।"],
"add-days":["दिन जोड़ें कैलकुलेटर","किसी तिथि में पूरे कैलेंडर दिन जोड़ें या घटाएँ।"],
"subtract-days":["दिन घटाएँ कैलकुलेटर","किसी तिथि से पूरे कैलेंडर दिन घटाएँ।"],
"business-days":["कार्यदिवस कैलकुलेटर","सप्ताहांत और चुनी गई छुट्टियों को हटाकर कार्यदिवस गिनें।"],
"working-days":["काम के दिन कैलकुलेटर","कार्य-सप्ताह और छुट्टियों की सूची के अनुसार काम के दिन गिनें।"],
"iso-week":["ISO सप्ताह संख्या कैलकुलेटर","किसी तिथि का ISO-8601 सप्ताह क्रमांक और सप्ताह-वर्ष जानें।"],
"day-of-year":["वर्ष का दिन कैलकुलेटर","वर्ष में क्रमिक दिन संख्या और शेष दिनों की गणना करें।"],
"days-in-month":["महीने में दिनों की संख्या","चुने गए महीने और वर्ष में दिनों की संख्या जानें।"],
"leap-year":["लीप वर्ष जाँचक","जाँचें कि ग्रेगोरियन कैलेंडर का वर्ष लीप वर्ष है या नहीं।"],
"calendar-month":["मासिक कैलेंडर","सोमवार या रविवार से शुरू होने वाला मासिक कैलेंडर बनाएँ।"],
"recurring-date":["आवर्ती तिथि कैलकुलेटर","अंतिम तिथि तक चुने गए अंतराल पर दोहराई जाने वाली तिथियाँ देखें।"],
"term-duration":["अवधि कैलकुलेटर","प्रारंभ और समाप्ति तिथि के बीच कैलेंडर दिनों और सप्ताहों की गणना करें।"],
"time-duration":["समय अवधि कैलकुलेटर","दो दिनांक-समय मानों के बीच बीता हुआ समय निकालें।"],
"time-difference":["समय अंतर कैलकुलेटर","आधी रात पार होने की स्थिति सहित दो घड़ी समयों का अंतर निकालें।"],
"add-time":["समय जोड़ें कैलकुलेटर","शुरुआती घड़ी समय में घंटे, मिनट और सेकंड जोड़ें।"],
"subtract-time":["समय घटाएँ कैलकुलेटर","शुरुआती घड़ी समय से घंटे, मिनट और सेकंड घटाएँ।"],
"countdown-timer":["उलटी गिनती कैलकुलेटर","लक्ष्य समय तक शेष दिनों, घंटों, मिनटों और सेकंडों की गणना करें।"],
"event-countdown":["कार्यक्रम उलटी गिनती","किसी कार्यक्रम की तिथि तक शेष कैलेंडर दिन जानें।"],
"date-to-unix":["तिथि से Unix टाइमस्टैम्प","दिनांक-समय को Unix सेकंड या मिलीसेकंड में बदलें।"],
"unix-to-date":["Unix टाइमस्टैम्प से तिथि","Unix सेकंड या मिलीसेकंड को UTC और स्थानीय तिथि-समय में बदलें।"],
"world-clock":["विश्व घड़ी","चुने गए IANA समय क्षेत्र में वर्तमान स्थानीय समय देखें।"],
"timezone-converter":["समय क्षेत्र कनवर्टर","स्रोत समय क्षेत्र के समय को गंतव्य समय क्षेत्र में बदलें।"],
"utc-offset":["UTC ऑफसेट कैलकुलेटर","किसी तिथि और समय क्षेत्र के लिए UTC से अंतर निकालें।"],
"meeting-time-planner":["बैठक समय योजनाकार","एक ही बैठक समय को अलग-अलग समय क्षेत्रों में देखें।"],
"length-converter":["लंबाई कनवर्टर","मीट्रिक, इम्पीरियल और समुद्री लंबाई इकाइयों को बदलें।"],
"mass-converter":["द्रव्यमान कनवर्टर","SI द्रव्यमान और सामान्य इम्पीरियल भार इकाइयों को बदलें।"],
"temperature-converter":["तापमान कनवर्टर","परम शून्य की जाँच के साथ सेल्सियस, फ़ारेनहाइट और केल्विन बदलें।"],
"area-converter":["क्षेत्रफल इकाई कनवर्टर","मीट्रिक, भूमि और इम्पीरियल क्षेत्रफल इकाइयों को बदलें।"],
"volume-converter":["आयतन इकाई कनवर्टर","मीट्रिक, US customary और Imperial तरल माप बदलें।"],
"speed-converter":["गति कनवर्टर","मीट्रिक, इम्पीरियल, फुट प्रति सेकंड और नॉट में गति बदलें।"],
"pressure-converter":["दाब कनवर्टर","पास्कल, बार, एटमॉस्फियर, psi और mmHg बदलें।"],
"energy-converter":["ऊर्जा कनवर्टर","जूल, कैलोरी, वाट-घंटे, BTU और इलेक्ट्रॉन-वोल्ट बदलें।"],
"power-converter":["शक्ति कनवर्टर","वाट, किलोवाट, मेगावाट, हॉर्सपावर और BTU प्रति घंटा बदलें।"],
"frequency-converter":["आवृत्ति कनवर्टर","हर्ट्ज़, किलोहर्ट्ज़, मेगाहर्ट्ज़, गीगाहर्ट्ज़ और rpm बदलें।"],
"angle-converter":["कोण कनवर्टर","रेडियन, डिग्री, ग्रेडियन, पूर्ण चक्र और कोणीय मिनट/सेकंड बदलें।"],
"fuel-economy-converter":["ईंधन दक्षता कनवर्टर","km/L, US या Imperial mpg और L/100 km बदलें।"],
"density-converter":["घनत्व कनवर्टर","kg/m³, g/cm³, g/mL, kg/L और इम्पीरियल घनत्व इकाइयाँ बदलें।"],
"cooking-measurement-converter":["रसोई माप कनवर्टर","सामान्य US और मीट्रिक रसोई आयतन माप बदलें।"],
"data-storage-converter":["डेटा भंडारण कनवर्टर","बाइट और दशमलव SI या द्विआधारी IEC भंडारण इकाइयाँ बदलें।"],
"data-transfer-speed-converter":["डेटा स्थानांतरण गति कनवर्टर","नेटवर्क गति को bit/s और byte/s इकाइयों में बदलें।"],
"download-time-estimator":["डाउनलोड समय अनुमानक","फ़ाइल आकार और कनेक्शन गति से आदर्श डाउनलोड अवधि का अनुमान लगाएँ।"],
"number-base-converter":["संख्या आधार कनवर्टर","बाइनरी, ऑक्टल, दशमलव और हेक्साडेसिमल के बीच पूर्णांक बदलें।"],
"roman-numeral-converter":["रोमन अंक कनवर्टर","पूर्णांकों को मानक रोमन अंकों में बदलें या वैध रोमन अंक पढ़ें।"],
"paper-size-converter":["कागज़ आकार कनवर्टर","ISO A/B और सामान्य उत्तरी अमेरिकी कागज़ आकारों की तुलना करें।"]};
const fields={
birth:"जन्म तिथि",asOf:"इस तिथि पर आयु",start:"प्रारंभ तिथि",end:"समाप्ति तिथि",date:"तिथि",days:"दिन",weekend:"सप्ताहांत पैटर्न",holidays:"छुट्टियों की तिथियाँ",workweek:"कार्य-सप्ताह",year:"वर्ष",month:"महीना",weekStart:"सप्ताह की शुरुआत",interval:"दोहराव अंतराल",unit:"अंतराल की इकाई",includeEnd:"समाप्ति तिथि को पूरा दिन गिनें",startTime:"प्रारंभ समय",endTime:"समाप्ति समय",overnight:"समाप्ति अगले दिन है",start:"प्रारंभ",end:"समाप्ति",hours:"घंटे",minutes:"मिनट",seconds:"सेकंड",target:"लक्ष्य तिथि और समय",reference:"संदर्भ तिथि और समय",timestamp:"टाइमस्टैम्प",timestampUnit:"टाइमस्टैम्प इकाई",timezone:"समय क्षेत्र",sourceZone:"स्रोत समय क्षेत्र",destinationZone:"गंतव्य समय क्षेत्र",meetingDate:"बैठक की तिथि",meetingTime:"बैठक का समय",value:"मान",from:"से इकाई",to:"तक इकाई",direction:"रूपांतरण दिशा",size:"फ़ाइल आकार",sizeUnit:"फ़ाइल आकार इकाई",speed:"कनेक्शन गति",speedUnit:"कनेक्शन गति इकाई",fromBase:"स्रोत आधार",toBase:"गंतव्य आधार",mode:"रूपांतरण मोड",orientation:"पृष्ठ दिशा",subtractDays:"घटाने के दिन",timestampUnit:"टाइमस्टैम्प की इकाई",wholeNumber:"पूर्ण संख्या (केवल अंक)",paperSize:"कागज़ का आकार"
};
const options={"sat-sun":"शनिवार–रविवार","fri-sat":"शुक्रवार–शनिवार","fri-only":"केवल शुक्रवार","sun-only":"केवल रविवार","mon-fri":"सोमवार–शुक्रवार","sun-thu":"रविवार–गुरुवार","mon-sat":"सोमवार–शनिवार","sun-fri":"रविवार–शुक्रवार","monday":"सोमवार","sunday":"रविवार","yes":"हाँ","no":"नहीं","days":"दिन","weeks":"सप्ताह","months":"महीने","years":"वर्ष","forward":"आगे","reverse":"उलटा","portrait":"पोर्ट्रेट","landscape":"लैंडस्केप","encode":"रोमन अंक बनाएँ","decode":"दशमलव में बदलें","C":"सेल्सियस","F":"फ़ारेनहाइट","K":"केल्विन","seconds":"सेकंड","minutes":"मिनट","hours":"घंटे","days":"दिन","weeks":"सप्ताह","months":"महीने","years":"वर्ष","milliseconds":"मिलीसेकंड"};
const resultLabels={"CALENDAR AGE":"कैलेंडर आयु","DATE DIFFERENCE":"तिथि अंतर","RESULTING DATE":"परिणामी तिथि","WEEKDAY COUNT":"कार्यदिवस गणना","WORKING DAY COUNT":"कार्य दिवस गणना","ISO WEEK NUMBER":"ISO सप्ताह संख्या","DAY OF YEAR":"वर्ष का दिन","DAYS IN MONTH":"महीने में दिन","GREGORIAN YEAR CHECK":"ग्रेगोरियन वर्ष जाँच","MONTH CALENDAR":"मासिक कैलेंडर","RECURRING DATES":"आवर्ती तिथियाँ","TERM DURATION":"अवधि","ELAPSED DURATION":"बीती अवधि","CLOCK TIME DIFFERENCE":"घड़ी समय का अंतर","RESULTING CLOCK TIME":"परिणामी घड़ी समय","COUNTDOWN":"शेष समय","EVENT COUNTDOWN":"कार्यक्रम तक शेष समय","UNIX TIMESTAMP":"Unix टाइमस्टैम्प","DATE AND TIME":"दिनांक और समय","WORLD CLOCK":"विश्व घड़ी","TIME ZONE CONVERSION":"समय क्षेत्र रूपांतरण","UTC OFFSET":"UTC ऑफसेट","MEETING TIME":"बैठक का समय","CONVERTED VALUE":"रूपांतरित मान","IDEAL TRANSFER TIME":"आदर्श स्थानांतरण समय","CONVERTED INTEGER":"रूपांतरित पूर्णांक","ROMAN NUMERAL":"रोमन अंक","DECIMAL VALUE":"दशमलव मान","PAPER DIMENSIONS":"कागज़ के आयाम","Total elapsed days":"कुल बीते दिन","Reference date":"संदर्भ तिथि","Signed day difference":"चिह्न सहित दिनों का अंतर","Weeks":"सप्ताह","Direction":"दिशा","Starting date":"प्रारंभ तिथि","Day offset":"दिनों का अंतर","Weekday":"सप्ताह का दिन","Days subtracted":"घटाए गए दिन","Weekend pattern":"सप्ताहांत का पैटर्न","Holiday dates excluded":"छुट्टियों की तिथियाँ हटाई गईं","Date range":"तिथि सीमा","Workweek":"कार्य-सप्ताह","Holidays excluded":"हटाई गई छुट्टियाँ","ISO week-year":"ISO सप्ताह-वर्ष","Calendar date":"कैलेंडर तिथि","Days elapsed including date":"तिथि सहित बीते दिन","Days remaining":"शेष दिन","Leap year":"लीप वर्ष","Days in year":"वर्ष में दिन","Rule":"नियम","Days":"दिन","Week starts":"सप्ताह की शुरुआत","First date":"पहली तिथि","Last date":"अंतिम तिथि","Interval":"अंतराल","Preview":"पूर्वावलोकन","Approximate months":"लगभग महीने","Inclusive end date":"समावेशी अंतिम तिथि","Total minutes":"कुल मिनट","Total seconds":"कुल सेकंड","Start":"प्रारंभ","End":"समाप्ति","Total duration":"कुल अवधि","Time subtracted":"घटाया गया समय","Target":"लक्ष्य","Status":"स्थिति","Signed difference":"चिह्न सहित अंतर","Event date":"कार्यक्रम की तिथि","Unit":"इकाई","ISO value":"ISO मान","UTC milliseconds":"UTC मिलीसेकंड","UTC string":"UTC स्ट्रिंग","Local display":"स्थानीय समय प्रदर्शन","Time zone":"समय क्षेत्र","UTC offset":"UTC ऑफसेट","Offset minutes":"ऑफसेट मिनट","Destination zone":"गंतव्य समय क्षेत्र","UTC instant":"UTC क्षण","Zone":"समय क्षेत्र","Local wall time":"स्थानीय घड़ी समय","Input":"इनपुट","Output unit":"आउटपुट इकाई","Original value":"मूल मान","Converted value":"रूपांतरित मान","Source base":"स्रोत आधार","Destination base":"गंतव्य आधार","File size":"फ़ाइल आकार","Connection speed":"कनेक्शन गति","Duration":"अवधि","Mode":"मोड","Paper size":"कागज़ का आकार","Orientation":"पृष्ठ दिशा","Width":"चौड़ाई","Height":"ऊँचाई","Area":"क्षेत्रफल"};
const errorTranslations={
"Enter a valid date.":"कृपया मान्य तिथि दर्ज करें।",
"That calendar date does not exist.":"यह कैलेंडर तिथि मौजूद नहीं है।",
"Date is outside the supported calendar range (years 0001–9999).":"तिथि समर्थित कैलेंडर सीमा (वर्ष 0001–9999) से बाहर है।",
"Day offset must be a whole number within ±1,000,000.":"दिनों का अंतर ±1,000,000 की सीमा में पूर्णांक होना चाहिए।",
"Enter a valid year and month.":"कृपया मान्य वर्ष और महीना दर्ज करें।",
"Date range cannot exceed 1,000,000 days.":"तिथि सीमा 1,000,000 दिनों से अधिक नहीं हो सकती।",
"End date must be on or after start date.":"समाप्ति तिथि प्रारंभ तिथि के बराबर या उसके बाद होनी चाहिए।",
"Interval must be 1–1000.":"अंतराल 1–1000 के बीच होना चाहिए।",
"Choose days, weeks, months or years.":"दिन, सप्ताह, महीने या वर्ष चुनें।",
"Enter time as HH:MM or HH:MM:SS.":"समय HH:MM या HH:MM:SS प्रारूप में दर्ज करें।",
"Duration must be finite.":"अवधि एक सीमित संख्यात्मक मान होनी चाहिए।",
"Choose a valid IANA time zone.":"कृपया मान्य IANA समय क्षेत्र चुनें।",
"Enter a valid date and time.":"कृपया मान्य तिथि और समय दर्ज करें।",
"Timestamp is outside the supported date range.":"टाइमस्टैम्प समर्थित तिथि सीमा से बाहर है।",
"Invalid timestamp.":"टाइमस्टैम्प मान्य नहीं है।",
"Reference date cannot be before birth date.":"संदर्भ तिथि जन्म तिथि से पहले नहीं हो सकती।",
"Enter a finite numeric value.":"कृपया सीमित संख्यात्मक मान दर्ज करें।",
"Choose Celsius, Fahrenheit or Kelvin.":"सेल्सियस, फ़ारेनहाइट या केल्विन चुनें।",
"Kelvin cannot be below absolute zero.":"केल्विन का मान परम शून्य से कम नहीं हो सकता।",
"Temperature is below absolute zero.":"तापमान परम शून्य से कम है।",
"Choose a supported fuel-economy unit.":"समर्थित ईंधन दक्षता इकाई चुनें।",
"Fuel economy must be greater than zero.":"ईंधन दक्षता शून्य से अधिक होनी चाहिए।",
"Choose supported units for this conversion.":"इस रूपांतरण के लिए समर्थित इकाइयाँ चुनें।",
"The converted result is outside the supported numeric range.":"रूपांतरित परिणाम समर्थित संख्यात्मक सीमा से बाहर है।",
"Enter a number containing 1–128 digits.":"1–128 अंकों वाली संख्या दर्ज करें।",
"Choose a supported base: 2, 8, 10 or 16.":"समर्थित आधार चुनें: 2, 8, 10 या 16।",
"Roman numerals support whole numbers from 1 to 3,999.":"रोमन अंक 1 से 3,999 तक की पूर्ण संख्याओं का समर्थन करते हैं।",
"Enter a Roman numeral using I, V, X, L, C, D or M.":"I, V, X, L, C या M का उपयोग करके रोमन अंक दर्ज करें।",
"Enter a canonical Roman numeral from I to MMMCMXCIX.":"I से MMMCMXCIX के बीच मानक रोमन अंक दर्ज करें।",
"Choose portrait or landscape orientation.":"पोर्ट्रेट या लैंडस्केप पृष्ठ दिशा चुनें।",
"Choose a supported ISO A/B or US paper size.":"समर्थित ISO A/B या US कागज़ आकार चुनें।"
};
const commonFaq=[["इसकी गणना कैसे होती है?","दिए गए इनपुट और मानक गणना नियमों के आधार पर परिणाम निकाला जाता है।"],["क्या परिणाम सर्वर पर भेजे जाते हैं?","नहीं। गणना इसी ब्राउज़र में स्थानीय रूप से होती है।"],["क्या मैं अलग मानों से गणना कर सकता हूँ?","हाँ। इनपुट बदलकर फिर से गणना करें।"],["क्या परिणाम अनुमानित है?","परिणाम चुनी गई इकाइयों और इनपुट की शुद्धता पर निर्भर करता है।"]];
const apply=registry=>{if(!Array.isArray(registry))return;for(const t of registry){const item=names[t.id];if(!item)continue;if(!t.__hiBase)Object.defineProperty(t,"__hiBase",{value:{n:t.n,desc:t.desc,seo:t.seo,formula:t.formula,steps:t.steps},configurable:false});const hi=root.FinPulseGlobalContext?.get().locale==="hi";t.n=hi?item[0]:t.__hiBase.n;t.desc=hi?item[1]:t.__hiBase.desc;if(hi){t.seo={...t.seo,intro:item[1],faqs:commonFaq};t.f?.forEach(f=>{if(!Array.isArray(f))return;if(!f.__hiLabel)Object.defineProperty(f,"__hiLabel",{value:f[1]});f[1]=fields[f[0]]||resultLabels[f.__hiLabel]||f.__hiLabel; if(Array.isArray(f[4]))f[4]=f[4].map(x=>options[x]||x)});const original=t.__hiRun||t.run;if(!t.__hiRun)Object.defineProperty(t,"__hiRun",{value:original});t.run=v=>{let r;try{r=original(v)}catch(e){const message=String(e?.message||e);throw new Error(errorTranslations[message]||"इनपुट की जाँच करें: "+message)}if(r?.label)r.label=resultLabels[r.label]||r.label;if(r?.metrics)r.metrics=r.metrics.map(m=>[resultLabels[m[0]]||fields[m[0]]||m[0],m[1]]);if(r?.breakdown)r.breakdown=r.breakdown.map(m=>({...m,item:resultLabels[m.item]||fields[m.item]||m.item}));if(r?.note)r.note="यह गणना आपके ब्राउज़र में स्थानीय रूप से की जाती है। "+r.note;return r}}else{t.seo=t.__hiBase.seo;t.formula=t.__hiBase.formula;t.steps=t.__hiBase.steps;t.f?.forEach(f=>{if(!Array.isArray(f))return;f[1]=f.__hiLabel||f[1];if(Array.isArray(f[4]))f[4]=f[4].map(x=>Object.keys(options).find(k=>options[k]===x)||x)});if(t.__hiRun)t.run=t.__hiRun}}};
const applyAll=()=>{apply(root.FinPulseDateTimeTools?.registry);apply(root.FinPulseUnitTools?.registry)};
applyAll();root.addEventListener?.("finpulse:global-context-change",applyAll);
root.FinPulseHindiDateTimeUnit={toolCount:Object.keys(names).length,ids:Object.keys(names)};
})();