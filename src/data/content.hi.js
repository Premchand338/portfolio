// Hindi copy (हिं toggle). Simple, everyday Hindi in Devanagari; tech words and product names stay
// in English, as in the videos. Same shape as content.js: anything left out here stays in English.
// Arrays are merged item by item, so keep the same order. The CV page (/cv) is not translated.

export const site = {
  availability: "remote काम के लिए उपलब्ध",
};

export const sections = [
  { title: "शुरुआत" },
  { title: "परिचय" },
  { title: "काम" },
  { title: "अनुभव" },
  { title: "कंटेंट" },
  { title: "संपर्क" },
];

export const ui = {
  preloaderCaption: "कैटलॉग खुल रहा है",
  cursorView: "देखो",
  gridHint: "G दबाओ। भरोसा रखो।",
  copied: "कॉपी हो गया",
  menuCorner: "भिवंडी",
  notFound: {
    title: ["पेज", "नहीं मिला"],
    line: "यह वाला ship नहीं हुआ।",
    button: "शुरुआत पर वापस",
  },
  nav: { menu: "मेन्यू", close: "बंद करो", cv: "CV →", light: "लाइट", dark: "डार्क", ep: "एपिसोड", case: "केस", cvCrumb: "CV · रिज़्यूमे" },
  lang: { label: "भाषा" },
  clip: { soundOn: "आवाज़ चालू", soundOff: "आवाज़ बंद", play: "चलाओ" },
  photoAlt: "प्रेमचंद, धूप के चश्मे में मुस्कुराते हुए",
  orbit: "बनाता है · डिज़ाइन करता है · समझाता है · ",
  gears: ["BPO", "बिल्डर"],
  dial: ["सुनो", "सीखो", "बनाओ", "भेजो"],
  stamp: "काम के लिए तैयार · जल्दी जवाब · ",
  email: "ईमेल ↗",
  wallLabel: "रस्सी पर टंगे प्रोजेक्ट",
};

export const heads = {
  about: { title: "परिचय", chip: "कम = ज़्यादा" },
  works: { title: "काम", chip: "टेस्टेड = भरोसेमंद" },
  experience: { title: "अनुभव", chip: "सुनो = बनाओ" },
  content: { title: "कंटेंट", chip: "सिंपल = समझ" },
  contact: { title: "संपर्क" },
};

export const hero = {
  lines: ["प्रेमचंद", "बनाता है। डिज़ाइन करता है।", "समझाता है"],
  sub: "मैं AI के साथ full-stack apps बनाता हूँ, उनके आसपास कहानी डिज़ाइन करता हूँ, और tech को आसान हिंदी में समझाता हूँ।",
  meta: [
    "full-stack dev / AI के साथ बनाता हूँ",
    "visual storytelling / डिज़ाइन",
    "कंटेंट, हिंग्लिश में",
    "भिवंडी, भारत — founder, the sauce studio",
  ],
  primary: "काम देखो →",
  secondary: "मेरा CV पढ़ो →",
  scrollHint: "स्क्रॉल करो। फ़ायदा होगा।",
};

export const about = {
  statement: "BPO से बिल्डर",
  hand: "डिज़ाइन सिर्फ़ सुंदर दिखना नहीं है — feeling को shape देना है।",
  body: [
    "शुरुआत BPO और insurance से हुई — calls, customers, follow-ups।",
    "खुद से code करना सीखा। अब ship करता हूँ।",
    "असली businesses के लिए बनाता हूँ: factories, clinics, food stalls, local services।",
    "full stack, और AI वहीं जहाँ उसकी ज़रूरत है। tested, सिर्फ़ vibes नहीं।",
    "the sauce studio चलाता हूँ — छोटे brands के लिए design, websites और software।",
    "instagram पर tech और ज़िंदगी को हिंग्लिश में समझाता हूँ।",
    "बिल्डर। डिज़ाइनर। समझाने वाला। तीनों, हर दिन।",
  ],
  facts: [
    ["पढ़ाई", "BCA, mumbai university"],
    ["रहता हूँ", "भिवंडी, महाराष्ट्र"],
    ["स्टूडियो", "the sauce studio"],
    ["भाषाएँ", "English, हिंदी, मराठी, हिंग्लिश"],
    ["पसंद", "full-stack apps, AI, motion, चीज़ें आसान भाषा में समझाना"],
  ],
  timeline: [
    ["BPO और insurance", "calls, customers, follow-ups। सुनना सीखा।"],
    ["खुद सीखा developer", "पहले React। फिर backends, databases, tests।"],
    ["client के लिए काम", "factories, clinics, food stalls। असली users।"],
    ["the sauce studio", "छोटे brands के लिए design, sites, software और AI।"],
  ],
  skills: [
    ["frontend"],
    ["backend"],
    ["AI"],
    ["testing"],
    ["डिज़ाइन और motion", "visual storytelling, posters, gsap, framer motion, 3D scenes"],
    ["कंटेंट और वीडियो", "remotion, elevenlabs, runway, हिंग्लिश explainers"],
    ["ship"],
    ["product", "PRDs, user research, UX flows, 11-step build process"],
  ],
};

