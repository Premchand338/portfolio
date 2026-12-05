// All site copy, taken word for word from PORTFOLIO_BRIEF.md.
//
// `null` = [CONFIRM] in the brief. The site shows a dashed "[confirm]" tag
// wherever a value is null. Fill these in before going live.

export const site = {
  name: "Premchand",
  resume: "/Premchand-Resume.pdf",
  seoTitle: "Premchand — frontend dev & product builder",
  availability: "open to remote roles",
};

export const sections = [
  { id: "index", num: "01", title: "INDEX" },
  { id: "about", num: "02", title: "ABOUT" },
  { id: "works", num: "03", title: "WORKS" },
  { id: "experience", num: "04", title: "EXPERIENCE" },
  { id: "content", num: "05", title: "CONTENT" },
  { id: "contact", num: "06", title: "CONTACT" },
];

export const ui = {
  preloaderCaption: "loading the catalogue",
  cursorView: "VIEW",
  gridHint: "press G. trust.",
  copied: "COPIED",
  menuCorner: "bhiwandi",
  notFound: {
    title: ["PAGE", "NOT FOUND"],
    line: "this one didn't ship.",
    button: "back to index",
  },
};

export const hero = {
  lines: ["PREMCHAND", "BUILDS WEB", "THINGS"],
  sub: "react dev from bhiwandi. i build apps, client tools and content that actually get used.",
  meta: [
    "frontend dev / product builder",
    "bhiwandi, in — 19.30°N 73.06°E",
    "founder, the sauce studio",
  ],
  primary: "see the work →",
  secondary: "resume ↓",
  scrollHint: "scroll. it's worth it.",
};

export const marquee =
  "REACT — TYPESCRIPT — TAILWIND — SUPABASE — FRAMER MOTION — GSAP — VITE — ZOD — SHADCN/UI — CLAUDE CODE — LOVABLE — VERCEL —";

export const about = {
  statement: "BPO TO BUILDER",
  body: [
    "started in bpo and insurance — calls, customers, follow-ups.",
    "taught myself to code. now i ship.",
    "i build for real businesses: factories, food stalls, local services.",
    "i run the sauce studio — design, websites and software for small brands.",
    "i also explain tech and life on instagram, in hinglish.",
    "dev. consultant. builder. all three, every day.",
  ],
  facts: [
    ["education", "bca, mumbai university"],
    ["based in", "bhiwandi, maharashtra"],
    ["studio", "the sauce studio"],
    ["speaks", "english, hindi, marathi, hinglish"],
    ["into", "react, product thinking, motion, explaining things simply"],
  ],
  timeline: ["bpo & insurance", "self-taught dev", "client builds", "the sauce studio"],
  skills: [
    ["build", "react, typescript, javascript, tailwind v4, shadcn/ui, vite"],
    ["forms & data", "react hook form, zod, recharts, date-fns"],
    ["motion", "framer motion, gsap"],
    ["backend (levelling up)", "supabase, postgres, express"],
    ["ship", "git, vercel, netlify, lovable, bolt.new"],
    ["ai tools", "claude code, codex, elevenlabs, runway, remotion"],
    ["product", "prds, user research, ux flows, an 11-step build process"],
  ],
};

export const works = {
  line: "stuff i built. real clients, real problems.",
  filters: ["all", "client", "product", "experiment"],
  labels: {
    client: "client",
    role: "role",
    stack: "stack",
    status: "status",
    links: "links",
    problem: "the problem",
    built: "what i built",
    result: "the result",
    next: "next project →",
    back: "back to index",
  },
};

