import type { CourtFilter, StateName } from "@/types/lawyer";

export type Lang =
  | "en"
  | "hi"
  | "mr"
  | "bn"
  | "te"
  | "kn"
  | "bho"
  | "mai"
  | "mag"
  | "mwr"
  | "pa"
  | "ur";

export const LANG_LIST: {
  code: Lang;
  native: string;
  english: string;
  short: string;
  rtl?: boolean;
}[] = [
  { code: "en", native: "English", english: "English (Default)", short: "EN" },
  { code: "hi", native: "हिंदी", english: "Hindi", short: "हिं" },
  { code: "mr", native: "मराठी", english: "Marathi", short: "मरा" },
  { code: "bn", native: "বাংলা", english: "Bengali", short: "বাং" },
  { code: "te", native: "తెలుగు", english: "Telugu", short: "తె" },
  { code: "kn", native: "ಕನ್ನಡ", english: "Kannada", short: "ಕ" },
  { code: "bho", native: "भोजपुरी", english: "Bhojpuri", short: "भोज" },
  { code: "mai", native: "मैथिली", english: "Maithili", short: "मैथ" },
  { code: "mag", native: "मगही", english: "Magahi", short: "मग" },
  { code: "mwr", native: "मारवाड़ी", english: "Marwari", short: "मार" },
  { code: "pa", native: "ਪੰਜਾਬੀ", english: "Punjabi", short: "ਪੰ" },
  { code: "ur", native: "اردو", english: "Urdu", short: "اردو", rtl: true },
];

export interface RegionalPromptOption {
  lang: Lang;
  label: string;
  sub: string;
}

export interface RegionalPrompt {
  primaryLang: Lang;
  stateLabel: string;
  question: string;
  subEn: string;
  options: RegionalPromptOption[];
  keepEnBtn: string;
  escapeHint: string;
}