export const works = {
  line: "जो मैंने बनाया। असली clients, असली problems।",
  filters: ["सब", "client", "product", "experiment"],
  labels: {
    client: "client",
    role: "रोल",
    stack: "stack",
    status: "स्टेटस",
    links: "links",
    problem: "समस्या",
    built: "मैंने क्या बनाया",
    result: "नतीजा",
    ai: "AI वाला हिस्सा",
    decisions: "कैसे बना है",
    next: "अगला प्रोजेक्ट →",
    back: "शुरुआत पर वापस",
  },
};

export const projects = [
  {
    oneLiner: "tiles business के लिए एक operating system, और एक AI जो हिसाब पढ़ता है।",
    chips: ["RLS = भरोसा", "EVALS = सबूत"],
    problem: "एक tiles wholesaler showroom, dealers, stock और GST invoices WhatsApp और Excel पर चलाता है। कोई चीज़ आपस में जुड़ी नहीं।",
    built: "3D room visualizer वाला showroom, dealer ordering, batch-wise stock और GST invoicing। owner, accountant, sales और warehouse के रोल। हर dealer सिर्फ़ अपना data देखता है।",
    ai: "Ask Black Rock: staff English, हिंदी या हिंग्लिश में पूछता है — \"kitna paisa overdue hai?\"। Claude 11 typed, read-only tools से जवाब देता है। हर number एक lookup से आता है, जो जवाब के नीचे दिखता है। 19 सवालों के eval से जाँचा गया।",
    decisions: [
      "Postgres row-level security: app में bug हो तब भी एक dealer दूसरे का data नहीं देख सकता।",
      "पैसा exact decimals में। invoice बनने के बाद बदला नहीं जा सकता।",
      "AI read-only transaction में, login किए user के रोल के साथ चलता है।",
      "unit, integration (असली Postgres) और Playwright end-to-end tests।",
    ],
    client: "tiles business के लिए concept (काल्पनिक data)",
    role: "अकेले — product, design, full stack, AI",
    status: "प्रोटोटाइप",
    result: "owner के लिए 10 मिनट का walkthrough। data काल्पनिक, engineering असली।",
  },
  {
    oneLiner: "दो मिनट में physio बुक करो। AI पहले red flags पकड़ता है।",
    chips: ["RED FLAG = रुको", "TESTS = भरोसा"],
    problem: "छोटे physio clinics booking फ़ोन और कागज़ पर लेते हैं। मरीज़ नहीं जानते कि उनके दर्द के लिए कौन-सा physio सही है।",
    built: "भारत के समय में असली slots के साथ चार step की booking, sign-up और मेरी appointments। आज की visits, call-backs, मरीज़ और services के लिए admin panel। English और हिंदी।",
    ai: "अपना दर्द हिंग्लिश में लिखो, Claude form भरता है — सिर्फ़ form के अपने options से। पहले तय red-flag rules चलते हैं: emergency हो तो booking रुकती है और 112 बताया जाता है। 24 cases का eval, rules 24/24।",
    decisions: [
      "हर route देखता है कि कौन पूछ रहा है। मरीज़ सिर्फ़ अपने records देखते हैं।",
      "समय UTC में save, booking भारत के समय में।",
      "booking एक database transaction है: या सब save, या कुछ नहीं।",
      "असली Postgres पर 52 tests। AI को fake model से test किया।",
    ],
    client: "concept clinic (काल्पनिक data)",
    role: "अकेले — full stack, AI",
    status: "प्रोटोटाइप",
  },
  {
    oneLiner: "beads factory के लिए inventory और sales system।",
    problem: "तीन units में stock kg में गिना जाता है। कागज़ पर। गड़बड़।",
    built: "PRDs, client questionnaires, चलता हुआ React demo, backend plan और build prompt। moulding, pearl और metalizing units, बाहर threading का job work, admin और staff रोल।",
    twist: "बीच में पता चला कि वो garment beads वज़न से बनाते हैं, jewellery गिनती से नहीं। उसी हिसाब से दोबारा बनाया।",
  },
  {
    oneLiner: "पैसों का हिसाब, जो homework जैसा नहीं लगता।",
    built: "आने-जाने वाला पैसा लिखो। साफ़ charts। जाँचे हुए forms। smooth motion। सब device पर save।",
  },
  {
    oneLiner: "मेरा studio। अपना flavour चुनो।",
    problem: "छोटे brands को design, sites और software चाहिए। agencies धीमी और महँगी हैं।",
    built: "WhatsApp-first studio site। तीन levels — cheesy (visuals), sweet (websites), spicy (custom software + AI)। English / हिंग्लिश toggle।",
    status: "लाइव",
  },
  {
    oneLiner: "पानी पूरी stall के लिए website। हाँ, सच में।",
    problem: "पूरियाँ बढ़िया, online पहचान ज़ीरो।",
    built: "home, menu, about, visit। English, हिंदी, मराठी। WhatsApp से order। Google review button।",
  },
];

