export const TRANSLATIONS = {
  en: {
    brand: 'ScamShield',
    navCheck: 'Check',
    navReports: 'Reports',
    navHelp: 'Help',
    heroBadge: 'Built for India — SMS, WhatsApp, Jobs, UPI & Links',
    heroTitle: 'Check before you click, pay, or share.',
    heroSubtitle:
      'Paste any suspicious message, job offer, UPI request, or link. ScamShield spots red flags using clear rules — without ever opening the link.',
    inputLabel: 'Paste message or link',
    inputPlaceholder:
      'Example: URGENT: Your account will be blocked today. Share OTP or click https://bit.ly/...',
    charsSuffix: '/ 5000 characters',
    clear: 'Clear',
    checkNow: 'Check Now',
    checking: 'Checking...',
    emptyError: 'Please paste a message, job offer, UPI request, or link first.',
    privacyNoSave: 'Messages are not saved',
    privacyNoOpen: 'Links are never opened',
    tryExample: 'Try an example',
    checkAnother: 'Check another message',
    noResultTitle: 'No result to show yet',
    noResultBody: 'Paste a message or link on the home page to check it for scam red flags.',
    backToCheck: 'Back to Check',
    scoreTitle: 'Rule-based risk score',
    scaleLow: '0 — No red flags',
    scaleMid: '25 — Medium',
    scaleHigh: '60 — High',
    levels: {
      HIGH: 'High',
      MEDIUM: 'Medium',
      NO_RED_FLAGS: 'No red flags found',
    },
    highlightsTitle: 'Submitted text with highlights',
    redFlagsTitle: 'Red flags found',
    noRedFlagsDetail:
      "None of ScamShield's common rules triggered. Always stay alert and verify directly before sharing personal details or sending money.",
    nextStepsTitle: 'What to do next',
    aiTitle: 'Simple explanation',
    aiBadge: 'Score comes from rules, not AI',
    aiUnavailable:
      'AI explanation is currently unavailable, so only the rule-based check is shown above. The app works normally without AI.',
    safetyNoGuarantee:
      'No message can be guaranteed safe. Stay cautious and never share OTPs, PINs, or passwords.',
    safetyRulesNote:
      "This score is calculated strictly by ScamShield's rules engine. ScamShield never visits submitted links.",
    footerNote:
      'ScamShield never opens submitted links and never calls any message "100% safe". Cyber fraud helpline in India:',
    reportBtn: 'Report anonymously to community',
    rules: {
      'rule.info.otp':
        'Asks for or refers to a secret OTP, PIN, CVV, or password. Banks and UPI apps never ask you to share these.',
      'rule.info.bankKyc': 'Requests sensitive bank, Aadhaar, PAN, or KYC details.',
      'rule.fee.upfront':
        'Asks for an upfront fee, deposit, or payment before giving a job, prize, loan, or refund.',
      'rule.fee.upiCollect':
        'You never need to enter a UPI PIN or scan a QR code to receive money or a refund.',
      'rule.urgency.blocked':
        'Uses fear of sudden account, SIM, or electricity disconnection to rush you into acting.',
      'rule.urgency.pressure':
        "Creates urgency, time pressure, or legal fear so you don't pause to verify.",
      'rule.easy.prize': 'Promises unexpected prizes, lottery wins, or guaranteed easy money.',
      'rule.easy.job':
        'Offers a job with no interview or unrealistic daily earnings for simple tasks.',
      'rule.link.shortener':
        'This is a shortened link, which hides the real destination website.',
      'rule.link.ip': 'This link uses a raw IP address instead of a real website name.',
      'rule.link.punycode':
        'This link uses encoded characters (punycode) that can mimic a trusted site.',
      'rule.link.atTrick': "This link contains '@' to disguise the real website address.",
      'rule.link.lookalike':
        'This link looks similar to a known bank, UPI, or government name but is not the official domain.',
      'rule.link.tld': 'This link uses an unusual domain ending often seen in scam messages.',
    },
  },
  hi: {
    brand: 'ScamShield',
    navCheck: 'जांचें',
    navReports: 'रिपोर्ट्स',
    navHelp: 'मदद',
    heroBadge: 'भारत के लिए — SMS, WhatsApp, नौकरी, UPI और लिंक',
    heroTitle: 'क्लिक करने, पैसे भेजने या शेयर करने से पहले जांचें।',
    heroSubtitle:
      'कोई भी संदिग्ध संदेश, नौकरी का ऑफर, UPI रिक्वेस्ट या लिंक यहाँ पेस्ट करें। ScamShield बिना लिंक खोले नियमों से खतरे पहचानता है।',
    inputLabel: 'संदेश या लिंक पेस्ट करें',
    inputPlaceholder:
      'उदाहरण: URGENT: आपका खाता आज बंद हो जाएगा। OTP शेयर करें या https://bit.ly/... पर क्लिक करें',
    charsSuffix: '/ 5000 अक्षर',
    clear: 'साफ करें',
    checkNow: 'अभी जांचें',
    checking: 'जांच हो रही है...',
    emptyError: 'कृपया पहले कोई संदेश, नौकरी का ऑफर, UPI रिक्वेस्ट या लिंक पेस्ट करें।',
    privacyNoSave: 'संदेश सेव नहीं किए जाते',
    privacyNoOpen: 'लिंक कभी खोले नहीं जाते',
    tryExample: 'उदाहरण आज़माएं',
    checkAnother: 'दूसरा संदेश जांचें',
    noResultTitle: 'अभी कोई परिणाम नहीं है',
    noResultBody: 'धोखाधड़ी के संकेत जांचने के लिए होम पेज पर संदेश या लिंक पेस्ट करें।',
    backToCheck: 'जांच पेज पर वापस जाएं',
    scoreTitle: 'नियम-आधारित जोखिम स्कोर',
    scaleLow: '0 — कोई संकेत नहीं',
    scaleMid: '25 — मध्यम',
    scaleHigh: '60 — उच्च',
    levels: {
      HIGH: 'उच्च जोखिम (High)',
      MEDIUM: 'मध्यम जोखिम (Medium)',
      NO_RED_FLAGS: 'कोई खतरे का संकेत नहीं मिला',
    },
    highlightsTitle: 'हाइलाइट किया गया संदेश',
    redFlagsTitle: 'मिले हुए खतरे के संकेत',
    noRedFlagsDetail:
      'ScamShield के किसी सामान्य नियम में खतरे का संकेत नहीं मिला। फिर भी सावधान रहें और निजी जानकारी या पैसे भेजने से पहले सीधे सत्यापित करें।',
    nextStepsTitle: 'अब क्या करें',
    aiTitle: 'सरल व्याख्या',
    aiBadge: 'स्कोर नियमों से आता है, AI से नहीं',
    aiUnavailable:
      'AI व्याख्या अभी उपलब्ध नहीं है, इसलिए केवल नियम-आधारित जांच दिखाई जा रही है। ऐप AI के बिना भी पूरी तरह काम करता है।',
    safetyNoGuarantee:
      'किसी भी संदेश को पूरी तरह सुरक्षित होने की गारंटी नहीं दी जा सकती। सावधान रहें और OTP, PIN या पासवर्ड कभी शेयर न करें।',
    safetyRulesNote:
      'यह स्कोर पूरी तरह ScamShield के नियमों से निकाला गया है। ScamShield किसी भी लिंक को नहीं खोलता।',
    footerNote:
      'ScamShield कभी भी सबमिट किए गए लिंक नहीं खोलता और किसी संदेश को "100% सुरक्षित" नहीं कहता। भारत की साइबर फ्रॉड हेल्पलाइन:',
    reportBtn: 'गुमनाम रूप से रिपोर्ट करें',
    rules: {
      'rule.info.otp':
        'यह OTP, PIN, CVV या पासवर्ड मांगता है। बैंक या UPI ऐप कभी भी ये चीजें शेयर करने के लिए नहीं कहते।',
      'rule.info.bankKyc': 'बैंक खाता, आधार, PAN या KYC जैसी संवेदनशील जानकारी मांगी जा रही है।',
      'rule.fee.upfront':
        'नौकरी, इनाम, लोन या रिफंड से पहले रजिस्ट्रेशन फीस या एडवांस पैसे मांगे जा रहे हैं।',
      'rule.fee.upiCollect':
        'पैसे या रिफंड पाने के लिए कभी भी UPI PIN डालने या QR कोड स्कैन करने की जरूरत नहीं होती।',
      'rule.urgency.blocked':
        'खाता, SIM या बिजली बंद होने का डर दिखाकर जल्दी फैसला लेने का दबाव बनाया जा रहा है।',
      'rule.urgency.pressure':
        'जल्दबाज़ी या कानूनी डर पैदा किया जा रहा है ताकि आप जांच न कर सकें।',
      'rule.easy.prize': 'अप्रत्याशित इनाम, लॉटरी या गारंटीड आसान कमाई का वादा किया जा रहा है।',
      'rule.easy.job': 'बिना इंटरव्यू नौकरी या छोटे काम के लिए बहुत ज़्यादा रोज़ाना कमाई का लालच दिया जा रहा है।',
      'rule.link.shortener': 'यह एक छोटा (shortened) लिंक है जो असली वेबसाइट को छिपाता है।',
      'rule.link.ip': 'यह लिंक असली वेबसाइट नाम की जगह सीधे IP एड्रेस का उपयोग करता है।',
      'rule.link.punycode': 'यह लिंक नकली दिखने वाले एन्कोडेड अक्षरों (punycode) का उपयोग करता है।',
      'rule.link.atTrick': "इस लिंक में असली पता छिपाने के लिए '@' का उपयोग किया गया है।",
      'rule.link.lookalike':
        'यह लिंक किसी असली बैंक, UPI या सरकारी वेबसाइट जैसा दिखता है, लेकिन असली डोमेन नहीं है।',
      'rule.link.tld': 'इस लिंक का डोमेन अंत असामान्य है, जो अक्सर ठगी के संदेशों में दिखता है।',
    },
  },
  mr: {
    brand: 'ScamShield',
    navCheck: 'तपासा',
    navReports: 'रिपोर्ट्स',
    navHelp: 'मदत',
    heroBadge: 'भारतासाठी — SMS, WhatsApp, नोकरी, UPI आणि लिंक',
    heroTitle: 'क्लिक, पेमेंट किंवा शेअर करण्यापूर्वी तपासा.',
    heroSubtitle:
      'कोणताही संशयास्पद संदेश, नोकरीची ऑफर, UPI विनंती किंवा लिंक येथे पेस्ट करा. ScamShield लिंक न उघडता नियमांच्या आधारे धोका ओळखतो.',
    inputLabel: 'संदेश किंवा लिंक पेस्ट करा',
    inputPlaceholder:
      'उदाहरण: URGENT: तुमचे खाते आज बंद होईल. OTP शेअर करा किंवा https://bit.ly/... वर क्लिक करा',
    charsSuffix: '/ 5000 अक्षरे',
    clear: 'साफ करा',
    checkNow: 'आता तपासा',
    checking: 'तपासत आहे...',
    emptyError: 'कृपया आधी संदेश, नोकरीची ऑफर, UPI विनंती किंवा लिंक पेस्ट करा.',
    privacyNoSave: 'संदेश सेव्ह केले जात नाहीत',
    privacyNoOpen: 'लिंक कधीही उघडल्या जात नाहीत',
    tryExample: 'उदाहरण वापरून पहा',
    checkAnother: 'दुसरा संदेश तपासा',
    noResultTitle: 'अद्याप कोणताही निकाल नाही',
    noResultBody: 'फसवणुकीचे संकेत तपासण्यासाठी होम पेजवर संदेश किंवा लिंक पेस्ट करा.',
    backToCheck: 'तपासणी पेजवर परत जा',
    scoreTitle: 'नियम-आधारित धोका स्कोर',
    scaleLow: '0 — संकेत नाहीत',
    scaleMid: '25 — मध्यम',
    scaleHigh: '60 — उच्च',
    levels: {
      HIGH: 'उच्च धोका (High)',
      MEDIUM: 'मध्यम धोका (Medium)',
      NO_RED_FLAGS: 'धोक्याचे संकेत आढळले नाहीत',
    },
    highlightsTitle: 'हायलाइट केलेला संदेश',
    redFlagsTitle: 'आढळलेले धोक्याचे संकेत',
    noRedFlagsDetail:
      'ScamShield च्या सामान्य नियमांमध्ये धोक्याचे संकेत आढळले नाहीत. तरीही सावध रहा आणि वैयक्तिक माहिती किंवा पैसे पाठवण्यापूर्वी खात्री करा.',
    nextStepsTitle: 'पुढे काय करावे',
    aiTitle: 'सोपे स्पष्टीकरण',
    aiBadge: 'स्कोर नियमांवरून येतो, AI वरून नाही',
    aiUnavailable:
      'AI स्पष्टीकरण सध्या उपलब्ध नाही, त्यामुळे फक्त नियम-आधारित निकाल वर दाखवला आहे. अॅप AI शिवायही पूर्णपणे चालते.',
    safetyNoGuarantee:
      'कोणताही संदेश पूर्णपणे सुरक्षित असल्याची हमी देता येत नाही. सावध रहा आणि OTP, PIN किंवा पासवर्ड कधीही शेअर करू नका.',
    safetyRulesNote:
      'हा स्कोर फक्त ScamShield च्या नियमांवरून मोजला आहे. ScamShield कोणतीही लिंक उघडत नाही.',
    footerNote:
      'ScamShield कधीही सबमिट केलेल्या लिंक उघडत नाही आणि कोणत्याही संदेशाला "100% सुरक्षित" म्हणत नाही. भारताची सायबर फसवणूक हेल्पलाइन:',
    reportBtn: 'अनामिकपणे रिपोर्ट करा',
    rules: {
      'rule.info.otp':
        'OTP, PIN, CVV किंवा पासवर्ड विचारला जात आहे. बँका किंवा UPI अॅप्स कधीही हे शेअर करण्यास सांगत नाहीत.',
      'rule.info.bankKyc': 'बँक खाते, आधार, PAN किंवा KYC सारखी संवेदनशील माहिती मागितली जात आहे.',
      'rule.fee.upfront':
        'नोकरी, बक्षीस, कर्ज किंवा रिफंडपूर्वी नोंदणी शुल्क किंवा आगाऊ पैसे मागितले जात आहेत.',
      'rule.fee.upiCollect':
        'पैसे किंवा रिफंड मिळवण्यासाठी कधीही UPI PIN टाकण्याची किंवा QR कोड स्कॅन करण्याची गरज नसते.',
      'rule.urgency.blocked':
        'खाते, SIM किंवा वीज बंद होण्याची भीती दाखवून घाई करण्यास सांगितले जात आहे.',
      'rule.urgency.pressure':
        'पडताळणी करण्याची संधी मिळू नये म्हणून तातडी किंवा कायदेशीर भीती निर्माण केली जात आहे.',
      'rule.easy.prize': 'अनपेक्षित बक्षीस, लॉटरी किंवा हमखास सोप्या कमाईचे आमिष दाखवले जात आहे.',
      'rule.easy.job': 'मुलाखतीशिवाय नोकरी किंवा छोट्या कामासाठी अवास्तव दैनंदिन कमाईचे वचन दिले जात आहे.',
      'rule.link.shortener': 'ही लहान (shortened) लिंक असून ती खरी वेबसाइट लपवते.',
      'rule.link.ip': 'ही लिंक खऱ्या वेबसाइट नावाऐवजी थेट IP पत्ता वापरते.',
      'rule.link.punycode': 'ही लिंक विश्वासार्ह साइटसारखी दिसण्यासाठी punycode अक्षरे वापरते.',
      'rule.link.atTrick': "खरी वेबसाइट लपवण्यासाठी या लिंकमध्ये '@' वापरले आहे.",
      'rule.link.lookalike':
        'ही लिंक प्रसिद्ध बँक, UPI किंवा सरकारी साइटसारखी दिसते पण अधिकृत डोमेन नाही.',
      'rule.link.tld': 'या लिंकचे डोमेन एक्स्टेंशन असामान्य असून ते अनेकदा फसवणुकीत वापरले जाते.',
    },
  },
};

export const LANGUAGES = [
  { code: 'en', label: 'EN' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'mr', label: 'मराठी' },
];
