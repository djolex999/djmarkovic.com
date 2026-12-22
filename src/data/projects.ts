export type ProjectLinkKind = "live" | "npm" | "source" | "dataset" | "video";

export interface ProjectLink {
  readonly kind: ProjectLinkKind;
  readonly href: string;
}

export interface FeaturedProject {
  readonly id: string;
  readonly name: string;
  readonly kind: string;
  readonly summary: string;
  readonly hardPart?: string;
  readonly stack: readonly string[];
  readonly links: readonly ProjectLink[];
  /** Shown in place of a source link, e.g. "source private". */
  readonly note?: string;
}

export type ProjectStatus = "shipped" | "experiment" | "research";

export interface SmallProject {
  readonly name: string;
  readonly summary: string;
  readonly stack: readonly string[];
  readonly status: ProjectStatus;
  /** When set, the project name links here. */
  readonly href?: string;
}

export const featuredProjects: readonly FeaturedProject[] = [
  {
    id: "pripremi",
    name: "pripremi.rs",
    kind: "live SaaS",
    summary:
      "Lesson plans for Serbian primary school teachers, generated in about 2 minutes. I built and run all of it: generation across OpenAI and Gemini with a quality gate and failover, the API, card payments through OTP Bank (live since December 2026), and distribution through teacher communities. My own eval harness picks the models on cost per valid document, and 3,000+ tests run on every change, plus a live smoke test against production.",
    hardPart:
      "Building card payments straight through a local bank, with no Stripe-style layer in between. The bank reports a payment through browser redirects and server callbacks, and the design assumes any of them can arrive late, twice or not at all. Every path settles through one exactly-once claim on the payment record, subscription writes are ordered by event time, and a job every 15 minutes settles anything the callbacks missed. Failure cases log named markers like STUCK PAYMENT and AMOUNT MISMATCH, so they're searchable instead of silent.",
    stack: ["React", "TypeScript", "Express", "MongoDB", "OpenAI", "Gemini", "OTP Bank"],
    links: [{ kind: "live", href: "https://pripremi.rs" }],
    note: "source private, happy to walk through it",
  },
  {
    id: "fulcrum",
    name: "Fulcrum",
    kind: "2nd place, Adapty First Commit 2026",
    summary:
      "A guard layer that lets an AI agent work with Adapty A/B tests without being able to call a fake winner. The agent's only write path is a TypeScript MCP server that checks every action against a policy, a sequential stopping boundary and a human approval, and logs it to a ledger. It placed one point behind the winners, and the jury rated its AI-native engineering highest of all teams.",
    stack: ["TypeScript", "MCP", "AI agents", "Testing"],
    links: [
      { kind: "source", href: "https://github.com/djolex999/fulcrum" },
      { kind: "video", href: "https://www.youtube.com/watch?v=kvZbSLL6XP4" },
    ],
  },
  {
    id: "vir",
    name: "vir",
    kind: "open source · npm",
    summary:
      "Turns Claude Code and Codex session transcripts into a local, plain-markdown knowledge base and serves it back to the agent mid-session over MCP, so past decisions get consulted instead of rediscovered. Listed on awesome-claude-code, with 1,500+ tests, 75+ npm releases and an Obsidian plugin in the community directory with 180+ downloads.",
    hardPart:
      "Keeping signal above noise without burning money. Of 1,386 transcripts on my machine as of September 2026, only 410 became notes. A heuristic pre-filter runs before any LLM call, Haiku classifies and drops anything at or below 0.6 confidence, and only survivors reach the expensive distill step, routed to Haiku or Sonnet by category and size. Stripping tool output cut one 517-call session from about 217k to 95k input tokens. Its own retrieval eval later switched off a reranking default I had shipped, because it made search worse.",
    stack: ["TypeScript", "Node.js", "SQLite", "MCP", "Anthropic API", "Ollama"],
    links: [
      { kind: "live", href: "https://virwiki.dev" },
      { kind: "npm", href: "https://www.npmjs.com/package/@djolex999/vir-cli" },
      { kind: "source", href: "https://github.com/djolex999/vir" },
    ],
  },
  {
    id: "serbeval",
    name: "serbeval",
    kind: "open source · benchmark",
    summary:
      "A public benchmark for how well language models handle Serbian: grammar, pravopis, the aorist, jat, č/ć and Cyrillic/Latin consistency, the things translated English tests can't check. The official set has 351 items checked against Pravopis 2010, 30 models are on the leaderboard, and I opened a PR to add it to EleutherAI's lm-evaluation-harness (not merged yet). After public feedback that it had become too easy, v2 added 76 verified whole-passage corrections.",
    hardPart:
      "Trusting the answer key. The first version had gold answers that contradicted their own explanations, so every changed answer was checked against the text of Pravopis 2010, and every spelling answer against its dictionary. Every gold error found so far sat where strong models disagreed, so those disagreements became the list to check by hand. Where the authorities themselves disagree, like foto-aparat and fotoaparat, both spellings count.",
    stack: ["Python", "lm-evaluation-harness", "pytest", "OpenRouter", "Hugging Face"],
    links: [
      { kind: "source", href: "https://github.com/djolex999/serbeval" },
      { kind: "dataset", href: "https://huggingface.co/datasets/djolex999/serbeval" },
    ],
  },
];

