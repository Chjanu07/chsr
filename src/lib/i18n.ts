import type { CourtFilter, StateName } from "@/types/lawyer";

export type Lang = "en" | "hi" | "mr" | "bn";

export const LANG_LIST: {
  code: Lang;
  native: string;
  english: string;
  short: string;
}[] = [
  { code: "en", native: "English", english: "English (Default)", short: "EN" },
  { code: "hi", native: "हिंदी", english: "Hindi", short: "हिं" },
  { code: "mr", native: "मराठी", english: "Marathi", short: "मरा" },
  { code: "bn", native: "বাংলা", english: "Bengali", short: "বাং" },
];

export const STATE_TO_LANG: Record<StateName, Lang> = {
  "Uttar Pradesh": "hi",
  Maharashtra: "mr",
  "West Bengal": "bn",
};

export interface RegionalPrompt {
  lang: Lang;
  stateLabel: string;
  question: string;
  subEn: string;
  switchBtn: string;
  keepEnBtn: string;
  escapeHint: string;
}

export const REGIONAL_PROMPTS: Record<StateName, RegionalPrompt> = {
  "Uttar Pradesh": {
    lang: "hi",
    stateLabel: "उत्तर प्रदेश • Uttar Pradesh",
    question: "क्या आप इस वेबसाइट को हिंदी में देखना चाहते हैं?",
    subEn: "You appear to be in Uttar Pradesh. Switch to Hindi or keep English?",
    switchBtn: "हाँ, हिंदी में देखें",
    keepEnBtn: "Keep English",
    escapeHint: "आप ऊपर दाईं ओर से कभी भी वापस English चुन सकते हैं।",
  },
  Maharashtra: {
    lang: "mr",
    stateLabel: "महाराष्ट्र • Maharashtra",
    question: "तुम्हाला ही वेबसाइट मराठीत पाहायची आहे का?",
    subEn: "You appear to be in Maharashtra. Switch to Marathi or keep English?",
    switchBtn: "हो, मराठीत पहा",
    keepEnBtn: "Keep English",
    escapeHint: "तुम्ही वर उजव्या बाजूला क्लिक करून कधीही परत English निवडू शकता.",
  },
  "West Bengal": {
    lang: "bn",
    stateLabel: "পশ্চিমবঙ্গ • West Bengal",
    question: "আপনি কি ওয়েবসাইটটি বাংলায় দেখতে চান?",
    subEn: "You appear to be in West Bengal. Switch to Bengali or keep English?",
    switchBtn: "হ্যাঁ, বাংলায় দেখুন",
    keepEnBtn: "Keep English",
    escapeHint: "আপনি উপরের ডানদিকে ক্লিক করে যেকোনো সময় আবার English-এ ফিরে যেতে পারবেন।",
  },
};

export interface Dict {
  topBarStatus: string;
  nav: {
    radar: string;
    courts: string;
    directory: string;
    tiers: string;
    contact: string;
    bookCta: string;
  };
  hero: {
    kmRadar: string;
    tagline: string;
    body: string;
    enableRadar: string;
    browseDirectory: string;
  };
  region: {
    chooseDistrict: string;
    chooseCity: string;
    allUP: string;
    moreMH: string;
    moreWB: string;
  };
  dir: {
    kicker: string;
    heading: string;
    disclaimerPrefix: string;
    disclaimerSuffix: string;
    stateLabel: string;
    enableRadar: string;
    searchRadius: string;
    fromPrefix: string;
    radiusHint: string;
    searchPlaceholder: string;
    courtLevel: string;
    minPractice: string;
    districtBench: string;
    all: string;
    districtSoon: string;
    foundOne: string;
    foundMany: string;
    withinKm: string;
    sort: string;
    experience: string;
    distance: string;
    unplacedOne: string;
    unplacedMany: string;
    noMatchTitle: string;
    noMatchBody: string;
    clearFilters: string;
    showMore: string;
    remaining: string;
    moreCourtSoonPrefix: string;
    moreCourtSoonSuffix: string;
    mhNote: string;
    wbNote: string;
    geoUnsupported: string;
    geoLocating: string;
    geoOutside: string;
    geoActive: string;
    geoDenied: string;
    geoFailed: string;
    yrsSuffix: string;
  };
  card: {
    publicRoll: string;
    empanelment: string;
    kmAway: string;
    chooseLocationForDist: string;
    exactLocation: string;
    enrolmentNo: string;
    practice: string;
    court: string;
    district: string;
    source: string;
    requestConsult: string;
  };
  tiers: {
    kicker: string;
    heading: string;
    listed: string;
    moreAdvocates: string;
    districtBody: string;
    highBody: string;
    supremeBody: string;
  };
  states: Record<StateName, string>;
  courts: Record<CourtFilter, string>;
}

