// Everything the site says lives here. Facts come from my resume
// (December 2026); merged PR counts are from GitHub on 30 December 2026.

export const person = {
  name: "Nikshay Yadav",
  first: "Nikshay",
  last: "Yadav",
  role: "Software engineer",
  focus: "AI agents, backends, open source",
  city: "Delhi, India",
  email: "nikshayyadav.intern@gmail.com",
  availability: "Available full-time from June 2027",
  resume: "/Nikshay-Yadav-Resume.pdf",
  links: [
    { label: "GitHub", href: "https://github.com/Nikshay1" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nikshayyadav/" },
    { label: "Codeforces", href: "https://codeforces.com/profile/nikshay_1" },
  ],
};

export const seo = {
  title: "Nikshay Yadav, Software Engineer for AI Systems & Open Source",
  description:
    "Nikshay Yadav is a Delhi-based software engineer. He builds AI agents and backends, founded Cortexa for people with ALS, and contributes to Grafana, kpt and Kestra.",
};

// The opening film, in the order it plays. The proof cards repeat results
// from `work` and `results` below, so keep them in step.
export const intro = {
  placeholder: "Search...",
  // The search bar types the first word, then the next scene finishes the line.
  tagline: "Building Faster With AI, Without Cutting Corners",
  ask: "Looking for an engineer?",
  question: {
    before: "who can build",
    // The wheel rolls down to the second-to-last of these.
    formats: [
      { label: "Backends", tile: "Be", tone: "blue" },
      { label: "Dev tools", tile: "Dt", tone: "violet" },
      { label: "AI agents", tile: "Ai", tone: "ink" },
      { label: "Voice tools", tile: "Vt", tone: "rose" },
    ],
    after: "that work?",
  },
  searching: "Searching...",
  proof: [
    {
      tag: "Open source",
      figure: "70+",
      line: "merged pull requests",
      tone: "lime",
      motif: "serp",
    },
    {
      tag: "Emergent Ventures",
      figure: "$5K",
      line: "grant for Cortexa",
      tone: "tomato",
      motif: "spark",
    },
    {
      tag: "Biosky backend",
      figure: "105",
      line: "routes ported to TypeScript",
      tone: "cobalt",
      motif: "dots",
    },
    {
      tag: "Cortexa",
      figure: "<2 sec",
      line: "from a look to a spoken sentence",
      tone: "butter",
      motif: "arrow",
    },
  ],
  closer: "Hi, I'm Nikshay",
};

export const hero = {
  lead: "I build AI systems for people who need them,",
  accent: "and fix the open source tools that engineers use every day.",
  // The same sentence, set by hand. `step` is how many columns a line hangs
  // in from the left.
  lines: [
    { text: "I build AI systems for", step: 0 },
    { text: "people who need them,", step: 2 },
    { text: "and fix the open source", step: 0 },
    { text: "tools that engineers", step: 3 },
    { text: "use every day.", step: 1 },
  ],
};

export const headings = {
  work: [
    { text: "Systems and", step: 0 },
    { text: "pull requests,", step: 2 },
    { text: "and what", step: 1 },
    { text: "they did.", step: 4 },
  ],
  results: [
    { text: "The parts", step: 3 },
    { text: "you can count.", step: 1 },
  ],
};

// One made-up scene that shows how Cortexa works. The gaze settles on the
// first thing in `sees`. `step` hangs a line in, as in `hero`.
export const look = {
  label: "Cortexa",
  caption: "An example of how someone with ALS can ask for water.",
  sees: ["glass of water", "medicine", "tissues", "bananas", "cup"],
  says: "Hey, can I have a glass of water?",
  film:
    "A first-person view: a lived-in room, then a table with a glass of water and a MacBook. The MacBook shows what the glasses see. Its pointer moves to the water and stays there, and it says: Hey, can I have a glass of water?",
  end: "From a look to a spoken sentence in under 2 seconds, on about $200 of hardware.",
  link: { text: "See Cortexa", href: "https://cortexa-website.vercel.app/" },
};

export type Work = {
  title: string;
  org: string;
  type: string;
  year: string;
  result: string;
  note: string;
  poster: { figure: string; line: string; tone: string };
  href?: string;
};

export const work: Work[] = [
  {
    title: "Cortexa",
    org: "Founder, team of four",
    type: "Assistive AI",
    year: "2025–now",
    result: "$5,000 Emergent Ventures grant",
    note: "Lets people with ALS speak by looking, on about $200 of hardware. Two people use it to communicate.",
    poster: { figure: "$5K", line: "Emergent Ventures grant", tone: "tomato" },
    href: "https://cortexa-website.vercel.app/",
  },
  {
    title: "Grafana",
    org: "Grafana Labs, open source",
    type: "TypeScript, React, Go",
    year: "2026",
    result: "40+ merged pull requests",
    note: "Query guardrails for AI agents in its MCP server, and fixes across its in-product learning app.",
    poster: { figure: "40+", line: "merged pull requests", tone: "butter" },
    href: "https://github.com/search?q=author%3ANikshay1+is%3Apr+is%3Amerged+org%3Agrafana&type=pullrequests",
  },
  {
    title: "kpt & Porch",
    org: "CNCF, open source",
    type: "Go, Kubernetes",
    year: "2026",
    result: "19 merged pull requests",
    note: "Function timeouts for render and eval, safer package publishing and the first step of moving the end-to-end tests to Go. Member of the kptdev org.",
    poster: { figure: "19", line: "merged pull requests", tone: "cobalt" },
    href: "https://github.com/search?q=author%3ANikshay1+is%3Apr+is%3Amerged+org%3Akptdev&type=pullrequests",
  },
  {
    title: "Energy forecasting backend",
    org: "Biosky",
    type: "Backend",
    year: "2026–now",
    result: "105 routes ported to TypeScript",
    note: "Moving the production backend from JavaScript to Express 5, Kysely and Zod, with 2,200+ tests.",
    poster: { figure: "105", line: "routes ported to TypeScript", tone: "lime" },
  },
  {
    title: "Market volatility with LLMs",
    org: "Carnegie Mellon University",
    type: "Research",
    year: "2026",
    result: "~18% better signal accuracy",
    note: "Five-plus models reasoning together over 200+ trading days, measured against single-model baselines.",
    poster: { figure: "~18%", line: "better signal accuracy than a single model", tone: "violet" },
    href: "https://github.com/Nikshay1/market-volatility-using-multiple-LLMS",
  },
  {
    title: "Bio-inspired agents",
    org: "B.Tech project, DTU",
    type: "Research",
    year: "2026–27",
    result: "88.2% of tasks solved",
    note: "Matches each task to a way of working borrowed from ants, bees or crows. A single agent solved 80.5% (phase 1, in-sample).",
    poster: { figure: "88%", line: "of tasks solved, against 80.5% for a single agent", tone: "ink" },
    href: "https://github.com/Nikshay1/BTP",
  },
  {
    title: "Kestra plugins",
    org: "Kestra, open source",
    type: "Java",
    year: "2026",
    result: "8 merged pull requests",
    note: "Number handling, OpenPGP and Cassandra fixes across five plugins, plus a credited security advisory.",
    poster: { figure: "8", line: "merged pull requests and a security advisory", tone: "rose" },
    href: "https://github.com/search?q=author%3ANikshay1+is%3Apr+is%3Amerged+org%3Akestra-io&type=pullrequests",
  },
  {
    title: "AI-enhanced hiring",
    org: "Personal project",
    type: "LLM search",
    year: "2025",
    result: "Under 300 ms median search",
    note: "Turns resumes into structured signals for 1,000+ candidates and flags claims that don't add up.",
    poster: { figure: "<300", line: "ms median search on AWS Lambda", tone: "cobalt" },
    href: "https://github.com/Nikshay1/AI-Enhanced-Hiring-Decisions",
  },
];

export const results = [
  { value: "70+", step: 0, label: "pull requests merged into open source projects" },
  { value: "$5K", step: 2, label: "Emergent Ventures grant for Cortexa" },
  { value: "2", step: 1, label: "people using Cortexa to communicate" },
  { value: "Top 25", step: 2, label: "in India at the Goldman Sachs Hackathon 2025" },
  { value: "1565", step: 0, label: "highest Codeforces rating (Specialist)" },
  { value: "2,200+", step: 2, label: "tests written for Biosky's new backend" },
];

export const about = {
  paragraphs: [
    "I'm Nikshay. I build LLM agents, the backends behind them, and tools for other engineers.",
    "I started Cortexa to help people with ALS speak again. Most of my other work happens in public, in pull requests reviewed by the people who maintain Grafana, kpt and Kestra.",
    "I'm finishing my computer science degree at DTU, and I'm free for full-time work from June 2027.",
  ],
  services: [
    "LLM & multi-agent systems",
    "MCP servers & agent tools",
    "TypeScript & Python backends",
    "Kubernetes tooling in Go",
    "Evaluation & testing",
    "Assistive technology",
  ],
  experience: [
    { role: "Software Engineering Intern", org: "Biosky", years: "2026–now" },
    { role: "Founder", org: "Cortexa", years: "2025–now" },
    { role: "Research Intern", org: "Carnegie Mellon University", years: "2026" },
    { role: "SDE Intern", org: "DataCurve (YC W24)", years: "2025" },
  ],
  education: "B.Tech Computer Science, Delhi Technological University (2023–2027)",
};
