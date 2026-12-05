// All site copy, taken word for word from PORTFOLIO_BRIEF.md.
//
// `null` = [CONFIRM] in the brief. The site shows a dashed "[confirm]" tag
// wherever a value is null. Fill these in before going live.

export const site = {
  name: "Premchand",
  resume: null, // see cv.pdf
  cvPage: "/cv",
  seoTitle: "Premchand — full-stack dev, builds with AI, visual storyteller",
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
  lines: ["PREMCHAND", "BUILDS. DESIGNS.", "EXPLAINS"],
  sub: "i build full-stack apps with ai, design the story around them, and explain tech in hinglish.",
  meta: [
    "full-stack dev / builds with ai",
    "visual storytelling / design",
    "content, in hinglish",
    "bhiwandi, in — founder, the sauce studio",
  ],
  primary: "see the work →",
  secondary: "read my cv →",
  scrollHint: "scroll. it's worth it.",
};

export const marquee =
  "REACT — NEXT.JS — TYPESCRIPT — NODE — POSTGRES — CLAUDE API — EVALS — TAILWIND — GSAP — FRAMER MOTION — REMOTION — PLAYWRIGHT — VERCEL —";

export const about = {
  statement: "BPO TO BUILDER",
  // the one handwritten line on the page (from the vasundhara episode)
  hand: "design sirf sundar dikhna nahi hai — feeling ko shape dena hai.",
  body: [
    "started in bpo and insurance — calls, customers, follow-ups.",
    "taught myself to code. now i ship.",
    "i build for real businesses: factories, clinics, food stalls, local services.",
    "full stack, with ai where it earns its place. tested, not vibes.",
    "i run the sauce studio — design, websites and software for small brands.",
    "i also explain tech and life on instagram, in hinglish.",
    "builder. designer. explainer. all three, every day.",
  ],
  facts: [
    ["education", "bca, mumbai university"],
    ["based in", "bhiwandi, maharashtra"],
    ["studio", "the sauce studio"],
    ["speaks", "english, hindi, marathi, hinglish"],
    ["into", "full-stack apps, ai, motion, explaining things simply"],
  ],
  timeline: [
    ["bpo & insurance", "calls, customers, follow-ups. learned to listen."],
    ["self-taught dev", "react first. then backends, databases, tests."],
    ["client builds", "factories, clinics, food stalls. real users."],
    ["the sauce studio", "design, sites, software and ai for small brands."],
  ],
  skills: [
    ["frontend", "react, next.js, typescript, tailwind v4, shadcn/ui, vite"],
    ["backend", "node, express, postgres, drizzle, row-level security, zod"],
    ["ai", "claude api, tool calling, structured output, evals, guardrails"],
    ["testing", "vitest, supertest, playwright"],
    ["design & motion", "visual storytelling, posters, gsap, framer motion, 3d scenes"],
    ["content & video", "remotion, elevenlabs, runway, hinglish explainers"],
    ["ship", "git, github, vercel, netlify, claude code"],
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
    ai: "the ai part",
    decisions: "how it's built",
    next: "next project →",
    back: "back to index",
  },
};

