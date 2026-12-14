/* Hindi localization for all 45 Math & Statistics tools.
 * Calculation engines, formulas, limits, and numeric values remain untouched.
 * This first integration layer localizes tool names and directory/search descriptions.
 */
(function (root) {
  "use strict";
  const translations = {
    "basic-arithmetic": ["मूल अंकगणित कैलकुलेटर", "दो संख्याओं को जोड़ें, घटाएँ, गुणा करें या भाग दें।"],
    "fraction": ["भिन्न कैलकुलेटर", "भिन्न को सरलतम रूप में बदलें और उसका दशमलव मान देखें।"],
    "mixed-number": ["मिश्रित भिन्न कैलकुलेटर", "मिश्रित संख्या को अपूर्ण भिन्न और दशमलव में बदलें।"],
    "decimal-fraction": ["दशमलव से भिन्न कनवर्टर", "किसी दशमलव संख्या के लिए निकटतम सरल भिन्न ज्ञात करें।"],
    "ratio": ["अनुपात कैलकुलेटर", "दो पदों वाले अनुपात को न्यूनतम पूर्णांक रूप में सरल करें।"],
    "proportion": ["समानुपात कैलकुलेटर", "a:b = c:x समानुपात में अज्ञात मान ज्ञात करें।"],
    "average": ["औसत कैलकुलेटर", "दर्ज की गई तीन संख्याओं का अंकगणितीय माध्य निकालें।"],
    "percentage-change": ["प्रतिशत परिवर्तन कैलकुलेटर", "दो मानों के बीच प्रतिशत वृद्धि या कमी ज्ञात करें।"],
    "percent-error": ["प्रतिशत त्रुटि कैलकुलेटर", "प्रेक्षित मान की तुलना अपेक्षित संदर्भ मान से करें।"],
    "rounding": ["पूर्णांकन कैलकुलेटर", "संख्या को चुने गए दशमलव स्थानों और दिशा के अनुसार पूर्णांकित करें।"],
    "significant-figures": ["सार्थक अंक कैलकुलेटर", "किसी मान को चुनी गई सार्थक अंकों की संख्या तक पूर्णांकित करें।"],
    "scientific-notation": ["वैज्ञानिक संकेतन कनवर्टर", "किसी संख्या को मानकीकृत वैज्ञानिक संकेतन में व्यक्त करें।"],
    "exponent": ["घात कैलकुलेटर", "आधार संख्या को चुनी गई घात तक उठाएँ।"],
    "square-root": ["वर्गमूल कैलकुलेटर", "अऋणात्मक मान का प्रधान वर्गमूल निकालें।"],
    "cube-root": ["घनमूल कैलकुलेटर", "किसी मान का वास्तविक घनमूल निकालें।"],
    "nth-root": ["nवाँ मूल कैलकुलेटर", "चुने गए धनात्मक पूर्णांक सूचकांक के लिए वास्तविक मूल निकालें।"],
    "factorial": ["फैक्टोरियल कैलकुलेटर", "अऋणात्मक पूर्ण संख्या n का फैक्टोरियल निकालें।"],
    "gcd": ["महत्तम समापवर्तक (GCD) कैलकुलेटर", "दो पूर्णांकों का महत्तम समापवर्तक ज्ञात करें।"],
    "lcm": ["लघुत्तम समापवर्त्य (LCM) कैलकुलेटर", "दो पूर्णांकों का लघुत्तम समापवर्त्य ज्ञात करें।"],
    "prime-checker": ["अभाज्य संख्या जाँचक", "जाँचें कि कोई पूर्ण संख्या अभाज्य है या नहीं।"],
    "prime-factorization": ["अभाज्य गुणनखंड कैलकुलेटर", "किसी पूर्ण संख्या को उसके अभाज्य गुणनखंडों और घातों में विभाजित करें।"],
    "modulo": ["मॉड्यूलो / शेषफल कैलकुलेटर", "भाग देने के बाद प्राप्त अऋणात्मक शेषफल निकालें।"],
    "pythagorean": ["पाइथागोरस प्रमेय कैलकुलेटर", "दो लंबवत भुजाओं से कर्ण की लंबाई ज्ञात करें।"],
    "circle": ["वृत्त कैलकुलेटर", "त्रिज्या से वृत्त का व्यास, परिधि और क्षेत्रफल निकालें।"],
    "triangle-area": ["त्रिभुज क्षेत्रफल कैलकुलेटर", "आधार और लंबवत ऊँचाई से त्रिभुज का क्षेत्रफल निकालें।"],
    "linear-equation": ["रैखिक समीकरण हलकर्ता", "ax + b = 0 समीकरण हल करें।"],
    "quadratic-equation": ["द्विघात समीकरण हलकर्ता", "ax² + bx + c = 0 के वास्तविक या सम्मिश्र मूल ज्ञात करें।"],
    "simultaneous-equations": ["युगपत समीकरण हलकर्ता", "दो अज्ञात वाले दो रैखिक समीकरण हल करें।"],
    "polynomial-calculator": ["बहुपद कैलकुलेटर", "घन या उससे निम्न घात वाले बहुपद और उसके अवकलज का मान निकालें।"],
    "logarithm": ["लघुगणक कैलकुलेटर", "धनात्मक मान और मान्य आधार के लिए लघुगणक निकालें।"],
    "matrix-operations": ["मैट्रिक्स संक्रिया कैलकुलेटर", "दो 2×2 मैट्रिक्स को जोड़ें, घटाएँ या गुणा करें।"],
    "matrix-determinant": ["मैट्रिक्स सारणिक कैलकुलेटर", "2×2 मैट्रिक्स का सारणिक निकालें।"],
    "matrix-inverse": ["मैट्रिक्स प्रतिलोम कैलकुलेटर", "अविलक्षण 2×2 मैट्रिक्स का प्रतिलोम ज्ञात करें।"],
    "complex-number": ["सम्मिश्र संख्या कैलकुलेटर", "दो सम्मिश्र संख्याओं को जोड़ें, घटाएँ, गुणा करें या भाग दें।"],
    "sequence-calculator": ["समांतर एवं गुणोत्तर श्रेणी कैलकुलेटर", "समांतर या गुणोत्तर अनुक्रम का nवाँ पद ज्ञात करें।"],
    "series-sum": ["श्रेणी योग कैलकुलेटर", "समांतर या गुणोत्तर श्रेणी के प्रथम n पदों का योग निकालें।"],
    "permutation": ["क्रमचय कैलकुलेटर", "n वस्तुओं में से r वस्तुओं के क्रमबद्ध विन्यासों की संख्या निकालें।"],
    "combination": ["संचय कैलकुलेटर", "n वस्तुओं में से r वस्तुओं के अक्रमबद्ध चयन की संख्या निकालें।"],
    "probability": ["प्रायिकता कैलकुलेटर", "स्वतंत्र घटनाओं के लिए AND, OR या neither की प्रायिकता निकालें।"],
    "mean-median-mode": ["माध्य, माध्यिका और बहुलक कैलकुलेटर", "दर्ज की गई पाँच संख्याओं का माध्य, माध्यिका और बहुलक ज्ञात करें।"],
    "variance-standard-deviation": ["प्रसरण और मानक विचलन कैलकुलेटर", "समष्टि या नमूने का प्रसरण और मानक विचलन निकालें।"],
    "z-score": ["Z-स्कोर कैलकुलेटर", "माध्य से किसी मान की दूरी मानक विचलन की संख्या में निकालें।"],
    "correlation": ["सहसंबंध कैलकुलेटर", "पाँच युग्मित प्रेक्षणों से Pearson सहसंबंध का अनुमान लगाएँ।"],
    "linear-regression": ["रैखिक प्रतिगमन कैलकुलेटर", "पाँच युग्मित प्रेक्षणों पर न्यूनतम वर्ग रेखा फिट करें।"],
    "confidence-interval": ["विश्वास अंतराल कैलकुलेटर", "नमूना माध्य के लिए z-आधारित विश्वास अंतराल का अनुमान लगाएँ।"]
  };
  const fieldLabels = {
    "basic-arithmetic": {a:"पहली संख्या",op:"संक्रिया",b:"दूसरी संख्या"},
    "fraction": {numerator:"अंश",denominator:"हर"},
    "mixed-number": {whole:"पूर्ण संख्या",numerator:"भिन्न का अंश",denominator:"हर"},
    "decimal-fraction": {value:"दशमलव मान",maxDen:"अधिकतम हर"},
    "ratio": {a:"पहला पद",b:"दूसरा पद"},
    "proportion": {a:"A",b:"B",c:"C"},
    "average": {a:"मान 1",b:"मान 2",c:"मान 3"},
    "percentage-change": {old:"मूल मान",new:"नया मान"},
    "percent-error": {actual:"प्रेक्षित मान",expected:"अपेक्षित मान"},
    "rounding": {value:"संख्या",places:"दशमलव स्थान",mode:"पूर्णांकन विधि"},
    "significant-figures": {value:"संख्या",figures:"सार्थक अंकों की संख्या"},
    "scientific-notation": {value:"संख्या",figures:"सार्थक अंकों की संख्या"},
    "exponent": {base:"आधार",exponent:"घात"},
    "square-root": {value:"संख्या"},
    "cube-root": {value:"संख्या"},
    "nth-root": {value:"संख्या",index:"मूल का सूचकांक"},
    "factorial": {n:"पूर्ण संख्या (n)"},
    "gcd": {a:"पहला पूर्णांक",b:"दूसरा पूर्णांक"},
    "lcm": {a:"पहला पूर्णांक",b:"दूसरा पूर्णांक"},
    "prime-checker": {n:"पूर्ण संख्या"},
    "prime-factorization": {n:"गुणनखंड करने की पूर्ण संख्या"},
    "modulo": {a:"भाज्य",b:"भाजक"},
    "pythagorean": {a:"भुजा A",b:"भुजा B"},
    "circle": {radius:"त्रिज्या"},
    "triangle-area": {base:"आधार",height:"लंबवत ऊँचाई"},
    "linear-equation": {a:"गुणांक A",b:"स्थिरांक B"},
    "quadratic-equation": {a:"गुणांक A",b:"गुणांक B",c:"गुणांक C"},
    "simultaneous-equations": {a:"समीकरण 1 — X गुणांक",b:"समीकरण 1 — Y गुणांक",c:"समीकरण 1 — परिणाम",d:"समीकरण 2 — X गुणांक",e:"समीकरण 2 — Y गुणांक",g:"समीकरण 2 — परिणाम"},
    "polynomial-calculator": {a:"x³ का गुणांक",b:"x² का गुणांक",c:"x का गुणांक",d:"स्थिरांक",x:"x पर मान निकालें"},
    "logarithm": {value:"धनात्मक मान",base:"लघुगणक का आधार"},
    "matrix-operations": {a:"A11",b:"A12",c:"A21",d:"A22",e:"B11",g:"B12",h:"B21",j:"B22"},
    "matrix-determinant": {a:"A11",b:"A12",c:"A21",d:"A22"},
    "matrix-inverse": {a:"A11",b:"A12",c:"A21",d:"A22"},
    "complex-number": {a:"पहला वास्तविक भाग",b:"पहला काल्पनिक भाग",c:"दूसरा वास्तविक भाग",d:"दूसरा काल्पनिक भाग"},
    "sequence-calculator": {a:"पहला पद",r:"समान अंतर / अनुपात",n:"पद संख्या"},
    "series-sum": {a:"पहला पद",r:"समान अंतर / अनुपात",n:"पदों की संख्या"},
    "permutation": {n:"कुल वस्तुएँ (n)",r:"चुनी गई वस्तुएँ (r)"},
    "combination": {n:"कुल वस्तुएँ (n)",r:"चुनी गई वस्तुएँ (r)"},
    "probability": {a:"A की प्रायिकता (0–1)",b:"B की प्रायिकता (0–1)"},
    "variance-standard-deviation": {kind:"डेटा का प्रकार",x1:"X1",x2:"X2",x3:"X3",x4:"X4",x5:"X5"},
    "z-score": {x:"प्रेक्षित मान",mean:"माध्य",sd:"मानक विचलन"},
    "correlation": {x1:"X1",x2:"X2",x3:"X3",x4:"X4",x5:"X5",y1:"Y1",y2:"Y2",y3:"Y3",y4:"Y4",y5:"Y5"},
    "linear-regression": {x1:"X1",x2:"X2",x3:"X3",x4:"X4",x5:"X5",y1:"Y1",y2:"Y2",y3:"Y3",y4:"Y4",y5:"Y5"},
    "confidence-interval": {mean:"नमूना माध्य",sd:"नमूना मानक विचलन",n:"नमूना आकार",level:"विश्वास स्तर (%)"}
  };
  const apply = registry => {
    if (!Array.isArray(registry)) return;
    registry.forEach(tool => {
      const item = translations[tool.id];
      if (!item) return;
      if (!tool.__finpulseEnglishCopy) {
        Object.defineProperty(tool, "__finpulseEnglishCopy", {
          value: { n: tool.n, desc: tool.desc }, configurable: false
        });
      }
      const locale = root.FinPulseGlobalContext?.get().locale || "en";
      tool.n = locale === "hi" ? item[0] : tool.__finpulseEnglishCopy.n;
      tool.desc = locale === "hi" ? item[1] : tool.__finpulseEnglishCopy.desc;
      const labels = fieldLabels[tool.id] || {};
      (tool.f || []).forEach(field => {
        if (!Array.isArray(field) || typeof field[0] !== "string") return;
        if (!Object.prototype.hasOwnProperty.call(field, "__finpulseEnglishLabel")) {
          Object.defineProperty(field, "__finpulseEnglishLabel", { value: field[1], configurable: false });
        }
        if (labels[field[0]]) field[1] = locale === "hi" ? labels[field[0]] : field.__finpulseEnglishLabel;
      });
    });
  };
  const applyAll = () => {
    apply(root.FinPulseMathTools && root.FinPulseMathTools.registry);
    apply(root.FinPulseAdvancedMathTools && root.FinPulseAdvancedMathTools.registry);
  };
  applyAll();
  if (typeof root.addEventListener === "function") {
    root.addEventListener("finpulse:global-context-change", applyAll);
  }
  root.FinPulseHindiMathStatistics = Object.freeze({ toolCount: Object.keys(translations).length, translations });
})(window);