// status: "live" | "in progress" | "prototype" | null
// client: "—" = no outside client (own product / experiment)
export const projects = [
  {
    slug: "mk-plastics",
    num: "P.01",
    title: "MK PLASTICS",
    tag: "client",
    oneLiner: "inventory + sales system for a bead factory.",
    problem: "stock tracked in kg across three units. on paper. chaos.",
    built:
      "prds, client questionnaires, a working react demo, backend plan and a build prompt. covers moulding, pearl and metalizing units, outsourced threading as job work, admin + staff roles.",
    twist:
      "mid-project we found out they make garment beads by weight, not jewellery by piece. rebuilt around it.",
    stack: ["react", "typescript", "tailwind", "lovable"],
    client: "mk plastics",
    role: null,
    status: null,
    link: null,
    result: null,
  },
  {
    slug: "bhiwandifix",
    num: "P.02",
    title: "BHIWANDIFIX",
    tag: "product",
    oneLiner: "book a local repair in one tap.",
    problem: "need a plumber at 9pm? good luck finding one.",
    built:
      "four portals — customers, technicians, businesses, ops team. english, hindi, marathi, hinglish. whatsapp built in. mobile-first.",
    stack: ["react", "supabase"],
    client: "—",
    role: null,
    status: null,
    link: null,
    result: null,
  },
  {
    slug: "mayur-file-finder",
    num: "P.03",
    title: "MAYUR FILE FINDER",
    tag: "client",
    oneLiner: "find any physical file in under 10 seconds.",
    problem:
      "a construction office. hundreds of files. fifteen cupboards. zero idea where anything is.",
    built:
      "search that forgives typos, in english and marathi. browse by category or door. every file gets a location stamp. dark mode. csv export.",
    stack: ["react", "typescript", "tailwind", "shadcn/ui", "supabase"],
    client: "mayur construction",
    role: null,
    status: null,
    link: null,
    result: null,
  },
  {
    slug: "the-sauce-studio",
    num: "P.04",
    title: "THE SAUCE STUDIO",
    tag: "product",
    oneLiner: "my studio. pick your flavour.",
    problem: "small brands need design, sites and software. agencies are slow and pricey.",
    built:
      "a whatsapp-first studio site. three levels — cheesy (visuals), sweet (websites), spicy (custom software + ai). english / hinglish toggle.",
    stack: null,
    client: "—",
    role: null,
    status: "live",
    link: "https://thesaucestudio.netlify.app",
    result: null,
  },
  {
    slug: "gulab-pani-puri",
    num: "P.05",
    title: "GULAB PANI PURI",
    tag: "client",
    oneLiner: "a website for a pani puri stall. yes, really.",
    problem: "great puris, zero online presence.",
    built:
      "home, menu, about, visit. english, hindi, marathi. whatsapp ordering. google review button.",
    stack: ["react", "typescript", "tailwind", "gsap"],
    client: "gulab pani puri",
    role: null,
    status: null,
    link: null,
    result: null,
  },
  {
    slug: "arthai",
    num: "P.06",
    title: "ARTHAI",
    tag: "product",
    oneLiner: "a finance tracker that doesn't feel like homework.",
    problem: null,
    built: "log money in and out. clean charts. validated forms. smooth motion. saves locally.",
    stack: ["vite", "react", "typescript", "tailwind v4", "react hook form", "zod", "recharts", "framer motion"],
    client: "—",
    role: null,
    status: null,
    link: null,
    result: null,
  },
  {
    slug: "fundamentals-lab",
    num: "P.07",
    title: "FUNDAMENTALS LAB",
    tag: "product",
    oneLiner: "learn react by poking at it.",
    problem: null,
    built:
      "tiny visual projects for students and beginner devs. see the concept, build it, break it, get it. english + hinglish.",
    stack: null,
    client: "—",
    role: null,
    status: null,
    link: null,
    result: null,
  },
  {
    slug: "pm-kisan-clarity-hub",
    num: "P.08",
    title: "PM-KISAN CLARITY HUB",
    tag: "experiment",
    oneLiner: "rejected? here's why — and how to fix it.",
    problem: "farmers get rejection messages nobody can understand.",
    built:
      "plain-language reasons and fix-and-resubmit steps. built solo in 6 days for build what moves india (varun mayya × openai).",
    stack: ["react", "vite", "tailwind", "shadcn/ui", "codex"],
    client: "—",
    role: null,
    status: null,
    link: null,
    result: null,
  },
  {
    slug: "roshni-pre-book",
    num: "P.09",
    title: "ROSHNI PRE-BOOK",
    tag: "experiment",
    oneLiner: "pre-book diwali crackers. skip the queue.",
    problem: null,
    built:
      "cart, website-only discount, whatsapp confirmation, pickup at a local shop. plus a dashboard for the shop. prototype.",
    stack: null,
    client: null,
    role: null,
    status: "prototype",
    link: null,
    result: null,
  },
];

// years: array of parts; null = [CONFIRM]
export const experience = {
  line: "the path so far. not linear. that's the point.",
  rows: [
    { years: ["2026 — now"], role: "founder, the sauce studio", line: "design, sites and software for small brands." },
    { years: [null, " — now"], role: "freelance product dev", line: "client builds: mk plastics, mayur construction." },
    { years: [null], role: "bpo — insurance verification & support", line: "learned to listen first. still do." },
    { years: [null], role: "insurance sales", line: "explained products. handled objections. followed up." },
    { years: [null], role: "home tutor & paper checking", line: "made hard stuff simple. still my thing." },
  ],
};

export const content = {
  line: "i explain things. in hinglish. on the internet.",
  items: [
    {
      id: "basics",
      title: "BASICS BY PREMCHAND.AI",
      line: "the basics of psychology, ancient wisdom, tech and life. short reels.",
      link: null,
      hasLink: true,
    },
    { id: "ashtavakra", title: "ASHTAVAKRA MAHAGEETA", line: "an ancient text, read through a psychology lens." },
    { id: "ux", title: "UX/UI OBSERVATIONS", line: "what apps get right. and very wrong." },
    { id: "atlas", title: "THE SYSTEM DESIGN ATLAS", line: "dhaba se data center. system design, told as a story." },
    { id: "pangat", title: "PANGAT BY RAKHEE", line: "brand + menu concept for a pure veg restaurant." },
  ],
};

export const contact = {
  headline: "LET'S BUILD",
  body: "got a project, a role or a wild idea? say hi. i reply fast.",
  // email + linkedin + github come from the old portfolio site — confirm they're still current.
  email: "iamprem338@gmail.com",
  links: [
    { label: "whatsapp ↗", href: null }, // wa.me/91XXXXXXXXXX
    { label: "linkedin ↗", href: "https://www.linkedin.com/in/premchand-shahu/" },
    { label: "github ↗", href: "https://github.com/Premchand338" },
    { label: "instagram ↗", href: null },
  ],
  closing: "currently: open to remote roles and new clients!",
};

export const footer = {
  copy: "© 2026 premchand. designed on a grid, built in bhiwandi.",
  top: "back to top ↑",
};