// status: "live" | "in progress" | "prototype" | null
// client: "—" = no outside client (own product / experiment)
// Case-study fields (optional): ai, decisions[], shots[{src, alt}], repo.
export const projects = [
  {
    slug: "black-rock-os",
    num: "P.01",
    title: "BLACK ROCK OS",
    tag: "product",
    oneLiner: "an operating system for a tiles business. with an ai that reads the books.",
    chips: ["RLS = TRUST", "EVALS = PROOF"],
    cover: "/work/black-rock-os/visualizer.webp",
    problem:
      "a tiles wholesaler runs showroom, dealers, stock and gst invoices on whatsapp and excel. nothing talks to anything.",
    built:
      "showroom with a 3d room visualizer, dealer ordering, batch-wise stock and gst invoicing. owner, accountant, sales and warehouse roles. dealers only ever see their own data.",
    ai: "ask black rock. staff ask in english, hindi or hinglish — \"kitna paisa overdue hai?\". claude answers by calling 11 typed, read-only tools. every number comes from a lookup, shown under the answer. graded by a 19-question eval.",
    decisions: [
      "postgres row-level security. a dealer can't see another dealer's rows, even with a bug in the app.",
      "money as exact decimals. invoices can't be edited once issued.",
      "the ai runs inside a read-only transaction, under the signed-in user's role.",
      "unit, integration (real postgres) and playwright end-to-end tests.",
    ],
    shots: [
      { src: "/work/black-rock-os/visualizer.webp", alt: "3d tiles visualizer: a living room with the chosen marble on floor and wall, and a live material estimate" },
      { src: "/work/black-rock-os/dashboard.webp", alt: "owner dashboard: orders to approve, overdue payments, low stock" },
      { src: "/work/black-rock-os/showroom.webp", alt: "showroom catalogue of tiles with filters" },
    ],
    stack: ["next.js", "react", "typescript", "postgres", "drizzle", "claude api", "vitest", "playwright"],
    client: "concept for a tiles business (fictional data)",
    role: "solo — product, design, full stack, ai",
    status: "prototype",
    link: null,
    repo: null,
    result: "a 10-minute walkthrough for the owner. fictional data, real engineering.",
  },
  {
    slug: "re-move",
    num: "P.02",
    title: "RE-MOVE",
    tag: "product",
    oneLiner: "book a physio in two minutes. ai spots the red flags first.",
    chips: ["RED FLAG = STOP", "TESTS = TRUST"],
    cover: "/work/re-move/home.webp",
    problem:
      "small physio clinics take bookings on calls and paper. patients can't tell which physio fits their pain.",
    built:
      "a four-step booking flow with real slots in india time, sign-up and my appointments. an admin panel for today's visits, call-backs, patients and services. english and hindi.",
    ai: "describe your pain in hinglish, claude fills the form — only from the form's own options. fixed red-flag rules run first: an emergency pauses booking and points to 112. 24-case eval, rules 24/24.",
    decisions: [
      "every route checks who's asking. patients only see their own records.",
      "times stored in utc, booked in india time.",
      "booking is one database transaction. all saved, or nothing.",
      "52 tests on a real postgres. the ai is tested with a fake model.",
    ],
    shots: [
      { src: "/work/re-move/home.webp", alt: "re-move home page with the physiotherapists and a book button" },
      { src: "/work/re-move/booking.webp", alt: "four-step booking dialog, step one: where does it hurt" },
      { src: "/work/re-move/admin.webp", alt: "clinic admin page showing today's appointments and call-back requests" },
    ],
    stack: ["react", "typescript", "express", "postgres", "zod", "claude api", "vitest"],
    client: "concept clinic (fictional data)",
    role: "solo — full stack, ai",
    status: "prototype",
    link: null,
    repo: "https://github.com/Premchand338/Re-Move---Healthcare-Appointment-Booking",
    result: null,
  },
  {
    slug: "mk-plastics",
    num: "P.03",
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
    slug: "arthai",
    num: "P.04",
    title: "ARTHAI",
    tag: "product",
    oneLiner: "a finance tracker that doesn't feel like homework.",
    problem: null,
    built: "log money in and out. clean charts. validated forms. smooth motion. saves locally.",
    cover: "/work/arthai/budgets.webp",
    shots: [
      { src: "/work/arthai/budgets.webp", alt: "budgets and goals: monthly limits per category and a savings goal (demo data)" },
      { src: "/work/arthai/charts.webp", alt: "income vs expenses and spending by category for the month (demo data)" },
    ],
    stack: ["vite", "react", "typescript", "tailwind v4", "react hook form", "zod", "recharts", "framer motion"],
    client: "—",
    role: null,
    status: null,
    link: null,
    result: null,
  },
  {
    slug: "the-sauce-studio",
    num: "P.05",
    title: "THE SAUCE STUDIO",
    tag: "product",
    oneLiner: "my studio. pick your flavour.",
    problem: "small brands need design, sites and software. agencies are slow and pricey.",
    built:
      "a whatsapp-first studio site. three levels — cheesy (visuals), sweet (websites), spicy (custom software + ai). english / hinglish toggle.",
    cover: "/work/the-sauce-studio/site.webp",
    shots: [
      { src: "/work/the-sauce-studio/site.webp", alt: "the sauce studio home page: choose your sauce" },
      { src: "/work/the-sauce-studio/banner.webp", alt: "studio banner: digital products and creative solutions for brands at every scale" },
    ],
    stack: null,
    client: "—",
    role: null,
    status: "live",
    link: "https://thesaucestudio.netlify.app",
    result: null,
  },
  {
    slug: "gulab-pani-puri",
    num: "P.06",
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
];

/** Smaller builds: one line each, no detail page. Add a link when there is one. */
export const moreBuilds = {
  title: "more builds",
  items: [
    { title: "bhiwandifix", line: "book a local repair in one tap. four portals, four languages.", link: null },
    { title: "mayur file finder", line: "find any physical file in an office in under 10 seconds.", link: null },
    { title: "fundamentals lab", line: "learn react by poking at it. english + hinglish.", link: null },
    { title: "pm-kisan clarity hub", line: "plain-language fixes for rejected farmer applications. built in 6 days.", link: null },
    { title: "roshni pre-book", line: "pre-book diwali crackers, pick up at a local shop.", link: null },
  ],
};

// years: array of parts; null = [CONFIRM]
export const experience = {
  line: "the path so far. not linear. that's the point.",
  rows: [
    { years: ["2026 — now"], role: "founder, the sauce studio", line: "design, sites and software for small brands." },
    { years: [null, " — now"], role: "freelance product dev", line: "client builds: mk plastics, mayur construction." },
    { years: ["apr 2025 — jan 2026"], role: "frontend developer intern, arkatechs it solutions", line: "angular ui, rest apis, reusable components. agile team." },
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

// Web CV at /cv. Taken from "Premchand Shahu Resume Updated" (Dec 2026), with fixes for the site:
// no phone number; ReMove without the SMS/email reminders line (not built) and with the AI triage;
// Black Rock OS added; portfolio stack corrected. Update the PDF to match.
export const cv = {
  // The printed PDF, published as is at the user's request (5 Dec 2026). Its pages are
  // rendered to images so the full view works on every phone; re-render them when the PDF changes.
  pdf: "/Premchand-Shahu-Resume.pdf",
  pages: ["/cv/page-1.webp", "/cv/page-2.webp"],
  first: "Premchand",
  last: "Shahu",
  headline: "ai product builder / content creator / digital marketing",
  place: "Mumbai, India",
  email: "iamprem338@gmail.com",
  links: [
    { label: "linkedin", href: "https://www.linkedin.com/in/premchand-shahu/" },
    { label: "github", href: "https://github.com/Premchand338" },
  ],
  summary:
    "AI-first product builder who takes digital products from idea to launch using generative AI, prompt engineering and modern web technologies, and creates the content that brings them to an audience.",
  sub: "Combines frontend development, UI/UX and graphic design with content creation, research and sales experience to build user-focused AI products, clear visual stories and audience-ready content.",
  competencies: [
    "AI Product Development", "Prompt Engineering", "Generative AI Tools", "LLM / AI API Integration",
    "Product Management", "UI/UX Design", "Content Creation", "Content Strategy", "Social Media Marketing",
    "Digital Marketing", "Graphic Design", "Copywriting", "Market Research & Analysis", "Sales", "Rapid Prototyping",
  ],
  experience: [
    {
      role: "Frontend Developer Intern",
      org: "Arkatechs IT Solutions",
      when: "Apr 2025 – Jan 2026",
      points: [
        "Built responsive, user-friendly web interfaces with Angular and Bootstrap, translating product requirements into clean, consistent UI.",
        "Integrated REST APIs to retrieve and display application data across product features.",
        "Created reusable, component-based UI elements that improved consistency and reduced development time.",
        "Collaborated within agile development workflows covering debugging, testing and application integration.",
      ],
    },
  ],
  projects: [
    {
      name: "Black Rock OS",
      kind: "Tiles Business Operating System",
      stack: "Next.js · TypeScript · PostgreSQL · Drizzle · Claude API · Playwright",
      links: [{ label: "case study", href: "/work/black-rock-os" }],
      points: [
        "Built a multi-role operations system (owner, accountant, sales, warehouse, dealers) with PostgreSQL row-level security, so each dealer only ever sees their own data.",
        "Added Ask Black Rock: staff ask in English, Hindi or Hinglish and Claude answers through 11 typed, read-only tools, graded by a 19-question eval.",
        "Showroom with a 3D room visualizer, batch-wise stock and GST invoicing, covered by unit, integration and Playwright end-to-end tests.",
      ],
    },
    {
      name: "ReMove",
      kind: "Physiotherapy Booking Platform",
      stack: "React.js · TypeScript · Tailwind CSS · Node.js · Express · PostgreSQL · Claude API",
      links: [
        { label: "case study", href: "/work/re-move" },
        { label: "github", href: "https://github.com/Premchand338/Re-Move---Healthcare-Appointment-Booking" },
      ],
      points: [
        "Designed and shipped an end-to-end healthcare booking product with role-based access control for patients, physiotherapists and admins.",
        "Built slot booking in India time that prevents double-booking across multiple physiotherapists, saved in one database transaction.",
        "Added AI symptom triage: patients describe their pain in Hinglish, Claude fills the intake form, and fixed red-flag rules pause booking for emergencies (24-case eval).",
        "Digital intake and assessment forms, a clinic admin panel and 52 automated tests.",
      ],
    },
    {
      name: "Expense Tracker",
      kind: "Personal Finance App",
      stack: "React · TypeScript · Tailwind CSS · Recharts",
      links: [],
      points: [
        "Built a responsive finance product with offline-first expense tracking, budgeting and interactive data dashboards.",
        "Used AI-assisted development workflows to generate modular UI components, integrate data visualizations and optimize application logic.",
      ],
    },
    {
      name: "Portfolio Website",
      kind: "Personal Brand",
      stack: "React · Vite · Tailwind CSS · GSAP · Framer Motion",
      links: [{ label: "you are here", href: "/" }],
      points: [
        "Designed and developed a personal brand website from scratch with AI-assisted workflows, focused on visual storytelling, clean UX and content presentation.",
        "Developed reusable components and core functionality for a fast, mobile-responsive experience.",
      ],
    },
  ],
  skills: [
    ["AI & Product", "Prompt Engineering, Generative AI, AI API Integration, ChatGPT, Claude, Claude Code, Codex, AI-Assisted Development, Product Management, Rapid Prototyping"],
    ["Content & Marketing", "Content Creation, Copywriting, Social Media Content, Graphic Design, Visual Storytelling, Personal Branding, Market Research, Sales"],
    ["Design", "UI/UX Design, Canva, Responsive Design, Wireframing"],
    ["Development", "JavaScript (ES6+), TypeScript, Python, React.js, Angular, Node.js, Express, REST APIs, PostgreSQL, MongoDB, Tailwind CSS, Bootstrap"],
    ["Tools", "GitHub, VS Code, Vercel, Notion, Canva"],
  ],
  education: {
    degree: "Bachelor of Computer Applications (BCA)",
    where: "Sahyog College of IT and Management, University of Mumbai · CGPA 8.6/10",
    when: "Mar 2023",
  },
  strengths: "Attention to Detail · Research & Analysis · Project Management · Creative Problem Solving",
  languages: "English · Hindi · Marathi",
};