export const DICTIONARY: Record<Lang, Dict> = {
  en: {
    topBarStatus: "SYSTEM LIVE • GPS STANDBY",
    nav: {
      radar: "RADAR",
      courts: "COURTS",
      directory: "DIRECTORY",
      tiers: "PRACTICE TIERS",
      contact: "CONTACT",
      bookCta: "BOOK CONSULTATION →",
    },
    hero: {
      kmRadar: "KM ADVOCATE RADAR",
      tagline: "Precision Legal Representation. Within Your Radius.",
      body: "Locate advocates across District Courts, the Allahabad, Bombay and Calcutta High Courts and the Supreme Court, ranked by distance from where you are.",
      enableRadar: "Enable live location radar",
      browseDirectory: "Browse directory →",
    },
    region: {
      chooseDistrict: "Or choose your district",
      chooseCity: "Or choose your city",
      allUP: "All 75 districts of Uttar Pradesh…",
      moreMH: "More Maharashtra cities…",
      moreWB: "More West Bengal cities…",
    },
    dir: {
      kicker: "ADVOCATE DIRECTORY • UP, MAHARASHTRA & WEST BENGAL",
      heading: "Find advocates near you",
      disclaimerPrefix:
        "Listings are compiled from public High Court rolls and bar council lists. Inclusion is not an endorsement, and listed advocates are not affiliated with ",
      disclaimerSuffix: ". Verify an advocate's current status before engaging.",
      stateLabel: "State",
      enableRadar: "Enable live location radar",
      searchRadius: "Search radius",
      fromPrefix: "From:",
      radiusHint: "Choose a location to apply the radius filter",
      searchPlaceholder: "Search by name or enrolment number",
      courtLevel: "Court level",
      minPractice: "Minimum practice",
      districtBench: "District / bench",
      all: "All",
      districtSoon: "District soon",
      foundOne: "advocate found",
      foundMany: "advocates found",
      withinKm: "within",
      sort: "Sort",
      experience: "Experience",
      distance: "Distance",
      unplacedOne: "advocate not shown: exact location available soon.",
      unplacedMany: "advocates not shown: exact location available soon.",
      noMatchTitle: "No advocates match these filters yet",
      noMatchBody: "More advocates are available soon. Try a wider radius or clear the filters.",
      clearFilters: "Clear filters",
      showMore: "Show more",
      remaining: "remaining",
      moreCourtSoonPrefix: "More ",
      moreCourtSoonSuffix: " advocates: available soon.",
      mhNote:
        "Bombay High Court public rolls redact enrolment years (MAH/XXXX/XXXX), and Senior Advocate / Bar Council notifications do not publish enrolment numbers.",
      wbNote:
        "Includes Calcutta High Court Senior Advocates (Nov 2024), CHC panel members, and Supreme Court practitioners. Enrolment numbers are shown where publicly listed.",
      geoUnsupported: "Location is not supported in this browser. Choose a place below.",
      geoLocating: "Locating…",
      geoOutside:
        "You appear to be outside Uttar Pradesh, Maharashtra, and West Bengal. Search covers these three states for now. Choose a place below.",
      geoActive: "Live location active",
      geoDenied: "Location permission was denied. Choose a place below.",
      geoFailed: "Could not read your location. Choose a place below.",
      yrsSuffix: "+ Yrs",
    },
    card: {
      publicRoll: "Public roll",
      empanelment: "Empanelment list",
      kmAway: "km away",
      chooseLocationForDist: "Choose a location to see distance",
      exactLocation: "Exact location:",
      enrolmentNo: "Enrolment no.",
      practice: "Practice",
      court: "Court",
      district: "District",
      source: "Source:",
      requestConsult: "Request consultation",
    },
    tiers: {
      kicker: "PRACTICE TIERS",
      heading: "Three court levels, one radar",
      listed: "advocates listed",
      moreAdvocates: "More advocates:",
      districtBody: "District & Sessions Courts across Uttar Pradesh, Maharashtra, and West Bengal.",
      highBody:
        "Allahabad High Court (Prayagraj, Lucknow), Bombay High Court (Mumbai, Nagpur, Aurangabad), and Calcutta High Court (Kolkata, Jalpaiguri).",
      supremeBody: "Supreme Court of India, Senior Advocate and Advocate-on-Record practice.",
    },
    states: {
      "Uttar Pradesh": "Uttar Pradesh",
      Maharashtra: "Maharashtra",
      "West Bengal": "West Bengal",
    },
    courts: {
      All: "All",
      "District Court": "District Court",
      "High Court": "High Court",
      "Supreme Court": "Supreme Court",
    },
  },
  hi: {
    topBarStatus: "सिस्टम सक्रिय • GPS तैयार",
    nav: {
      radar: "रडार",
      courts: "न्यायालय",
      directory: "निर्देशिका",
      tiers: "न्यायालय स्तर",
      contact: "संपर्क",
      bookCta: "परामर्श बुक करें →",
    },
    hero: {
      kmRadar: "किमी अधिवक्ता रडार",
      tagline: "सटीक विधिक प्रतिनिधित्व। आपके क्षेत्र के भीतर।",
      body: "जिला न्यायालय, इलाहाबाद, बॉम्बे और कलकत्ता उच्च न्यायालय तथा सर्वोच्च न्यायालय में अपने स्थान से दूरी के अनुसार अधिवक्ता खोजें।",
      enableRadar: "लाइव लोकेशन रडार चालू करें",
      browseDirectory: "निर्देशिका देखें →",
    },
    region: {
      chooseDistrict: "या अपना जिला चुनें",
      chooseCity: "या अपना शहर चुनें",
      allUP: "उत्तर प्रदेश के सभी 75 जिले…",
      moreMH: "महाराष्ट्र के अन्य शहर…",
      moreWB: "पश्चिम बंगाल के अन्य शहर…",
    },
    dir: {
      kicker: "अधिवक्ता निर्देशिका • उत्तर प्रदेश, महाराष्ट्र और पश्चिम बंगाल",
      heading: "अपने पास अधिवक्ता खोजें",
      disclaimerPrefix:
        "यह सूची सार्वजनिक उच्च न्यायालय और बार काउंसिल अभिलेखों से संकलित है। इसमें शामिल होना किसी अनुशंसा का संकेत नहीं है और सूचीबद्ध अधिवक्ता ",
      disclaimerSuffix: " से संबद्ध नहीं हैं। नियुक्ति से पहले अधिवक्ता की वर्तमान स्थिति सत्यापित करें।",
      stateLabel: "राज्य",
      enableRadar: "लाइव लोकेशन रडार चालू करें",
      searchRadius: "खोज दायरा",
      fromPrefix: "स्थान:",
      radiusHint: "दूरी फ़िल्टर के लिए कोई स्थान चुनें",
      searchPlaceholder: "नाम या पंजीकरण संख्या से खोजें",
      courtLevel: "न्यायालय स्तर",
      minPractice: "न्यूनतम अनुभव",
      districtBench: "जिला / पीठ",
      all: "सभी",
      districtSoon: "जिला शीघ्र उपलब्ध",
      foundOne: "अधिवक्ता मिले",
      foundMany: "अधिवक्ता मिले",
      withinKm: "के भीतर",
      sort: "क्रम",
      experience: "अनुभव",
      distance: "दूरी",
      unplacedOne: "अधिवक्ता नहीं दिखाए गए: सटीक स्थान शीघ्र उपलब्ध।",
      unplacedMany: "अधिवक्ता नहीं दिखाए गए: सटीक स्थान शीघ्र उपलब्ध।",
      noMatchTitle: "इन फ़िल्टर से कोई अधिवक्ता नहीं मिला",
      noMatchBody: "अधिक अधिवक्ता शीघ्र जुड़ेंगे। बड़ा दायरा चुनें या फ़िल्टर हटाएँ।",
      clearFilters: "फ़िल्टर हटाएँ",
      showMore: "और देखें",
      remaining: "शेष",
      moreCourtSoonPrefix: "अधिक ",
      moreCourtSoonSuffix: " अधिवक्ता शीघ्र उपलब्ध।",
      mhNote:
        "बॉम्बे उच्च न्यायालय की सार्वजनिक सूची में पंजीकरण वर्ष छिपाया गया है (MAH/XXXX/XXXX), और वरिष्ठ अधिवक्ता / बार काउंसिल अधिसूचनाओं में पंजीकरण संख्या प्रकाशित नहीं होती।",
      wbNote:
        "कलकत्ता उच्च न्यायालय के वरिष्ठ अधिवक्ता (नवंबर 2024), पैनल सदस्य और सर्वोच्च न्यायालय के अधिवक्ता शामिल हैं। जहाँ उपलब्ध हो, पंजीकरण संख्या दर्शाई गई है।",
      geoUnsupported: "इस ब्राउज़र में लोकेशन समर्थित नहीं है। नीचे से स्थान चुनें।",
      geoLocating: "लोकेशन खोजी जा रही है…",
      geoOutside:
        "आप उत्तर प्रदेश, महाराष्ट्र और पश्चिम बंगाल से बाहर प्रतीत होते हैं। अभी खोज इन्हीं तीन राज्यों के लिए है। नीचे स्थान चुनें।",
      geoActive: "लाइव लोकेशन सक्रिय",
      geoDenied: "लोकेशन की अनुमति अस्वीकृत की गई। नीचे से स्थान चुनें।",
      geoFailed: "आपकी लोकेशन प्राप्त नहीं हो सकी। नीचे से स्थान चुनें।",
      yrsSuffix: "+ वर्ष",
    },
    card: {
      publicRoll: "सार्वजनिक सूची",
      empanelment: "पैनल सूची",
      kmAway: "किमी दूर",
      chooseLocationForDist: "दूरी देखने के लिए स्थान चुनें",
      exactLocation: "सटीक स्थान:",
      enrolmentNo: "पंजीकरण संख्या",
      practice: "अनुभव",
      court: "न्यायालय",
      district: "जिला",
      source: "स्रोत:",
      requestConsult: "परामर्श अनुरोध करें",
    },
    tiers: {
      kicker: "न्यायालय स्तर",
      heading: "तीन न्यायालय स्तर, एक रडार",
      listed: "अधिवक्ता सूचीबद्ध",
      moreAdvocates: "अधिक अधिवक्ता:",
      districtBody: "उत्तर प्रदेश, महाराष्ट्र और पश्चिम बंगाल के जिला एवं सत्र न्यायालय।",
      highBody:
        "इलाहाबाद उच्च न्यायालय (प्रयागराज, लखनऊ), बॉम्बे उच्च न्यायालय (मुंबई, नागपुर, औरंगाबाद) और कलकत्ता उच्च न्यायालय (कोलकाता, जलपाईगुड़ी)।",
      supremeBody: "भारत का सर्वोच्च न्यायालय, वरिष्ठ अधिवक्ता एवं एडवोकेट-ऑन-रिकॉर्ड।",
    },
    states: {
      "Uttar Pradesh": "उत्तर प्रदेश",
      Maharashtra: "महाराष्ट्र",
      "West Bengal": "पश्चिम बंगाल",
    },
    courts: {
      All: "सभी",
      "District Court": "जिला न्यायालय",
      "High Court": "उच्च न्यायालय",
      "Supreme Court": "सर्वोच्च न्यायालय",
    },
  },
  mr: {
    topBarStatus: "प्रणाली सुरू • GPS सज्ज",
    nav: {
      radar: "रडार",
      courts: "न्यायालये",
      directory: "सूची",
      tiers: "न्यायालय स्तर",
      contact: "संपर्क",
      bookCta: "सल्लामसलत बुक करा →",
    },
    hero: {
      kmRadar: "किमी अधिवक्ता रडार",
      tagline: "अचूक कायदेशीर प्रतिनिधित्व. तुमच्या परिसरातच.",
      body: "जिल्हा न्यायालय, अलाहाबाद, मुंबई आणि कलकत्ता उच्च न्यायालय तसेच सर्वोच्च न्यायालयातील अधिवक्ते तुमच्या ठिकाणापासूनच्या अंतरानुसार शोधा.",
      enableRadar: "लाइव्ह लोकेशन रडार सुरू करा",
      browseDirectory: "सूची पहा →",
    },
    region: {
      chooseDistrict: "किंवा तुमचा जिल्हा निवडा",
      chooseCity: "किंवा तुमचे शहर निवडा",
      allUP: "उत्तर प्रदेशातील सर्व 75 जिल्हे…",
      moreMH: "महाराष्ट्रातील इतर शहरे…",
      moreWB: "पश्चिम बंगालमधील इतर शहरे…",
    },
    dir: {
      kicker: "अधिवक्ता सूची • उत्तर प्रदेश, महाराष्ट्र आणि पश्चिम बंगाल",
      heading: "तुमच्या जवळचे अधिवक्ता शोधा",
      disclaimerPrefix:
        "ही यादी सार्वजनिक उच्च न्यायालय व बार कौन्सिलच्या नोंदींवरून संकलित केली आहे. यात नाव असणे म्हणजे शिफारस नाही आणि सूचीबद्ध अधिवक्ता ",
      disclaimerSuffix: " शी संलग्न नाहीत. संपर्क साधण्यापूर्वी अधिवक्त्याची सद्यस्थिती तपासा.",
      stateLabel: "राज्य",
      enableRadar: "लाइव्ह लोकेशन रडार सुरू करा",
      searchRadius: "शोध अंतर",
      fromPrefix: "पासून:",
      radiusHint: "अंतर फिल्टर वापरण्यासाठी ठिकाण निवडा",
      searchPlaceholder: "नाव किंवा नोंदणी क्रमांकाने शोधा",
      courtLevel: "न्यायालय स्तर",
      minPractice: "किमान अनुभव",
      districtBench: "जिल्हा / खंडपीठ",
      all: "सर्व",
      districtSoon: "जिल्हा लवकरच",
      foundOne: "अधिवक्ता सापडले",
      foundMany: "अधिवक्ता सापडले",
      withinKm: "आत",
      sort: "क्रम",
      experience: "अनुभव",
      distance: "अंतर",
      unplacedOne: "अधिवक्ता दाखवले नाहीत: अचूक ठिकाण लवकरच उपलब्ध.",
      unplacedMany: "अधिवक्ता दाखवले नाहीत: अचूक ठिकाण लवकरच उपलब्ध.",
      noMatchTitle: "या फिल्टरनुसार अधिवक्ता सापडले नाहीत",
      noMatchBody: "अधिक अधिवक्ता लवकरच येतील. अंतर वाढवा किंवा फिल्टर काढा.",
      clearFilters: "फिल्टर काढा",
      showMore: "अधिक पहा",
      remaining: "शिल्लक",
      moreCourtSoonPrefix: "अधिक ",
      moreCourtSoonSuffix: " अधिवक्ता लवकरच उपलब्ध.",
      mhNote:
        "मुंबई उच्च न्यायालयाच्या सार्वजनिक यादीत नोंदणीचे वर्ष लपवलेले असते (MAH/XXXX/XXXX), आणि ज्येष्ठ अधिवक्ता / बार कौन्सिल सूचनेत नोंदणी क्रमांक प्रसिद्ध होत नाही.",
      wbNote:
        "कलकत्ता उच्च न्यायालयातील ज्येष्ठ अधिवक्ता (नोव्हेंबर 2024), पॅनेल सदस्य आणि सर्वोच्च न्यायालयातील अधिवक्ता समाविष्ट आहेत.",
      geoUnsupported: "या ब्राउझरमध्ये लोकेशन समर्थित नाही. खालील ठिकाण निवडा.",
      geoLocating: "लोकेशन शोधत आहे…",
      geoOutside:
        "तुम्ही उत्तर प्रदेश, महाराष्ट्र आणि पश्चिम बंगालच्या बाहेर आहात असे दिसते. सध्या शोध या तीन राज्यांसाठीच आहे. खाली ठिकाण निवडा.",
      geoActive: "लाइव्ह लोकेशन सुरू",
      geoDenied: "लोकेशनची परवानगी नाकारली गेली. खालील ठिकाण निवडा.",
      geoFailed: "तुमचे लोकेशन मिळू शकले नाही. खालील ठिकाण निवडा.",
      yrsSuffix: "+ वर्षे",
    },
    card: {
      publicRoll: "सार्वजनिक यादी",
      empanelment: "पॅनेल यादी",
      kmAway: "किमी दूर",
      chooseLocationForDist: "अंतर पाहण्यासाठी ठिकाण निवडा",
      exactLocation: "अचूक ठिकाण:",
      enrolmentNo: "नोंदणी क्रमांक",
      practice: "अनुभव",
      court: "न्यायालय",
      district: "जिल्हा",
      source: "स्रोत:",
      requestConsult: "सल्लामसलत विनंती",
    },
    tiers: {
      kicker: "न्यायालय स्तर",
      heading: "तीन न्यायालय स्तर, एक रडार",
      listed: "अधिवक्ता सूचीबद्ध",
      moreAdvocates: "अधिक अधिवक्ता:",
      districtBody: "उत्तर प्रदेश, महाराष्ट्र आणि पश्चिम बंगालमधील जिल्हा व सत्र न्यायालये.",
      highBody:
        "अलाहाबाद उच्च न्यायालय (प्रयागराज, लखनौ), मुंबई उच्च न्यायालय (मुंबई, नागपूर, औरंगाबाद) आणि कलकत्ता उच्च न्यायालय (कोलकाता, जलपाईगुडी).",
      supremeBody: "भारताचे सर्वोच्च न्यायालय, ज्येष्ठ अधिवक्ता व ॲडव्होकेट-ऑन-रेकॉर्ड.",
    },
    states: {
      "Uttar Pradesh": "उत्तर प्रदेश",
      Maharashtra: "महाराष्ट्र",
      "West Bengal": "पश्चिम बंगाल",
    },
    courts: {
      All: "सर्व",
      "District Court": "जिल्हा न्यायालय",
      "High Court": "उच्च न्यायालय",
      "Supreme Court": "सर्वोच्च न्यायालय",
    },
  },
  bn: {
    topBarStatus: "সিস্টেম চালু • GPS প্রস্তুত",
    nav: {
      radar: "রাডার",
      courts: "আদালত",
      directory: "তালিকা",
      tiers: "আদালত স্তর",
      contact: "যোগাযোগ",
      bookCta: "পরামর্শ বুক করুন →",
    },
    hero: {
      kmRadar: "কিমি আইনজীবী রাডার",
      tagline: "সঠিক আইনি প্রতিনিধিত্ব। আপনার এলাকার মধ্যেই।",
      body: "জেলা আদালত, এলাহাবাদ, বোম্বে ও কলকাতা উচ্চ আদালত এবং সুপ্রিম কোর্টের আইনজীবীদের আপনার অবস্থান থেকে দূরত্ব অনুযায়ী খুঁজুন।",
      enableRadar: "লাইভ লোকেশন রাডার চালু করুন",
      browseDirectory: "তালিকা দেখুন →",
    },
    region: {
      chooseDistrict: "অথবা আপনার জেলা বেছে নিন",
      chooseCity: "অথবা আপনার শহর বেছে নিন",
      allUP: "উত্তর প্রদেশের সব ৭৫টি জেলা…",
      moreMH: "মহারাষ্ট্রের আরও শহর…",
      moreWB: "পশ্চিমবঙ্গের আরও শহর…",
    },
    dir: {
      kicker: "আইনজীবী তালিকা • উত্তর প্রদেশ, মহারাষ্ট্র ও পশ্চিমবঙ্গ",
      heading: "আপনার কাছাকাছি আইনজীবী খুঁজুন",
      disclaimerPrefix:
        "এই তালিকা সরকারি হাইকোর্ট রোল ও বার কাউন্সিলের তালিকা থেকে সংকলিত। তালিকায় অন্তর্ভুক্তি কোনো সুপারিশ নয় এবং তালিকাভুক্ত আইনজীবীরা ",
      disclaimerSuffix: "-এর সাথে যুক্ত নন। যোগাযোগের আগে আইনজীবীর বর্তমান অবস্থা যাচাই করুন।",
      stateLabel: "রাজ্য",
      enableRadar: "লাইভ লোকেশন রাডার চালু করুন",
      searchRadius: "খোঁজার দূরত্ব",
      fromPrefix: "অবস্থান:",
      radiusHint: "দূরত্ব ফিল্টার ব্যবহার করতে একটি স্থান বেছে নিন",
      searchPlaceholder: "নাম বা তালিকাভুক্তি নম্বর দিয়ে খুঁজুন",
      courtLevel: "আদালত স্তর",
      minPractice: "ন্যূনতম অভিজ্ঞতা",
      districtBench: "জেলা / বেঞ্চ",
      all: "সব",
      districtSoon: "জেলা শীঘ্রই",
      foundOne: "জন আইনজীবী পাওয়া গেছে",
      foundMany: "জন আইনজীবী পাওয়া গেছে",
      withinKm: "মধ্যে",
      sort: "সাজান",
      experience: "অভিজ্ঞতা",
      distance: "দূরত্ব",
      unplacedOne: "জন আইনজীবী দেখানো হয়নি: সঠিক অবস্থান শীঘ্রই আসছে।",
      unplacedMany: "জন আইনজীবী দেখানো হয়নি: সঠিক অবস্থান শীঘ্রই আসছে।",
      noMatchTitle: "এই ফিল্টারে কোনো আইনজীবী পাওয়া যায়নি",
      noMatchBody: "আরও আইনজীবী শীঘ্রই যুক্ত হবেন। দূরত্ব বাড়ান অথবা ফিল্টার সরান।",
      clearFilters: "ফিল্টার সরান",
      showMore: "আরও দেখুন",
      remaining: "বাকি",
      moreCourtSoonPrefix: "আরও ",
      moreCourtSoonSuffix: " আইনজীবী শীঘ্রই আসছে।",
      mhNote:
        "বোম্বে হাইকোর্টের সরকারি তালিকায় তালিকাভুক্তির বছর গোপন রাখা হয় (MAH/XXXX/XXXX), এবং সিনিয়র অ্যাডভোকেট / বার কাউন্সিল বিজ্ঞপ্তিতে নম্বর প্রকাশিত হয় না।",
      wbNote:
        "কলকাতা হাইকোর্টের সিনিয়র অ্যাডভোকেট (নভেম্বর ২০২৪), প্যানেল সদস্য এবং সুপ্রিম কোর্টের আইনজীবীরা অন্তর্ভুক্ত। যেখানে সরকারিভাবে প্রকাশিত, সেখানে নম্বর দেখানো হয়েছে।",
      geoUnsupported: "এই ব্রাউজারে লোকেশন সমর্থিত নয়। নিচ থেকে স্থান বেছে নিন।",
      geoLocating: "অবস্থান খোঁজা হচ্ছে…",
      geoOutside:
        "আপনি উত্তর প্রদেশ, মহারাষ্ট্র এবং পশ্চিমবঙ্গের বাইরে আছেন বলে মনে হচ্ছে। বর্তমানে এই তিনটি রাজ্যেই খোঁজা যাবে। নিচে স্থান বেছে নিন।",
      geoActive: "লাইভ লোকেশন চালু",
      geoDenied: "লোকেশনের অনুমতি দেওয়া হয়নি। নিচ থেকে স্থান বেছে নিন।",
      geoFailed: "আপনার অবস্থান পড়া যায়নি। নিচ থেকে স্থান বেছে নিন।",
      yrsSuffix: "+ বছর",
    },
    card: {
      publicRoll: "সরকারি তালিকা",
      empanelment: "প্যানেল তালিকা",
      kmAway: "কিমি দূরে",
      chooseLocationForDist: "দূরত্ব দেখতে অবস্থান বেছে নিন",
      exactLocation: "সঠিক অবস্থান:",
      enrolmentNo: "তালিকাভুক্তি নম্বর",
      practice: "অভিজ্ঞতা",
      court: "আদালত",
      district: "জেলা",
      source: "সূত্র:",
      requestConsult: "পরামর্শের অনুরোধ",
    },
    tiers: {
      kicker: "আদালত স্তর",
      heading: "তিনটি আদালত স্তর, একটি রাডার",
      listed: "আইনজীবী তালিকাভুক্ত",
      moreAdvocates: "আরও আইনজীবী:",
      districtBody: "উত্তর প্রদেশ, মহারাষ্ট্র ও পশ্চিমবঙ্গের জেলা ও দায়রা আদালত।",
      highBody:
        "এলাহাবাদ হাইকোর্ট (প্রয়াগরাজ, লখনউ), বোম্বে হাইকোর্ট (মুম্বাই, নাগপুর, ঔরঙ্গাবাদ) এবং কলকাতা হাইকোর্ট (কলকাতা, জলপাইগুড়ি)।",
      supremeBody: "ভারতের সুপ্রিম কোর্ট, সিনিয়র অ্যাডভোকেট এবং অ্যাডভোকেট-অন-রেকর্ড।",
    },
    states: {
      "Uttar Pradesh": "উত্তর প্রদেশ",
      Maharashtra: "মহারাষ্ট্র",
      "West Bengal": "পশ্চিমবঙ্গ",
    },
    courts: {
      All: "সব",
      "District Court": "জেলা আদালত",
      "High Court": "উচ্চ আদালত",
      "Supreme Court": "সুপ্রিম কোর্ট",
    },
  },
};