export const smallProjects: readonly SmallProject[] = [
  {
    name: "Muninn",
    summary:
      "Meeting notes for macOS without a bot in the call. It records my mic and the Mac's sound as separate tracks, transcribes on the machine and writes a Markdown note, summarized by Claude or a local Ollama model. I use it on my own calls.",
    stack: ["Tauri", "Rust", "React", "whisper.cpp"],
    status: "shipped",
    href: "https://github.com/djolex999/muninn",
  },
  {
    name: "Pentimento",
    summary:
      "An early open-source image editor that splits one picture into aligned, editable layers, keeps projects in the browser and shows the estimated cost of each AI run. An MCP server gives agents the same tools.",
    stack: ["Next.js", "React", "Konva", "Gemini"],
    status: "experiment",
    href: "https://github.com/djolex999/pentimento",
  },
  {
    name: "GrowthQ",
    summary:
      "An AI content product from GrowthQ Lab, the studio I co-founded in 2025: branded social media content generated from a per-brand profile. Selected for NTP Niš Launcher (7 of 108 teams), grant-funded, and pitched to investors at Web Summit Lisbon (2025) and GITEX Europe Berlin (2026). A US-market version is in development.",
    stack: ["React", "TypeScript", "Express", "MongoDB", "OpenAI", "Kie.ai"],
    status: "shipped",
    href: "https://growthq.rs",
  },
  {
    name: "Hidden Door",
    summary:
      "Built with a teammate at the SheSafe regional hackathon: help for women whose phone is monitored, hidden inside an ordinary recipe site. A secret tap opens an anonymous counselor chat that looks like recipe comments, with no cookies, no browser storage and nothing kept that identifies her.",
    stack: ["Django", "DRF", "PostgreSQL", "React"],
    status: "experiment",
    href: "https://github.com/djolex999/hiddendoor",
  },
  {
    name: "sterija",
    summary:
      "A bilingual site with Maru, a Claude-powered chat assistant that reserves its worst-case cost before answering, keeps a per-IP daily budget and rate limit, and is checked by an eval suite.",
    stack: ["Astro", "Cloudflare Workers", "Claude API"],
    status: "shipped",
  },
  {
    name: "Fokus",
    summary:
      "An always-on-top desktop focus timer with a floating widget and global-shortcut capture, released in 15 versions for macOS and Windows.",
    stack: ["Tauri", "Rust", "React", "SQLite"],
    status: "shipped",
    href: "https://github.com/djolex999/fokus",
  },
  {
    name: "angler",
    summary:
      "A photo-culling tool I'm building for The Next Angle, a photo and video studio I invest in. An offline Python CLI scores shots on faces, sharpness, exposure and bursts and writes Lightroom ratings as XMP sidecars.",
    stack: ["Python", "OpenCV", "ONNX Runtime"],
    status: "experiment",
  },
  {
    name: "puls",
    summary:
      "A small command-line tool that checks whether my production sites are up, fast and have a valid TLS certificate. It runs on a GitHub Actions schedule, and I built it while learning Go.",
    stack: ["Go", "GitHub Actions"],
    status: "shipped",
    href: "https://github.com/djolex999/puls",
  },
  {
    name: "klin",
    summary:
      "Two Claude Code plugins: a task memory loop that keeps what an agent learned from slipping away at /clear, and model routing between Sonnet, Opus and Fable. I use it on two products; no benchmark yet.",
    stack: ["Claude Code plugins", "Shell"],
    status: "experiment",
  },
  {
    name: "serbretrieval",
    summary:
      "A Serbian search benchmark that measures how results change when the same query is written in Cyrillic, Latin, or Latin without č, ć, š, ž and đ. The tooling and a first corpus of 7,009 passages are done; queries and grading come next.",
    stack: ["Python"],
    status: "experiment",
  },
  {
    name: "TRAIN",
    summary:
      "An AI fitness and nutrition app: training and meal plans, a weekly check-in that adjusts calories from weight and logged meals, and web push reminders. Built and tested on test data, not launched.",
    stack: ["Next.js", "Supabase", "Claude"],
    status: "experiment",
  },
  {
    name: "digital twin",
    summary:
      "In my free time I'm researching a digital twin: AI that knows how I work and asks me the questions I'd rather avoid, instead of giving advice. One part is a private chat app, another a small experiment where an agent questions me by written rules.",
    stack: ["Next.js", "SQLite", "Claude API"],
    status: "research",
  },
];