export const REGIONAL_PROMPTS: Record<StateName, RegionalPrompt> = {
  "Uttar Pradesh": {
    primaryLang: "hi",
    stateLabel: "उत्तर प्रदेश • Uttar Pradesh",
    question: "क्या आप इस वेबसाइट को अपनी भाषा में देखना चाहते हैं?",
    subEn: "You appear to be in Uttar Pradesh. Switch to Hindi, Bhojpuri, Urdu or keep English?",
    options: [
      { lang: "hi", label: "हिंदी में देखें", sub: "Hindi" },
      { lang: "bho", label: "भोजपुरी में देखीं", sub: "Bhojpuri" },
      { lang: "ur", label: "اردو میں دیکھیں", sub: "Urdu" },
    ],
    keepEnBtn: "Keep English",
    escapeHint: "आप ऊपर दाईं ओर (EN) से कभी भी वापस English चुन सकते हैं।",
  },
  Maharashtra: {
    primaryLang: "mr",
    stateLabel: "महाराष्ट्र • Maharashtra",
    question: "तुम्हाला ही वेबसाइट मराठीत पाहायची आहे का?",
    subEn: "You appear to be in Maharashtra. Switch to Marathi or keep English?",
    options: [{ lang: "mr", label: "हो, मराठीत पहा", sub: "Marathi" }],
    keepEnBtn: "Keep English",
    escapeHint: "तुम्ही वर उजव्या बाजूला (EN) क्लिक करून कधीही परत English निवडू शकता.",
  },
  "West Bengal": {
    primaryLang: "bn",
    stateLabel: "পশ্চিমবঙ্গ • West Bengal",
    question: "আপনি কি ওয়েবসাইটটি বাংলায় দেখতে চান?",
    subEn: "You appear to be in West Bengal. Switch to Bengali or keep English?",
    options: [{ lang: "bn", label: "হ্যাঁ, বাংলায় দেখুন", sub: "Bengali" }],
    keepEnBtn: "Keep English",
    escapeHint: "আপনি উপরের ডানদিকে (EN) ক্লিক করে যেকোনো সময় আবার English-এ ফিরে যেতে পারবেন।",
  },
  Bihar: {
    primaryLang: "hi",
    stateLabel: "बिहार • Bihar",
    question: "अपनी पसंदीदा भाषा चुनें / अपन भाषा चुनीं",
    subEn: "You appear to be in Bihar. Choose Hindi, Bhojpuri, Maithili, Magahi, Urdu or keep English.",
    options: [
      { lang: "hi", label: "हिंदी", sub: "Hindi" },
      { lang: "bho", label: "भोजपुरी", sub: "Bhojpuri" },
      { lang: "mai", label: "मैथिली", sub: "Maithili" },
      { lang: "mag", label: "मगही", sub: "Magahi" },
      { lang: "ur", label: "اردو", sub: "Urdu" },
    ],
    keepEnBtn: "Keep English",
    escapeHint: "ऊपर दाईं ओर (EN) से कभी भी वापस English में जा सकते हैं।",
  },
  Rajasthan: {
    primaryLang: "mwr",
    stateLabel: "राजस्थान • Rajasthan",
    question: "आपरी पसंदीदा भाषा चुनो / अपनी भाषा चुनें",
    subEn: "You appear to be in Rajasthan. Switch to Marwari, Hindi, Punjabi or keep English?",
    options: [
      { lang: "mwr", label: "मारवाड़ी मांय देखो", sub: "Marwari" },
      { lang: "hi", label: "हिंदी में देखें", sub: "Hindi" },
      { lang: "pa", label: "ਪੰਜਾਬੀ ਵਿੱਚ ਵੇਖੋ", sub: "Punjabi" },
    ],
    keepEnBtn: "Keep English",
    escapeHint: "थे ऊपर दाहिने कोने (EN) सूं कदी भी पाछा English चुन सको हो।",
  },
  "Andhra Pradesh": {
    primaryLang: "te",
    stateLabel: "ఆంధ్రప్రదేశ్ • Andhra Pradesh",
    question: "మీరు ఈ వెబ్‌సైట్‌ను తెలుగులో చూడాలనుకుంటున్నారా?",
    subEn: "You appear to be in Andhra Pradesh. Switch to Telugu, Urdu, Hindi or keep English?",
    options: [
      { lang: "te", label: "అవును, తెలుగులో చూడండి", sub: "Telugu" },
      { lang: "ur", label: "اردو میں دیکھیں", sub: "Urdu" },
      { lang: "hi", label: "हिंदी में देखें", sub: "Hindi" },
    ],
    keepEnBtn: "Keep English",
    escapeHint: "మీరు ఎప్పుడైనా పై కుడి మూల (EN) నుండి తిరిగి English కు మారవచ్చు.",
  },
  Karnataka: {
    primaryLang: "kn",
    stateLabel: "ಕರ್ನಾಟಕ • Karnataka",
    question: "ನೀವು ಈ ವೆಬ್‌ಸೈಟ್ ಅನ್ನು ಕನ್ನಡದಲ್ಲಿ ನೋಡಲು ಬಯಸುವಿರಾ?",
    subEn: "You appear to be in Karnataka. Switch to Kannada, Urdu, Hindi or keep English?",
    options: [
      { lang: "kn", label: "ಹೌದು, ಕನ್ನಡದಲ್ಲಿ ನೋಡಿ", sub: "Kannada" },
      { lang: "hi", label: "हिंदी में देखें", sub: "Hindi" },
      { lang: "ur", label: "اردو میں دیکھیں", sub: "Urdu" },
    ],
    keepEnBtn: "Keep English",
    escapeHint: "ನೀವು ಯಾವಾಗ ಬೇಕಾದರೂ ಮೇಲಿನ ಬಲ ಮೂಲೆಯಿಂದ (EN) ಮತ್ತೆ English ಗೆ ಹಿಂತಿರುಗಬಹುದು.",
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
    moreBR: string;
    moreRJ: string;
    moreAP: string;
    moreKA: string;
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
    brNote: string;
    rjNote: string;
    apNote: string;
    kaNote: string;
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
      body: "Locate advocates across District Courts, the Allahabad, Bombay, Calcutta, Patna, Rajasthan, Andhra Pradesh and Karnataka High Courts and the Supreme Court, ranked by distance from where you are.",
      enableRadar: "Enable live location radar",
      browseDirectory: "Browse directory →",
    },
    region: {
      chooseDistrict: "Or choose your district",
      chooseCity: "Or choose your city",
      allUP: "All 75 districts of Uttar Pradesh…",
      moreMH: "More Maharashtra cities…",
      moreWB: "More West Bengal cities…",
      moreBR: "More Bihar cities…",
      moreRJ: "More Rajasthan cities…",
      moreAP: "More Andhra Pradesh cities…",
      moreKA: "More Karnataka cities…",
    },
    dir: {
      kicker: "ADVOCATE DIRECTORY • UP, MH, WB, BIHAR, RAJASTHAN, AP & KARNATAKA",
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
      brNote:
        "Includes Patna High Court Senior Advocates (Jan 2025 batch & senior roll), Advocate General listings, and BSBC-enrolled advocates. PHC bulk notifications do not publish enrolment numbers.",
      rjNote:
        "Includes Rajasthan High Court Designated Senior Advocates (Jaipur Bench & Jodhpur Principal Seat) and Rules 2026 applicants with published Bar Council of Rajasthan enrolment numbers (R/XXXX/YYYY).",
      apNote:
        "Includes High Court of Andhra Pradesh (Amaravati) Designated Senior Advocates, BCAP Elected Members (2026), and COP-verified practising advocates. Full AP/XXXX/YYYY enrolment numbers are shown where published.",
      kaNote:
        "Includes High Court of Karnataka (Bengaluru, Dharwad & Kalaburagi Benches) Designated Senior Advocates and KSBC Elected Members. KSBC bulk lists do not publish enrolment numbers; exact KAR/XXXX/YYYY numbers are shown where cited in court orders.",
      geoUnsupported: "Location is not supported in this browser. Choose a place below.",
      geoLocating: "Locating…",
      geoOutside:
        "You appear to be outside UP, Maharashtra, West Bengal, Bihar, Rajasthan, Andhra Pradesh, and Karnataka. Search covers these seven states for now. Choose a place below.",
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
      districtBody:
        "District & Sessions Courts across Uttar Pradesh, Maharashtra, West Bengal, Bihar, Rajasthan, Andhra Pradesh, and Karnataka.",
      highBody:
        "Allahabad, Bombay, Calcutta, Patna, Rajasthan, Andhra Pradesh (Amaravati), and Karnataka (Bengaluru, Dharwad, Kalaburagi) High Courts.",
      supremeBody: "Supreme Court of India, Senior Advocate and Advocate-on-Record practice.",
    },
    states: {
      "Uttar Pradesh": "Uttar Pradesh",
      Maharashtra: "Maharashtra",
      "West Bengal": "West Bengal",
      Bihar: "Bihar",
      Rajasthan: "Rajasthan",
      "Andhra Pradesh": "Andhra Pradesh",
      Karnataka: "Karnataka",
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
      body: "जिला न्यायालय, इलाहाबाद, बॉम्बे, कलकत्ता, पटना, राजस्थान, आंध्र प्रदेश और कर्नाटक उच्च न्यायालय तथा सर्वोच्च न्यायालय में अपने स्थान से दूरी के अनुसार अधिवक्ता खोजें।",
      enableRadar: "लाइव लोकेशन रडार चालू करें",
      browseDirectory: "निर्देशिका देखें →",
    },
    region: {
      chooseDistrict: "या अपना जिला चुनें",
      chooseCity: "या अपना शहर चुनें",
      allUP: "उत्तर प्रदेश के सभी 75 जिले…",
      moreMH: "महाराष्ट्र के अन्य शहर…",
      moreWB: "पश्चिम बंगाल के अन्य शहर…",
      moreBR: "बिहार के अन्य शहर…",
      moreRJ: "राजस्थान के अन्य शहर…",
      moreAP: "आंध्र प्रदेश के अन्य शहर…",
      moreKA: "कर्नाटक के अन्य शहर…",
    },
    dir: {
      kicker: "अधिवक्ता निर्देशिका • यूपी, महाराष्ट्र, बंगाल, बिहार, राजस्थान, आंध्र और कर्नाटक",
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
      brNote:
        "पटना उच्च न्यायालय के वरिष्ठ अधिवक्ता (जनवरी 2025 बैच व वरिष्ठ सूची) और बिहार राज्य बार काउंसिल के अधिवक्ता शामिल हैं। सार्वजनिक अधिसूचनाओं में पंजीकरण संख्या प्रकाशित नहीं होती।",
      rjNote:
        "राजस्थान उच्च न्यायालय (जोधपुर मुख्य पीठ व जयपुर पीठ) के नामित वरिष्ठ अधिवक्ता एवं नियम 2026 के आवेदक, बार काउंसिल ऑफ राजस्थान पंजीकरण संख्या (R/XXXX/YYYY) सहित शामिल हैं।",
      apNote:
        "आंध्र प्रदेश उच्च न्यायालय (अमरावती) के नामित वरिष्ठ अधिवक्ता, बार काउंसिल ऑफ आंध्र प्रदेश के निर्वाचित सदस्य एवं सत्यापित अधिवक्ता शामिल हैं। जहाँ प्रकाशित हो, पूर्ण पंजीकरण संख्या (AP/XXXX/YYYY) दर्शाई गई है।",
      kaNote:
        "कर्नाटक उच्च न्यायालय (बेंगलुरु, धारवाड़ व कलबुर्गी पीठ) के नामित वरिष्ठ अधिवक्ता एवं केएसबीसी निर्वाचित सदस्य शामिल हैं। जहाँ न्यायालय आदेशों में उपलब्ध हो, पंजीकरण संख्या (KAR/XXXX/YYYY) दर्शाई गई है।",
      geoUnsupported: "इस ब्राउज़र में लोकेशन समर्थित नहीं है। नीचे से स्थान चुनें।",
      geoLocating: "लोकेशन खोजी जा रही है…",
      geoOutside:
        "आप यूपी, महाराष्ट्र, पश्चिम बंगाल, बिहार, राजस्थान, आंध्र प्रदेश और कर्नाटक से बाहर प्रतीत होते हैं। अभी खोज इन्हीं सात राज्यों के लिए है। नीचे स्थान चुनें।",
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
      districtBody: "उत्तर प्रदेश, महाराष्ट्र, पश्चिम बंगाल, बिहार, राजस्थान, आंध्र प्रदेश और कर्नाटक के जिला एवं सत्र न्यायालय।",
      highBody:
        "इलाहाबाद, बॉम्बे, कलकत्ता, पटना, राजस्थान, आंध्र प्रदेश और कर्नाटक (बेंगलुरु, धारवाड़, कलबुर्गी) उच्च न्यायालय।",
      supremeBody: "भारत का सर्वोच्च न्यायालय, वरिष्ठ अधिवक्ता एवं एडवोकेट-ऑन-रिकॉर्ड।",
    },
    states: {
      "Uttar Pradesh": "उत्तर प्रदेश",
      Maharashtra: "महाराष्ट्र",
      "West Bengal": "पश्चिम बंगाल",
      Bihar: "बिहार",
      Rajasthan: "राजस्थान",
      "Andhra Pradesh": "आंध्र प्रदेश",
      Karnataka: "कर्नाटक",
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
      body: "जिल्हा न्यायालय, अलाहाबाद, मुंबई, कलकत्ता, पटना, राजस्थान, आंध्र प्रदेश आणि कर्नाटक उच्च न्यायालय तसेच सर्वोच्च न्यायालयातील अधिवक्ते तुमच्या ठिकाणापासूनच्या अंतरानुसार शोधा.",
      enableRadar: "लाइव्ह लोकेशन रडार सुरू करा",
      browseDirectory: "सूची पहा →",
    },
    region: {
      chooseDistrict: "किंवा तुमचा जिल्हा निवडा",
      chooseCity: "किंवा तुमचे शहर निवडा",
      allUP: "उत्तर प्रदेशातील सर्व 75 जिल्हे…",
      moreMH: "महाराष्ट्रातील इतर शहरे…",
      moreWB: "पश्चिम बंगालमधील इतर शहरे…",
      moreBR: "बिहारमधील इतर शहरे…",
      moreRJ: "राजस्थानमधील इतर शहरे…",
      moreAP: "आंध्र प्रदेशातील इतर शहरे…",
      moreKA: "कर्नाटकातील इतर शहरे…",
    },
    dir: {
      kicker: "अधिवक्ता सूची • यूपी, महाराष्ट्र, बंगाल, बिहार, राजस्थान, आंध्र आणि कर्नाटक",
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
      brNote:
        "पटना उच्च न्यायालयातील ज्येष्ठ अधिवक्ता (जानेवारी 2025 तुकडी) आणि बिहार राज्य बार कौन्सिलमधील अधिवक्ता समाविष्ट आहेत.",
      rjNote:
        "राजस्थान उच्च न्यायालय (जोधपूर मुख्य पीठ व जयपूर खंडपीठ) मधील ज्येष्ठ अधिवक्ता व नियम 2026 चे अर्जदार, बार कौन्सिल ऑफ राजस्थान नोंदणी क्रमांकासह समाविष्ट आहेत.",
      apNote:
        "आंध्र प्रदेश उच्च न्यायालय (अमरावती) मधील ज्येष्ठ अधिवक्ता, बार कौन्सिल सदस्य व सत्यापित अधिवक्ता समाविष्ट आहेत. जिथे उपलब्ध आहे तिथे AP/XXXX/YYYY नोंदणी क्रमांक दिला आहे.",
      kaNote:
        "कर्नाटक उच्च न्यायालय (बेंगळुरू, धारवाड व कलबुर्गी खंडपीठ) मधील ज्येष्ठ अधिवक्ता व कर्नाटक राज्य बार कौन्सिल सदस्य समाविष्ट आहेत. न्यायालयीन आदेशांतील KAR/XXXX/YYYY क्रमांक दिले आहेत.",
      geoUnsupported: "या ब्राउझरमध्ये लोकेशन समर्थित नाही. खालील ठिकाण निवडा.",
      geoLocating: "लोकेशन शोधत आहे…",
      geoOutside:
        "तुम्ही यूपी, महाराष्ट्र, पश्चिम बंगाल, बिहार, राजस्थान, आंध्र प्रदेश आणि कर्नाटकच्या बाहेर आहात असे दिसते. सध्या शोध या सात राज्यांसाठीच आहे. खाली ठिकाण निवडा.",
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
      districtBody: "उत्तर प्रदेश, महाराष्ट्र, पश्चिम बंगाल, बिहार, राजस्थान, आंध्र प्रदेश आणि कर्नाटकातील जिल्हा व सत्र न्यायालये.",
      highBody:
        "अलाहाबाद, मुंबई, कलकत्ता, पटना, राजस्थान, आंध्र प्रदेश आणि कर्नाटक (बेंगळुरू, धारवाड, कलबुर्गी) उच्च न्यायालय.",
      supremeBody: "भारताचे सर्वोच्च न्यायालय, ज्येष्ठ अधिवक्ता व ॲडव्होकेट-ऑन-रेकॉर्ड.",
    },
    states: {
      "Uttar Pradesh": "उत्तर प्रदेश",
      Maharashtra: "महाराष्ट्र",
      "West Bengal": "पश्चिम बंगाल",
      Bihar: "बिहार",
      Rajasthan: "राजस्थान",
      "Andhra Pradesh": "आंध्र प्रदेश",
      Karnataka: "कर्नाटक",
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
      body: "জেলা আদালত, এলাহাবাদ, বোম্বে, কলকাতা, পাটনা, রাজস্থান, অন্ধ্রপ্রদেশ ও কর্ণাটক উচ্চ আদালত এবং সুপ্রিম কোর্টের আইনজীবীদের আপনার অবস্থান থেকে দূরত্ব অনুযায়ী খুঁজুন।",
      enableRadar: "লাইভ লোকেশন রাডার চালু করুন",
      browseDirectory: "তালিকা দেখুন →",
    },
    region: {
      chooseDistrict: "অথবা আপনার জেলা বেছে নিন",
      chooseCity: "অথবা আপনার শহর বেছে নিন",
      allUP: "উত্তর প্রদেশের সব ৭৫টি জেলা…",
      moreMH: "মহারাষ্ট্রের আরও শহর…",
      moreWB: "পশ্চিমবঙ্গের আরও শহর…",
      moreBR: "বিহারের আরও শহর…",
      moreRJ: "রাজস্থানের আরও শহর…",
      moreAP: "অন্ধ্রপ্রদেশের আরও শহর…",
      moreKA: "কর্ণাটকের আরও শহর…",
    },
    dir: {
      kicker: "আইনজীবী তালিকা • ইউপি, মহারাষ্ট্র, বঙ্গ, বিহার, রাজস্থান, অন্ধ্র ও কর্ণাটক",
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
      brNote:
        "পাটনা হাইকোর্টের সিনিয়র অ্যাডভোকেট (জানুয়ারি ২০২৫ ব্যাচ) ও বিহার রাজ্য বার কাউন্সিলের আইনজীবীরা অন্তর্ভুক্ত। সরকারি বিজ্ঞপ্তিতে তালিকাভুক্তি নম্বর প্রকাশিত হয় না।",
      rjNote:
        "রাজস্থান হাইকোর্টের (যোধপুর প্রধান আসন ও জয়পুর বেঞ্চ) সিনিয়র অ্যাডভোকেট ও রুলস ২০২৬ আবেদনকারীরা বার কাউন্সিল অফ রাজস্থান তালিকাভুক্তি নম্বর (R/XXXX/YYYY) সহ অন্তর্ভুক্ত।",
      apNote:
        "অন্ধ্রপ্রদেশ হাইকোর্টের (অমরাবতী) সিনিয়র অ্যাডভোকেট, বার কাউন্সিল সদস্য ও যাচাইকৃত আইনজীবীরা অন্তর্ভুক্ত। যেখানে প্রকাশিত, সেখানে AP/XXXX/YYYY নম্বর দেখানো হয়েছে।",
      kaNote:
        "কর্ণাটক হাইকোর্টের (বেঙ্গালুরু, ধারওয়াড় ও কলবুরগি বেঞ্চ) সিনিয়র অ্যাডভোকেট এবং কর্ণাটক রাজ্য বার কাউন্সিলের সদস্যরা অন্তর্ভুক্ত। আদালতের আদেশে থাকা KAR/XXXX/YYYY নম্বর দেখানো হয়েছে।",
      geoUnsupported: "এই ব্রাউজারে লোকেশন সমর্থিত নয়। নিচ থেকে স্থান বেছে নিন।",
      geoLocating: "অবস্থান খোঁজা হচ্ছে…",
      geoOutside:
        "আপনি ইউপি, মহারাষ্ট্র, পশ্চিমবঙ্গ, বিহার, রাজস্থান, অন্ধ্রপ্রদেশ ও কর্ণাটকের বাইরে আছেন বলে মনে হচ্ছে। বর্তমানে এই সাতটি রাজ্যেই খোঁজা যাবে। নিচে স্থান বেছে নিন।",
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
      districtBody: "উত্তর প্রদেশ, মহারাষ্ট্র, পশ্চিমবঙ্গ, বিহার, রাজস্থান, অন্ধ্রপ্রদেশ ও কর্ণাটকের জেলা ও দায়রা আদালত।",
      highBody:
        "এলাহাবাদ, বোম্বে, কলকাতা, পাটনা, রাজস্থান, অন্ধ্রপ্রদেশ এবং কর্ণাটক (বেঙ্গালুরু, ধারওয়াড়, কলবুরগি) হাইকোর্ট।",
      supremeBody: "ভারতের সুপ্রিম কোর্ট, সিনিয়র অ্যাডভোকেট এবং অ্যাডভোকেট-অন-রেকর্ড।",
    },
    states: {
      "Uttar Pradesh": "উত্তর প্রদেশ",
      Maharashtra: "মহারাষ্ট্র",
      "West Bengal": "পশ্চিমবঙ্গ",
      Bihar: "বিহার",
      Rajasthan: "রাজস্থান",
      "Andhra Pradesh": "অন্ধ্রপ্রদেশ",
      Karnataka: "কর্ণাটক",
    },
    courts: {
      All: "সব",
      "District Court": "জেলা আদালত",
      "High Court": "উচ্চ আদালত",
      "Supreme Court": "সুপ্রিম কোর্ট",
    },
  },
  te: {
    topBarStatus: "సిస్టమ్ యాక్టివ్ • GPS సిద్ధం",
    nav: {
      radar: "రాడార్",
      courts: "కోర్టులు",
      directory: "జాబితా",
      tiers: "కోర్టు స్థాయిలు",
      contact: "సంప్రదించండి",
      bookCta: "సంప్రదింపు బుక్ చేయండి →",
    },
    hero: {
      kmRadar: "కి.మీ న్యాయవాదుల రాడార్",
      tagline: "ఖచ్చితమైన న్యాయ ప్రాతినిధ్యం. మీ పరిధిలోనే.",
      body: "జిల్లా కోర్టులు, అలహాబాద్, బాంబే, కలకత్తా, పాట్నా, రాజస్థాన్, ఆంధ్రప్రదేశ్ మరియు కర్ణాటక హైకోర్టులు అలాగే సుప్రీంకోర్టు న్యాయవాదులను మీ ప్రదేశం నుండి దూరం ఆధారంగా కనుగొనండి.",
      enableRadar: "లైవ్ లొకేషన్ రాడార్ ఆన్ చేయండి",
      browseDirectory: "జాబితా చూడండి →",
    },
    region: {
      chooseDistrict: "లేదా మీ జిల్లాను ఎంచుకోండి",
      chooseCity: "లేదా మీ నగరాన్ని ఎంచుకోండి",
      allUP: "ఉత్తరప్రదేశ్‌లోని మొత్తం 75 జిల్లాలు…",
      moreMH: "మహారాష్ట్రలోని ఇతర నగరాలు…",
      moreWB: "పశ్చిమ బెంగాల్‌లోని ఇతర నగరాలు…",
      moreBR: "బీహార్‌లోని ఇతర నగరాలు…",
      moreRJ: "రాజస్థాన్‌లోని ఇతర నగరాలు…",
      moreAP: "ఆంధ్రప్రదేశ్‌లోని ఇతర నగరాలు…",
      moreKA: "కర్ణాటకలోని ఇతర నగరాలు…",
    },
    dir: {
      kicker: "న్యాయవాదుల జాబితా • యూపీ, మహారాష్ట్ర, బెంగాల్, బీహార్, రాజస్థాన్, ఏపీ & కర్ణాటక",
      heading: "మీ సమీపంలోని న్యాయవాదులను కనుగొనండి",
      disclaimerPrefix:
        "ఈ జాబితా పబ్లిక్ హైకోర్టు రోల్స్ మరియు బార్ కౌన్సిల్ రికార్డుల నుండి సేకరించబడింది. ఇందులో పేరు ఉండటం సిఫార్సు కాదు మరియు జాబితాలోని న్యాయవాదులు ",
      disclaimerSuffix: " తో అనుబంధం కలిగి లేరు. సంప్రదించే ముందు న్యాయవాది ప్రస్తుత స్థితిని నిర్ధారించుకోండి.",
      stateLabel: "రాష్ట్రం",
      enableRadar: "లైవ్ లొకేషన్ రాడార్ ఆన్ చేయండి",
      searchRadius: "శోధన పరిధి",
      fromPrefix: "నుండి:",
      radiusHint: "దూరం ఫిల్టర్ కోసం ఒక ప్రదేశాన్ని ఎంచుకోండి",
      searchPlaceholder: "పేరు లేదా ఎన్‌రోల్‌మెంట్ నంబర్ ద్వారా శోధించండి",
      courtLevel: "కోర్టు స్థాయి",
      minPractice: "కనీస అనుభవం",
      districtBench: "జిల్లా / బెంచ్",
      all: "అన్నీ",
      districtSoon: "జిల్లా త్వరలో",
      foundOne: "న్యాయవాది కనుగొనబడ్డారు",
      foundMany: "మంది న్యాయవాదులు కనుగొనబడ్డారు",
      withinKm: "లోపల",
      sort: "క్రమం",
      experience: "అనుభవం",
      distance: "దూరం",
      unplacedOne: "న్యాయవాది చూపబడలేదు: ఖచ్చితమైన ప్రదేశం త్వరలో అందుబాటులో ఉంటుంది.",
      unplacedMany: "మంది న్యాయవాదులు చూపబడలేదు: ఖచ్చితమైన ప్రదేశం త్వరలో అందుబాటులో ఉంటుంది.",
      noMatchTitle: "ఈ ఫిల్టర్‌లకు సరిపోయే న్యాయవాదులు ఇంకా లేరు",
      noMatchBody: "మరింత మంది న్యాయవాదులు త్వరలో చేర్చబడతారు. పరిధిని పెంచండి లేదా ఫిల్టర్‌లను తొలగించండి.",
      clearFilters: "ఫిల్టర్‌లను తొలగించండి",
      showMore: "మరిన్ని చూడండి",
      remaining: "మిగిలినవి",
      moreCourtSoonPrefix: "మరింత మంది ",
      moreCourtSoonSuffix: " న్యాయవాదులు త్వరలో అందుబాటులోకి వస్తారు.",
      mhNote:
        "బాంబే హైకోర్టు పబ్లిక్ జాబితాలలో ఎన్‌రోల్‌మెంట్ సంవత్సరం దాచబడింది (MAH/XXXX/XXXX), మరియు సీనియర్ అడ్వకేట్ / బార్ కౌన్సిల్ నోటిఫికేషన్లలో నంబర్లు ప్రచురించబడవు.",
      wbNote:
        "కలకత్తా హైకోర్టు సీనియర్ అడ్వకేట్లు (నవంబర్ 2024), ప్యానెల్ సభ్యులు మరియు సుప్రీంకోర్టు న్యాయవాదులు ఇందులో ఉన్నారు.",
      brNote:
        "పాట్నా హైకోర్టు సీనియర్ అడ్వకేట్లు (జనవరి 2025 బ్యాచ్) మరియు బీహార్ బార్ కౌన్సిల్ న్యాయవాదులు ఇందులో ఉన్నారు.",
      rjNote:
        "రాజస్థాన్ హైకోర్టు (జోధ్‌పూర్ & జైపూర్ బెంచ్) సీనియర్ అడ్వకేట్లు మరియు రూల్స్ 2026 దరఖాస్తుదారులు పూర్తి ఎన్‌రోల్‌మెంట్ నంబర్లతో (R/XXXX/YYYY) ఉన్నారు.",
      apNote:
        "ఆంధ్రప్రదేశ్ హైకోర్టు (అమరావతి) సీనియర్ అడ్వకేట్లు, బార్ కౌన్సిల్ ఆఫ్ ఆంధ్రప్రదేశ్ సభ్యులు (2026) మరియు COP ధృవీకరించబడిన న్యాయవాదులు ఇందులో ఉన్నారు. ప్రచురించబడిన చోట పూర్తి AP/XXXX/YYYY నంబర్లు చూపబడ్డాయి.",
      kaNote:
        "కర్ణాటక హైకోర్టు (బెంగళూరు, ధార్వాడ్ & కలబురిగి బెంచ్‌లు) సీనియర్ అడ్వకేట్లు మరియు KSBC సభ్యులు ఇందులో ఉన్నారు. కోర్టు ఉత్తర్వులలో ఉన్న KAR/XXXX/YYYY నంబర్లు చూపబడ్డాయి.",
      geoUnsupported: "ఈ బ్రౌజర్‌లో లొకేషన్ సపోర్ట్ లేదు. క్రింది నుండి ప్రదేశాన్ని ఎంచుకోండి.",
      geoLocating: "లొకేషన్ గుర్తిస్తున్నాము…",
      geoOutside:
        "మీరు యూపీ, మహారాష్ట్ర, పశ్చిమ బెంగాల్, బీహార్, రాజస్థాన్, ఆంధ్రప్రదేశ్ మరియు కర్ణాటక వెలుపల ఉన్నట్లు కనిపిస్తోంది. ప్రస్తుతం ఈ ఏడు రాష్ట్రాలకు మాత్రమే శోధన ఉంది. క్రింది నుండి ప్రదేశాన్ని ఎంచుకోండి.",
      geoActive: "లైవ్ లొకేషన్ యాక్టివ్",
      geoDenied: "లొకేషన్ అనుమతి నిరాకరించబడింది. క్రింది నుండి ప్రదేశాన్ని ఎంచుకోండి.",
      geoFailed: "మీ లొకేషన్ గుర్తించలేకపోయాము. క్రింది నుండి ప్రదేశాన్ని ఎంచుకోండి.",
      yrsSuffix: "+ సం.",
    },
    card: {
      publicRoll: "పబ్లిక్ జాబితా",
      empanelment: "ప్యానెల్ జాబితా",
      kmAway: "కి.మీ దూరంలో",
      chooseLocationForDist: "దూరం చూడటానికి ప్రదేశాన్ని ఎంచుకోండి",
      exactLocation: "ఖచ్చితమైన ప్రదేశం:",
      enrolmentNo: "ఎన్‌రోల్‌మెంట్ నం.",
      practice: "అనుభవం",
      court: "కోర్టు",
      district: "జిల్లా",
      source: "మూలం:",
      requestConsult: "సంప్రదింపు కోరండి",
    },
    tiers: {
      kicker: "కోర్టు స్థాయిలు",
      heading: "మూడు కోర్టు స్థాయిలు, ఒకే రాడార్",
      listed: "న్యాయవాదులు జాబితాలో ఉన్నారు",
      moreAdvocates: "మరింత మంది న్యాయవాదులు:",
      districtBody:
        "ఉత్తరప్రదేశ్, మహారాష్ట్ర, పశ్చిమ బెంగాల్, బీహార్, రాజస్థాన్, ఆంధ్రప్రదేశ్ మరియు కర్ణాటకలోని జిల్లా & సెషన్స్ కోర్టులు.",
      highBody:
        "అలహాబాద్, బాంబే, కలకత్తా, పాట్నా, రాజస్థాన్, ఆంధ్రప్రదేశ్ మరియు కర్ణాటక (బెంగళూరు, ధార్వాడ్, కలబురిగి) హైకోర్టులు.",
      supremeBody: "భారత సుప్రీంకోర్టు, సీనియర్ అడ్వకేట్ మరియు అడ్వకేట్-ఆన్-రికార్డ్ సేవలు.",
    },
    states: {
      "Uttar Pradesh": "ఉత్తరప్రదేశ్",
      Maharashtra: "మహారాష్ట్ర",
      "West Bengal": "పశ్చిమ బెంగాల్",
      Bihar: "బీహార్",
      Rajasthan: "రాజస్థాన్",
      "Andhra Pradesh": "ఆంధ్రప్రదేశ్",
      Karnataka: "కర్ణాటక",
    },
    courts: {
      All: "అన్నీ",
      "District Court": "జిల్లా కోర్టు",
      "High Court": "హైకోర్టు",
      "Supreme Court": "సుప్రీంకోర్టు",
    },
  },
  kn: {
    topBarStatus: "ಸಿಸ್ಟಮ್ ಸಕ್ರಿಯ • GPS ಸಿದ್ಧ",
    nav: {
      radar: "ರಾಡಾರ್",
      courts: "ನ್ಯಾಯಾಲಯಗಳು",
      directory: "ಪಟ್ಟಿ",
      tiers: "ನ್ಯಾಯಾಲಯ ಮಟ್ಟ",
      contact: "ಸಂಪರ್ಕ",
      bookCta: "ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡಿ →",
    },
    hero: {
      kmRadar: "ಕಿ.ಮೀ ವಕೀಲರ ರಾಡಾರ್",
      tagline: "ನಿಖರವಾದ ಕಾನೂನು ಪ್ರಾತಿನಿಧ್ಯ. ನಿಮ್ಮ ವ್ಯಾಪ್ತಿಯೊಳಗೆ.",
      body: "ಜಿಲ್ಲಾ ನ್ಯಾಯಾಲಯಗಳು, ಅಲಹಾಬಾದ್, ಬಾಂಬೆ, ಕಲ್ಕತ್ತಾ, ಪಾಟ್ನಾ, ರಾಜಸ್ಥಾನ, ಆಂಧ್ರಪ್ರದೇಶ ಮತ್ತು ಕರ್ನಾಟಕ ಹೈಕೋರ್ಟ್ ಹಾಗೂ ಸುಪ್ರೀಂ ಕೋರ್ಟ್ ವಕೀಲರನ್ನು ನಿಮ್ಮ ಸ್ಥಳದಿಂದ ದೂರದ ಆಧಾರದ ಮೇಲೆ ಹುಡುಕಿ.",
      enableRadar: "ಲೈವ್ ಲೊಕೇಶನ್ ರಾಡಾರ್ ಆನ್ ಮಾಡಿ",
      browseDirectory: "ಪಟ್ಟಿ ನೋಡಿ →",
    },
    region: {
      chooseDistrict: "ಅಥವಾ ನಿಮ್ಮ ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      chooseCity: "ಅಥವಾ ನಿಮ್ಮ ನಗರವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      allUP: "ಉತ್ತರ ಪ್ರದೇಶದ ಎಲ್ಲಾ 75 ಜಿಲ್ಲೆಗಳು…",
      moreMH: "ಮಹಾರಾಷ್ಟ್ರದ ಇತರ ನಗರಗಳು…",
      moreWB: "ಪಶ್ಚಿಮ ಬಂಗಾಳದ ಇತರ ನಗರಗಳು…",
      moreBR: "ಬಿಹಾರದ ಇತರ ನಗರಗಳು…",
      moreRJ: "ರಾಜಸ್ಥಾನದ ಇತರ ನಗರಗಳು…",
      moreAP: "ಆಂಧ್ರಪ್ರದೇಶದ ಇತರ ನಗರಗಳು…",
      moreKA: "ಕರ್ನಾಟಕದ ಇತರ ನಗರಗಳು…",
    },
    dir: {
      kicker: "ವಕೀಲರ ಪಟ್ಟಿ • ಯುಪಿ, ಮಹಾರಾಷ್ಟ್ರ, ಬಂಗಾಳ, ಬಿಹಾರ, ರಾಜಸ್ಥಾನ, ಆಂಧ್ರ & ಕರ್ನಾಟಕ",
      heading: "ನಿಮ್ಮ ಹತ್ತಿರದ ವಕೀಲರನ್ನು ಹುಡುಕಿ",
      disclaimerPrefix:
        "ಈ ಪಟ್ಟಿಯನ್ನು ಸಾರ್ವಜನಿಕ ಹೈಕೋರ್ಟ್ ರೋಲ್‌ಗಳು ಮತ್ತು ಬಾರ್ ಕೌನ್ಸಿಲ್ ದಾಖಲೆಗಳಿಂದ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ. ಪಟ್ಟಿಯಲ್ಲಿರುವುದು ಶಿಫಾರಸು ಅಲ್ಲ ಮತ್ತು ಪಟ್ಟಿ ಮಾಡಲಾದ ವಕೀಲರು ",
      disclaimerSuffix: " ಜೊತೆ ಸಂಬಂಧ ಹೊಂದಿಲ್ಲ. ಸಂಪರ್ಕಿಸುವ ಮೊದಲು ವಕೀಲರ ಪ್ರಸ್ತುತ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
      stateLabel: "ರಾಜ್ಯ",
      enableRadar: "ಲೈವ್ ಲೊಕೇಶನ್ ರಾಡಾರ್ ಆನ್ ಮಾಡಿ",
      searchRadius: "ಹುಡುಕಾಟ ವ್ಯಾಪ್ತಿ",
      fromPrefix: "ಸ್ಥಳದಿಂದ:",
      radiusHint: "ದೂರದ ಫಿಲ್ಟರ್ ಬಳಸಲು ಒಂದು ಸ್ಥಳವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      searchPlaceholder: "ಹೆಸರು ಅಥವಾ ನೋಂದಣಿ ಸಂಖ್ಯೆಯಿಂದ ಹುಡುಕಿ",
      courtLevel: "ನ್ಯಾಯಾಲಯ ಮಟ್ಟ",
      minPractice: "ಕನಿಷ್ಠ ಅನುಭವ",
      districtBench: "ಜಿಲ್ಲೆ / ಪೀಠ",
      all: "ಎಲ್ಲಾ",
      districtSoon: "ಜಿಲ್ಲೆ ಶೀಘ್ರದಲ್ಲೇ",
      foundOne: "ವಕೀಲರು ಸಿಕ್ಕಿದ್ದಾರೆ",
      foundMany: "ವಕೀಲರು ಸಿಕ್ಕಿದ್ದಾರೆ",
      withinKm: "ಒಳಗೆ",
      sort: "ಕ್ರಮ",
      experience: "ಅನುಭವ",
      distance: "ದೂರ",
      unplacedOne: "ವಕೀಲರನ್ನು ತೋರಿಸಲಾಗಿಲ್ಲ: ನಿಖರವಾದ ಸ್ಥಳ ಶೀಘ್ರದಲ್ಲೇ ಲಭ್ಯವಾಗುತ್ತದೆ.",
      unplacedMany: "ವಕೀಲರನ್ನು ತೋರಿಸಲಾಗಿಲ್ಲ: ನಿಖರವಾದ ಸ್ಥಳ ಶೀಘ್ರದಲ್ಲೇ ಲಭ್ಯವಾಗುತ್ತದೆ.",
      noMatchTitle: "ಈ ಫಿಲ್ಟರ್‌ಗಳಿಗೆ ಹೊಂದುವ ವಕೀಲರು ಇನ್ನೂ ಸಿಕ್ಕಿಲ್ಲ",
      noMatchBody: "ಇನ್ನಷ್ಟು ವಕೀಲರು ಶೀಘ್ರದಲ್ಲೇ ಸೇರಲಿದ್ದಾರೆ. ವ್ಯಾಪ್ತಿ ಹೆಚ್ಚಿಸಿ ಅಥವಾ ಫಿಲ್ಟರ್ ತೆಗೆಯಿರಿ.",
      clearFilters: "ಫಿಲ್ಟರ್ ತೆಗೆಯಿರಿ",
      showMore: "ಇನ್ನಷ್ಟು ನೋಡಿ",
      remaining: "ಉಳಿದಿವೆ",
      moreCourtSoonPrefix: "ಇನ್ನಷ್ಟು ",
      moreCourtSoonSuffix: " ವಕೀಲರು ಶೀಘ್ರದಲ್ಲೇ ಲಭ್ಯ.",
      mhNote:
        "ಬಾಂಬೆ ಹೈಕೋರ್ಟ್ ಸಾರ್ವಜನಿಕ ಪಟ್ಟಿಗಳಲ್ಲಿ ನೋಂದಣಿ ವರ್ಷವನ್ನು ಮರೆಮಾಡಲಾಗಿದೆ (MAH/XXXX/XXXX), ಮತ್ತು ಹಿರಿಯ ವಕೀಲರ ಪ್ರಕಟಣೆಗಳಲ್ಲಿ ಸಂಖ್ಯೆಗಳನ್ನು ಪ್ರಕಟಿಸಲಾಗುವುದಿಲ್ಲ.",
      wbNote:
        "ಕಲ್ಕತ್ತಾ ಹೈಕೋರ್ಟ್ ಹಿರಿಯ ವಕೀಲರು (ನವೆಂಬರ್ 2024), ಪ್ಯಾನೆಲ್ ಸದಸ್ಯರು ಮತ್ತು ಸುಪ್ರೀಂ ಕೋರ್ಟ್ ವಕೀಲರು ಇದರಲ್ಲಿ ಸೇರಿದ್ದಾರೆ.",
      brNote:
        "ಪಾಟ್ನಾ ಹೈಕೋರ್ಟ್ ಹಿರಿಯ ವಕೀಲರು (ಜನವರಿ 2025 ಬ್ಯಾಚ್) ಮತ್ತು ಬಿಹಾರ ಬಾರ್ ಕೌನ್ಸಿಲ್ ವಕೀಲರು ಇದರಲ್ಲಿ ಸೇರಿದ್ದಾರೆ.",
      rjNote:
        "ರಾಜಸ್ಥಾನ ಹೈಕೋರ್ಟ್ (ಜೋಧಪುರ ಮತ್ತು ಜೈಪುರ ಪೀಠ) ಹಿರಿಯ ವಕೀಲರು ಹಾಗೂ ನಿಯಮ 2026 ಅರ್ಜಿದಾರರು ಪೂರ್ಣ ನೋಂದಣಿ ಸಂಖ್ಯೆಗಳೊಂದಿಗೆ (R/XXXX/YYYY) ಇದ್ದಾರೆ.",
      apNote:
        "ಆಂಧ್ರಪ್ರದೇಶ ಹೈಕೋರ್ಟ್ (ಅಮರಾವತಿ) ಹಿರಿಯ ವಕೀಲರು, ಬಾರ್ ಕೌನ್ಸಿಲ್ ಸದಸ್ಯರು ಮತ್ತು ಪ್ರಮಾಣೀಕೃತ ವಕೀಲರು ಇದರಲ್ಲಿ ಸೇರಿದ್ದಾರೆ.",
      kaNote:
        "ಕರ್ನಾಟಕ ಹೈಕೋರ್ಟ್ (ಬೆಂಗಳೂರು, ಧಾರವಾಡ ಮತ್ತು ಕಲಬುರಗಿ ಪೀಠಗಳು) ನಿಯೋಜಿತ ಹಿರಿಯ ವಕೀಲರು ಹಾಗೂ ಕರ್ನಾಟಕ ರಾಜ್ಯ ಬಾರ್ ಕೌನ್ಸಿಲ್ (KSBC) ಚುನಾಯಿತ ಸದಸ್ಯರು ಸೇರಿದ್ದಾರೆ. ನ್ಯಾಯಾಲಯದ ಆದೇಶಗಳಲ್ಲಿ ಲಭ್ಯವಿರುವ KAR/XXXX/YYYY ನೋಂದಣಿ ಸಂಖ್ಯೆಗಳನ್ನು ತೋರಿಸಲಾಗಿದೆ.",
      geoUnsupported: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಲೊಕೇಶನ್ ಬೆಂಬಲವಿಲ್ಲ. ಕೆಳಗಿನಿಂದ ಸ್ಥಳ ಆಯ್ಕೆಮಾಡಿ.",
      geoLocating: "ಸ್ಥಳ ಹುಡುಕಲಾಗುತ್ತಿದೆ…",
      geoOutside:
        "ನೀವು ಯುಪಿ, ಮಹಾರಾಷ್ಟ್ರ, ಪಶ್ಚಿಮ ಬಂಗಾಳ, ಬಿಹಾರ, ರಾಜಸ್ಥಾನ, ಆಂಧ್ರಪ್ರದೇಶ ಮತ್ತು ಕರ್ನಾಟಕದ ಹೊರಗಿದ್ದೀರಿ ಎಂದು ತೋರುತ್ತದೆ. ಸದ್ಯಕ್ಕೆ ಈ ಏಳು ರಾಜ್ಯಗಳಿಗೆ ಮಾತ್ರ ಹುಡುಕಾಟವಿದೆ. ಕೆಳಗಿನಿಂದ ಸ್ಥಳ ಆಯ್ಕೆಮಾಡಿ.",
      geoActive: "ಲೈವ್ ಲೊಕೇಶನ್ ಸಕ್ರಿಯ",
      geoDenied: "ಲೊಕೇಶನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಕೆಳಗಿನಿಂದ ಸ್ಥಳ ಆಯ್ಕೆಮಾಡಿ.",
      geoFailed: "ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಓದಲಾಗಲಿಲ್ಲ. ಕೆಳಗಿನಿಂದ ಸ್ಥಳ ಆಯ್ಕೆಮಾಡಿ.",
      yrsSuffix: "+ ವರ್ಷ",
    },
    card: {
      publicRoll: "ಸಾರ್ವಜನಿಕ ಪಟ್ಟಿ",
      empanelment: "ಪ್ಯಾನೆಲ್ ಪಟ್ಟಿ",
      kmAway: "ಕಿ.ಮೀ ದೂರದಲ್ಲಿ",
      chooseLocationForDist: "ದೂರ ನೋಡಲು ಸ್ಥಳ ಆಯ್ಕೆಮಾಡಿ",
      exactLocation: "ನಿಖರ ಸ್ಥಳ:",
      enrolmentNo: "ನೋಂದಣಿ ಸಂಖ್ಯೆ",
      practice: "ಅನುಭವ",
      court: "ನ್ಯಾಯಾಲಯ",
      district: "ಜಿಲ್ಲೆ",
      source: "ಮೂಲ:",
      requestConsult: "ಸಮಾಲೋಚನೆ ಕೋರಿ",
    },
    tiers: {
      kicker: "ನ್ಯಾಯಾಲಯ ಮಟ್ಟ",
      heading: "ಮೂರು ನ್ಯಾಯಾಲಯ ಮಟ್ಟಗಳು, ಒಂದು ರಾಡಾರ್",
      listed: "ವಕೀಲರು ಪಟ್ಟಿ ಮಾಡಲಾಗಿದೆ",
      moreAdvocates: "ಇನ್ನಷ್ಟು ವಕೀಲರು:",
      districtBody:
        "ಉತ್ತರ ಪ್ರದೇಶ, ಮಹಾರಾಷ್ಟ್ರ, ಪಶ್ಚಿಮ ಬಂಗಾಳ, ಬಿಹಾರ, ರಾಜಸ್ಥಾನ, ಆಂಧ್ರಪ್ರದೇಶ ಮತ್ತು ಕರ್ನಾಟಕದ ಜಿಲ್ಲಾ ಮತ್ತು ಸತ್ರ ನ್ಯಾಯಾಲಯಗಳು.",
      highBody:
        "ಅಲಹಾಬಾದ್, ಬಾಂಬೆ, ಕಲ್ಕತ್ತಾ, ಪಾಟ್ನಾ, ರಾಜಸ್ಥಾನ, ಆಂಧ್ರಪ್ರದೇಶ ಮತ್ತು ಕರ್ನಾಟಕ (ಬೆಂಗಳೂರು, ಧಾರವಾಡ, ಕಲಬುರಗಿ) ಹೈಕೋರ್ಟ್‌ಗಳು.",
      supremeBody: "ಭಾರತದ ಸುಪ್ರೀಂ ಕೋರ್ಟ್, ಹಿರಿಯ ವಕೀಲರು ಮತ್ತು ಅಡ್ವೊಕೇಟ್-ಆನ್-ರೆಕಾರ್ಡ್ ಸೇವೆಗಳು.",
    },
    states: {
      "Uttar Pradesh": "ಉತ್ತರ ಪ್ರದೇಶ",
      Maharashtra: "ಮಹಾರಾಷ್ಟ್ರ",
      "West Bengal": "ಪಶ್ಚಿಮ ಬಂಗಾಳ",
      Bihar: "ಬಿಹಾರ",
      Rajasthan: "ರಾಜಸ್ಥಾನ",
      "Andhra Pradesh": "ಆಂಧ್ರಪ್ರದೇಶ",
      Karnataka: "ಕರ್ನಾಟಕ",
    },
    courts: {
      All: "ಎಲ್ಲಾ",
      "District Court": "ಜಿಲ್ಲಾ ನ್ಯಾಯಾಲಯ",
      "High Court": "ಹೈಕೋರ್ಟ್",
      "Supreme Court": "ಸುಪ್ರೀಂ ಕೋರ್ಟ್",
    },
  },
  bho: {
    topBarStatus: "सिस्टम चालू बा • GPS तैयार",
    nav: {
      radar: "रडार",
      courts: "अदालत",
      directory: "सूची",
      tiers: "अदालत स्तर",
      contact: "संपर्क",
      bookCta: "सलाह बुक करीं →",
    },
    hero: {
      kmRadar: "किमी वकील रडार",
      tagline: "सटीक कानूनी मदद। रउआ इलाका के भीतर।",
      body: "जिला अदालत, इलाहाबाद, बॉम्बे, कलकत्ता, पटना, राजस्थान, आंध्र प्रदेश आ कर्नाटक हाई कोर्ट आ सुप्रीम कोर्ट के वकील लोग के अपना जगह से दूरी के हिसाब से खोजीं।",
      enableRadar: "लाइव लोकेशन रडार चालू करीं",
      browseDirectory: "सूची देखीं →",
    },
    region: {
      chooseDistrict: "या अपन जिला चुनीं",
      chooseCity: "या अपन शहर चुनीं",
      allUP: "उत्तर प्रदेश के सभे 75 जिला…",
      moreMH: "महाराष्ट्र के अउरी शहर…",
      moreWB: "पश्चिम बंगाल के अउरी शहर…",
      moreBR: "बिहार के अउरी शहर…",
      moreRJ: "राजस्थान के अउरी शहर…",
      moreAP: "आंध्र प्रदेश के अउरी शहर…",
      moreKA: "कर्नाटक के अउरी शहर…",
    },
    dir: {
      kicker: "वकील सूची • यूपी, महाराष्ट्र, बंगाल, बिहार, राजस्थान, आंध्र आ कर्नाटक",
      heading: "अपना नजदीक वकील खोजीं",
      disclaimerPrefix:
        "ई सूची सार्वजनिक हाई कोर्ट आ बार काउंसिल के रिकॉर्ड से लिहल गइल बा। एमे नाम होखल कवनो सिफारिश नइखे आ सूची के वकील लोग ",
      disclaimerSuffix: " से जुड़ल नइखन। केस देवे से पहिले वकील के मौजूदा जानकारी जरूर जाँच लीं।",
      stateLabel: "राज्य",
      enableRadar: "लाइव लोकेशन रडार चालू करीं",
      searchRadius: "खोज के दायरा",
      fromPrefix: "जगह से:",
      radiusHint: "दूरी फिल्टर खातिर कवनो जगह चुनीं",
      searchPlaceholder: "नाम या रजिस्ट्रेशन नंबर से खोजीं",
      courtLevel: "अदालत स्तर",
      minPractice: "कम से कम अनुभव",
      districtBench: "जिला / बेंच",
      all: "सभे",
      districtSoon: "जिला जल्दी आई",
      foundOne: "वकील मिललें",
      foundMany: "वकील मिललें",
      withinKm: "के भीतर",
      sort: "क्रम",
      experience: "अनुभव",
      distance: "दूरी",
      unplacedOne: "वकील नइखन देखावल गइल: सटीक जगह जल्दी आई।",
      unplacedMany: "वकील नइखन देखावल गइल: सटीक जगह जल्दी आई।",
      noMatchTitle: "ई फिल्टर में कवनो वकील नइखन मिलल",
      noMatchBody: "अउरी वकील लोग जल्दी जुड़िहें। दूरी बढ़ाईं या फिल्टर हटाईं।",
      clearFilters: "फिल्टर हटाईं",
      showMore: "अउरी देखीं",
      remaining: "बाकी",
      moreCourtSoonPrefix: "अउरी ",
      moreCourtSoonSuffix: " के वकील जल्दी जुटत बाड़ें।",
      mhNote:
        "बॉम्बे हाई कोर्ट के सार्वजनिक सूची में रजिस्ट्रेशन के साल छिपावल बा (MAH/XXXX/XXXX), आ सीनियर वकील सूची में नंबर प्रकाशित ना होला।",
      wbNote:
        "कलकत्ता हाई कोर्ट के सीनियर वकील (नवंबर 2024), पैनल सदस्य आ सुप्रीम कोर्ट के वकील शामिल बाड़ें।",
      brNote:
        "पटना हाई कोर्ट के सीनियर वकील (जनवरी 2025 बैच) आ बिहार बार काउंसिल के वकील शामिल बाड़ें। सार्वजनिक सूचना में रजिस्ट्रेशन नंबर ना छपेला।",
      rjNote:
        "राजस्थान हाई कोर्ट (जोधपुर आ जयपुर बेंच) के सीनियर वकील आ नियम 2026 के आवेदक पूरा रजिस्ट्रेशन नंबर (R/XXXX/YYYY) के साथ शामिल बाड़ें।",
      apNote:
        "आंध्र प्रदेश हाई कोर्ट (अमरावती) के सीनियर वकील, बार काउंसिल सदस्य आ सत्यापित वकील शामिल बाड़ें। जहाँ छपल बा, पूरा AP/XXXX/YYYY नंबर देखावल गइल बा।",
      kaNote:
        "कर्नाटक हाई कोर्ट (बेंगलुरु, धारवाड़ आ कलबुर्गी बेंच) के सीनियर वकील आ कर्नाटक बार काउंसिल के सदस्य शामिल बाड़ें।",
      geoUnsupported: "रउआ ब्राउज़र में लोकेशन सपोर्ट नइखे। नीचे से जगह चुनीं।",
      geoLocating: "लोकेशन खोजा रहल बा…",
      geoOutside:
        "रउआ यूपी, महाराष्ट्र, पश्चिम बंगाल, बिहार, राजस्थान, आंध्र प्रदेश आ कर्नाटक से बाहर लागत बानी। अभी खोज एही सात राज्य खातिर बा। नीचे से जगह चुनीं।",
      geoActive: "लाइव लोकेशन चालू बा",
      geoDenied: "लोकेशन के इजाजत ना मिलल। नीचे से जगह चुनीं।",
      geoFailed: "लोकेशन ना मिल पावल। नीचे से जगह चुनीं।",
      yrsSuffix: "+ साल",
    },
    card: {
      publicRoll: "सरकारी सूची",
      empanelment: "पैनल सूची",
      kmAway: "किमी दूर",
      chooseLocationForDist: "दूरी देखे खातिर जगह चुनीं",
      exactLocation: "सटीक जगह:",
      enrolmentNo: "रजिस्ट्रेशन नंबर",
      practice: "अनुभव",
      court: "अदालत",
      district: "जिला",
      source: "स्रोत:",
      requestConsult: "सलाह खातिर संपर्क करीं",
    },
    tiers: {
      kicker: "अदालत के स्तर",
      heading: "तीन अदालत स्तर, एगो रडार",
      listed: "वकील सूचीबद्ध",
      moreAdvocates: "अउरी वकील:",
      districtBody: "उत्तर प्रदेश, महाराष्ट्र, पश्चिम बंगाल, बिहार, राजस्थान, आंध्र प्रदेश आ कर्नाटक के जिला आ सत्र अदालत।",
      highBody:
        "इलाहाबाद, बॉम्बे, कलकत्ता, पटना, राजस्थान, आंध्र प्रदेश आ कर्नाटक (बेंगलुरु, धारवाड़, कलबुर्गी) हाई कोर्ट।",
      supremeBody: "भारत के सुप्रीम कोर्ट, सीनियर एडवोकेट आ एडवोकेट-ऑन-रिकॉर्ड।",
    },
    states: {
      "Uttar Pradesh": "उत्तर प्रदेश",
      Maharashtra: "महाराष्ट्र",
      "West Bengal": "पश्चिम बंगाल",
      Bihar: "बिहार",
      Rajasthan: "राजस्थान",
      "Andhra Pradesh": "आंध्र प्रदेश",
      Karnataka: "कर्नाटक",
    },
    courts: {
      All: "सभे",
      "District Court": "जिला अदालत",
      "High Court": "हाई कोर्ट",
      "Supreme Court": "सुप्रीम कोर्ट",
    },
  },
  mai: {
    topBarStatus: "सिस्टम सक्रिय अछि • GPS तैयार",
    nav: {
      radar: "रडार",
      courts: "न्यायालय",
      directory: "सूची",
      tiers: "न्यायालय स्तर",
      contact: "संपर्क",
      bookCta: "परामर्श बुक करू →",
    },
    hero: {
      kmRadar: "किमी अधिवक्ता रडार",
      tagline: "सटीक कानूनी प्रतिनिधित्व। अहाँक क्षेत्रक भीतर।",
      body: "जिला न्यायालय, इलाहाबाद, बॉम्बे, कलकत्ता, पटना, राजस्थान, आंध्र प्रदेश आ कर्नाटक उच्च न्यायालय तथा सर्वोच्च न्यायालयक वकील केँ अपन स्थान सँ दूरीक अनुसार ताकू।",
      enableRadar: "लाइव लोकेशन रडार चालू करू",
      browseDirectory: "सूची देखू →",
    },
    region: {
      chooseDistrict: "वा अपन जिला चुनू",
      chooseCity: "वा अपन शहर चुनू",
      allUP: "उत्तर प्रदेशक सभ 75 जिला…",
      moreMH: "महाराष्ट्रक आर शहर…",
      moreWB: "पश्चिम बंगालक आर शहर…",
      moreBR: "बिहारक आर शहर…",
      moreRJ: "राजस्थानक आर शहर…",
      moreAP: "आंध्र प्रदेशक आर शहर…",
      moreKA: "कर्नाटकक आर शहर…",
    },
    dir: {
      kicker: "अधिवक्ता सूची • यूपी, महाराष्ट्र, बंगाल, बिहार, राजस्थान, आंध्र आ कर्नाटक",
      heading: "अपना लगक वकील ताकू",
      disclaimerPrefix:
        "ई सूची सार्वजनिक उच्च न्यायालय आ बार काउंसिलक अभिलेख सँ संकलित अछि। एहि मे नाम भेनाइ कोनो अनुशंसा नहि अछि आ सूचीबद्ध वकील ",
      disclaimerSuffix: " सँ संबद्ध नहि छथि। नियुक्ति सँ पहिने वकीलक वर्तमान स्थिति जाँचि ली।",
      stateLabel: "राज्य",
      enableRadar: "लाइव लोकेशन रडार चालू करू",
      searchRadius: "ताकबाक दायरा",
      fromPrefix: "स्थान सँ:",
      radiusHint: "दूरी फ़िल्टर लेल कोनो स्थान चुनू",
      searchPlaceholder: "नाम वा पंजीकरण संख्या सँ ताकू",
      courtLevel: "न्यायालय स्तर",
      minPractice: "न्यूनतम अनुभव",
      districtBench: "जिला / पीठ",
      all: "सभ",
      districtSoon: "जिला शीघ्र",
      foundOne: "वकील भेटलाह",
      foundMany: "वकील भेटलाह",
      withinKm: "के भीतर",
      sort: "क्रम",
      experience: "अनुभव",
      distance: "दूरी",
      unplacedOne: "वकील नहि देखायल गेल: सटीक स्थान शीघ्र उपलब्ध।",
      unplacedMany: "वकील नहि देखायल गेल: सटीक स्थान शीघ्र उपलब्ध।",
      noMatchTitle: "ई फ़िल्टर मे कोनो वकील नहि भेटलाह",
      noMatchBody: "आर वकील शीघ्र जुड़ताह। दायरा बढ़ाउ वा फ़िल्टर हटाउ।",
      clearFilters: "फ़िल्टर हटाउ",
      showMore: "आर देखू",
      remaining: "शेष",
      moreCourtSoonPrefix: "आर ",
      moreCourtSoonSuffix: " वकील शीघ्र उपलब्ध।",
      mhNote:
        "बॉम्बे उच्च न्यायालयक सार्वजनिक सूची मे पंजीकरण वर्ष छिपाओल अछि (MAH/XXXX/XXXX), आ वरिष्ठ वकीलक अधिसूचना मे नंबर प्रकाशित नहि होइत अछि।",
      wbNote:
        "कलकत्ता उच्च न्यायालयक वरिष्ठ वकील (नवंबर 2024), पैनल सदस्य आ सर्वोच्च न्यायालयक वकील शामिल छथि।",
      brNote:
        "पटना उच्च न्यायालयक वरिष्ठ वकील (जनवरी 2025 बैच) आ बिहार राज्य बार काउंसिलक वकील शामिल छथि। सार्वजनिक सूचना मे पंजीकरण नंबर प्रकाशित नहि होइत अछि।",
      rjNote:
        "राजस्थान उच्च न्यायालय (जोधपुर आ जयपुर पीठ) क वरिष्ठ वकील आ नियम 2026 क आवेदक पूर्ण पंजीकरण संख्या (R/XXXX/YYYY) सहित शामिल छथि।",
      apNote:
        "आंध्र प्रदेश उच्च न्यायालय (अमरावती) क वरिष्ठ वकील, बार काउंसिल सदस्य आ सत्यापित वकील शामिल छथि। जतय प्रकाशित अछि, पूर्ण AP/XXXX/YYYY संख्या देल गेल अछि।",
      kaNote:
        "कर्नाटक उच्च न्यायालय (बेंगलुरु, धारवाड़ आ कलबुर्गी पीठ) क वरिष्ठ वकील आ केएसबीसी सदस्य शामिल छथि।",
      geoUnsupported: "ई ब्राउज़र मे लोकेशन समर्थित नहि अछि। नीचाँ सँ स्थान चुनू।",
      geoLocating: "लोकेशन ताकल जा रहल अछि…",
      geoOutside:
        "अहाँ यूपी, महाराष्ट्र, पश्चिम बंगाल, बिहार, राजस्थान, आंध्र प्रदेश आ कर्नाटक सँ बाहर बुझा रहल छी। एखन खोज एहि सात राज्य लेल अछि। नीचाँ सँ स्थान चुनू।",
      geoActive: "लाइव लोकेशन सक्रिय अछि",
      geoDenied: "लोकेशनक अनुमति नहि देल गेल। नीचाँ सँ स्थान चुनू।",
      geoFailed: "अहाँक लोकेशन प्राप्त नहि भऽ सकल। नीचाँ सँ स्थान चुनू।",
      yrsSuffix: "+ वर्ष",
    },
    card: {
      publicRoll: "सार्वजनिक सूची",
      empanelment: "पैनल सूची",
      kmAway: "किमी दूर",
      chooseLocationForDist: "दूरी देखबाक लेल स्थान चुनू",
      exactLocation: "सटीक स्थान:",
      enrolmentNo: "पंजीकरण संख्या",
      practice: "अनुभव",
      court: "न्यायालय",
      district: "जिला",
      source: "स्रोत:",
      requestConsult: "परामर्श लेल अनुरोध करू",
    },
    tiers: {
      kicker: "न्यायालय स्तर",
      heading: "तीन न्यायालय स्तर, एक रडार",
      listed: "वकील सूचीबद्ध",
      moreAdvocates: "आर वकील:",
      districtBody: "उत्तर प्रदेश, महाराष्ट्र, पश्चिम बंगाल, बिहार, राजस्थान, आंध्र प्रदेश आ कर्नाटकक जिला एवं सत्र न्यायालय।",
      highBody:
        "इलाहाबाद, बॉम्बे, कलकत्ता, पटना, राजस्थान, आंध्र प्रदेश आ कर्नाटक (बेंगलुरु, धारवाड़, कलबुर्गी) उच्च न्यायालय।",
      supremeBody: "भारतक सर्वोच्च न्यायालय, वरिष्ठ अधिवक्ता आ एडवोकेट-ऑन-रिकॉर्ड।",
    },
    states: {
      "Uttar Pradesh": "उत्तर प्रदेश",
      Maharashtra: "महाराष्ट्र",
      "West Bengal": "पश्चिम बंगाल",
      Bihar: "बिहार",
      Rajasthan: "राजस्थान",
      "Andhra Pradesh": "आंध्र प्रदेश",
      Karnataka: "कर्नाटक",
    },
    courts: {
      All: "सभ",
      "District Court": "जिला न्यायालय",
      "High Court": "उच्च न्यायालय",
      "Supreme Court": "सर्वोच्च न्यायालय",
    },
  },
  mag: {
    topBarStatus: "सिस्टम चालू हइ • GPS तैयार",
    nav: {
      radar: "रडार",
      courts: "अदालत",
      directory: "सूची",
      tiers: "अदालत स्तर",
      contact: "संपर्क",
      bookCta: "सलाह बुक करूँ →",
    },
    hero: {
      kmRadar: "किमी वकील रडार",
      tagline: "सटीक कानूनी मदद। अपने के इलाका के भीतर।",
      body: "जिला अदालत, इलाहाबाद, बॉम्बे, कलकत्ता, पटना, राजस्थान, आंध्र प्रदेश आउ कर्नाटक हाई कोर्ट आउ सुप्रीम कोर्ट के वकील के अपन जगह से दूरी के हिसाब से खोजूँ।",
      enableRadar: "लाइव लोकेशन रडार चालू करूँ",
      browseDirectory: "सूची देखूँ →",
    },
    region: {
      chooseDistrict: "या अपन जिला चुनूँ",
      chooseCity: "या अपन शहर चुनूँ",
      allUP: "उत्तर प्रदेश के सब 75 जिला…",
      moreMH: "महाराष्ट्र के अउर शहर…",
      moreWB: "पश्चिम बंगाल के अउर शहर…",
      moreBR: "बिहार के अउर शहर…",
      moreRJ: "राजस्थान के अउर शहर…",
      moreAP: "आंध्र प्रदेश के अउर शहर…",
      moreKA: "कर्नाटक के अउर शहर…",
    },
    dir: {
      kicker: "वकील सूची • यूपी, महाराष्ट्र, बंगाल, बिहार, राजस्थान, आंध्र आउ कर्नाटक",
      heading: "अपन नजदीक वकील खोजूँ",
      disclaimerPrefix:
        "ई सूची सार्वजनिक हाई कोर्ट आउ बार काउंसिल के रिकॉर्ड से बनल हइ। एमे नाम रहला से कोनो सिफारिश न हइ आउ सूची के वकील ",
      disclaimerSuffix: " से जुड़ल न हथिन। बात करे से पहिले वकील के जानकारी जाँच लिहूँ।",
      stateLabel: "राज्य",
      enableRadar: "लाइव लोकेशन रडार चालू करूँ",
      searchRadius: "खोज के दायरा",
      fromPrefix: "जगह से:",
      radiusHint: "दूरी फिल्टर ला कोनो जगह चुनूँ",
      searchPlaceholder: "नाम या रजिस्ट्रेशन नंबर से खोजूँ",
      courtLevel: "अदालत स्तर",
      minPractice: "कम से कम अनुभव",
      districtBench: "जिला / बेंच",
      all: "सब",
      districtSoon: "जिला जल्दी आई",
      foundOne: "वकील मिललथिन",
      foundMany: "वकील मिललथिन",
      withinKm: "के भीतर",
      sort: "क्रम",
      experience: "अनुभव",
      distance: "दूरी",
      unplacedOne: "वकील न देखावल गेल: सटीक जगह जल्दी आई।",
      unplacedMany: "वकील न देखावल गेल: सटीक जगह जल्दी आई।",
      noMatchTitle: "ई फिल्टर में कोनो वकील न मिललथिन",
      noMatchBody: "अउर वकील जल्दी जुड़थिन। दूरी बढ़ाऊँ या फिल्टर हटाऊँ।",
      clearFilters: "फिल्टर हटाऊँ",
      showMore: "अउर देखूँ",
      remaining: "बाकी",
      moreCourtSoonPrefix: "अउर ",
      moreCourtSoonSuffix: " के वकील जल्दी उपलब्ध।",
      mhNote:
        "बॉम्बे हाई कोर्ट के सार्वजनिक सूची में रजिस्ट्रेशन के साल छिपावल हइ (MAH/XXXX/XXXX), आउ सीनियर वकील सूची में नंबर न छपऽ हइ।",
      wbNote:
        "कलकत्ता हाई कोर्ट के सीनियर वकील (नवंबर 2024), पैनल सदस्य आउ सुप्रीम कोर्ट के वकील शामिल हथिन।",
      brNote:
        "पटना हाई कोर्ट के सीनियर वकील (जनवरी 2025 बैच) आउ बिहार बार काउंसिल के वकील शामिल हथिन। सार्वजनिक सूचना में रजिस्ट्रेशन नंबर न छपऽ हइ।",
      rjNote:
        "राजस्थान हाई कोर्ट (जोधपुर आउ जयपुर बेंच) के सीनियर वकील आउ नियम 2026 के आवेदक पूरा रजिस्ट्रेशन नंबर (R/XXXX/YYYY) के साथ शामिल हथिन।",
      apNote:
        "आंध्र प्रदेश हाई कोर्ट (अमरावती) के सीनियर वकील, बार काउंसिल सदस्य आउ सत्यापित वकील शामिल हथिन। जहाँ छपल हइ, पूरा AP/XXXX/YYYY नंबर देखावल गेल हइ।",
      kaNote:
        "कर्नाटक हाई कोर्ट (बेंगलुरु, धारवाड़ आउ कलबुर्गी बेंच) के सीनियर वकील आउ कर्नाटक बार काउंसिल सदस्य शामिल हथिन।",
      geoUnsupported: "ई ब्राउज़र में लोकेशन सपोर्ट न हइ। नीचे से जगह चुनूँ।",
      geoLocating: "लोकेशन खोजल जा रहल हइ…",
      geoOutside:
        "अपने यूपी, महाराष्ट्र, पश्चिम बंगाल, बिहार, राजस्थान, आंध्र प्रदेश आउ कर्नाटक से बाहर लगऽ हीं। अभी खोज एही सात राज्य ला हइ। नीचे से जगह चुनूँ।",
      geoActive: "लाइव लोकेशन चालू हइ",
      geoDenied: "लोकेशन के इजाजत न मिलल। नीचे से जगह चुनूँ।",
      geoFailed: "लोकेशन न मिल सकल। नीचे से जगह चुनूँ।",
      yrsSuffix: "+ साल",
    },
    card: {
      publicRoll: "सरकारी सूची",
      empanelment: "पैनल सूची",
      kmAway: "किमी दूर",
      chooseLocationForDist: "दूरी देखे ला जगह चुनूँ",
      exactLocation: "सटीक जगह:",
      enrolmentNo: "रजिस्ट्रेशन नंबर",
      practice: "अनुभव",
      court: "अदालत",
      district: "जिला",
      source: "स्रोत:",
      requestConsult: "सलाह ला संपर्क करूँ",
    },
    tiers: {
      kicker: "अदालत के स्तर",
      heading: "तीन अदालत स्तर, एगो रडार",
      listed: "वकील सूचीबद्ध",
      moreAdvocates: "अउर वकील:",
      districtBody: "उत्तर प्रदेश, महाराष्ट्र, पश्चिम बंगाल, बिहार, राजस्थान, आंध्र प्रदेश आउ कर्नाटक के जिला आउ सत्र अदालत।",
      highBody:
        "इलाहाबाद, बॉम्बे, कलकत्ता, पटना, राजस्थान, आंध्र प्रदेश आउ कर्नाटक (बेंगलुरु, धारवाड़, कलबुर्गी) हाई कोर्ट।",
      supremeBody: "भारत के सुप्रीम कोर्ट, सीनियर एडवोकेट आउ एडवोकेट-ऑन-रिकॉर्ड।",
    },
    states: {
      "Uttar Pradesh": "उत्तर प्रदेश",
      Maharashtra: "महाराष्ट्र",
      "West Bengal": "पश्चिम बंगाल",
      Bihar: "बिहार",
      Rajasthan: "राजस्थान",
      "Andhra Pradesh": "आंध्र प्रदेश",
      Karnataka: "कर्नाटक",
    },
    courts: {
      All: "सब",
      "District Court": "जिला अदालत",
      "High Court": "हाई कोर्ट",
      "Supreme Court": "सुप्रीम कोर्ट",
    },
  },
  mwr: {
    topBarStatus: "सिस्टम चालू है • GPS तैयार",
    nav: {
      radar: "रडार",
      courts: "कचहरी",
      directory: "सूची",
      tiers: "अदालत स्तर",
      contact: "संपर्क",
      bookCta: "सलाह बुक करो →",
    },
    hero: {
      kmRadar: "किमी वकील रडार",
      tagline: "सटीक कानूनी मदद। थांरा इलाका रे मांय।",
      body: "जिला कचहरी, इलाहाबाद, बॉम्बे, कलकत्ता, पटना, राजस्थान, आंध्र प्रदेश अर कर्नाटक हाई कोर्ट अर सुप्रीम कोर्ट रा वकील आपरे ठिकाणे सूं दूरी रे हिसाब सूं खोजो।",
      enableRadar: "लाइव लोकेशन रडार चालू करो",
      browseDirectory: "सूची देखो →",
    },
    region: {
      chooseDistrict: "या आपरो जिलो चुनो",
      chooseCity: "या आपरो शहर चुनो",
      allUP: "उत्तर प्रदेश रा सगळा 75 जिला…",
      moreMH: "महाराष्ट्र रा बीजा शहर…",
      moreWB: "पश्चिम बंगाल रा बीजा शहर…",
      moreBR: "बिहार रा बीजा शहर…",
      moreRJ: "राजस्थान रा बीजा शहर…",
      moreAP: "आंध्र प्रदेश रा बीजा शहर…",
      moreKA: "कर्नाटक रा बीजा शहर…",
    },
    dir: {
      kicker: "वकील सूची • यूपी, महाराष्ट्र, बंगाल, बिहार, राजस्थान, आंध्र अर कर्नाटक",
      heading: "आपरे कने वकील खोजो",
      disclaimerPrefix:
        "आ सूची सरकारी हाई कोर्ट अर बार काउंसिल रे रिकॉर्ड सूं बणायी है। इण मांय नाम होवणो कोई सिफारिश कोनी अर सूचीबद्ध वकील ",
      disclaimerSuffix: " सूं जुड़्या कोनी है। बात करण सूं पेहला वकील री मौजूदा हालत जरूर जांच लो।",
      stateLabel: "राज्य",
      enableRadar: "लाइव लोकेशन रडार चालू करो",
      searchRadius: "खोज रो दायरो",
      fromPrefix: "जगह सूं:",
      radiusHint: "दूरी फिल्टर सारू कोई जगह चुनो",
      searchPlaceholder: "नाम या रजिस्ट्रेशन नंबर सूं खोजो",
      courtLevel: "अदालत स्तर",
      minPractice: "कम सूं कम तजुर्बो",
      districtBench: "जिलो / पीठ",
      all: "सगळा",
      districtSoon: "जिलो जल्दी आसी",
      foundOne: "वकील मिल्या",
      foundMany: "वकील मिल्या",
      withinKm: "रे भीतर",
      sort: "क्रम",
      experience: "तजुर्बो",
      distance: "दूरी",
      unplacedOne: "वकील कोनी दिखायो: सटीक जगह जल्दी आसी।",
      unplacedMany: "वकील कोनी दिखाया: सटीक जगह जल्दी आसी।",
      noMatchTitle: "इण फिल्टर मांय कोई वकील कोनी मिल्या",
      noMatchBody: "बीजा वकील जल्दी जुड़सी। दायरो बढ़ावो या फिल्टर हटावो।",
      clearFilters: "फिल्टर हटावो",
      showMore: "और देखो",
      remaining: "बाकी",
      moreCourtSoonPrefix: "और ",
      moreCourtSoonSuffix: " रा वकील जल्दी मिलसी।",
      mhNote:
        "बॉम्बे हाई कोर्ट री सरकारी सूची मांय रजिस्ट्रेशन रो साल छुपायो है (MAH/XXXX/XXXX), अर सीनियर वकील सूची मांय नंबर कोनी छपे।",
      wbNote:
        "कलकत्ता हाई कोर्ट रा सीनियर वकील (नवंबर 2024), पैनल सदस्य अर सुप्रीम कोर्ट रा वकील शामिल है।",
      brNote:
        "पटना हाई कोर्ट रा सीनियर वकील (जनवरी 2025 बैच) अर बिहार बार काउंसिल रा वकील शामिल है। सरकारी सूचना मांय नंबर कोनी छपे।",
      rjNote:
        "राजस्थान हाई कोर्ट (जोधपुर मुख्य पीठ अर जयपुर पीठ) रा सीनियर वकील अर नियम 2026 रा आवेदक पूरा रजिस्ट्रेशन नंबर (R/XXXX/YYYY) समेत शामिल है।",
      apNote:
        "आंध्र प्रदेश हाई कोर्ट (अमरावती) रा सीनियर वकील, बार काउंसिल सदस्य अर सत्यापित वकील शामिल है। जठे छप्यो है, पूरो AP/XXXX/YYYY नंबर दियो है।",
      kaNote:
        "कर्नाटक हाई कोर्ट (बेंगलुरु, धारवाड़ अर कलबुर्गी पीठ) रा सीनियर वकील अर कर्नाटक बार काउंसिल सदस्य शामिल है।",
      geoUnsupported: "इण ब्राउज़र मांय लोकेशन सपोर्ट कोनी है। नीचे सूं जगह चुनो।",
      geoLocating: "लोकेशन खोज्या जा रिया है…",
      geoOutside:
        "थे यूपी, महाराष्ट्र, पश्चिम बंगाल, बिहार, राजस्थान, आंध्र प्रदेश अर कर्नाटक सूं बाहर लागो हो। हाल खोज इणी सात राज्यां सारू है। नीचे सूं जगह चुनो।",
      geoActive: "लाइव लोकेशन चालू है",
      geoDenied: "लोकेशन री इजाजत कोनी मिली। नीचे सूं जगह चुनो।",
      geoFailed: "लोकेशन कोनी मिल सकी। नीचे सूं जगह चुनो।",
      yrsSuffix: "+ साल",
    },
    card: {
      publicRoll: "सरकारी सूची",
      empanelment: "पैनल सूची",
      kmAway: "किमी दूर",
      chooseLocationForDist: "दूरी देखण सारू जगह चुनो",
      exactLocation: "सटीक जगह:",
      enrolmentNo: "रजिस्ट्रेशन नंबर",
      practice: "तजुर्बो",
      court: "कचहरी",
      district: "जिलो",
      source: "स्रोत:",
      requestConsult: "सलाह सारू बात करो",
    },
    tiers: {
      kicker: "अदालत स्तर",
      heading: "तीन अदालत स्तर, एक रडार",
      listed: "वकील सूचीबद्ध",
      moreAdvocates: "बीजा वकील:",
      districtBody: "उत्तर प्रदेश, महाराष्ट्र, पश्चिम बंगाल, बिहार, राजस्थान, आंध्र प्रदेश अर कर्नाटक री जिला अर सत्र कचहरियां।",
      highBody:
        "इलाहाबाद, बॉम्बे, कलकत्ता, पटना, राजस्थान, आंध्र प्रदेश अर कर्नाटक (बेंगलुरु, धारवाड़, कलबुर्गी) हाई कोर्ट।",
      supremeBody: "भारत रो सुप्रीम कोर्ट, सीनियर एडवोकेट अर एडवोकेट-ऑन-रिकॉर्ड।",
    },
    states: {
      "Uttar Pradesh": "उत्तर प्रदेश",
      Maharashtra: "महाराष्ट्र",
      "West Bengal": "पश्चिम बंगाल",
      Bihar: "बिहार",
      Rajasthan: "राजस्थान",
      "Andhra Pradesh": "आंध्र प्रदेश",
      Karnataka: "कर्नाटक",
    },
    courts: {
      All: "सगळा",
      "District Court": "जिला कचहरी",
      "High Court": "हाई कोर्ट",
      "Supreme Court": "सुप्रीम कोर्ट",
    },
  },
  pa: {
    topBarStatus: "ਸਿਸਟਮ ਚਾਲੂ • GPS ਤਿਆਰ",
    nav: {
      radar: "ਰਡਾਰ",
      courts: "ਅਦਾਲਤਾਂ",
      directory: "ਸੂਚੀ",
      tiers: "ਅਦਾਲਤ ਪੱਧਰ",
      contact: "ਸੰਪਰਕ",
      bookCta: "ਸਲਾਹ ਬੁੱਕ ਕਰੋ →",
    },
    hero: {
      kmRadar: "ਕਿਮੀ ਵਕੀਲ ਰਡਾਰ",
      tagline: "ਸਹੀ ਕਾਨੂੰਨੀ ਨੁਮਾਇੰਦਗੀ। ਤੁਹਾਡੇ ਇਲਾਕੇ ਦੇ ਅੰਦਰ।",
      body: "ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤਾਂ, ਇਲਾਹਾਬਾਦ, ਬੰਬੇ, ਕਲਕੱਤਾ, ਪਟਨਾ, ਰਾਜਸਥਾਨ, ਆਂਧਰਾ ਪ੍ਰਦੇਸ਼ ਅਤੇ ਕਰਨਾਟਕ ਹਾਈ ਕੋਰਟ ਅਤੇ ਸੁਪਰੀਮ ਕੋਰਟ ਦੇ ਵਕੀਲਾਂ ਨੂੰ ਆਪਣੇ ਟਿਕਾਣੇ ਤੋਂ ਦੂਰੀ ਅਨੁਸਾਰ ਲੱਭੋ।",
      enableRadar: "ਲਾਈਵ ਲੋਕੇਸ਼ਨ ਰਡਾਰ ਚਾਲੂ ਕਰੋ",
      browseDirectory: "ਸੂਚੀ ਵੇਖੋ →",
    },
    region: {
      chooseDistrict: "ਜਾਂ ਆਪਣਾ ਜ਼ਿਲ੍ਹਾ ਚੁਣੋ",
      chooseCity: "ਜਾਂ ਆਪਣਾ ਸ਼ਹਿਰ ਚੁਣੋ",
      allUP: "ਉੱਤਰ ਪ੍ਰਦੇਸ਼ ਦੇ ਸਾਰੇ 75 ਜ਼ਿਲ੍ਹੇ…",
      moreMH: "ਮਹਾਰਾਸ਼ਟਰ ਦੇ ਹੋਰ ਸ਼ਹਿਰ…",
      moreWB: "ਪੱਛਮੀ ਬੰਗਾਲ ਦੇ ਹੋਰ ਸ਼ਹਿਰ…",
      moreBR: "ਬਿਹਾਰ ਦੇ ਹੋਰ ਸ਼ਹਿਰ…",
      moreRJ: "ਰਾਜਸਥਾਨ ਦੇ ਹੋਰ ਸ਼ਹਿਰ…",
      moreAP: "ਆਂਧਰਾ ਪ੍ਰਦੇਸ਼ ਦੇ ਹੋਰ ਸ਼ਹਿਰ…",
      moreKA: "ਕਰਨਾਟਕ ਦੇ ਹੋਰ ਸ਼ਹਿਰ…",
    },
    dir: {
      kicker: "ਵਕੀਲ ਸੂਚੀ • ਯੂ.ਪੀ., ਮਹਾਰਾਸ਼ਟਰ, ਬੰਗਾਲ, ਬਿਹਾਰ, ਰਾਜਸਥਾਨ, ਆਂਧਰਾ ਅਤੇ ਕਰਨਾਟਕ",
      heading: "ਆਪਣੇ ਨੇੜੇ ਵਕੀਲ ਲੱਭੋ",
      disclaimerPrefix:
        "ਇਹ ਸੂਚੀ ਸਰਕਾਰੀ ਹਾਈ ਕੋਰਟ ਅਤੇ ਬਾਰ ਕੌਂਸਲ ਦੇ ਰਿਕਾਰਡ ਤੋਂ ਤਿਆਰ ਕੀਤੀ ਗਈ ਹੈ। ਸ਼ਾਮਲ ਹੋਣਾ ਕੋਈ ਸਿਫ਼ਾਰਸ਼ ਨਹੀਂ ਹੈ ਅਤੇ ਸੂਚੀਬੱਧ ਵਕੀਲ ",
      disclaimerSuffix: " ਨਾਲ ਜੁੜੇ ਨਹੀਂ ਹਨ। ਸੰਪਰਕ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਵਕੀਲ ਦੀ ਮੌਜੂਦਾ ਸਥਿਤੀ ਦੀ ਜਾਂਚ ਕਰੋ।",
      stateLabel: "ਰਾਜ",
      enableRadar: "ਲਾਈਵ ਲੋਕੇਸ਼ਨ ਰਡਾਰ ਚਾਲੂ ਕਰੋ",
      searchRadius: "ਖੋਜ ਦਾਇਰਾ",
      fromPrefix: "ਥਾਂ ਤੋਂ:",
      radiusHint: "ਦੂਰੀ ਫਿਲਟਰ ਲਈ ਕੋਈ ਥਾਂ ਚੁਣੋ",
      searchPlaceholder: "ਨਾਮ ਜਾਂ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਨੰਬਰ ਨਾਲ ਲੱਭੋ",
      courtLevel: "ਅਦਾਲਤ ਪੱਧਰ",
      minPractice: "ਘੱਟੋ-ਘੱਟ ਤਜਰਬਾ",
      districtBench: "ਜ਼ਿਲ੍ਹਾ / ਬੈਂਚ",
      all: "ਸਾਰੇ",
      districtSoon: "ਜ਼ਿਲ੍ਹਾ ਜਲਦੀ",
      foundOne: "ਵਕੀਲ ਮਿਲਿਆ",
      foundMany: "ਵਕੀਲ ਮਿਲੇ",
      withinKm: "ਦੇ ਅੰਦਰ",
      sort: "ਕ੍ਰਮ",
      experience: "ਤਜਰਬਾ",
      distance: "ਦੂਰੀ",
      unplacedOne: "ਵਕੀਲ ਨਹੀਂ ਦਿਖਾਇਆ ਗਿਆ: ਸਹੀ ਟਿਕਾਣਾ ਜਲਦੀ ਉਪਲਬਧ ਹੋਵੇਗਾ।",
      unplacedMany: "ਵਕੀਲ ਨਹੀਂ ਦਿਖਾਏ ਗਏ: ਸਹੀ ਟਿਕਾਣਾ ਜਲਦੀ ਉਪਲਬਧ ਹੋਵੇਗਾ।",
      noMatchTitle: "ਇਨ੍ਹਾਂ ਫਿਲਟਰਾਂ ਵਿੱਚ ਕੋਈ ਵਕੀਲ ਨਹੀਂ ਮਿਲਿਆ",
      noMatchBody: "ਹੋਰ ਵਕੀਲ ਜਲਦੀ ਜੁੜਨਗੇ। ਦਾਇਰਾ ਵਧਾਓ ਜਾਂ ਫਿਲਟਰ ਹਟਾਓ।",
      clearFilters: "ਫਿਲਟਰ ਹਟਾਓ",
      showMore: "ਹੋਰ ਵੇਖੋ",
      remaining: "ਬਾਕੀ",
      moreCourtSoonPrefix: "ਹੋਰ ",
      moreCourtSoonSuffix: " ਦੇ ਵਕੀਲ ਜਲਦੀ ਉਪਲਬਧ ਹੋਣਗੇ।",
      mhNote:
        "ਬੰਬੇ ਹਾਈ ਕੋਰਟ ਦੀ ਜਨਤਕ ਸੂਚੀ ਵਿੱਚ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਦਾ ਸਾਲ ਲੁਕਾਇਆ ਜਾਂਦਾ ਹੈ (MAH/XXXX/XXXX), ਅਤੇ ਸੀਨੀਅਰ ਵਕੀਲ / ਬਾਰ ਕੌਂਸਲ ਨੋਟਿਸਾਂ ਵਿੱਚ ਨੰਬਰ ਪ੍ਰਕਾਸ਼ਿਤ ਨਹੀਂ ਹੁੰਦੇ।",
      wbNote:
        "ਕਲਕੱਤਾ ਹਾਈ ਕੋਰਟ ਦੇ ਸੀਨੀਅਰ ਵਕੀਲ (ਨਵੰਬਰ 2024), ਪੈਨਲ ਮੈਂਬਰ ਅਤੇ ਸੁਪਰੀਮ ਕੋਰਟ ਦੇ ਵਕੀਲ ਸ਼ਾਮਲ ਹਨ।",
      brNote:
        "ਪਟਨਾ ਹਾਈ ਕੋਰਟ ਦੇ ਸੀਨੀਅਰ ਵਕੀਲ (ਜਨਵਰੀ 2025 ਬੈਚ) ਅਤੇ ਬਿਹਾਰ ਬਾਰ ਕੌਂਸਲ ਦੇ ਵਕੀਲ ਸ਼ਾਮਲ ਹਨ। ਜਨਤਕ ਨੋਟਿਸਾਂ ਵਿੱਚ ਨੰਬਰ ਪ੍ਰਕਾਸ਼ਿਤ ਨਹੀਂ ਹੁੰਦੇ।",
      rjNote:
        "ਰਾਜਸਥਾਨ ਹਾਈ ਕੋਰਟ (ਜੋਧਪੁਰ ਮੁੱਖ ਪੀਠ ਅਤੇ ਜੈਪੁਰ ਬੈਂਚ) ਦੇ ਸੀਨੀਅਰ ਵਕੀਲ ਅਤੇ ਨਿਯਮ 2026 ਦੇ ਬਿਨੈਕਾਰ ਪੂਰੇ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਨੰਬਰ (R/XXXX/YYYY) ਸਮੇਤ ਸ਼ਾਮਲ ਹਨ।",
      apNote:
        "ਆਂਧਰਾ ਪ੍ਰਦੇਸ਼ ਹਾਈ ਕੋਰਟ (ਅਮਰਾਵਤੀ) ਦੇ ਸੀਨੀਅਰ ਵਕੀਲ, ਬਾਰ ਕੌਂਸਲ ਮੈਂਬਰ ਅਤੇ ਪ੍ਰਮਾਣਿਤ ਵਕੀਲ ਸ਼ਾਮਲ ਹਨ। ਜਿੱਥੇ ਪ੍ਰਕਾਸ਼ਿਤ ਹੈ, ਪੂਰਾ AP/XXXX/YYYY ਨੰਬਰ ਦਿਖਾਇਆ ਗਿਆ ਹੈ।",
      kaNote:
        "ਕਰਨਾਟਕ ਹਾਈ ਕੋਰਟ (ਬੈਂਗਲੁਰੂ, ਧਾਰਵਾੜ ਅਤੇ ਕਲਬੁਰਗੀ ਬੈਂਚ) ਦੇ ਸੀਨੀਅਰ ਵਕੀਲ ਅਤੇ ਕਰਨਾਟਕ ਬਾਰ ਕੌਂਸਲ ਮੈਂਬਰ ਸ਼ਾਮਲ ਹਨ।",
      geoUnsupported: "ਇਸ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਲੋਕੇਸ਼ਨ ਸਮਰਥਿਤ ਨਹੀਂ ਹੈ। ਹੇਠਾਂ ਤੋਂ ਥਾਂ ਚੁਣੋ।",
      geoLocating: "ਲੋਕੇਸ਼ਨ ਲੱਭੀ ਜਾ ਰਹੀ ਹੈ…",
      geoOutside:
        "ਤੁਸੀਂ ਯੂ.ਪੀ., ਮਹਾਰਾਸ਼ਟਰ, ਪੱਛਮੀ ਬੰਗਾਲ, ਬਿਹਾਰ, ਰਾਜਸਥਾਨ, ਆਂਧਰਾ ਪ੍ਰਦੇਸ਼ ਅਤੇ ਕਰਨਾਟਕ ਤੋਂ ਬਾਹਰ ਜਾਪਦੇ ਹੋ। ਫਿਲਹਾਲ ਖੋਜ ਇਨ੍ਹਾਂ ਸੱਤ ਰਾਜਾਂ ਲਈ ਹੈ। ਹੇਠਾਂ ਥਾਂ ਚੁਣੋ।",
      geoActive: "ਲਾਈਵ ਲੋਕੇਸ਼ਨ ਚਾਲੂ",
      geoDenied: "ਲੋਕੇਸ਼ਨ ਦੀ ਇਜਾਜ਼ਤ ਨਹੀਂ ਦਿੱਤੀ ਗਈ। ਹੇਠਾਂ ਤੋਂ ਥਾਂ ਚੁਣੋ।",
      geoFailed: "ਤੁਹਾਡੀ ਲੋਕੇਸ਼ਨ ਪ੍ਰਾਪਤ ਨਹੀਂ ਹੋ ਸਕੀ। ਹੇਠਾਂ ਤੋਂ ਥਾਂ ਚੁਣੋ।",
      yrsSuffix: "+ ਸਾਲ",
    },
    card: {
      publicRoll: "ਸਰਕਾਰੀ ਸੂਚੀ",
      empanelment: "ਪੈਨਲ ਸੂਚੀ",
      kmAway: "ਕਿਮੀ ਦੂਰ",
      chooseLocationForDist: "ਦੂਰੀ ਵੇਖਣ ਲਈ ਥਾਂ ਚੁਣੋ",
      exactLocation: "ਸਹੀ ਥਾਂ:",
      enrolmentNo: "ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਨੰ.",
      practice: "ਤਜਰਬਾ",
      court: "ਅਦਾਲਤ",
      district: "ਜ਼ਿਲ੍ਹਾ",
      source: "ਸਰੋਤ:",
      requestConsult: "ਸਲਾਹ ਲਈ ਬੇਨਤੀ ਕਰੋ",
    },
    tiers: {
      kicker: "ਅਦਾਲਤ ਪੱਧਰ",
      heading: "ਤਿੰਨ ਅਦਾਲਤ ਪੱਧਰ, ਇੱਕ ਰਡਾਰ",
      listed: "ਵਕੀਲ ਸੂਚੀਬੱਧ",
      moreAdvocates: "ਹੋਰ ਵਕੀਲ:",
      districtBody: "ਉੱਤਰ ਪ੍ਰਦੇਸ਼, ਮਹਾਰਾਸ਼ਟਰ, ਪੱਛਮੀ ਬੰਗਾਲ, ਬਿਹਾਰ, ਰਾਜਸਥਾਨ, ਆਂਧਰਾ ਪ੍ਰਦੇਸ਼ ਅਤੇ ਕਰਨਾਟਕ ਦੀਆਂ ਜ਼ਿਲ੍ਹਾ ਤੇ ਸੈਸ਼ਨ ਅਦਾਲਤਾਂ।",
      highBody:
        "ਇਲਾਹਾਬਾਦ, ਬੰਬੇ, ਕਲਕੱਤਾ, ਪਟਨਾ, ਰਾਜਸਥਾਨ, ਆਂਧਰਾ ਪ੍ਰਦੇਸ਼ ਅਤੇ ਕਰਨਾਟਕ (ਬੈਂਗਲੁਰੂ, ਧਾਰਵਾੜ, ਕਲਬੁਰਗੀ) ਹਾਈ ਕੋਰਟ।",
      supremeBody: "ਭਾਰਤ ਦੀ ਸੁਪਰੀਮ ਕੋਰਟ, ਸੀਨੀਅਰ ਐਡਵੋਕੇਟ ਅਤੇ ਐਡਵੋਕੇਟ-ਆਨ-ਰਿਕਾਰਡ।",
    },
    states: {
      "Uttar Pradesh": "ਉੱਤਰ ਪ੍ਰਦੇਸ਼",
      Maharashtra: "ਮਹਾਰਾਸ਼ਟਰ",
      "West Bengal": "ਪੱਛਮੀ ਬੰਗਾਲ",
      Bihar: "ਬਿਹਾਰ",
      Rajasthan: "ਰਾਜਸਥਾਨ",
      "Andhra Pradesh": "ਆਂਧਰਾ ਪ੍ਰਦੇਸ਼",
      Karnataka: "ਕਰਨਾਟਕ",
    },
    courts: {
      All: "ਸਾਰੇ",
      "District Court": "ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤ",
      "High Court": "ਹਾਈ ਕੋਰਟ",
      "Supreme Court": "ਸੁਪਰੀਮ ਕੋਰਟ",
    },
  },
  ur: {
    topBarStatus: "سسٹم فعال • GPS تیار",
    nav: {
      radar: "ریڈار",
      courts: "عدالتیں",
      directory: "ڈائریکٹری",
      tiers: "عدالتی درجات",
      contact: "رابطہ",
      bookCta: "مشورہ بک کریں ←",
    },
    hero: {
      kmRadar: "کلومیٹر وکیل ریڈار",
      tagline: "درست قانونی نمائندگی۔ آپ کے علاقے کے اندر۔",
      body: "ضلعی عدالتوں، الہ آباد، بمبئی، کلکتہ، پٹنہ، راجستھان، آندھرا پردیش اور کرناٹک ہائی کورٹ اور سپریم کورٹ کے وکلا کو اپنے مقام سے فاصلے کے مطابق تلاش کریں۔",
      enableRadar: "لائیو لوکیشن ریڈار آن کریں",
      browseDirectory: "ڈائریکٹری دیکھیں ←",
    },
    region: {
      chooseDistrict: "یا اپنا ضلع منتخب کریں",
      chooseCity: "یا اپنا شہر منتخب کریں",
      allUP: "اتر پردیش کے تمام 75 اضلاع…",
      moreMH: "مہاراشٹر کے مزید شہر…",
      moreWB: "مغربی بنگال کے مزید شہر…",
      moreBR: "بہار کے مزید شہر…",
      moreRJ: "راجستھان کے مزید شہر…",
      moreAP: "آندھرا پردیش کے مزید شہر…",
      moreKA: "کرناٹک کے مزید شہر…",
    },
    dir: {
      kicker: "وکلا ڈائریکٹری • یو پی، مہاراشٹر، بنگال، بہار، راجستھان، آندھرا اور کرناٹک",
      heading: "اپنے قریب وکلا تلاش کریں",
      disclaimerPrefix:
        "یہ فہرست سرکاری ہائی کورٹ اور بار کونسل کے ریکارڈ سے مرتب کی گئی ہے۔ شمولیت کسی سفارش کی علامت نہیں اور درج وکلا ",
      disclaimerSuffix: " سے منسلک نہیں ہیں۔ رابطے سے پہلے وکیل کی موجودہ حیثیت کی تصدیق کریں۔",
      stateLabel: "ریاست",
      enableRadar: "لائیو لوکیشن ریڈار آن کریں",
      searchRadius: "تلاش کا دائرہ",
      fromPrefix: "مقام:",
      radiusHint: "فاصلے کا فلٹر لگانے کے لیے کوئی مقام منتخب کریں",
      searchPlaceholder: "نام یا رجسٹریشن نمبر سے تلاش کریں",
      courtLevel: "عدالتی درجہ",
      minPractice: "کم از کم تجربہ",
      districtBench: "ضلع / بینچ",
      all: "سب",
      districtSoon: "ضلع جلد دستیاب",
      foundOne: "وکیل ملے",
      foundMany: "وکلا ملے",
      withinKm: "کے اندر",
      sort: "ترتیب",
      experience: "تجربہ",
      distance: "فاصلہ",
      unplacedOne: "وکیل نہیں دکھائے گئے: درست مقام جلد دستیاب ہوگا۔",
      unplacedMany: "وکلا نہیں دکھائے گئے: درست مقام جلد دستیاب ہوگا۔",
      noMatchTitle: "ان فلٹرز کے مطابق کوئی وکیل نہیں ملا",
      noMatchBody: "مزید وکلا جلد شامل ہوں گے۔ فاصلہ بڑھائیں یا فلٹرز صاف کریں۔",
      clearFilters: "فلٹرز صاف کریں",
      showMore: "مزید دیکھیں",
      remaining: "باقی",
      moreCourtSoonPrefix: "مزید ",
      moreCourtSoonSuffix: " کے وکلا جلد دستیاب ہوں گے۔",
      mhNote:
        "بمبئی ہائی کورٹ کی عوامی فہرست میں رجسٹریشن کا سال مخفی رکھا جاتا ہے (MAH/XXXX/XXXX)، اور سینئر ایڈووکیٹ / بار کونسل نوٹیفکیشن میں نمبر شائع نہیں ہوتے۔",
      wbNote:
        "کلکتہ ہائی کورٹ کے سینئر وکلا (نومبر 2024)، پینل ممبران اور سپریم کورٹ کے وکلا شامل ہیں۔",
      brNote:
        "پٹنہ ہائی کورٹ کے سینئر وکلا (جنوری 2025 بیچ) اور بہار اسٹیٹ بار کونسل کے وکلا شامل ہیں۔ سرکاری نوٹیفکیشن میں رجسٹریشن نمبر شائع نہیں ہوتے۔",
      rjNote:
        "راجستھان ہائی کورٹ (جودھپور اور جے پور بینچ) کے نامزد سینئر وکلا اور رولز 2026 کے درخواست دہندگان مکمل رجسٹریشن نمبر (R/XXXX/YYYY) کے ساتھ شامل ہیں۔",
      apNote:
        "آندھرا پردیش ہائی کورٹ (امراوتی) کے نامزد سینئر وکلا، بار کونسل ممبران اور تصدیق شدہ وکلا شامل ہیں۔ جہاں شائع ہوا ہے وہاں مکمل AP/XXXX/YYYY نمبر درج ہے۔",
      kaNote:
        "کرناٹک ہائی کورٹ (بنگلورو، دھارواڑ اور کلبرگی بینچ) کے نامزد سینئر وکلا اور کرناٹک اسٹیٹ بار کونسل ممبران شامل ہیں۔ عدالتی احکامات میں موجود KAR/XXXX/YYYY نمبر درج ہیں۔",
      geoUnsupported: "اس براؤزر میں لوکیشن دستیاب نہیں ہے۔ نیچے سے مقام منتخب کریں۔",
      geoLocating: "مقام تلاش کیا جا رہا ہے…",
      geoOutside:
        "آپ یو پی، مہاراشٹر، مغربی بنگال، بہار، راجستھان، آندھرا پردیش اور کرناٹک سے باہر معلوم ہوتے ہیں۔ فی الحال تلاش ان سات ریاستوں کے لیے ہے۔ نیچے سے مقام منتخب کریں۔",
      geoActive: "لائیو لوکیشن فعال ہے",
      geoDenied: "لوکیشن کی اجازت نہیں دی گئی۔ نیچے سے مقام منتخب کریں۔",
      geoFailed: "آپ کا مقام حاصل نہیں ہو سکا۔ نیچے سے مقام منتخب کریں۔",
      yrsSuffix: "+ سال",
    },
    card: {
      publicRoll: "سرکاری فہرست",
      empanelment: "پینل فہرست",
      kmAway: "کلومیٹر دور",
      chooseLocationForDist: "فاصلہ دیکھنے کے لیے مقام منتخب کریں",
      exactLocation: "درست مقام:",
      enrolmentNo: "رجسٹریشن نمبر",
      practice: "تجربہ",
      court: "عدالت",
      district: "ضلع",
      source: "ذریعہ:",
      requestConsult: "مشورے کی درخواست کریں",
    },
    tiers: {
      kicker: "عدالتی درجات",
      heading: "تین عدالتی درجات، ایک ریڈار",
      listed: "وکلا درج",
      moreAdvocates: "مزید وکلا:",
      districtBody: "اتر پردیش، مہاراشٹر، مغربی بنگال، بہار، راجستھان، آندھرا پردیش اور کرناٹک کی ضلعی اور سیشن عدالتیں۔",
      highBody:
        "الہ آباد، بمبئی، کلکتہ، پٹنہ، راجستھان، آندھرا پردیش اور کرناٹک (بنگلورو، دھارواڑ، کلبرگی) ہائی کورٹ۔",
      supremeBody: "سپریم کورٹ آف انڈیا، سینئر ایڈووکیٹ اور ایڈووکیٹ آن ریکارڈ۔",
    },
    states: {
      "Uttar Pradesh": "اتر پردیش",
      Maharashtra: "مہاراشٹر",
      "West Bengal": "مغربی بنگال",
      Bihar: "بہار",
      Rajasthan: "راجستھان",
      "Andhra Pradesh": "آندھرا پردیش",
      Karnataka: "کرناٹک",
    },
    courts: {
      All: "سب",
      "District Court": "ضلعی عدالت",
      "High Court": "ہائی کورٹ",
      "Supreme Court": "سپریم کورٹ",
    },
  },
};