export const moreBuilds = {
  title: "और भी बनाया",
  items: [
    { line: "एक tap में लोकल repair बुक करो। चार portals, चार भाषाएँ।" },
    { line: "office में कोई भी फ़ाइल 10 सेकंड से कम में ढूँढो।" },
    { line: "React को छेड़-छेड़ कर सीखो। English + हिंग्लिश।" },
    { line: "reject हुई किसान applications के आसान भाषा में हल। 6 दिन में बना।" },
    { line: "दिवाली के पटाखे पहले से बुक करो, लोकल दुकान से उठाओ।" },
  ],
};

export const experience = {
  line: "अब तक का रास्ता। सीधा नहीं। यही तो बात है।",
  rows: [
    { years: ["2026 — अब"], role: "founder, the sauce studio", line: "छोटे brands के लिए design, sites और software।" },
    { years: [null, " — अब"], role: "freelance product dev", line: "client के लिए काम: mk plastics, mayur construction।" },
    { years: ["अप्रैल 2025 — जनवरी 2026"], role: "frontend developer intern, arkatechs it solutions", line: "Angular UI, REST APIs, reusable components। agile team।" },
    { role: "BPO — insurance verification और support", line: "पहले सुनना सीखा। आज भी सुनता हूँ।" },
    { role: "insurance sales", line: "products समझाए। आपत्तियाँ सँभालीं। follow up किया।" },
    { role: "home tutor और paper checking", line: "मुश्किल चीज़ें आसान बनाईं। आज भी यही करता हूँ।" },
  ],
};

export const content = {
  line: "मैं चीज़ें समझाता हूँ। हिंग्लिश में। internet पर।",
  items: [
    { line: "psychology, पुराना ज्ञान, tech और ज़िंदगी की basics। छोटे reels।", clip: { title: "architecture design के पाँच सिद्धांत, पहले 10 सेकंड" } },
    { line: "एक पुराना ग्रंथ, psychology की नज़र से।" },
    { line: "apps क्या सही करते हैं। और क्या बहुत ग़लत।", clip: { title: "वसुंधरा, the art of design, पहले 10 सेकंड" } },
    { line: "ढाबे से data center तक। system design, एक कहानी की तरह।", clip: { title: "the system design atlas trailer, पहले 10 सेकंड" } },
    { line: "pure veg restaurant के लिए brand और menu concept।" },
  ],
};

export const contact = {
  headline: "चलो बनाते हैं",
  body: "कोई project, job या अनोखा idea? hi बोलो। मैं जल्दी जवाब देता हूँ।",
  closing: "अभी: remote jobs और नए clients के लिए उपलब्ध!",
};

export const footer = {
  copy: "© 2026 प्रेमचंद। grid पर डिज़ाइन, भिवंडी में बना।",
  top: "ऊपर चलो ↑",
};
