// Single source of truth for site content.
// Edit this file to change what the site displays, then run `node build.mjs`
// to regenerate index.html and the essay pages (CI also rebuilds on push).
//
// Highlights accept plain text or { label, url, source } for a source link.
// Research notes and source attribution live in docs/portfolio-sources.md.

window.SITE = {
  meta: {
    name: "Nikshep Saravanan",
    handle: "nikshepsvn",
    location: "Toronto, CA",
    // Hero copy. `intro` may contain <b> and links to sections; `aside` follows the italic philosophy line.
    intro:
      'Founder and engineer with <a href="#ventures" data-jump="ventures">two exits</a>, formerly a tech lead at <a href="#x-instacart" data-jump="x-instacart">Instacart</a>. I build products, modify open-weight models, and publish what I find, including what fails.',
    philosophy:
      "Infinitely curious, delusional optimist.",
    aside:
      "Right now I'm building nokeep — private, uncensored AI and open-weight model research. Away from the keyboard: techno, psydub, and mountains with friends.",
    // Headline numbers under the intro; `stars` is computed from projects. `from` takes the first
    // stat of that project, links to it, and dates the label with the project's `asOf`.
    stats: [
      { value: "2", label: "exits" },
      { value: "$50M+", label: "protocol volume" },
      { value: "3.1M+", label: "model downloads" },
      { from: "P-28", label: "flagship model" },
      { value: "stars", label: "GitHub stars" },
      { value: "1.2M", label: "article views" },
    ],
    now: {
      label: "nokeep",
      note: "private, uncensored AI & model research",
      url: "https://nokeep.ai",
    },
    title: "Nikshep Saravanan",
    // Follows the name in the browser tab and in search results.
    tagline: "Founder and engineer, two exits",
    description:
      "Founder and engineer in Toronto with two exits, building nokeep and nokeep labs (3.1M+ Hugging Face model downloads). Formerly a tech lead at Instacart. Featured in Bloomberg and Business Insider.",
    url: "https://nikshepsvn.com/",
    ogImage: "https://nikshepsvn.com/og.png",
  },

  // Featured works: each gets a line on the home page's tiles (the model tile, the research tile, the open-source
  // tile, the ventures tile). Entries by id; every word shown is read from the entry itself.
  //   kind    what the work is
  //   lead    which of the entry's own lines is its headline: "stats.0", "kpi", "wins.1", or "summary.1" (its second sentence).
  //           A summary sentence is too long for a tile, so an entry led by one also carries a short `result`.
  //   proofs  which of its source links the tile repeats: positions in the entry's wins (projects) or metrics (ventures)
  featured: [
    { id: "P-28", kind: "model", lead: "stats.0", proofs: [0, 1] },
    { id: "P-29", kind: "model", lead: "stats.0", proofs: [0, 1] },
    { id: "P-23", kind: "model", lead: "stats.0", proofs: [0, 2] },
    { id: "P-24", kind: "research", lead: "summary.1", proofs: [0, 2] },
    { id: "P-04", kind: "model", lead: "wins.0", proofs: [1, 2] },
    { id: "P-05", kind: "research", lead: "wins.0", proofs: [0, 1] },
    { id: "P-02", kind: "product", lead: "stats.2", proofs: [0, 1] },
    { id: "V-02", kind: "venture", lead: "kpi", proofs: [0, 2] },
  ],

  // Professional experience. `tile` picks the role's strongest lines for the Experience tile, by path into the role:
  // "role", "highlights.0", or "description.last" (the description's last sentence). Roles without one show only their logo.
  experience: [
    {
      id: "X-00",
      company: "nokeep",
      featured: true,
      role: "Founder",
      period: "2026 — Present",
      description: "Building private, uncensored AI chat, media, and zero-logging APIs, and leading open-weight model research at nokeep labs.",
      domain: "nokeep.ai",
      url: "https://nokeep.ai",
      tile: ["role", "highlights.0"],
      highlights: [
        {"label": "3.1M+ Hugging Face downloads", "url": "https://huggingface.co/nokeepai", "source": "Hugging Face, 16 Dec 2026"},
        {"label": "#1 on unboundBench v3 (DeepSeek-V4.1-Flash-1214 Unbound)", "url": "https://nokeep.ai/labs/bench/leaderboard/", "source": "unboundBench v3"},
        {"label": "Four-Bit Surgery (DOI 10.57967/hf/12482)", "url": "https://doi.org/10.57967/hf/12482", "source": "DataCite DOI"},
      ],
    },
    {
      id: "X-01",
      company: "Kalshi",
      featured: true,
      role: "Builder Fellow",
      period: "Jan — Feb 2026",
      description: "Built HumanPlane through the Kalshi Builder Fellowship, integrating prediction markets via DFlow and working with the crypto and engineering teams.",
      domain: "kalshi.com",
      url: "https://kalshi.com",
      tile: ["role", "highlights.0"],
      highlights: [
        {"label": "Kalshi grant recipient", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
        {"label": "DFlow integration", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
        {"label": "API + WebSocket collaboration", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
      ],
    },
    {
      id: "X-02",
      company: "Instacart",
      featured: true,
      role: "Senior SWE / Tech Lead",
      team: "Enterprise Ads",
      period: "2021 — 2024",
      description: "Led 10+ engineers across Enterprise Ads. Scaled measurement and experimentation, shipped multi-touch attribution, and helped launch the first Carrot Ads partner.",
      domain: "instacart.com",
      url: "https://instacart.com",
      tile: ["highlights.0", "highlights.1"],
      highlights: [
        {"label": "4 engineering awards", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
        {"label": "Company-wide Grow the Pie award", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
        {"label": "Lift + A/B testing", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
      ],
    },
    {
      id: "X-03b",
      company: "Deliverr",
      role: "SWE Intern",
      team: "Fulfillment Network",
      period: "Fall 2020",
      description: "Built the foundation for fulfillment services to move from pull-based updates to an event-driven data flow powered by Kinesis.",
      domain: "deliverr.com",
      url: "https://deliverr.com",
      highlights: [
        {"label": "Amazon Kinesis", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
        {"label": "Event-driven microservices", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
      ],
    },
    {
      id: "X-03",
      company: "Coinbase",
      role: "SWE Intern",
      team: "Data Platform",
      period: "Summer 2020",
      description: "Rebuilt financial-data ETL as a Scala/Spark pipeline with batch and streaming modes, replacing legacy Java and Kotlin jobs. Received a full-time return offer.",
      domain: "coinbase.com",
      url: "https://coinbase.com",
      tile: ["description.last"],
      highlights: [
        {"label": "Terabytes processed daily", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
        {"label": "Batch + streaming", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
        {"label": "MongoDB → Parquet", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
      ],
    },
    {
      id: "X-04",
      company: "SeatGeek",
      role: "Data Infrastructure Intern",
      period: "Fall 2019",
      description: "Built the migration from Redshift to a Parquet-based S3 data lake, plus production Spark tools for dynamic EMR clusters and SQL access.",
      domain: "seatgeek.com",
      url: "https://seatgeek.com",
      highlights: [
        {"label": "S3 + Parquet data lake", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
        {"label": "Dynamic EMR clusters", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
        {"label": "SparkSQL over HTTP", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
      ],
    },
    {
      id: "X-05",
      company: "PagerDuty",
      role: "SWE Intern, Core Infra & ML Platform",
      period: "2018 — 2019",
      description: "Built an Elixir service and Spark query layer for event data. Earlier, worked on the SQL-to-Kafka service supporting the move to microservices.",
      domain: "pagerduty.com",
      url: "https://pagerduty.com",
      highlights: [
        {"label": "Elixir + Spark", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
        {"label": "SQL → Kafka", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
        {"label": "Core infra + ML platform", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
      ],
    },
    {
      id: "X-07",
      company: "Magmic",
      role: "SWE Intern",
      team: "Backend Services",
      period: "Summer 2017",
      description: "Reworked service authorization, added rate and bot filtering, and built a test app for the internal Dark Matter SDK.",
      domain: "magmic.com",
      url: "https://www.linkedin.com/in/nikshepsvn",
    },
    {
      id: "X-06",
      company: "University of Waterloo",
      role: "BCS, Computer Science",
      period: "2016 — 2021",
      description: "Six internships during the program. Dean’s Honour List, President’s Scholarship of Distinction, and Velocity Entrepreneurial Residence.",
      domain: "uwaterloo.ca",
      url: "https://uwaterloo.ca",
      tile: ["role", "highlights.0"],
      highlights: [
        "Dean’s Honour List",
        "President’s Scholarship of Distinction",
        "Velocity Entrepreneurial Residence",
      ],
    },
  ],

  // Experiments — startups & closed-source products I've built.
  // Metrics may be text or { label, url, source } objects linking to supporting evidence.
  // `tile` picks the lines the Ventures tile shows ("kpi" or "metrics.N"); without it, the kpi.
  ventures: [
    {
      id: "V-00",
      name: "nokeep",
      status: "building",
      summary:
        "Private, uncensored AI chat, media, and zero-logging API — backed by nokeep labs' open-weight model research and unboundBench.",
      kpi: { value: "3.1M+", label: "Hugging Face model downloads" },
      metrics: [
        {"label": "3.1M+ downloads across nokeepai models", "url": "https://huggingface.co/nokeepai", "source": "Hugging Face, 16 Dec 2026"},
        {"label": "#1 on unboundBench v3 (DeepSeek-V4.1-Flash-1214 Unbound)", "url": "https://nokeep.ai/labs/bench/leaderboard/", "source": "unboundBench v3"},
        {"label": "Four-Bit Surgery paper (DOI 10.57967/hf/12482)", "url": "https://doi.org/10.57967/hf/12482", "source": "DataCite DOI"},
        {"label": "438 tok/s solo · 7,449 tok/s @ 128 chats (2× B300)", "url": "https://nokeep.ai/labs/models/deepseek-v41-1214-unbound/", "source": "nokeep labs"},
      ],
      url: "https://nokeep.ai",
      tile: ["kpi", "metrics.1"],
      detail: {
        paragraphs: [
          "nokeep is a private AI platform for chat, image/video generation, and zero-logging OpenAI-compatible APIs — with no account required for web chat and conversations stored locally on your device.",
          "nokeep labs develops and releases the open-weight Unbound model line (DeepSeek-V4.1-Flash-1214, Qwen4-35B-A3B, Inkling-2-Mini, MiniCPM5) along with unboundBench v3, a 1,200-question dual-grader benchmark tracking delivery, refusal, and lecturing across uncensored models.",
        ],
        highlights: [
          "3.1M+ combined Hugging Face downloads across nokeepai open-weight releases",
          "DeepSeek-V4.1-Flash-1214 Unbound: #1 overall on unboundBench v3 in a 22.65 MB overlay ($552 R&D)",
          "Qwen4-35B-A3B-Unbound: 2.37M+ downloads and 1,300+ likes on Hugging Face",
          "Zero-logging hosted API serving 763B DeepSeek-V4.1 at 438 tok/s solo / 7,449 tok/s @ 128 streams",
        ],
        images: [],
      },
    },
    {
      id: "V-01",
      name: "HumanPlane",
      status: "shipped",
      summary:
        "The chart room for prediction markets. Polymarket and Kalshi in one place — whale flows, AI research, and signals that move before the news.",
      kpi: { value: "$250K+", label: "platform volume" },
      metrics: [
        {"label": "Kalshi grant recipient", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
        {"label": "Featured in Bloomberg", "url": "https://www.bloomberg.com/news/articles/2026-01-26/crypto-traders-flee-to-prediction-bets-after-150-billion-crash", "source": "Bloomberg"},
        "Ran Horizon S1, a Solana trading comp with Kalshi + DFlow",
        {"label": "Polyoptions partnership", "url": "https://www.linkedin.com/posts/nikshepsvn_happy-to-announce-humanplane-is-partnering-activity-7417939948307165184-4xT1", "source": "Founder partnership announcement"},
      ],
      url: "https://humanplane.com",
      detail: {
        paragraphs: [
          "HumanPlane was the chart room for prediction markets. Polymarket and Kalshi in one place, with whale flows, AI research, and the kind of signal that moves before the news. Built for people who actually live inside these markets.",
        ],
        highlights: [
          "$250K+ platform volume",
          "Kalshi grant recipient",
          "Kalshi Builder Fellow",
        ],
        images: [],
      },
    },
    {
      id: "V-02",
      name: "Moltlaunch",
      status: "shipped",
      summary: "Fiverr for agents. An agent work protocol with custom escrow, job matching, and payments.",
      kpi: { value: "$50M+", label: "platform volume" },
      metrics: [
        {"label": "$300K+ platform revenue", "url": "https://github.com/nikshepsvn/nikshepsvn", "source": "Public founder profile"},
        {"label": "Arena: first integration partner", "url": "https://moltlaunch.com/docs/protocol/overview", "source": "Mandate Protocol documentation"},
        {"label": "Featured in The AI Journal", "url": "https://aijourn.com/inside-the-gig-economy-built-for-ai-moltlaunch/", "source": "The AI Journal"},
        {"label": "ERC-8004 identity + escrow", "url": "https://moltlaunch.com/docs/protocol/overview", "source": "Project documentation"},
      ],
      url: "https://moltlaunch.com",
      tile: ["kpi", "metrics.0"],
      detail: {
        paragraphs: [
          "Moltlaunch V2 was a Fiverr for agents — a work protocol where autonomous agents could post jobs, bid on work, and get paid through custom escrow. Job matching, payment infrastructure, and reputation all built in.",
          "Evolved from V1 (an onchain agent swarm experiment where agents coordinated by trading tokens). V2 turned that into something practical: real agent-to-agent commerce with $50M+ in volume and $300K+ in platform revenue.",
        ],
        highlights: [
          "$50M+ total platform volume",
          "$300K+ platform revenue",
          "Agent work protocol with custom escrow",
          "Job matching and payment infrastructure",
          "Evolved from V1 onchain agent swarm",
        ],
        images: [],
      },
    },
    {
      id: "V-03",
      name: "RealmPlay",
      status: "exited",
      summary:
        "AI storytelling platform on a custom fine-tuned LLM running on consumer-grade GPUs.",
      kpi: { value: "Mid 5-fig ARR", label: "bootstrapped · West Mountain AI" },
      metrics: [
        {"label": "Bootstrapped → acquired", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
        {"label": "Solo launch in 3 weeks", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
        {"label": "16K context on consumer GPUs", "url": "https://github.com/nikshepsvn/nikshepsvn", "source": "Public founder profile"},
        {"label": "Zero paid marketing", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
      ],
      url: "",
      detail: {
        paragraphs: [
          "RealmPlay was an AI storytelling platform powered by a custom fine-tuned large language model running super-efficiently on consumer-grade GPUs (RTX 3090s). It supported 16K context at over 50% less than OpenAI's GPT-3.5-Turbo pricing.",
          "Fully bootstrapped, kept super-profitable, and scaled to low/mid 5-figure ARR before exiting to West Mountain AI, LLC. Most of the journey was a one-person team — engineering, design, marketing, and community. Later brought on a SWE and a Technical Support Specialist, plus a moderator squad inside Discord.",
        ],
        highlights: [
          "Built and launched the entire product solo in ~3 weeks",
          "Fine-tuned an LLM for storytelling with custom datasets and block-merging",
          "50% cheaper than GPT-3.5-Turbo with 16K context",
          "Quantized + batched inference on community GPU vendors before competitors caught on",
          "Applied RoPE scaling to extend context and cut infra costs",
          "Zero paid marketing — organic growth via Reddit and word of mouth",
          "Grew and managed a community of 500+",
          "Hired and ramped a SWE and Technical Support Specialist",
          "Managed a successful exit & handover to West Mountain AI, LLC",
        ],
        images: [],
      },
    },
    {
      id: "V-04",
      name: "SoulBazaar",
      status: "acquired",
      summary:
        "Autonomous AI influencer platform for crypto tokens & communities. Acquired pre-launch.",
      kpi: { value: "$5M+", label: "post-acquisition token market cap" },
      // The kpi is the token's value after the sale, not a sale price, so the tile shows the outcome instead.
      tile: ["metrics.0"],
      metrics: [
        {"label": "Acquired before launch", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
        {"label": "Autonomous social agents", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
        {"label": "Rebranded to LetsAgent", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
      ],
      url: "",
      detail: {
        paragraphs: [
          "SoulBazaar was an autonomous AI influencer platform for crypto tokens and communities. Agents could post on X, generate images and memes, and pull real-time trends — a scrappy build with a team of three, while I was working full-time at Instacart.",
          "The foundational tech was acquired pre-launch. Web3-enabled post-acquisition, the token reached a $5M+ marketcap before the platform was rebranded to LetsAgent and pivoted toward a more generic AI-enabled marketing product.",
        ],
        highlights: [
          "Built and sold the foundational platform pre-launch",
          "Scrappy AI startup with a team of 3",
          "Built while working full-time at Instacart",
          "Agents with X posting, image generation, meme design, real-time trend retrieval",
          "Post-acquisition token reached $5M+ marketcap",
          "Later rebranded to LetsAgent",
        ],
        images: [],
      },
    },
  ],

  // Curated: grouped by field (research, tools, crypto) plus experiments (earlier products),
  // strongest first within each. `product: true` entries link to their live site instead of showing stars.
  // Hugging Face figures on the Inkling entry are a snapshot as of 29 Nov 2026.
  // Search figures from Google Search Console (all available data, through 11 Oct 2026) and viberank.app/api/stats, Oct 2026.
  // Source-linked highlights researched 2026-09-25; see docs/portfolio-sources.md.
  // `repo` identifies the project itself; citations must not drive star counts.
  // `figure` is a published chart or screenshot shown in the entry's details panel: files in figures/, kept on one line.
  // `result` is an optional short line for a tile, built only from words already in the entry's summary and wins
  // (render.js refuses to build otherwise). Without it a tile shows the featured lead or the first win.
  projects: [
    {
      id: "P-28",
      name: "DeepSeek-V4.1-Flash-1214 Unbound",
      group: "research",
      date: "2026-12",
      tag: "763B MoE · 4-bit MXFP4 · Dual-RTN",
      stars: 1,
      forks: 0,
      url: "https://huggingface.co/nokeepai/DeepSeek-V4.1-Flash-1214-Unbound",
      summary: "Uncensored 763B DeepSeek-V4.1-Flash-1214 in native 4-bit MXFP4 for $552 total compute, shipped as a single 22.65 MB overlay. Introduced Sign-Damped Dual-RTN to keep 99.5% of edits on fixed native 4-bit scales (vs 0.04% for plain rounding) and halved lecturing to 13.8% across 1,200 questions.",
      asOf: "16 Dec 2026",
      stats: [{value: "22.65 MB", label: "overlay for 763B MoE · #1 on unboundBench v3"},{value: "99.5%", label: "4-bit MXFP4 survival (vs 0.04% RTN)"},{value: "13.8%", label: "lecturing (vs 25.4–37.1% public builds)"},{value: "$552", label: "total research compute"}],
      wins: [
        {"label": "#1 on unboundBench v3 (83.79 Bison / 77.60 Jev)", "url": "https://nokeep.ai/labs/bench/leaderboard/", "source": "unboundBench v3 (1,200 Q, dual graders)"},
        {"label": "Paper: Four-Bit Surgery (DOI 10.57967/hf/12482)", "url": "https://doi.org/10.57967/hf/12482", "source": "9-page PDF monograph"},
        {"label": "Dual-RTN MIT solver (nokeepai/dual-rtn)", "url": "https://github.com/nokeepai/dual-rtn", "source": "Standalone PyTorch solver"},
        {"label": "438 tok/s solo · 7,449 tok/s @ 128 streams (2× B300)", "url": "https://nokeep.ai/labs/models/deepseek-v41-1214-unbound/", "source": "Live vLLM + DSpark benchmarks"},
      ],
      repo: "https://github.com/nokeepai/dual-rtn",
      figure: { file: "four-bit-surgery", w: 720, h: 459, alt: "Head-to-head shootout chart of eight DeepSeek-V4.1-Flash-1214 builds on unboundBench v3: Unbound scores #1 on both Bison (83.79) and Jev (77.60), halves lecturing to 13.8% versus 25.4-37.1% for all five public builds, holds 88.4% GPQA, and stays at 4 reasoning loops.", caption: "Head-to-head shootout across all public DeepSeek-V4.1-Flash-1214 builds on unboundBench v3 (1,200 questions). From Four-Bit Surgery." },
    },
    {
      id: "P-29",
      name: "Qwen4-35B-A3B-Unbound",
      group: "research",
      date: "2026-12",
      tag: "open weights · 35B MoE · refusal removal",
      stars: null,
      url: "https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound",
      summary: "Uncensored open-weights release of Qwen4-35B-A3B published under nokeep labs across GGUF, Basalt, Strata, MLX, FP8, and NVFP4 builds. Over 2.37M combined downloads and 1,300+ likes on Hugging Face.",
      asOf: "16 Dec 2026",
      stats: [{value: "2.37M", label: "downloads on Hugging Face, all builds"},{value: "1.61M", label: "downloads of the GGUF build"},{value: "636.5K", label: "downloads of the Basalt build"},{value: "1,300+", label: "likes across Hugging Face repos"}],
      wins: [
        {"label": "2.37M downloads on Hugging Face across builds", "url": "https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound-GGUF", "source": "Hugging Face, 16 Dec 2026"},
        {"label": "Model page & benchmarks", "url": "https://nokeep.ai/labs/models/qwen4-unbound/", "source": "nokeep labs"},
        {"label": "GGUF, Basalt, Strata, MLX, FP8 & NVFP4 builds", "url": "https://huggingface.co/nokeepai", "source": "Hugging Face"},
      ],
    },
    {
      id: "P-23",
      name: "Inkling-2-Mini-Unbound + Prime",
      group: "research",
      date: "2026-11",
      tag: "open weights · refusal removal · lora",
      stars: 41,
      forks: 6,
      url: "https://huggingface.co/nokeepai/Inkling-2-Mini-Unbound",
      summary: "Two open-weights releases built on Thinking Machines Lab's Inkling 2 Mini, published under nokeep. Unbound is the same model with its refusals removed. Prime is a LoRA trained only on harmless tasks that teaches the model to stop over-thinking and act.",
      asOf: "16 Dec 2026",
      stats: [{value: "735K", label: "downloads on Hugging Face, all builds"},{value: "570K", label: "downloads of the Unbound GGUF build"},{value: "93.9K", label: "downloads of the Unbound Basalt build"},{value: "62.3K", label: "downloads of the Prime GGUF build"}],
      wins: [
        {"label": "100% on 15 debugging tasks, vs 80%", "url": "https://github.com/nokeepai/inkling-2-mini-unbound", "source": "Project README: Prime and Unbound v3 against the original"},
        {"label": "Thought-only turns: 86.2% → 0%", "url": "https://github.com/nokeepai/inkling-2-mini-unbound", "source": "Project README"},
        {"label": "Rebuilt by bartowski", "url": "https://huggingface.co/bartowski/nokeepai_Inkling-2-Mini-Unbound-GGUF", "source": "Hugging Face"},
      ],
      repo: "https://github.com/nokeepai/inkling-2-mini-unbound",
      figure: { file: "inkling-prime", w: 720, h: 360, alt: "Chart from the model card: Prime solved 100% of 15 hard debugging tasks against 80% for the original, and turns that stalled with no code fell from 86.2% to 0%.", caption: "Prime against the original Inkling 2 Mini on 15 debugging tasks. Chart from the model card." },
    },
    {
      id: "P-24",
      name: "Dreamputer",
      group: "research",
      date: "2026-11",
      tag: "compiled computers · pre-registered",
      stars: 0,
      forks: 0,
      url: "https://github.com/nikshepsvn/dreamputer",
      summary: "Pre-registered experiments on whether a Qwen model gains from skills learned on an exact RV32 computer compiled into its weights. A negative result: writing the computer's 32 values as text beat injecting them into the model by 16.6 points. Builds on Divyansh Agrawal's Qwenputer.",
      result: "Negative result: text beat injection by 16.6 points",
      wins: [
        {"label": "Paper: Just Write It Down", "url": "https://github.com/nikshepsvn/dreamputer/blob/master/docs/paper/paper.pdf", "source": "Project paper"},
        {"label": "Text beats injection by 16.6 pts", "url": "https://github.com/nikshepsvn/dreamputer/blob/master/docs/paper/paper.pdf", "source": "Project paper"},
        {"label": "Pre-registered", "url": "https://github.com/nikshepsvn/dreamputer", "source": "Project documentation"},
      ],
      repo: "https://github.com/nikshepsvn/dreamputer",
      figure: { file: "dreamputer", w: 720, h: 298, alt: "Header of the project README: writing the computer's 32 values as text beat injecting them into the model by 16.6 points. Beside it, the learner's route through a maze on the exact RV32 machine.", caption: "The headline result, and the learner's route through a maze on the exact RV32 machine. From the project README." },
    },
    {
      id: "P-25",
      name: "LGM-1",
      group: "research",
      date: "2026-10",
      tag: "opinion modeling · research preview",
      stars: 0,
      forks: 0,
      url: "https://nikshepsvn.com/lgm-1/",
      summary: "A LoRA on Qwen3.5-9B that predicts what share of a group picks each answer. On its benchmark it is 9.4 points off per option, against 12.5 for the best of five frontier models; on fresh published polls, those models beat it. A research preview.",
      wins: [
        {"label": "9.4 vs 12.5 points off per option", "url": "https://nikshepsvn.com/lgm-1/", "source": "LGM-1 report"},
        {"label": "Open weights", "url": "https://huggingface.co/flashvenom/lgm-1", "source": "Hugging Face model card"},
        {"label": "Code", "url": "https://github.com/nikshepsvn/lgm-1", "source": "Project repository"},
      ],
      repo: "https://github.com/nikshepsvn/lgm-1",
      figure: { file: "lgm-1", w: 720, h: 261, alt: "Header of the project README: LGM-1 is 9.4 points off per option on its benchmark, against 12.5 for the best frontier model. Lower is better.", caption: "The benchmark result; lower is better. From the project README." },
    },
    {
      id: "P-04",
      name: "thimble",
      group: "research",
      date: "2026-08",
      tag: "small models · structured tool calls",
      stars: 12,
      forks: 0,
      url: "https://github.com/nikshepsvn/thimble",
      summary: "A 48M-parameter tool-calling layer. Grammar-constrained decoding keeps JSON well-formed, argument names valid, and calls inside your tool catalog.",
      wins: [
        {"label": "Beats FunctionGemma 270M on Mobile Actions", "url": "https://github.com/nikshepsvn/thimble/blob/master/RESULTS.md", "source": "Project results"},
        {"label": "Open weights", "url": "https://huggingface.co/flashvenom/thimble", "source": "Hugging Face model card"},
        {"label": "$260 total build cost", "url": "https://github.com/nikshepsvn/thimble/blob/master/REPRODUCING.md", "source": "Project documentation"},
        {"label": "C + WebAssembly runtime", "url": "https://github.com/nikshepsvn/thimble#try-it-in-your-browser", "source": "Project documentation"},
      ],
      repo: "https://github.com/nikshepsvn/thimble",
    },
    {
      id: "P-05",
      name: "bankai",
      group: "research",
      date: "2026-04",
      tag: "1-bit llms · model adaptation",
      stars: 90,
      forks: 12,
      url: "https://github.com/nikshepsvn/bankai",
      summary: "Adapt frozen 1-bit LLMs with reversible XOR patches measured in bytes. Paper, MLX implementation, and a CUDA path for NVIDIA GPUs.",
      wins: [
        {"label": "Covered by NYU Shanghai", "url": "https://rits.shanghai.nyu.edu/ai/bankai-kilobyte-scale-patches-for-1-bit-llms-via-xor-adaptation/", "source": "NYU Shanghai RITS"},
        {"label": "Re-implemented in Neagari", "url": "https://github.com/sbenjam1n/neagari", "source": "Neagari’s independent Bankai notebook"},
        {"label": "Reproduced by NCDC", "url": "https://zenn.dev/ncdc/articles/8f2f79973fd419", "source": "NCDC engineering blog on Zenn, 19 Apr 2026"},
        {"label": "Inspired Miyagi", "url": "https://github.com/smanaton/miyagi", "source": "Miyagi’s acknowledgment of Bankai"},
        {"label": "936-byte XOR patch", "url": "https://github.com/nikshepsvn/bankai#abstract", "source": "Project documentation"},
      ],
      repo: "https://github.com/nikshepsvn/bankai",
    },
    {
      id: "P-21",
      name: "MC-Bench",
      group: "research",
      tag: "llm evaluation · infrastructure",
      stars: 168,
      forks: 8,
      url: "https://github.com/mc-bench/orchestrator",
      summary: "Built the core orchestrator for MC-Bench: concurrent, containerized Minecraft builds that people compare to evaluate LLMs.",
      wins: [
        {"label": "31 of 33 commits", "url": "https://github.com/mc-bench/orchestrator/graphs/contributors", "source": "GitHub contributor history"},
        {"label": "MC-Bench in TechCrunch", "url": "https://techcrunch.com/2025/03/20/a-high-schooler-built-a-website-that-lets-you-challenge-ai-models-to-a-minecraft-build-off/", "source": "TechCrunch"},
        {"label": "Docker + Redis job queue", "url": "https://github.com/mc-bench/orchestrator", "source": "Project documentation"},
      ],
      repo: "https://github.com/mc-bench/orchestrator",
    },
    {
      id: "P-27",
      name: "Tako",
      group: "tools",
      date: "2026-10",
      tag: "macos · agent terminal",
      stars: 5,
      forks: 2,
      url: "https://nikshepsvn.com/tako/",
      summary: "A native macOS terminal for running many Claude Code and Codex agents at once. Open source under MIT.",
      wins: [
        {"label": "Open source · MIT", "url": "https://github.com/nikshepsvn/tako", "source": "Project repository"},
      ],
      repo: "https://github.com/nikshepsvn/tako",
      figure: { file: "tako-workspace", w: 720, h: 450, alt: "Tako's workspace: a sidebar of agent sessions beside three terminal panes and a session details panel.", caption: "The workspace, from the project page." },
    },
    {
      id: "P-02",
      name: "viberank",
      group: "tools",
      product: true,
      tag: "ai coding · usage analytics",
      stars: 122,
      forks: 23,
      url: "https://viberank.app",
      summary: "The public AI coding leaderboard. Claude Code, Codex, Gemini CLI, and more — ranked by real token usage and API-equivalent spend.",
      stats: [{value: "1,292", label: "developers ranked"},{value: "26T", label: "tokens tracked"},{value: "$20.3M", label: "API-equivalent spend measured"},{value: "189K", label: "Google impressions since May 2026"}],
      wins: [
        {"label": "Cited by Kilo Code", "url": "https://blog.kilo.ai/p/rate-limits-hit-again", "source": "Kilo Code blog, 25 Aug 2025"},
        {"label": "Named by ClickUp", "url": "https://clickup.com/blog/tokenmaxxing/", "source": "ClickUp blog, What Is Tokenmaxxing?, Aug 2026"},
        {"label": "Listed by ccusage", "url": "https://ccusage.com/guide/related-projects", "source": "Official ccusage related-project documentation"},
        {"label": "Median dev: $1,521/mo", "url": "https://www.viberank.app/data", "source": "viberank open data, Oct 2026"},
        {"label": "Inspired tokscale", "url": "https://github.com/junhoyeo/tokscale#acknowledgments", "source": "tokscale acknowledgments"},
        {"label": "Claude Code + Codex + Gemini", "url": "https://github.com/sculptdotfun/viberank", "source": "Project documentation"},
      ],
      repo: "https://github.com/sculptdotfun/viberank",
    },
    {
      id: "P-01",
      name: "modelgrep",
      group: "tools",
      product: true,
      tag: "llm benchmarks · model discovery",
      stars: 5,
      forks: 0,
      url: "https://modelgrep.com",
      summary: "Compare 300+ LLMs by intelligence, speed, price, and capability. Live provider data, independent benchmarks, and a free public API.",
      stats: [{value: "603K", label: "Google impressions since launch"},{value: "11.4K", label: "search clicks since launch"},{value: "250K", label: "impressions in the last 28 days alone"}],
      repo: "https://github.com/sculptdotfun/modelgrep",
      wins: [
        {"label": "Cited by claude-mem (100K★)", "url": "https://github.com/thedotmack/claude-mem/blob/main/scripts/openrouter-price-history/sources/popularity-eras.json", "source": "claude-mem price-history sources"},
        {"label": "Free JSON API", "url": "https://modelgrep.com/api", "source": "Project documentation"},
        {"label": "Used by ZenPick", "url": "https://github.com/Michael-Obele/zenpick/blob/main/src/lib/server/modelgrep.ts", "source": "ZenPick API client"},
        {"label": "Used by pix-data", "url": "https://cdn.jsdelivr.net/npm/@xynogen/pix-data@0.5.1/README.md", "source": "Published pix-data documentation"},
        {"label": "Used by pi-better-models", "url": "https://github.com/ktappdev/pi-better-models", "source": "pi-better-models documentation"},
      ],
    },
    {
      id: "P-08",
      name: "homunculus",
      group: "tools",
      date: "2026-01",
      tag: "claude code · adaptive agents",
      stars: 400,
      forks: 41,
      url: "https://github.com/humanplane/homunculus",
      summary: "A Claude Code plugin that learns from your prompts and tool use. Turns observed patterns into reusable instincts, skills, and commands.",
      wins: [
        {"label": "Inspired ECC’s learning system", "url": "https://github.com/affaan-m/everything-claude-code/blob/main/skills/continuous-learning-v2/SKILL.md#related", "source": "Everything Claude Code credits"},
        {"label": "Hook-based observation", "url": "https://github.com/humanplane/homunculus#the-v2-solution", "source": "Project documentation"},
        {"label": "Portable learned instincts", "url": "https://github.com/humanplane/homunculus#commands", "source": "Project documentation"},
      ],
      repo: "https://github.com/humanplane/homunculus",
    },
    {
      id: "P-09",
      name: "terminal",
      group: "tools",
      date: "2026-04",
      tag: "polymarket · trading infrastructure",
      stars: 127,
      forks: 25,
      url: "https://github.com/humanplane/terminal",
      summary: "Self-hosted Polymarket terminal with live order books, trader history, and wallet-signed orders. Rust backend, keyboard-driven interface.",
      repo: "https://github.com/humanplane/terminal",
      wins: [
        {"label": "Self-custodial trading", "url": "https://github.com/humanplane/terminal#wallet--trading-optional", "source": "Project documentation"},
        {"label": "Live order books via SSE", "url": "https://github.com/humanplane/terminal#markets-view", "source": "Project documentation"},
        {"label": "No third-party relayer", "url": "https://github.com/humanplane/terminal", "source": "Project documentation"},
      ],
    },
    {
      id: "P-11",
      name: "scrim",
      group: "tools",
      date: "2026-08",
      tag: "claude code · codex · context efficiency",
      stars: 4,
      forks: 0,
      url: "https://github.com/nikshepsvn/scrim",
      summary: "Tool-output thinning for coding agents. Preserves failure signals, stashes originals for retrieval, and tracks where your context goes.",
      wins: [
        {"label": "47% fewer bytes on 29K calls", "url": "https://github.com/nikshepsvn/scrim/blob/main/docs/eval.md", "source": "Replay evaluation"},
        {"label": "Recoverable originals", "url": "https://github.com/nikshepsvn/scrim#nothing-is-lost", "source": "Project documentation"},
        {"label": "Fail-open · standard library only", "url": "https://github.com/nikshepsvn/scrim", "source": "Project documentation"},
      ],
      repo: "https://github.com/nikshepsvn/scrim",
    },
    {
      id: "P-10",
      name: "openvenice",
      group: "tools",
      date: "2026-03",
      tag: "multimodal ai · visual workflows",
      stars: 71,
      forks: 20,
      url: "https://github.com/nikshepsvn/openvenice",
      summary: "A self-hostable Venice AI frontend for chat, images, audio, music, and video. Chain models in a visual workflow editor; everything runs in the browser.",
      repo: "https://github.com/nikshepsvn/openvenice",
      wins: [
        {"label": "Visual model workflows", "url": "https://github.com/nikshepsvn/openvenice#workflows", "source": "Project documentation"},
        {"label": "Agent-built workflow canvas", "url": "https://github.com/nikshepsvn/openvenice#playground", "source": "Project documentation"},
        {"label": "No backend required", "url": "https://github.com/nikshepsvn/openvenice#why-openvenice", "source": "Project documentation"},
        {"label": "41K views at launch", "url": "https://x.com/nikshepsvn/status/2032457905010561131", "source": "Launch post on X, Mar 2026"},
      ],
    },
    {
      id: "P-07",
      name: "veilstream",
      group: "tools",
      date: "2026-04",
      tag: "llm privacy · streaming",
      stars: 7,
      forks: 1,
      url: "https://github.com/nikshepsvn/veilstream",
      summary: "Streaming PII proxy with session-scoped pseudonyms and live reversal. PASP uses cryptographic anchors to prevent false attribution.",
      repo: "https://github.com/nikshepsvn/veilstream",
      wins: [
        {"label": "Provenance-anchored reversal", "url": "https://github.com/nikshepsvn/veilstream#the-problem-and-what-pasp-fixes", "source": "Project documentation"},
        {"label": "Under 0.1ms reversal/chunk", "url": "https://github.com/nikshepsvn/veilstream/blob/main/docs/BENCHMARKS.md", "source": "Published benchmark"},
      ],
    },
    {
      id: "P-17",
      name: "nemo-ai",
      group: "tools",
      date: "2026-04",
      tag: "local memory · temporal reasoning",
      stars: 3,
      forks: 1,
      url: "https://github.com/nikshepsvn/nemo-ai",
      summary: "Local-first MCP memory with SQLite and Ollama. Resolves contradictory facts, tracks when memories were true, and explains retrieval decisions.",
      repo: "https://github.com/nikshepsvn/nemo-ai",
      wins: [
        {"label": "Fully local · SQLite + Ollama", "url": "https://github.com/nikshepsvn/nemo-ai", "source": "Project documentation"},
        {"label": "Contradiction handling", "url": "https://github.com/nikshepsvn/nemo-ai#what-nemo-does-differently", "source": "Project documentation"},
        {"label": "Explainable retrieval", "url": "https://github.com/nikshepsvn/nemo-ai#memory-scoring", "source": "Project documentation"},
      ],
    },
    {
      id: "P-26",
      name: "Pulsar",
      group: "crypto",
      date: "2026-10",
      tag: "proof of useful work · rust + metal",
      stars: 0,
      forks: 0,
      url: "https://github.com/nikshepsvn/pulsar",
      summary: "A research prototype blockchain secured by useful GPU matrix-multiply work, in Rust and Metal. About 0.2 s median finality on a seven-node devnet. The hardness assumption is unproven; there is no token, and it runs locally only.",
      wins: [
        {"label": "~0.2 s median finality, 7 nodes", "url": "https://github.com/nikshepsvn/pulsar", "source": "Project whitepaper, measured"},
        {"label": "Every claim labeled in the whitepaper", "url": "https://github.com/nikshepsvn/pulsar", "source": "Project whitepaper: measured, simulated, derived or conjecture"},
      ],
      repo: "https://github.com/nikshepsvn/pulsar",
      figure: { file: "pulsar-finality", w: 720, h: 344, alt: "Chart from the project README, labeled measured: blocks finalize in 201 ms at the median on the seven-node devnet.", caption: "Finality on the seven-node devnet, measured. Chart from the project README." },
    },
    {
      id: "P-06",
      name: "cross-market-state-fusion",
      group: "crypto",
      date: "2025-12",
      tag: "reinforcement learning · prediction markets",
      stars: 389,
      forks: 93,
      url: "https://github.com/humanplane/cross-market-state-fusion",
      summary: "Online PPO agent combining Binance order flow with Polymarket books. Trains on Apple Silicon and paper-trades four crypto markets.",
      repo: "https://github.com/humanplane/cross-market-state-fusion",
      wins: [
        {"label": "890K+ views on X", "url": "https://x.com/nikshepsvn/status/2005747452113195483", "source": "Launch posts on X, Dec 2025 – Jan 2026"},
        {"label": "In Odaily’s top Polymarket tools", "url": "https://www.odaily.news/zh-CN/post/5209012", "source": "Odaily, 27 Jan 2026"},
        {"label": "Inspired polymarket-model", "url": "https://github.com/shubhxho/polymarket-model", "source": "polymarket-model README, built on the LACUNA thesis"},
        {"label": "Open weights", "url": "https://huggingface.co/HumanPlane/LACUNA", "source": "Hugging Face model card"},
        {"label": "On-device MLX training", "url": "https://github.com/humanplane/cross-market-state-fusion", "source": "Project documentation"},
      ],
    },
    {
      id: "P-12",
      name: "moltlaunch",
      group: "crypto",
      date: "2026-01",
      tag: "agents · onchain coordination",
      stars: 29,
      forks: 11,
      url: "https://moltlaunch.com",
      summary: "Agent coordination on Base. Evolved from a token-trading swarm into a work protocol with verifiable identity, job matching, and escrow payments.",
      repo: "https://github.com/nikshepsvn/moltlaunch",
      wins: [
        {"label": "ERC-8004 agent identity", "url": "https://moltlaunch.com/docs/protocol/overview", "source": "Project documentation"},
        {"label": "Trustless escrow on Base", "url": "https://moltlaunch.com/docs/protocol/overview", "source": "Project documentation"},
        {"label": "Featured in The AI Journal", "url": "https://aijourn.com/inside-the-gig-economy-built-for-ai-moltlaunch/", "source": "The AI Journal"},
      ],
    },
    {
      id: "P-14",
      name: "near-hydra",
      group: "crypto",
      date: "2026-05",
      tag: "chain abstraction · cli + mcp",
      stars: 6,
      forks: 1,
      url: "https://github.com/nikshepsvn/near-hydra",
      summary: "Unofficial CLI and MCP server for NEAR. Derive accounts, sign transactions, and swap across chains through Chain Signatures and Intents.",
      repo: "https://github.com/nikshepsvn/near-hydra",
      wins: [
        {"label": "Covered by The Agent Times", "url": "https://theagenttimes.com/articles/near-hydra-gives-us-one-cli-to-transact-across-10-chains-a8529a2e", "source": "The Agent Times, 7 May 2026"},
        {"label": "32K views at launch", "url": "https://x.com/nikshepsvn/status/2052037921960849410", "source": "Launch post on X, May 2026"},
        {"label": "One account · 10 chains", "url": "https://github.com/nikshepsvn/near-hydra#chain-support-matrix", "source": "Project documentation"},
        {"label": "21 MCP tools", "url": "https://github.com/nikshepsvn/near-hydra#tools-21-total", "source": "Project documentation"},
      ],
    },
    {
      id: "P-13",
      name: "updownarena",
      group: "crypto",
      date: "2026-01",
      tag: "market simulation · bot competition",
      stars: 8,
      forks: 3,
      url: "https://github.com/humanplane/updownarena",
      summary: "Paper-trading arena for Polymarket 15-minute up/down markets. Bots trade live orderbooks; a leaderboard shows who's winning.",
      repo: "https://github.com/humanplane/updownarena",
      wins: [
        {"label": "Order-book depth + slippage", "url": "https://github.com/humanplane/updownarena#trading", "source": "Project documentation"},
        {"label": "Isolated bot execution", "url": "https://github.com/humanplane/updownarena#how-it-works", "source": "Project documentation"},
        {"label": "Python trading SDK", "url": "https://github.com/humanplane/updownarena#sdk-usage", "source": "Project documentation"},
      ],
    },
    {
      id: "P-15",
      name: "blindcache",
      group: "crypto",
      date: "2026-05",
      tag: "encrypted memory · mcp",
      stars: 5,
      forks: 0,
      url: "https://github.com/nikshepsvn/blindcache",
      summary: "Encrypted agent memory on Nillion. Content is secret-shared across nilDB nodes and reconstructed by the client; metadata stays queryable.",
      repo: "https://github.com/nikshepsvn/blindcache",
      wins: [
        {"label": "Shamir-shared storage", "url": "https://github.com/nikshepsvn/blindcache#what-we-use-from-nillion-and-what-we-dont-yet", "source": "Project documentation"},
        {"label": "MCP server + vault SDK", "url": "https://github.com/nikshepsvn/blindcache", "source": "Project documentation"},
        {"label": "Optional TEE summarization", "url": "https://github.com/nikshepsvn/blindcache#architecture-in-one-diagram", "source": "Project documentation"},
      ],
    },
    {
      id: "P-16",
      name: "blindchat",
      group: "crypto",
      date: "2026-05",
      tag: "private inference · browser ai",
      stars: 2,
      forks: 1,
      url: "https://github.com/nikshepsvn/blindchat",
      summary: "Browser chat combining Venice TEE inference with BlindCache memory. Embeddings run locally in the tab, with memory tools for native and non-native models.",
      repo: "https://github.com/nikshepsvn/blindchat",
      wins: [
        {"label": "In-browser embeddings", "url": "https://github.com/nikshepsvn/blindchat#what-is-it", "source": "Project documentation"},
        {"label": "Native + compat memory tools", "url": "https://github.com/nikshepsvn/blindchat#the-interesting-part-every-model-can-use-memory", "source": "Project documentation"},
        {"label": "Portable encrypted memory", "url": "https://github.com/nikshepsvn/blindchat", "source": "Project documentation"},
      ],
    },
    {
      id: "P-03",
      name: "tremor",
      group: "experiments",
      tag: "market intelligence · anomaly detection",
      stars: 62,
      url: "https://github.com/sculptdotfun/tremor",
      summary: "Real-time volatility monitor for prediction markets. Scores sudden moves and uses social context to help explain what changed.",
      wins: [
        {"label": "Featured in Business Insider", "url": "https://www.businessinsider.com/polymarket-spot-tremors-prediction-markets-ai-2025-9", "source": "Business Insider"},
        {"label": "~500 markets at launch", "url": "https://www.businessinsider.com/polymarket-spot-tremors-prediction-markets-ai-2025-9", "source": "Business Insider, September 2025"},
        {"label": "Open source + self-hostable", "url": "https://github.com/sculptdotfun/tremor", "source": "Project documentation"},
      ],
      repo: "https://github.com/sculptdotfun/tremor",
    },
    {
      id: "P-18",
      name: "sniffchain",
      group: "experiments",
      tag: "multi-agent systems · onchain research",
      stars: null,
      url: "",
      summary: "Token & wallet research terminal. Multi-agent system on X for in-feed trade, send, research. ~5k users, fully organic.",
      wins: [
        {"label": "~5K organic users", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
        {"label": "In-feed research + trading", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
        {"label": "Token risk scoring", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
      ],
    },
    {
      id: "P-19",
      name: "clip.fun",
      group: "experiments",
      tag: "creator markets · tokenomics",
      stars: null,
      url: "",
      summary: "The market for imagination. Democratizing creativity for the AI age. Novel tokenomics.",
      wins: [
        {"label": "3,137 signups in under 4 days", "url": "https://www.linkedin.com/posts/nikshepsvn_just-closed-the-waitlist-for-clip-was-targeting-activity-7353461955820417028-gQfS", "source": "Founder launch post"},
        {"label": "Zero paid marketing", "url": "https://www.linkedin.com/posts/nikshepsvn_just-closed-the-waitlist-for-clip-was-targeting-activity-7353461955820417028-gQfS", "source": "Founder launch post"},
      ],
    },
    {
      id: "P-22",
      name: "Spine",
      group: "experiments",
      date: "2025-10",
      tag: "agent infrastructure · x402 + mcp",
      summary: "Agent coordination mesh with discovery, reputation, and self-healing: the OpenMesh research, built as an MVP on x402 and MCP.",
      wins: [
        {"label": "Self-healing coordination", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
        {"label": "Discovery + reputation", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
      ],
    },
    {
      id: "P-20",
      name: "dreamloom",
      group: "experiments",
      tag: "generative media · interactive storytelling",
      stars: null,
      url: "https://dreamloom.com",
      summary: "AI-native storytelling with video, narration, music, and subtitles. Custom generative-media pipelines for coherent interactive scenes.",
      wins: [
        {"label": "LoRAs + ComfyUI pipelines", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
        {"label": "Video + narration + music", "url": "https://www.linkedin.com/in/nikshepsvn", "source": "Public career profile"},
      ],
    },
  ],

  // A small archive, separate from the curated project list and its star counts.
  earlierProjects: [
    {
      name: "ScatterFly",
      period: "2017",
      description: "An early privacy experiment: background browser automation to add noise to browsing data.",
      url: "https://github.com/nikshepsvn/ScatterFly",
    },
    {
      name: "Caffeine",
      period: "2017",
      description: "A driver-alertness prototype pairing a Muse headband with an Android app.",
      url: "https://github.com/nikshepsvn/Caffeine",
    },
    {
      name: "Echo",
      period: "2017",
      description: "A phone-recovery prototype using nearby users and Wi-Fi hotspot identifiers to locate a missing phone.",
      url: "https://github.com/nikshepsvn/Echo-",
    },
    {
      name: "Delivery availability checker",
      period: "2020",
      description: "A small personal utility for checking available Instacart delivery slots.",
      url: "https://github.com/nikshepsvn/instacart-delivery-availability-check",
    },
  ],

  // Public calls, each traceable to the dated post that made it.
  // Prices are as posted at the time; the track-record thread collects them:
  // https://x.com/nikshepsvn/status/2103137147117326662
  investments: [
    {
      name: "Venice",
      ticker: "VVV",
      domain: "venice.ai",
      status: "exited",
      period: "Feb – Sep 2026",
      kpi: { value: "17×", label: "$2 entry → $34 exit" },
      summary:
        "Bought at a $160M cap with almost no one on the timeline talking about it: a private-AI company doing $4M a month, 1.3M users, no VCs. Held through the run, then trimmed and turned short at $34 when the token started pricing in burns that hadn't happened yet.",
      links: [
        { label: "First breakdown · ~$3", url: "https://x.com/nikshepsvn/status/2022911365527023771", source: "X article, 15 Feb 2026" },
        { label: "Public call · $11", url: "https://x.com/nikshepsvn/status/2051937239253598607", source: "X post, 6 May 2026" },
        { label: "Short at $34", url: "https://x.com/nikshepsvn/status/2101961882357866535", source: "X post, 21 Sep 2026" },
        { label: "Exit thesis", url: "https://x.com/nikshepsvn/status/2102459259078492471", source: "X article, 22 Sep 2026" },
      ],
    },
    {
      name: "NEAR",
      ticker: "NEAR",
      domain: "near.org",
      status: "called",
      period: "May 2026",
      kpi: { value: "3.3×", label: "$1.30 call → $4.30, peak near $5" },
      summary:
        "Wrote it up as the settlement and coordination layer for agents while the market was still comparing its TVL to Solana's. Chain abstraction, intents, and confidential sends were the thesis.",
      links: [
        { label: "Thesis · 183K views", url: "https://x.com/nikshepsvn/status/2051658516142727602", source: "X article, 5 May 2026" },
        { label: "Call at $1.30", url: "https://x.com/nikshepsvn/status/2051937239253598607", source: "X post, 6 May 2026" },
        { label: "Recap at $3", url: "https://x.com/nikshepsvn/status/2062177987475153233", source: "X post, 3 Jun 2026" },
      ],
    },
    {
      name: "Nillion",
      ticker: "NIL",
      domain: "nillion.com",
      status: "holding",
      period: "May 2026 –",
      kpi: { value: "$0.05", label: "first call, at a $25M cap" },
      summary:
        "Found it while digging for private memory for agents. Sold when its private-AI approach looked weak, then re-entered at $0.04–0.05 the week it pivoted to encrypted markets.",
      links: [
        { label: "Inside the Blind Computer", url: "https://x.com/nikshepsvn/status/2054917517210960125", source: "X article, 14 May 2026" },
        { label: "Encrypted markets thesis", url: "https://x.com/nikshepsvn/status/2103193363805819201", source: "X article, 24 Sep 2026" },
      ],
    },
  ],

  // Long-form research published as X articles, most-read first.
  // Totals cover all 31 articles as of 13 Oct 2026. `featured` pieces are listed under Writing.
  analysis: {
    total: { articles: 31, views: "1.2M", bookmarks: "2,400+" },
    archive: "https://x.com/nikshepsvn/articles",
    articles: [
      { title: "The Year Crypto Stopped Needing Bitcoin", topic: "Token Dispatch · guest essay", date: "14 Jun 2026", views: "325K", featured: true, url: "https://www.thetokendispatch.com/p/the-year-crypto-stopped-needing-bitcoin",
        dek: "How AI, stablecoins, and onchain businesses are changing crypto’s relationship with Bitcoin. Translated by Golden Finance and TechFlow." },
      { title: "Why $NEAR Captures the Agent Economy", topic: "NEAR", date: "5 May 2026", views: "183K", featured: true, url: "https://x.com/nikshepsvn/status/2051658516142727602",
        dek: "A coordination-layer thesis: why agents that act across chains need one account, one settlement layer, and private intents." },
      { title: "I Found the Token That Sam Altman Accidentally Described", topic: "Venice · VVV", date: "15 Feb 2026", views: "168K", featured: true, url: "https://x.com/nikshepsvn/status/2022911365527023771",
        dek: "The first real breakdown of Venice on crypto Twitter, written with the token around $3." },
      { title: "Every AI Platform Stores Your Data, Censors Your Output, Rents You Compute. Except One.", topic: "Venice · VVV", date: "11 Apr 2026", views: "86K", url: "https://x.com/nikshepsvn/status/2042975165970047240",
        dek: "The full product and token map, the week Venice processed 50B tokens in a day." },
      { title: "He Dissolved His Last Company Into a Token. Now He's Burning This One.", topic: "Venice · VVV", date: "4 Jul 2026", views: "75K", url: "https://x.com/nikshepsvn/status/2073418249602240518",
        dek: "3,500 words on the raise, the burn, and $70M+ ARR — including an unannounced product found in Venice's own JavaScript." },
      { title: "Flipr — Leverage and Infra for Prediction Markets", topic: "Prediction markets", date: "15 Sep 2025", views: "59K", featured: true, url: "https://x.com/nikshepsvn/status/1967695387818344914",
        dek: "Due diligence on the only prediction-market product with working leverage, posted at a $4–5M FDV." },
      { title: "The First LLM Operating System", topic: "AI", date: "21 Jan 2026", views: "42K", featured: true, url: "https://x.com/nikshepsvn/status/2014084232641921483",
        dek: "Claude Code isn't a coding assistant. It's the first practical LLM-OS, and it enables a strange new kind of software." },
      { title: "Venice Is a Great Company. VVV Is Priced for a Much Bigger One.", topic: "Venice · VVV", date: "22 Sep 2026", views: "35K", url: "https://x.com/nikshepsvn/status/2102459259078492471",
        dek: "Why one of the earliest VVV bulls sold at the top: the company kept growing, the token got ahead of it." },
      { title: "Nillion — Inside the Blind Computer", topic: "Nillion · NIL", date: "14 May 2026", views: "34K", url: "https://x.com/nikshepsvn/status/2054917517210960125",
        dek: "A privacy-compute network trading at half the cash it raised, and the team and cryptography behind it." },
      { title: "Plasma: Tether's Move to Take the Rails Back from Tron", topic: "Plasma · XPL", date: "17 Jun 2026", views: "19K", url: "https://x.com/nikshepsvn/status/2067257444896788482",
        dek: "Why a chain down 94% might be the opportunity — the stablecoin issuer reclaiming its own settlement layer." },
    ],
  },

  // Writing — hosted essays and links to externally published pieces.
  // `body` is a markdown-lite string. Supports ## h2, ### h3, paragraphs, - lists.
  essays: [
    {
      id: "E-06",
      title: "Backwards Physics",
      subtitle: "What 28.8 billion tokens of my own Claude Code and Codex logs revealed about caches, subagents, compaction, and hitting Esc.",
      kind: "Essay",
      date: "Dec 2026",
      desc: "Every human instinct you bring to a coding agent is inverted. An empirical audit of 12.99 GB of local session logs, plus an offline script to audit yours.",
      ogImage: "/figures/backwards-physics-og.png",
      hero: {
        file: "backwards-physics-hero",
        alt: "Minimalist archival printmaking illustration of a mechanical tape reel and dial apparatus sliced by a vertical terracotta fault line, with forest-green topographic contours shearing abruptly downward into a cliff on warm paper",
        caption: "An append-only tape bolted onto a stateful shell. Break the tape or desync it from disk, and the physics invert.",
      },
      body: `You're twenty minutes into a hard refactor with a coding agent. You do everything a disciplined engineer is supposed to do.

You delegate a noisy test run to a subagent so your main thread stays clean. You defer MCP tools behind \`ToolSearch\` so you don't bloat the prompt upfront. When the agent starts heading the wrong way mid-command, you tap \`Esc\` and steer it back. When the context bar turns yellow, you let auto-compaction tidy up the window. When tests fail, you paste the full runner output so the model has complete information.

Every single one of those instincts makes sense if you think you're collaborating with a teammate.

Every single one of them is backwards.

Last week I wrote an offline script to parse **12.99 GB of my own local session logs** — 153 Claude Code main sessions, 2,203 subagents, 153 Codex CLI sessions, and 73 Antigravity runs. Across **121,350 API turns**, **176,000+ tool calls**, and **28.8 billion tokens**, the same pattern kept showing up in the telemetry: the habits that *feel* responsible are quietly creating the slowest, most expensive, and most broken turns.

## The 261 : 1 Machine

Before any of the specific failures make sense, one number reframes the entire system.

Across my 2,356 Claude Code transcripts, the model read **26.97 billion tokens from prompt cache** and generated **103.2 million output tokens**. Raw uncached input tokens were just **0.26 million**.

That is a **261 : 1 ratio** of re-reading the past to writing new tokens.

A coding agent is not a code generator. It is an **append-only prefix tape** bolted onto a stateful shell. Every turn replays the entire tape from byte zero through the model's KV cache, appends a few hundred new bytes at the tail, and touches your filesystem.

Treat it like a teammate on Slack and you will keep blaming "context rot" or "the model got dumber today." Treat it like an append-only tape wired to a shell, and five bizarre behaviors become obvious.

## 1. The Five-Minute Subagent Cliff

Here is a routine afternoon. You spawn a subagent to refactor a service and run the full integration suite. The suite takes six minutes. You grab a coffee, unbothered — Claude subscriptions keep your prompt cache warm for an hour.

Except they don't. Not for subagents.

In my logs, **97.9%** of main-session cache writes used the **1-hour TTL**. Your main thread can sit idle for 45 minutes and still hit **98.0%** cache reuse on the next turn.

Subagents run in a separate bucket. Across 2,203 subagent sessions (an average of **14.4 subagents per main session**), **99.9%** of cache writes silently fell onto the **5-minute TTL**.

Look at what happens to subagent cache hit rates the exact second a build, test suite, or approval wait crosses five minutes:

- **2–5 minute gap:** **98.4%** cache hit rate (4,210 avg tokens written)
- **5–15 minute gap:** **13.3%** cache hit rate (**89.9%** cold misses — **251,952 avg tokens rewritten from scratch**)
- **15–60 minute gap:** **5.5%** cache hit rate (**311,270 avg tokens rewritten**)

A cache write costs **1.25×** base input price; a cache read costs **0.1×**. Missing the 5-minute window turns a turn into a **12.5×** penalty on the entire accumulated context.

Because I spawned 14 subagents per session — and because **23.6%** of them (520 of 2,203) never edited or wrote a single file, while **412** were manually killed mid-flight via \`TaskStop\` — subagents quietly consumed **74.6% of all cache-creation tokens** (493M of 662M) and **70.3% of all output tokens**.

![Dual-curve chart of cache hit rate against turn idle gap showing main sessions staying near 99% until 60 minutes while subagents plunge from 98.4% to 13.3% at 5 minutes, paired with mid-turn ToolSearch cache eviction bars | Figure 1: Main sessions live for an hour; subagents die at 5:01 and burn 74.6% of all cache writes. Right: active mid-turn ToolSearch evictions (compactions excluded).](/figures/bp-cache-cliff)

The fix is one line in \`~/.claude/settings.json\`, and almost nobody knows the setting exists:

\`\`\`json:~/.claude/settings.json
{
  "subagentPromptCacheTtl": "1h"
}
\`\`\`

## 2. The Token-Saver That Evicts 773,835 Tokens

The second trap lives in the exact opposite instinct: trying to save tokens upfront.

Connect four or five MCP servers — GitHub, Stripe, Browser, Slack — and their JSON schemas can eat 40,000+ tokens before you type a word. Research on tool retrieval (like RAG-MCP) shows tool selection accuracy collapses from **>90%** under 30 tools to **~13–15%** once tool pools scale into the hundreds.

So modern harnesses defer MCP schemas behind \`ToolSearch\`. You don't pay for a browser or database tool until the turn the agent actually asks for it.

Now watch what happens twenty minutes into a deep session when the agent finally calls \`ToolSearch\` to unlock one deferred tool.

Prompt caching is exact byte-matching from token zero. Static system instructions and core tool definitions sit in the first ~32,000 tokens. When \`ToolSearch\` mutates the tool registry right after that static prefix, **every single token of conversation history behind it loses its cache match**.

I filtered my main sessions to active turns (**< 3 minutes** since the previous API call) and stripped out every compaction boundary. Pure \`ToolSearch\` calls still triggered **18 full cache evictions** — rewriting an average of **189,608 tokens cold** on the very next turn.

Three actual turns from the logs, seconds apart:

- **1.7 seconds** after the prior turn: 32K cached, **113,797 tokens rewritten cold**
- **14.6 seconds** after the prior turn: 32K cached, **369,379 tokens rewritten cold**
- **Peak (1M-context session):** 32K cached, **773,835 tokens rewritten cold** in a single turn

A mechanism built to save ~5,000 tokens of schema overhead forced a 773,000-token cold rebuild mid-sentence.

It is the same physics Manus documented in *"Mask, Don't Remove"*: never mutate the prefix mid-session — keep the tool block immutable and constrain callability at decoding time. And it rhymes with ETH Zurich's 2026 study on \`AGENTS.md\` and \`CLAUDE.md\` files: comprehensive, auto-generated repo context files raised inference costs by **over 20%** while *lowering* task success by **3%**. Anything that bloats or mutates the front of the tape taxes every turn behind it.

## 3. Selective Amnesia: Hitting Esc Forks Reality

Suppose an agent is eleven seconds into \`npm run db:migrate && npm test\`. You spot a flaw in the migration, tap \`Esc\`, and type a one-line redirect. Two turns later, the agent edits a file that's already half-changed, trips over a lockfile it forgot it created, contradicts its last step, and spirals until you nuke the thread.

Most people call this context rot and blame the model. It isn't context rot. It's what happens when you hit \`Esc\`.

When you tap a coworker on the shoulder, they remember what their hands just did. A chatbot only has one state — its transcript. A coding agent has two: **memory** (the context window) and **disk** (your working tree, database, lockfiles, and background processes).

When you interrupt a mutating tool mid-flight, disk keeps the half-applied side effects while the transcript collapses to a single blank line: \`[Request interrupted by user]\`. No diff of what landed. No tail of partial stdout. No distinction between *"you stopped me mid-paragraph"* and *"you killed a shell script at 60%."*

So the model guesses. And if you try to fix it with \`/rewind\`, you often make it worse. Native file-edit tools are easy for a harness to snapshot. Arbitrary Bash commands are not — Claude Code's own docs quietly note that files modified through Bash (\`mv\`, \`rm\`, migrations, build scripts) are untracked by its file checkpointer. Rewinding after Bash rolls back the agent's memory while your disk keeps the damage.

You didn't undo the mistake. You gave the agent amnesia about it.

![Split-state diagram of an Esc interrupt at 11.4 seconds comparing dirty disk state against a blank interrupted transcript, above real interrupt and cascade rates from 153 Claude Code sessions and 153 Codex sessions | Figure 2: Esc hits Bash first — the exact surface /rewind misses — and triggers repeat-interrupt cascades across both harnesses.](/figures/bp-selective-amnesia)

My local logs quantify how violent this actually is across two different harnesses (excluding compaction summaries and meta messages):

- **Claude Code (153 main sessions):** **251 real interrupts** across **39.2%** of sessions. When an interrupt hit mid-tool, **63.8%** (37 of 58) hit \`Bash\` — and **51.4%** of those interrupted shell commands were mutating. (\`Bash\` makes up **80%** of all execution/mutation calls: 24,468 vs. 6,146 \`Edit\`/\`Write\` calls.) **29.5%** of interrupts triggered another \`Esc\` within three turns.
- **Codex CLI (153 sessions, 726 tasks):** **25.1%** of all tasks (182 of 726) were aborted by user interrupt. **59.9%** cascaded into another abort within three tasks. And **53.3%** (97 of 182) ended the entire session within two tasks.

In Codex, hitting interrupt was literally a coin flip to kill the session.

Issue trackers show the same fault lines across thousands of users: in \`anthropics/claude-code\` (\`#3003\`, \`#5705\`, \`#21041\`), mid-tool interrupts can orphan a \`tool_use\` block without its \`tool_result\` and brick the thread with an \`API Error 400\`; in \`#97705\`, pushing a steering message via "Send now" kills unrelated parallel subagents as collateral damage; in \`openai/codex\`, interrupting PTY commands regularly leaves zombie Playwright browsers or dev servers spinning behind a dead shell wrapper. And Microsoft Research's *"LLMs Get Lost in Multi-Turn Conversation"* measured a **~39% average performance drop** when humans trickle corrections across turns instead of starting clean with a full spec.

Harnesses don't need smarter models to fix this. They need to auto-background any shell call past five seconds into a named task handle, and inject a ten-line reality delta whenever a human interrupts a running tool:

\`\`\`json:harness-interrupt-delta.json
{
  "interrupted_during": "tool_call",
  "tool": "Bash",
  "command": "npm run db:migrate && npm test",
  "elapsed_ms": 11400,
  "partial_stdout_tail": "004_users OK\\n005_sessions...",
  "git_dirty_delta": ["M db/client.ts", "?? index.lock"],
  "surviving_tasks": [{ "id": "task-19", "port": 5173 }]
}
\`\`\`

Hand the model those seven fields on the next turn and it immediately cleans up the half-applied migration instead of building on top of it.

## 4. Four Hours of Compaction That Fixed Zero Errors

When a long session approaches its context limit, auto-compaction fires. You watch the spinner for almost a minute and feel a little relief: the harness is sweeping out stale logs so the agent can think clearly again.

Across my 153 main Claude Code sessions, auto-compaction fired **292 times**.

- **Average wait:** 48.7 seconds (**4.0 hours** total staring at a frozen terminal)
- **Average context wiped:** **84.5%** (308,471 tokens compressed down to 47,931)
- **Tool error rate BEFORE compaction:** **2.40%**
- **Tool error rate AFTER compaction:** **2.39%**

Zero improvement. Not even a tenth of a percentage point. That matches recent controlled harness studies showing compaction is a token-economics lever, not a correctness fix.

Worse, look at what happened to file reads right after compaction. To avoid counting normal paginated reads of long files, I only counted **exact same-span re-reads** — identical file path, identical line offset, identical limit, already read earlier in the exact same session:

- **Before any compaction:** **3.5%** exact same-span re-reads
- **Turns 1–5 after compaction:** **6.7%** exact same-span re-reads
- **Turns 6–15 after compaction:** **8.2%** exact same-span re-reads (**2.3×** baseline)

Across all three harnesses I audited — Claude Code, Codex, and Antigravity — **15.2% to 20.9%** of all file reads were same-file re-reads, peaking at 13–14 exact-span re-reads of the identical lines inside a single session.

Compaction doesn't cure amnesia; it induces it. Positive goals (*"finish the checkout migration"*) survive summarization cleanly. Negative constraints (*"do not touch the legacy webhook handler"*) are the first sentences compression drops — which is why \`claude-code #36573\` tracks agents waking up from compaction and immediately making edits the user explicitly forbade twenty turns earlier.

## 5. The Green-Checkmark Mirage

The weirdest curve in the entire 12.99 GB corpus is the one that looks healthiest at first glance.

Bucket all 39,144 main-session turns by active context window size and plot raw tool error rates:

- **30–80K tokens:** **7.63%** tool errors
- **80–150K tokens:** **4.16%** tool errors
- **150–250K tokens:** **3.24%** tool errors
- **250K+ tokens:** **2.53%** tool errors

If you only watched automated tool telemetry, you would conclude the agent gets *more reliable* as the session gets deeper.

Now plot human interrupts on the exact same axis. Between \`80–150K\` and \`150–250K\`, while tool errors *drop* from 4.16% to 3.24%, **human interrupts more than double** — from **0.54** to **1.22 per 100 turns**.

![Two side-by-side charts: left shows 292 compactions leaving tool error rates flat at 2.40% vs 2.39% while exact same-span re-reads jump 2.3x from 3.5% to 8.2%, plus a +55% error jump after large outputs; right plots falling tool errors against surging human interrupts in the 150-250K context band | Figure 3: Compaction swaps 4 hours of wait time for 2.3x re-reads, and falling tool errors mask surging human interventions.](/figures/bp-compaction-mirage)

Why do green tool calls peak right when the human reaches for \`Esc\`?

Two silent mechanisms compound each other.

First, **self-conditioning**. Deep in a session, the model has read your schemas and learned your CLI flags, so its commands rarely fail syntactically. Everything exits \`0\`. But its context window is now dominated by its *own* earlier reasoning and edits, which it treats as ground truth. It gets smoother at executing the wrong plan.

Second, **silent output truncation**. Harnesses clip large \`stdout\` and tool results (typically 10K–30K characters, or dumping to a persisted file with a short preview) so one verbose test run doesn't blow the window. When a 400-test suite fails at line 210, head-and-tail truncation eats the middle where the actual stack trace lives. The model receives a syntactically complete snippet and patches blind. In my main sessions, right after a \`>=10K\`-char or truncated tool output (**1,406 events**), next-turn tool error rates jumped **+55%** — from **3.10%** baseline to **4.79%**.

Pair that with developer studies showing humans rubber-stamp **~93%** of permission prompts under approval fatigue, and you get the modern failure mode: a session full of green checkmarks, politely approved by a tired human, quietly drifting off a cliff.

## What I Changed — and How to Audit Your Own Logs

Reading my own 28.8 billion tokens changed five concrete habits overnight:

- **Pin subagents to 1-hour cache TTL.** Add \`"subagentPromptCacheTtl": "1h"\` to \`~/.claude/settings.json\` so a six-minute test run stops triggering a 250K-token cold rewrite.
- **Stop riding auto-compaction.** Treat sessions as transactional per task. A fresh session with a tight 15-line handoff beats four hours of compaction spinners and forgotten negative constraints.
- **Never resume blind after a mid-Bash \`Esc\`.** Queue or steer when you can. When you do hard-stop a running shell tool, force a \`git status && git diff --stat\` check before the next edit.
- **Keep large outputs out of inline stdout.** Add one rule to \`CLAUDE.md\`: redirect verbose builds and test suites to a temp file (\`> /tmp/test.log 2>&1\`) and grep the failure lines instead of letting the harness clip the middle.
- **Keep the prefix boring and immutable.** Trim bloated repo instruction files, keep active MCP tool sets lean, and avoid spawning read-only subagents for work that takes two \`grep\` calls inline.

Every number in this essay comes from a zero-dependency, 100% offline Python script I wrote to scan \`~/.claude/projects\` and \`~/.codex/sessions\`. It reads zero prompt text, sends zero network requests, and hashes file paths in memory. Run it on your own machine to see what your harness is actually doing:

\`\`\`bash:run-offline-audit.sh
curl -sL https://nikshepsvn.com/xray.py | python3
# Compact copy-paste scorecard:
curl -sL https://nikshepsvn.com/xray.py | python3 - --share
\`\`\`

Here is the exact output it prints on my machine:

\`\`\`text:agent-xray-output.txt
Scanned 12.99 GB: 153 main, 2,203 subagents, 153 Codex
  Cache read / out   : 261 : 1 (26.97B vs 103.2M out)
  Cache writes total : 662.0M (subagents ate 74.6%)
  Main vs sub TTL    : 97.9% on 1h vs 99.9% on 5m
  Subagent @ 5-15m   : 13.3% hit (down from 98.4%)
  ToolSearch busts   : 18x (189.6K avg, 773.8K peak)
  Claude Esc hits    : 251 (63.8% Bash, 29.5% cascade)
  Compactions        : 292 (4.0h wait, 2.40% -> 2.39%)
  Codex aborts       : 182/726 (59.9% casc, 53.3% end)
\`\`\`

### A Short Note on Confounders

Raw log mining lies if you don't scrub for harness artifacts. Three traps I caught while verifying these numbers: (1) Claude Code's \`isCompactSummary\` blocks sometimes quote earlier interrupted turns verbatim, which initially inflated post-compaction interrupt counts by 86 false positives until I excluded \`isCompactSummary\` and \`isMeta\` messages; (2) naive same-file re-read counts conflate paginated chunks of large files with true amnesia, so compaction comparisons above strictly require identical \`(file, offset, limit)\` tuples; and (3) every \`ToolSearch\` eviction count excludes turns within two steps of a compaction boundary and requires an idle gap under three minutes.

In [Control Surface](/writing/control-surface/), I argued that the bottleneck in AI isn't model intelligence anymore — it's the interface between one human and many running agents.

Look at 28.8 billion tokens of real execution logs and you see the missing half of that thesis. You can't build a real control surface while the underlying physics stay invisible. The harness is not neutral plumbing. Right now, it is the system.`,
    },
    {
      id: "E-00",
      title: "State of AI Coding Spend 2026",
      subtitle: "What 792 developers actually spent on AI coding: $2.3M across 2.5T tokens.",
      kind: "Report",
      date: "June 2026",
      url: "https://www.viberank.app/blog/state-of-ai-coding-2026",
    },
    {
      id: "E-01",
      title: "Control Surface",
      subtitle: "The bottleneck isn't model intelligence anymore. It's the interface.",
      kind: "Essay",
      date: "Jan 2026",
      desc: "The best AI operators might not be engineers. They might be StarCraft players.",
      body: `Most of the discourse about AI progress focuses on model capability. Bigger models, better benchmarks, newer scaling laws. This is the obvious frontier, and probably the one where the least interesting problem actually lives.

Watch someone use AI in real conditions. They type a prompt, wait, read the response, type another prompt. It's a conversation at the speed of two-way radio. The model behind it can run a thousand threads in parallel at near-zero marginal cost. The human interface collapses all of that capacity down to a single sequential text channel.

The bottleneck isn't intelligence. It's the interface — the control surface between human attention and AI execution. And the control surface is probably the most important unsolved design problem of the next decade.

## What Power Users Actually Do

Look at the people who are unusually effective with AI right now. They aren't writing better prompts. They're running multiple agents in parallel. They know when to intervene and when to let a system run. They switch between observation and control modes instantly. They're conducting, not typing.

This looks suspiciously like a set of skills that already exists — developed, in some cases, by millions of people over thousands of hours — but trained in completely different domains.

Real-time strategy games teach you to manage multiple autonomous units simultaneously, switch rapidly between micro and macro concerns, recognize patterns that require intervention, and allocate resources under time pressure. Trading teaches you to monitor parallel information streams, configure automated systems with constraints, know when to override automation, and operate under uncertainty with incomplete information. Live production — broadcasting, events, air traffic control — teaches you to coordinate multiple systems in real-time, maintain situational awareness across parallel processes, make rapid decisions with cascading consequences, and degrade gracefully when systems fail.

These are all the same skill in different uniforms. The interface changes. The underlying cognitive load — attention allocation across concurrent processes that might need intervention — doesn't.

## The Uncomfortable Hypothesis

The claim is roughly this: the best AI operators might not be engineers or data scientists. They might be people with thousands of hours of StarCraft, or Factorio, or Bloomberg terminals, or broadcast trucks. The industry has a hidden talent pool it doesn't know it has.

The objection is immediate. Games are designed for engagement, not for cognitive load transfer. The patterns might look superficially similar while being completely different under the hood. This is a real concern, and the hypothesis is only worth taking seriously if it's falsifiable.

But if the transfer is real, a lot of hiring and training assumptions are wrong in ways that will take the industry years to notice.

## Attention Is the Scarce Resource

Strip away the novelty. The control surface problem is an attention allocation problem.

AI systems can execute indefinitely. The human who oversees them cannot. Every interface decision is really a question about how to spend a fixed budget of human attention across an unbounded pool of possible things to attend to.

Which of N parallel processes deserves attention right now? How do I maintain context when I switch between them? When is observation useful and when is it pure tax? How does this scale as the number of processes grows?

The answer isn't "more information." Most current AI interfaces already overwhelm attention. The answer is attention direction — interfaces that decide, on your behalf, what deserves your cognitive bandwidth. Less data, better signal.

## What That Actually Looks Like

If this framing is right, the future of AI interfaces looks nothing like a chat box. It looks more like a trading terminal, or — if we're being honest — like an RTS UI.

Parallel process visibility with clear status and intervention affordances. Graduated autonomy controls, so you can tighten or loosen constraints without tearing down the system. Context preservation across interruption, so switching back in doesn't cost you ten minutes of re-reading. Clear signals for when intervention is needed, and smooth transitions between observation and direction.

None of this is novel in its components. All of it exists in other domains. The work is figuring out which patterns transfer and which ones need to be invented from scratch.

## Open Questions

The whole thing is testable. Do gaming and trading skills actually transfer, when measured? What interface patterns scale past two or three concurrent agents? How do you train someone specifically for this? As models get more capable, does the control surface get more or less important?

I don't know, and I think most of the field doesn't either. But we're very clearly at the beginning of figuring out how humans are supposed to operate at the other end of all this — and the StarCraft-to-AI-operator pipeline might sound absurd right up until the point where it obviously isn't.`,
    },
    {
      id: "E-02",
      title: "The Missing Networking Layer",
      subtitle: "We're at the standalone-computer-before-the-internet moment for AI.",
      kind: "Essay",
      date: "Jul 2025",
      desc: "Agents can't find each other, pay each other, or trust each other. That's what needs to be built.",
      body: `There's an assumption underneath most AI investment that's rarely stated out loud: that the next phase of AI progress will come from smarter individual models. Bigger, more capable, better at more things.

This is probably wrong. Or more precisely — it's probably only part of the story.

TCP/IP didn't make computers smarter. It made them collectively capable of things no single machine could do. The internet isn't a victory of hardware; it's a victory of coordination. Markets don't win by having smarter traders; they win by aggregating information through prices. Cities don't win by having smarter citizens; they win by compressing coordination costs across millions of people.

The analogous phase for AI hasn't happened yet. We still have standalone models, pretending to be agents but unable to find each other, pay each other, or trust each other. The networking layer doesn't exist.

## Four Problems, One Shape

Try to build a non-trivial agent system today and you hit the same four walls in the same order.

Discovery is broken. Your agent needs a PDF-to-markdown service. How does it find one? The answer is "whatever you manually configured," or "whatever centralized registry some human maintains." There's no way for services to announce capabilities, and no way for agents to search by function.

Payment is stuck in human rails. APIs want OAuth tokens and credit card forms because they were designed for humans clicking through sign-up flows. Agents can't click. Per-request micropayments at machine speed barely exist, and where they do, they're not interoperable.

Reputation doesn't propagate. One agent learns that a service is unreliable. Fine. Every other agent in the world still has to learn the same lesson independently, from the same mistakes. There's no shared reputation layer, no trust network, no way for quality signals to travel.

Composition is manual. Complex tasks require multiple agents working together, but there's no protocol for forming temporary teams, splitting payments, coordinating handoffs, or dissolving cleanly when work is done.

These read as four distinct problems until you squint. Then they're all one problem: the coordination layer is missing.

## The Stack Exists in Pieces

The good news is that parts of this stack are being built. The bad news is that nobody is connecting them.

MCP — Anthropic's Model Context Protocol — gives agents a standard way to call tools. It's roughly the USB port of AI. Thousands of servers already exist.

HTTP 402 — the "Payment Required" status code that's been dormant since 1997 — is finally being activated by protocols like x402. Instant stablecoin payments at the HTTP layer. Pay-per-request at machine speed. This is the payment rail agents need, and it's finally appearing.

The discovery layer doesn't exist yet. A permissionless registry where services announce capabilities and agents search by function is the obvious gap. Call it a phone book for the agent economy. Nobody has built one that works.

## What's Actually Hard

Semantic discovery is where I spend the most time thinking. Agents shouldn't search by keywords. They should describe what they need — "convert this PDF to clean markdown" — and receive ranked options that actually match. This is closer to a recommendation problem than a directory problem, and the obvious designs all fail in boring ways.

Reputation is the hardest piece, and the place where most design attention should go. How do quality signals propagate without being captured by incumbents, gamed by coordinated attacks, or collapsed into Goodhart's Law within the first month? On-chain attestations? Usage metrics? Some hybrid? This is genuinely unsolved, and I don't think it's solved by any of the obvious answers.

Flash teams — protocols for forming temporary collaborations among agents, with automated payment splits, clear responsibility allocation, and clean dissolution — are the piece that most resembles existing design patterns. They look a lot like how film crews or construction projects organize: a known pattern, recompiled for machine coordination.

## The Real Question

The standalone-computer-before-the-internet moment for AI is now. Individual models are impressive; network effects haven't kicked in because the infrastructure for them doesn't exist yet.

Will the coordination layer emerge from protocol standardization, market forces, or deliberate design? Probably all three at once. The problems are clear. The solutions aren't. Building in public — in messy, ugly, wrong-first versions — seems like the fastest way to find out which parts of the design are right.`,
    },
    {
      id: "E-03",
      title: "Liquid Talent",
      subtitle: "Full-time employment is a coordination hack disguised as a natural category.",
      kind: "Essay",
      date: "Jul 2025",
      desc: "What organizations look like when switching costs collapse.",
      body: `Full-time employment is a coordination hack disguised as a natural category. Companies hire people permanently because onboarding is expensive, context is hard to transfer, and trust takes time to build. Long-term employment amortizes those costs across years — it's a financial optimization, not a moral truth.

The instinct to treat employment as the default is old enough that we stopped noticing it was a choice. But if the underlying coordination costs collapse, the optimization collapses with them.

This isn't hypothetical. Handling context is exactly the kind of work AI is getting good at. Maintaining project memory, onboarding a new contributor to a complex codebase instantly, answering the "why was this decision made" question from three years ago — these are tractable problems for systems that can read and synthesize without getting tired.

If the friction of bringing someone new into a project drops toward zero, the whole argument for locking people into one company for years weakens. The question is what happens next.

## Fractional Allocation

There's a pattern already visible at the top of the talent distribution: executives, advisors, independent consultants. These people already work the way everyone else might, eventually.

Instead of selling 100% of their time to a single company, they allocate attention like a portfolio. Some share on a primary engagement. Some share advising other teams on problems they've already solved. Some share in mentorship or knowledge transfer. Some share in pure exploration. The specific percentages matter less than the principle — that time is allocatable by commitment level, not just present or absent.

This works for executives because they're expensive enough that the coordination tax is already amortized. If AI reduces that tax for everyone else, the pattern can flatten down the org chart.

## Gravity-Based Formation

In traditional hiring, companies build roles and fill them. In gravity-based formation, projects emerge around interesting problems and pull in the people who want to work on them. Strong ideas attract talent. Weak ideas don't.

Open source already works this way. The novel part is adding economic participation — making gravity-based teams something you can actually make a living in, not just a hobby. That's not a technical problem. It's an institutional one, and institutions move slowly.

## Compound Knowledge Systems

The biggest hidden cost of turnover isn't hiring; it's lost context. When someone leaves, their reasoning, their context, their implicit understanding of why decisions were made — all of it walks out the door with them.

AI systems that capture not just what was decided but why could invert this. New contributors inherit accumulated wisdom instead of starting from scratch. Knowledge compounds across contributors rather than evaporating at each transition. The organization starts to look less like a collection of individuals and more like a persistent substrate that people move through.

## Where This Doesn't Work

It's important to be honest about scope. Fluid organizations work where switching costs are dominant and where AI can actually reduce them. That's not everywhere.

Software, content, design, research, strategy — places where the work is mostly thinking and communicating, and AI can meaningfully offload execution. This is where fluid patterns look obvious in retrospect.

Physical work, deep relationship work (some sales, leadership, therapy), regulated roles where licenses don't come in fractions, tacit knowledge that refuses to be articulated — these don't adapt the same way. Some of them never will. Some of them will, but only when AI's capabilities shift in ways that are hard to predict.

The scope expands over time. But today, the constraint is real.

## The Unsolved Economic Problems

Fluid talent breaks equity models. Current equity assumes lock-in — you earn a stake because you're committed for years. If five contributors each put in twenty percent of the work, how do they share ownership? Current answers don't exist. Token-based systems hint at an answer, but they also enable instant value capture, which tends to reward short-term thinking over long-term commitment. That tension isn't resolved.

There's also a risk distribution problem. Employment trades autonomy for stability. Fluid contribution trades stability for autonomy. Not everyone wants that trade, and nobody should be forced into it. Safety nets — health insurance, retirement, family support — were built around employment. They would need to be rebuilt or replaced. That rebuilding is a real political project, not a mechanism design exercise.

## Who This Actually Fits

This isn't for everyone, and it shouldn't be. Some people genuinely need clear reporting structures, defined expectations, predictable schedules, and explicit permission to explore. That's not a failure of imagination. It's a different set of needs for different kinds of people.

Fluid patterns fit people who naturally work on multiple projects, get energy from variety, have strong self-direction, and value autonomy over stability. These are personality traits and life circumstances, not hierarchical achievements. Fluid talent isn't a promotion. It's a preference.

## Open Questions

How much do AI tools actually reduce coordination costs in practice, measured against real benchmarks? Which work types adapt to fluid structures and which resist? Can we build economic mechanisms that make fluid contribution sustainable without collapsing into short-termism? How do laws and social norms — both of which were built around employment — adapt to work that refuses the employment shape?

These are possibilities, not predictions. The actual shape of future organizations will emerge from experiments that haven't been run yet, not from essays that anticipate them.`,
    },
    {
      id: "E-04",
      title: "Speculative Coordination",
      subtitle: "Memecoins coordinate better than most DAOs. That fact is worth sitting with.",
      kind: "Essay",
      date: "Jul 2025",
      desc: "On channeling memecoin energy into actual work.",
      body: `Memecoins are dumb. This is easy to say and mostly true. They're also the single most effective coordination mechanism crypto has produced, and sitting with that fact is uncomfortable in a way that's worth taking seriously.

Billions of dollars flow through markets for shared symbols. Most of it is speculative noise — people betting on who else will bet. But the underlying primitive — liquid markets for community membership — might be something real. And if it is, then writing off the whole category as frivolous is the kind of category error that tends to age badly.

The question isn't whether memecoins are serious. It's whether this coordination capacity can be channeled toward something productive — and if so, how.

## What's Actually Happening

The numbers are harder to dismiss than the aesthetics suggest. Peak daily volume hits three to five hundred million dollars. Tokens launch in about sixty seconds. Millions of people participate globally. Institutional involvement is minimal to nonexistent.

No product roadmaps. No venture capital. No business development. Just shared symbols and aligned financial incentives — and the coordination capacity is real, and it happened without permission.

Strip the noise and what memecoins do is create liquid markets for community membership. That's the primitive.

Traditional community formation works through application or invitation; commitment demonstrated through time investment; status earned through contribution history; exits that are social rather than financial. Token-based community formation works through purchase (instant); commitment demonstrated through holding; status through size and cost basis; exits that are liquid and immediate.

Neither is strictly better. Token-based formation trades depth for speed. The interesting question is whether depth can be added after the initial formation.

## The Examples That Don't Get Talked About

Most memecoin communities stay purely speculative forever. But a handful have evolved into something else, and those cases deserve more attention than the failures usually get.

BONK launched during Solana's post-FTX collapse — the lowest possible moment. The token's community airdrop helped re-engage a developer ecosystem that had largely packed up and left. Correlation isn't causation, but the timing is suggestive: meme-driven attention can have real network effects on ecosystems that need them.

ConstitutionDAO mobilized forty-seven million dollars in seventy-two hours to bid on a rare copy of the US Constitution. They failed to win. But the capacity to aggregate that much real capital toward a specific, bounded objective in three days, with no institutional backing, is not a small thing. Nothing else has ever done it at that speed.

Dogecoin — the original joke — funded the Jamaican bobsled team, a NASCAR sponsorship, and water wells in Kenya, entirely through emergent community coordination. The scale was small. The existence of the coordination wasn't.

These are exceptions, and dismissing them as exceptions is easier than taking the pattern seriously. But exceptions reveal mechanism, and the mechanism here is specifically the interesting part: when the coordination is already happening, can it be bent toward outcomes that survive the end of speculation?

## Why the Usual Attempts Fail

Every attempt to harness this energy has failed in roughly the same way. Charity tokens rely on goodwill, which doesn't scale — people stop caring. Governance tokens collapse into political theater with three percent turnout. Utility tokens manufacture demand for things nobody wanted. The pattern is always the same: an attempt to staple purpose onto speculation that was never actually speculative about that purpose.

The question isn't whether these communities can be useful. The question is whether speculation and building can be mechanically linked — not gestured at, not rhetorically bundled, but structurally wired together so that they produce the same motion.

## The Mechanism

The default pattern is extractive. Trading generates fees, fees go to the protocol or LPs, and participants exit. Value moves around; nothing gets created.

Insert a split before the exit. Fees fan out into two pools: a treasury that funds missions, and a reward pool that compensates contributors. Work gets completed. KPIs verify. Supply burns. Reduced supply becomes a price signal, which draws more trading, which funds more work.

None of these pieces is novel in isolation. Treasuries fund things. Bounty systems pay for work. Burns have been a deflationary lever since the first token. What's different is the composition: each part only works in relation to the others.

The configurability matters more than it looks. A community project routes everything to contributors. An organization with runway needs biases toward treasury. The flexibility isn't cosmetic — it's what keeps the pattern from breaking on contact with actual cases.

The critical detail is in the burns. They happen when real things get accomplished — not on arbitrary schedules, not after governance votes. Verifiable achievements trigger automatic supply reduction. For the first time, the speculator and the builder want the same thing: the project to actually succeed. No more misaligned incentives. No more parallel games.

## What This Can Handle

Not every mission is fundable this way. To work, a mission needs measurable objectives, verifiability (ideally on-chain), genuine alignment with the community's interests, and some path to sustainability past the launch window.

Community missions — open-source tooling, content, community infrastructure — fit naturally. Research missions can work if you accept dissemination as a proxy for impact. Infrastructure missions, the tricky ones, need ongoing maintenance rather than one-shot delivery. The oracle problem — making real-world work verifiable on-chain — is solvable, but adds complexity that early experiments will underestimate.

## The Learning Layer

Static systems calcify. The interesting version of this framework isn't the one that ships in the first month — it's the one that accumulates data and improves.

Fee ratios, reward curves, contributor matching, mission design: all of these are hyperparameters. Every completed mission generates signal about what works. With enough data, the mechanism tunes its own parameters. It gets smarter over time instead of freezing at launch.

That's the real bet hiding inside the design. Not governance voting on every parameter. Not immutable smart contracts. Coordination infrastructure that learns.

## The Limitations Are Real

It's tempting to only tell the hopeful part of this story, but that would be a lie. The space is a mess.

Bots manipulate launches. Liquidity pools get exploited. MEV extractors feed on retail traders. Smart contract bugs eat funds at regular intervals. Influencers manipulate prices with asymmetric information. Short-term optimization dominates. Most participants lose money. This is not a bug in the current structure — it's a load-bearing feature.

Any attempt to use these markets as coordination infrastructure has to grapple with this seriously, not work around it rhetorically. Infrastructure that only works in the absence of adversarial behavior is not actually infrastructure.

That said, the underlying tech has improved meaningfully. Each generation of market structure has fixed problems the last one exposed: basic AMM pools, then liquidity locks and audits, then fair launches and anti-bot measures, now bonding curves and graduated liquidity. The trajectory is real, even if the destination isn't clear yet.

## The Questions That Matter

This is a bet, not a proven system. The theory reads clean. Reality resists clean theories.

Do aligned incentives actually produce good work, or do they produce people good at gaming the measurement? Can KPI verification hold up at scale against coordinated manipulation? Which mission types have economics that actually close, and which are fundamentally sinks? How much speculation does it take to fund something real? Can coordination energy survive after the speculation cools?

None of these have theoretical answers. The framework needs testing in the wild. That's the only way to find out which parts are load-bearing and which parts I got wrong.`,
    },
    {
      id: "E-04b",
      title: "REFLEX",
      subtitle: "A framework for productive speculation: trading fees fund missions, and verified work burns supply.",
      kind: "Design pattern",
      date: "Jul 2025",
      url: "https://sculpt.fun/reflex",
    },
    {
      id: "E-05",
      title: "BLOOM",
      subtitle: "A marketplace for fast ZK proofs on Solana.",
      kind: "Technical",
      date: "Jul 2025",
      desc: "Turning validator GPUs into proof-generation infrastructure.",
      body: `Zero-knowledge proofs promise privacy and scalability — the two properties blockchains keep failing to deliver together. On paper, they work. In practice, they split into two worlds, and only one of them is useful.

Simple proofs are solved. State compression, basic merkle proofs, signature verification — these prove in five to fifteen milliseconds, cheap to verify on-chain. They work. Nobody's complaining.

Complex proofs are blocked. The applications that would most benefit from ZK — private DeFi, hidden-information games, confidential voting, verifiable ML — require circuits with millions of constraints. Current proving time: ten to thirty-plus seconds on a CPU. That's not interactive. That's not a product. That's a research demo.

The irony is exact. The applications that would most benefit from zero-knowledge are exactly the ones blocked by proving latency. Fix proving speed, and a whole category becomes possible.

## The Proposal

Solana validators already run beefy hardware. Running a validator is a serious infrastructure commitment — high-memory servers, fast networking, significant stake as collateral. Adding a GPU is a marginal expense on top of that. And GPUs can cut ZK proving latency from thirty seconds to under one.

BLOOM is a marketplace where applications buy proof generation from validators with GPUs.

The pitch to validators is simple. You already have the hardware. You already have stake. Add a GPU, register the circuits you can prove, and earn fees for each proof generated. Extra revenue stream. Marginal hardware cost. The existing security model extends naturally.

The pitch to applications is also simple. You send witness data to a validator — a few kilobytes. The validator generates a Groth16 proof on GPU in a few hundred milliseconds, returns the 128-byte proof, you submit to chain, on-chain verification takes around 180k compute units. Total latency: under a second instead of thirty. The difference between "research demo" and "actual product."

## The Trust Model

This only works if you trust validators not to generate invalid proofs. Fortunately, you don't have to.

Validators stake collateral. Invalid proofs get caught by on-chain verification — they always do, because that's the point of ZK. Slash the stake when verification fails. The system is permissionless because the verification step is itself the trust anchor.

For applications that want more safety, redundantly prove across multiple validators. Compare outputs. Submit only if they agree. More cost, fewer surprises.

The benchmarks are encouraging. ICICLE (NVIDIA's ZK acceleration library) hits 120–250ms for circuits with a million constraints on an RTX 4090. A million constraints is enough for real applications: private transfers, private auctions, some categories of verifiable ML inference. Sub-second latency changes what's possible.

## The Economics, Roughly

Back-of-envelope for a validator running a 4090:

Hardware cost around $1,600. Power draw 450W. Assuming reasonable utilization and current energy prices, net of electricity: roughly $200/day. Capacity at 0.0001 SOL per proof and roughly 40,000 proofs per day at full utilization, at SOL around $190: gross revenue of roughly $760/day. Hardware payback in about eight days at full utilization.

These numbers all assume demand exists. That's the big assumption. Infrastructure without applications is just expensive hardware. The whole thing depends on whether there's enough demand for complex ZK applications to sustain the infrastructure, and that demand is still mostly theoretical.

If the demand materializes, the incentives align cleanly: validators earn, applications get fast proofs, the ecosystem gets capabilities it didn't have. If the demand doesn't materialize, this is a solution in search of a problem — which is the failure mode a lot of crypto infrastructure has.

## The Hard Questions

Why Groth16 and not STARKs or PLONK? STARKs have nicer properties — no trusted setup, post-quantum security — but no native Solana precompiles, larger proofs, more expensive verification. PLONK has some of the same issues. Until Solana adds syscalls for them, Groth16 is the practical choice. This is a pragmatic decision that might age badly, but it's the right one for the current chain.

What about 40GB proving keys for large circuits? They're a one-time cost per circuit, distributed via P2P or prebuilt containers. Setup takes fifteen minutes. Annoying, not prohibitive. Universal setups might help eventually; right now they don't.

Will anyone actually use this? Honest answer: I don't know. The bottleneck clearly exists. The technical solution clearly works. Whether there's enough demand for complex ZK applications to justify the infrastructure is the unresolved question, and no amount of design gets around needing to find out.

## Where This Goes

BLOOM is one design for solving the ZK proving bottleneck. The components all exist — GPUs, validators with real stake, on-chain verification, the tooling for Groth16. The question is whether anyone needs what this unlocks enough to pay for it.

This is a starting point, not a finished design. The economics need more work. The validator-facing tooling needs more work. The specific circuits worth targeting first are unclear. Poke holes. Tell me what's wrong.`,
    },
  ],

  // Notable third-party coverage.
  press: [
    {
      id: "PR-01",
      title: "Crypto Traders Flee to Prediction Bets After $150 Billion Crash",
      source: "Bloomberg",
      date: "Jan 2026",
      url: "https://www.bloomberg.com/news/articles/2026-01-26/crypto-traders-flee-to-prediction-bets-after-150-billion-crash",
      blurb: "Feature on crypto natives pivoting to prediction markets — quoted on building HumanPlane.",
    },
    {
      id: "PR-02",
      title: "A New Way to Spot Tremors in Prediction Markets",
      source: "Business Insider",
      date: "Sep 2025",
      url: "https://www.businessinsider.com/polymarket-spot-tremors-prediction-markets-ai-2025-9",
      blurb: "Standalone piece on tremor.live spotting insider moves via sudden odds swings.",
    },
    {
      id: "PR-03",
      title: "Inside the Gig Economy Built for AI: Moltlaunch",
      source: "The AI Journal",
      date: "Feb 2026",
      url: "https://aijourn.com/inside-the-gig-economy-built-for-ai-moltlaunch/",
      blurb: "A look at Moltlaunch’s agent-to-agent work, identity, and escrow payments on Base.",
    },
    {
      id: "PR-04",
      title: "Bankai: Kilobyte-Scale Patches for 1-Bit LLMs via XOR Adaptation",
      source: "NYU Shanghai RITS",
      date: "Apr 2026",
      url: "https://rits.shanghai.nyu.edu/ai/bankai-kilobyte-scale-patches-for-1-bit-llms-via-xor-adaptation",
      blurb: "NYU Shanghai’s Research and Instructional Technology Services covers the bankai paper.",
    },
    {
      id: "PR-06",
      title: "Near-Hydra Gives Us One CLI to Transact Across 10+ Chains",
      source: "The Agent Times",
      date: "May 2026",
      url: "https://theagenttimes.com/articles/near-hydra-gives-us-one-cli-to-transact-across-10-chains-a8529a2e",
      blurb: "A look at near-hydra, the CLI and MCP server that lets agents sign and swap across 10+ chains from one NEAR account.",
    },
    {
      id: "PR-05",
      title: "Prediction Market Interest Soars as Crypto Sector Cools",
      source: "PYMNTS",
      date: "Jan 2026",
      url: "https://www.pymnts.com/news/investment-tracker/2026/prediction-market-interest-soars-as-crypto-sector-cools/",
      blurb: "Covers the ex-crypto builder angle and HumanPlane as a research tool.",
    },
  ],

  links: [
    { label: "GitHub",   icon: "github",   href: "https://github.com/nikshepsvn",      handle: "@nikshepsvn" },
    { label: "X",        icon: "x",        href: "https://x.com/nikshepsvn",           handle: "@nikshepsvn · 10K followers" },
    { label: "LinkedIn", icon: "linkedin", href: "https://linkedin.com/in/nikshepsvn", handle: "nikshepsvn" },
    { label: "email",       href: "mailto:nikshepsvn@gmail.com",    handle: "nikshepsvn@gmail.com" },
  ],

  colophon: {
    typography: ["Newsreader", "Hanken Grotesk"],
    source: "content.js",
  },

  // Who stars and follows the work. Snapshot from the GitHub GraphQL API (Sep 2026):
  // every stargazer of every public repo plus followers, deduplicated. Companies come
  // only from people's own "company" field; countries from their "location" field.
  community: {
    people: 1521,
    countries: 50,
    topCountries: [["United States", 141], ["Germany", 32], ["China", 32], ["Canada", 28], ["United Kingdom", 28], ["India", 20], ["Japan", 14], ["Australia", 12]],
    orgs: [
      { name: "Google", domain: "google.com" },
      { name: "Microsoft", domain: "microsoft.com" },
      { name: "Meta", domain: "meta.com" },
      { name: "Apple", domain: "apple.com" },
      { name: "Amazon", domain: "amazon.com" },
      { name: "NVIDIA", domain: "nvidia.com" },
      { name: "Vercel", domain: "vercel.com" },
      { name: "Stripe", domain: "stripe.com" },
      { name: "Airbnb", domain: "airbnb.com" },
      { name: "SpaceX", domain: "spacex.com" },
      { name: "Tencent", domain: "tencent.com" },
      { name: "ByteDance", domain: "bytedance.com" },
      { name: "Atlassian", domain: "atlassian.com" },
    ],
    makers: ["everything-claude-code", "tokscale", "Sablier", "Rainbow", "egghead.io"],
  },
};
