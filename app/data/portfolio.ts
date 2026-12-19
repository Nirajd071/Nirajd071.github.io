export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  url: string;
  startDate: string;
  endDate: string | null;
  location: string;
  description: string;
  highlights: string[];
  badge: string;
}

export interface EducationItem {
  id: string;
  level: string;
  institution: string;
  board: string;
  location: string;
  period: string;
  score: string;
  highlights: string;
}

export type ProjectCategory =
  | "RAG & NLP"
  | "Agents & Industrial AI"
  | "Full-Stack & Audio ML"
  | "Linux Systems";

export interface ProjectItem {
  slug: string;
  name: string;
  tagline: string;
  category: ProjectCategory;
  featured: boolean;
  repoUrl: string;
  liveUrl?: string;
  coverImage: string;
  accentColor: string;
  iconBg: string;
  shortIcon: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  overview: string;
  architecture: string[];
  verification: string[];
}

export interface BlogPostItem {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  tags: string[];
  coverImage: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
}

export const profile = {
  fullName: "Niraj Kumar Das",
  shortName: "Niraj",
  headline: "AI/ML & GenAI Systems Engineer building reliable RAG, agents & backends",
  shortBio:
    "I'm Niraj Kumar Das, a B.Tech AI & Data Science undergraduate at KPRIET (Expected 2027 · CGPA 8.78) from Janakpur, Nepal, based in Coimbatore, India. Guided by a first-principles 'primitives before frameworks' discipline, I build verified systems across clinical knowledge-graph RAG, industrial PLC agents, and real-time telemetry.",
  location: "Coimbatore, Tamil Nadu, India",
  hometown: "Janakpur, Dhanusha, Nepal",
  email: "nirajd071@gmail.com",
  phone: "+91 7488446174",
  githubUsername: "Nirajd071",
  githubJoinYear: 2023,
  portfolioUrl: "https://nirajkumardas.com.np",
  resumePath: "/resume/Niraj_Kumar_Das_Resume.pdf",
  education: {
    institution: "KPR Institute of Engineering and Technology",
    degree: "B.Tech in Artificial Intelligence and Data Science",
    period: "Oct 2023 – May 2027",
    cgpa: "8.78 / 10",
    location: "Coimbatore, India",
  },
  educationHistory: [
    {
      id: "btech-kpriet",
      level: "B.Tech · Undergraduate",
      institution: "KPR Institute of Engineering and Technology",
      board: "Anna University / KPRIET",
      location: "Coimbatore, Tamil Nadu, India",
      period: "Oct 2023 – May 2027 (Expected)",
      score: "CGPA 8.78 / 10",
      highlights:
        "Artificial Intelligence & Data Science. Research and full-stack builds spanning clinical RAG (TRIAGE), 7-agent PLC automation, predictive telemetry, and Linux networking.",
    },
    {
      id: "grade-12-slc",
      level: "Grade XII · School Leaving Certificate (SLC)",
      institution: "Dhanusha Science Secondary School",
      board: "National Examinations Board (NEB), Nepal",
      location: "Janakpur, Dhanusha, Nepal",
      period: "2079 BS (2022 AD)",
      score: "GPA 3.53 / 4.00",
      highlights:
        "Science & Computer Science stream (27.00 credit hours): A+ in English & Physics; A in Mathematics, Chemistry, Computer Science, and Nepali.",
    },
    {
      id: "grade-10-see",
      level: "Grade X · Secondary Education Examination (SEE)",
      institution: "Monastic Secondary Boarding English School",
      board: "National Examinations Board (NEB), Nepal",
      location: "Janakpur, Dhanusha, Nepal",
      period: "2076 BS (2020 AD)",
      score: "GPA 4.00 / 4.00",
      highlights:
        "Earned A+ (4.0) across all 8 subjects including Compulsory Mathematics, Science, Optional I Additional Mathematics, and Optional II Computer Science.",
    },
    {
      id: "grade-8-ble",
      level: "Grade VIII · Basic Level Examination (BLE)",
      institution: "Monastic Higher Secondary English Boarding School",
      board: "Basic Level Examination Board (BLEB)",
      location: "Janakpur, Dhanusha, Nepal",
      period: "2074 BS (2018 AD)",
      score: "GPA 3.31 / 4.00 (Grade A)",
      highlights:
        "Strong foundation in Computer/Math/Accounting (A), Mathematics (A), English (A), Nepali (A), and Health & Physical Education (A+).",
    },
  ] as EducationItem[],
  fullBioParagraphs: [
    "Originally from Janakpur, Dhanusha, Nepal and now based in Coimbatore, India, I'm an Artificial Intelligence & Data Science undergraduate at KPR Institute of Engineering and Technology (Class of 2027, CGPA 8.78) focused on turning research mechanisms into deterministic, measurable software systems.",
    "After building a strong quantitative and computing foundation—earning a 4.00/4.00 GPA (A+ across all 8 subjects including Additional Mathematics and Computer Science) in Nepal's SEE Grade X exam and 3.53/4.00 in Grade XII Science—I shifted into building production-oriented AI systems from first principles.",
    "Across shipped repositories, that discipline powers clinical polarity-aligned RAG (TRIAGE), 7-agent IEC-61131-3 PLC verification loops (iec-plc-copilot), real-time CNC/3D printer anomaly telemetry (MachinexAI), 12-language campus assistance (CampusAI-Hub), and single-radio Linux networking (gnome-concurrent-hotspot).",
  ],
  usageCategories: [
    {
      title: "AI, ML & GenAI",
      items: [
        { name: "PyTorch", detail: "Neural architectures, AutoVC, custom training loops" },
        { name: "LangGraph & LangChain", detail: "Stateful multi-agent orchestration & retries" },
        { name: "FAISS & ChromaDB", detail: "Dense, sparse BM25 & hyperedge vector retrieval" },
        { name: "SciSpacy & SapBERT", detail: "Biomedical NER & PrimeKG entity linking" },
        { name: "Hugging Face & NLLB-200", detail: "Multilingual translation & local 4-bit Ollama models" },
        { name: "scikit-learn", detail: "IsolationForest & Random Forest anomaly scoring" },
      ],
    },
    {
      title: "Backend, Data & Systems",
      items: [
        { name: "Python & FastAPI", detail: "Async REST/WebSocket telemetry & inference gateways" },
        { name: "PostgreSQL & Redis", detail: "Relational persistence, SQLAlchemy & 30-min session state" },
        { name: "MongoDB & SQLite", detail: "Document schemas & local WAL telemetry storage" },
        { name: "Docker & Compose", detail: "Multi-container service stacks & isolated runtimes" },
        { name: "Linux & NetworkManager", detail: "GNOME Shell (GJS), PolicyKit, mac80211 & bash scripting" },
      ],
    },
    {
      title: "Frontend & Verification",
      items: [
        { name: "TypeScript & React", detail: "Technician cockpits, Monaco Editor & Next.js UIs" },
        { name: "Pytest & Contract Tests", detail: "43+ automated eval/regression suites & CI checks" },
        { name: "Streamlit & Vite", detail: "Rapid ML/audio studios & high-FPS telemetry dashboards" },
      ],
    },
  ],
};

export const experiences: ExperienceItem[] = [
  {
    id: "oasis-infobyte",
    company: "Oasis Infobyte",
    role: "Student Intern — Software & Data Development",
    url: "https://oasisinfobyte.com",
    startDate: "2025-01-01",
    endDate: "2025-01-31",
    location: "Remote",
    badge: "OI",
    description:
      "Completed structured software and data engineering deliverables applying Python, Git collaboration workflows, and modular API design.",
    highlights: [
      "Built and verified Python project modules with clean Git commit hygiene and reproducible environment setups.",
      "Applied input validation, structured error handling, and documentation across assigned deliverables.",
    ],
  },
  {
    id: "kpriet",
    company: "KPR Institute of Engineering and Technology",
    role: "B.Tech — Artificial Intelligence & Data Science (CGPA: 8.78)",
    url: "https://www.kpriet.ac.in",
    startDate: "2023-10-01",
    endDate: null,
    location: "Coimbatore, India",
    badge: "AI",
    description:
      "Pursuing B.Tech in AI & Data Science (Expected May 2027) while shipping applied research and multi-service engineering projects across healthcare RAG, industrial automation, and Linux systems.",
    highlights: [
      "Led research and implementation of TRIAGE (HCAD-RAG), achieving 82.80 on Granite-3.3-8B and 0.0% polarity error across 140 clinical queries.",
      "Built full-stack industrial AI systems including iec-plc-copilot and MachinexAI with automated tests and Docker deployments.",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    slug: "triage",
    name: "TRIAGE (HCAD-RAG)",
    tagline:
      "Gated evidence selection, clinical polarity alignment & [E; R; M] context decoupling for medical RAG.",
    category: "RAG & NLP",
    featured: true,
    repoUrl: "https://github.com/Nirajd071/TRIAGE",
    coverImage: "/projects/triage.svg",
    accentColor: "#33E092",
    iconBg: "from-emerald-500/20 to-teal-500/10",
    shortIcon: "TR",
    stack: [
      "Python",
      "FastAPI",
      "SciSpacy",
      "SapBERT",
      "FAISS",
      "ChromaDB",
      "PrimeKG",
      "Ollama",
      "Pytest",
    ],
    metrics: [
      { label: "Granite-3.3-8B Score", value: "82.80 / 100" },
      { label: "Polarity Error (n=140)", value: "0.0%" },
      { label: "Test Recall@5 (n=30)", value: "1.000" },
      { label: "Test Suites", value: "43 Passing" },
    ],
    overview:
      "Standard biomedical bi-encoders such as S-PubMedBERT embed opposite clinical assertions ('indicated for' vs. 'contraindicated in') dangerously close together, while naive KG expansion floods LLM context windows with high-degree hub triples. TRIAGE decouples queries and evidence into Entity–Relation–Modifier ([E; R; M]) channels with soft modified Gram–Schmidt orthogonalization and gates context inside a strict 350-word / 5-item budget.",
    architecture: [
      "Query Understanding: SciSpacy biomedical NER (BC5CDR + JNLPBA) paired with SapBERT + FAISS cosine linking (cos >= 0.65) onto PrimeKG nodes and canonical relation/negation mapping.",
      "Unified 3-Channel Candidate Pool (<= 80 items): S-PubMedBERT dense search over StatPearls/Europe PMC/MedRAG, global BM25 lexical search, and bidirectional relation-typed PrimeKG hyperedges ordered by inverse-log-degree.",
      "Adaptive Evidence Gating: Decouples relation and modifier embeddings (blend 0.70), enforces clinical polarity/exclusion rules, and passes candidates through a Heaviside + calibrated JEV Decision Gate.",
      "Local 4-Bit Inference Workbench: Runs end-to-end on local Ollama q4_K_M models (Llama-3.1, Gemma-2, Mistral-7B, Granite-3.3) with zero cloud API key dependency and a FastAPI workbench.",
    ],
    verification: [
      "Achieved 82.80 overall on Granite-3.3-8B (+15.87 over Closed-Book, +7.57 over Dense, 73.33% decisive win rate vs Dense) under identical generator & 350-word budgets.",
      "Eliminated clinical polarity reversals: 0.0% polarity error and 0.99 MRR across 140 clinical queries (compared to 19%–25% error in Dense, BM25, and MedCPT baselines).",
      "Held 1.000 test Recall@5 (0.9833 dev) across all evaluated generator families with 1.05 s mean retrieval latency and 43 pytest suites.",
    ],
  },
  {
    slug: "iec-plc-copilot",
    name: "IEC PLC Copilot",
    tagline:
      "7-agent AI platform for automated IEC-61131-3 PLC code generation, 5-layer SIL validation & virtual simulation.",
    category: "Agents & Industrial AI",
    featured: true,
    repoUrl: "https://github.com/Nirajd071/iec-plc-copilot",
    coverImage: "/projects/iec-plc.svg",
    accentColor: "#38BDF8",
    iconBg: "from-sky-500/20 to-indigo-500/10",
    shortIcon: "PL",
    stack: [
      "Python",
      "FastAPI",
      "ChromaDB",
      "PostgreSQL",
      "Redis",
      "React 18",
      "TypeScript",
      "Monaco Editor",
      "Docker",
    ],
    metrics: [
      { label: "Specialized Agents", value: "7 Agents" },
      { label: "Validation Pipeline", value: "5 Layers (SIL 1–4)" },
      { label: "Compose Stack", value: "8 Services" },
      { label: "SQLAlchemy Models", value: "13 Models" },
    ],
    overview:
      "An industrial automation engineering platform that converts natural-language control specifications into verified IEC-61131-3 Structured Text (PROGRAM, FUNCTION_BLOCK, FUNCTION) through a deterministic multi-agent orchestration loop and self-healing recovery pipeline.",
    architecture: [
      "7-Agent Workflow: Coordinates Retrieval, Planner, Generator, Validator, Debugger, Simulator, and Monitor agents via WorkflowOrchestrator and SelfHealingOrchestrator.",
      "ChromaDB Knowledge Layer: Indexes IEC-61131-3 syntax rules and Safety Integrity Level (SIL) constraints using all-MiniLM-L6-v2 embeddings.",
      "5-Layer Verification & Simulation: Runs Syntax, Semantics, SIL 1–4 Safety, Performance, and IEC Compliance checks alongside virtual I/O fault-injection simulation.",
      "Full-Stack Observability: Pairs a React 18 + Material UI + Monaco Editor frontend with FastAPI, PostgreSQL/Redis, Prometheus, Grafana, and Mosquitto MQTT across 8 Docker services.",
    ],
    verification: [
      "Automated GitHub Actions CI pipeline validating backend schemas, agent checks, and Docker Compose service topology.",
      "Self-healing debugger automatically loops failed validation constraints back to regeneration with structured error traces.",
    ],
  },
  {
    slug: "machinex-ai",
    name: "MachinexAI",
    tagline:
      "Predictive maintenance technician cockpit for CNC & 3D printers with live WebSocket telemetry and IsolationForest/RF scoring.",
    category: "Agents & Industrial AI",
    featured: true,
    repoUrl: "https://github.com/Nirajd071/MachinexAI",
    coverImage: "/projects/machinex.svg",
    accentColor: "#F59E0B",
    iconBg: "from-amber-500/20 to-orange-500/10",
    shortIcon: "MX",
    stack: [
      "Python",
      "FastAPI",
      "WebSockets",
      "scikit-learn",
      "React 19",
      "TypeScript",
      "Vite",
      "SQLite WAL",
      "ReportLab",
    ],
    metrics: [
      { label: "Telemetry Transport", value: "Live WebSockets" },
      { label: "Anomaly Models", value: "IsolationForest + RF" },
      { label: "Standard Checked", value: "ISO 10816-3" },
      { label: "Automated Tests", value: "15 Suites" },
    ],
    overview:
      "A real-time predictive maintenance cockpit designed for CNC machines and 3D printers, combining high-frequency telemetry simulation with ML anomaly scoring, Remaining Useful Life (RUL) estimates, explainable root-cause indicators, and automated PDF work-order generation.",
    architecture: [
      "Coupled Physics & Host Telemetry: Streams live spindle, thermal, vibration, and Linux hwmon sensor telemetry over WebSockets from FleetSimulator and HostHardwareSimulator.",
      "ML Predictive Engine: Scores incoming frames with Layer-0 trained IsolationForest and Random Forest classifiers alongside ISO 10816-3 vibration severity thresholds and XAI/RUL diagnostics.",
      "Persistence & Work Orders: Logs machine state, telemetry history, and maintenance tickets in SQLite (WAL mode) and generates ReportLab ISO 10816-3 PDF work orders with spare-part SKUs & SOPs.",
      "Technician Cockpit UI: Built with React 19, Vite, TypeScript, and Three.js visualization plus guarded Nodemailer alerting.",
    ],
    verification: [
      "Verified with 12 Python unittest suites covering AI scoring, coupled physics, API routes, CORS, and PDF generation plus 3 Node contract tests.",
      "Single-command startup (./start_all.sh) orchestrating FastAPI (:8000) and Vite (:5173) with health checks.",
    ],
  },
  {
    slug: "talentos-ai",
    name: "TalentOS-AI",
    tagline:
      "AI-powered talent acquisition SaaS automating PDF resume parsing, multi-agent candidate scoring & 3-strike proctored exams.",
    category: "Full-Stack & Audio ML",
    featured: true,
    repoUrl: "https://github.com/Nirajd071/TalentOS-AI",
    coverImage: "/projects/talentos.svg",
    accentColor: "#A78BFA",
    iconBg: "from-violet-500/20 to-purple-500/10",
    shortIcon: "TO",
    stack: [
      "React 19",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "NVIDIA NIM",
      "Tailwind CSS",
      "Docker",
    ],
    metrics: [
      { label: "AI Agent Roles", value: "13 Workflows" },
      { label: "UI Route Pages", value: "35 Pages" },
      { label: "Data Models", value: "34 Schemas" },
      { label: "Security", value: "PII Strip + 3-Strike" },
    ],
    overview:
      "An end-to-end hiring intelligence and assessment SaaS that routes specialized AI tasks—resume extraction, candidate ranking, skill gap analysis, RAG Q&A, and interview kit generation—across dedicated LLM endpoints while enforcing PII redaction and proctored assessment integrity.",
    architecture: [
      "13 Specialized NVIDIA NIM Agents: Routes extraction, RAG, ranking, constraint checking, email drafting, and kit generation across Mistral Large, Llama 3.1 405B, DeepSeek v3.1, and Qwen3 models.",
      "Privacy-First Preprocessing: Applies stripPIIForAI middleware before external model inference and logs latency/token telemetry per interaction.",
      "Assessment & Proctoring Engine: Enforces 3-strike anti-cheat proctoring hooks (useProctoring), timer state, and automated candidate ranking.",
      "Full-Stack TypeScript SaaS: Built with React 19, shadcn/ui, Tailwind v4, Express REST routes, MongoDB/Mongoose, and JWT + Google OAuth.",
    ],
    verification: [
      "Audited and hardened environment secret loading (NVIDIA_NIM_API_KEY via process.env) and clean multi-stage Docker packaging.",
    ],
  },
  {
    slug: "campusai-hub",
    name: "CampusAI-Hub",
    tagline:
      "7-container multilingual campus AI platform supporting 12 languages via NLLB-200 translation, FastAPI NLP & Telegram bot.",
    category: "RAG & NLP",
    featured: false,
    repoUrl: "https://github.com/Nirajd071/CampusAI-Hub",
    coverImage: "/projects/campusai.svg",
    accentColor: "#2DD4BF",
    iconBg: "from-teal-500/20 to-emerald-500/10",
    shortIcon: "CA",
    stack: [
      "Python",
      "FastAPI",
      "NLLB-200",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Telegram Bot",
    ],
    metrics: [
      { label: "Languages Supported", value: "12 Languages" },
      { label: "Microservices", value: "7 Containers" },
      { label: "Context Window", value: "30m Redis TTL" },
      { label: "Channels", value: "Web + Telegram" },
    ],
    overview:
      "A dockerized multilingual student support system delivering fee, scholarship, timetable, library, and admission answers across a web chat UI and Telegram bot in English and 11 regional Indian & Nepali languages.",
    architecture: [
      "4-Stage Language Cascade: Combines Unicode script ranges (Devanagari, Bengali, Tamil, etc.), common-word disambiguation, langdetect probabilities, and optional FastText detection.",
      "Decoupled NLLB-200 Microservice: Offloads facebook/nllb-200-distilled-600M translation to a dedicated FastAPI container (:8002) while NLP routing runs on :8001.",
      "Stateful Multi-Turn Context: Stores 30-minute session history in Redis with automatic 10-turn intent/topic summarization and graceful in-memory fallback.",
      "Resilient Response Routing: Falls back cleanly from NVIDIA/Gemini LLM synthesis to deterministic multilingual templates if external keys are offline.",
    ],
    verification: [
      "End-to-end health and multilingual chat verification via ./run-campus-ai.sh and aiohttp test runners.",
    ],
  },
  {
    slug: "swargan-studio",
    name: "SwarGANStudio",
    tagline:
      "Interactive 6-page singing-voice style transfer studio combining Demucs vocal separation, AutoVC conversion & PyTorch.",
    category: "Full-Stack & Audio ML",
    featured: false,
    repoUrl: "https://github.com/Nirajd071/SwarGANStudio",
    coverImage: "/projects/swargan.png",
    accentColor: "#FB7185",
    iconBg: "from-rose-500/20 to-pink-500/10",
    shortIcon: "SG",
    stack: [
      "Python",
      "PyTorch",
      "Streamlit",
      "Demucs",
      "librosa",
      "pyworld",
      "AutoVC",
    ],
    metrics: [
      { label: "Studio Pages", value: "6 Workflows" },
      { label: "Sample Rate", value: "22.05 kHz" },
      { label: "Mel Spectral Bins", value: "80 Bins" },
      { label: "Stem Engine", value: "Demucs + yt-dlp" },
    ],
    overview:
      "An end-to-end interactive audio ML workstation for separating singing vocals from tracks, extracting acoustic mel-spectrogram and F0 pitch contours, training a bottleneck AutoVC timbre-conversion model, and synthesizing converted vocals.",
    architecture: [
      "Stem Isolation Pipeline: Extracts clean vocal stems from uploaded tracks or media URLs using Demucs and ffmpeg.",
      "Acoustic Feature Extractor: Computes 80-bin dB mel-spectrograms via librosa alongside DIO/StoneMask/CheapTrick/D4C F0 contours via PyWorld.",
      "AutoVC Bottleneck Model: Disentangles linguistic/melodic content (ContentEncoder BiLSTM) from L2-normalized singer timbre embeddings (SpeakerEncoder) trained under AutoVCLoss with code-consistency regularization.",
      "6-Page Interactive Studio: Covers Voice Separation, Audio Processing, Model Training, Voice Conversion, Visualization, and System Diagnostics.",
    ],
    verification: [
      "Includes unit tests, synthetic 440Hz/330Hz audio verification script, and locked uv/pyproject.toml dependencies.",
    ],
  },
  {
    slug: "gnome-concurrent-hotspot",
    name: "GNOME Concurrent Hotspot",
    tagline:
      "One-tap GNOME Quick Settings tile running a virtual AP (ap0) concurrently with Wi-Fi client mode on a single radio.",
    category: "Linux Systems",
    featured: false,
    repoUrl: "https://github.com/Nirajd071/gnome-concurrent-hotspot",
    coverImage: "/projects/hotspot.svg",
    accentColor: "#60A5FA",
    iconBg: "from-blue-500/20 to-cyan-500/10",
    shortIcon: "GN",
    stack: [
      "GNOME Shell (GJS)",
      "Bash",
      "Linux mac80211",
      "NetworkManager",
      "PolicyKit",
      "Debian (.deb)",
    ],
    metrics: [
      { label: "GNOME Support", value: "Shell 45 – 50+" },
      { label: "Radio Mode", value: "STA + AP (Single PHY)" },
      { label: "Safety Watchdog", value: "30s + flock" },
      { label: "Packaging", value: ".deb + install.sh" },
    ],
    overview:
      "Linux desktops normally tear down an active Wi-Fi client connection when enabling a hotspot because NetworkManager reuses the station interface. This extension keeps your upstream Wi-Fi connected in Managed mode while running a frequency-matched virtual ap0 hotspot on the exact same physical adapter.",
    architecture: [
      "GNOME Shell Quick Settings Extension: Adds an independent Hotspot toggle and active top-bar indicator (Wayland & X11) while hiding ap0 from GNOME 50's native Wi-Fi menu so menus stay intact.",
      "Virtual Interface Lifecycle: Creates ap0 via iw dev <sta> interface add ap0 type __ap, mirrors the active 2.4 GHz (bg) or 5 GHz (a) channel, and shares IPv4 via NetworkManager.",
      "Privileged PolicyKit Helper: Executes root networking commands cleanly via polkit/org.gnome.hotspot-helper.policy without password prompts for active desktop sessions.",
      "Hardened Daemon Controls: Uses flock concurrency locking, a 30-second health watchdog, and live connected-client counts packaged as a clean .deb installer.",
    ],
    verification: [
      "Verified across GNOME Shell 45–50+ on Ubuntu/Linux single-radio Intel/MediaTek Wi-Fi hardware with clean teardown and rollback.",
    ],
  },
];

export const blogPosts: BlogPostItem[] = [
  {
    slug: "hcad-rag-clinical-polarity-decoupling",
    title: "Solving Clinical Polarity Flip in Medical RAG via [E; R; M] Decoupling",
    description:
      "Why dense biomedical embeddings fail on negation and contraindications, and how Entity–Relation–Modifier channel orthogonalization drops polarity error to 0.0%.",
    date: "2026-12-08",
    readTime: "5 min read",
    tags: ["RAG", "Clinical NLP", "FAISS", "PrimeKG"],
    coverImage: "/projects/triage.svg",
    sections: [
      {
        heading: "The Silent Failure Mode of Biomedical Bi-Encoders",
        paragraphs: [
          "While building TRIAGE (HCAD-RAG), benchmarking standard medical retrievers surfaced a dangerous clinical failure: bi-encoders such as S-PubMedBERT and MedCPT embed opposite clinical assertions—like 'indicated for acute asthma' vs. 'contraindicated in acute asthma'—almost on top of one another in dense cosine space.",
          "Because entity overlap dominates the embedding vector, baseline Dense, BM25, and MedCPT pipelines exhibited 19% to 25% clinical polarity errors across 140 targeted queries, handing the LLM contradictory evidence that directly induces life-critical hallucinations.",
        ],
      },
      {
        heading: "Decoupling Entity, Relation, and Modifier Channels",
        paragraphs: [
          "Instead of collapsing an entire sentence into one flat vector, HCAD-RAG represents every query and candidate through separate Entity (E), Relation (R), and Modifier (M) channels.",
        ],
        bullets: [
          "Biomedical NER via SciSpacy (BC5CDR + JNLPBA) links mentions through SapBERT + FAISS onto canonical PrimeKG nodes (cos >= 0.65).",
          "Relation and negation/modifier cues are extracted separately and partially decorrelated from the entity subspace using soft modified Gram–Schmidt orthogonalization (blend factor 0.70).",
          "Multi-channel candidates (dense passages, global BM25, inverse-log-degree PrimeKG hyperedges, and n-ary facts) are filtered through an adaptive Heaviside + calibrated JEV Decision Gate within a strict 350-word / 5-item evidence budget.",
        ],
      },
      {
        heading: "Measured Impact Across 4-Bit Local Models",
        paragraphs: [
          "By isolating retrieval as the sole independent variable (identical generator, temperature 0.0, and fixed 350-word budget), HCAD-RAG eliminated polarity reversals across the 140-query suite (0.0% polarity error, 0.99 MRR) while maintaining 1.000 Recall@5 on the held-out test set and an 82.80 overall score on Granite-3.3-8B.",
        ],
      },
    ],
  },
  {
    slug: "five-layer-safety-validation-for-plc-agents",
    title: "Why LLM Code Agents Need 5-Layer Deterministic Verification Before Deployment",
    description:
      "Designing iec-plc-copilot: pairing ChromaDB RAG and 7 specialized agents with SIL 1–4 safety validation and self-healing recovery.",
    date: "2026-12-04",
    readTime: "4 min read",
    tags: ["Multi-Agent", "Industrial AI", "FastAPI", "Safety"],
    coverImage: "/projects/iec-plc.svg",
    sections: [
      {
        heading: "Beyond 'Generate and Hope' in Industrial Automation",
        paragraphs: [
          "In industrial control (IEC-61131-3 Structured Text), an unchecked syntax hallucination or missing interlock is not an aesthetic bug—it violates Safety Integrity Level (SIL) requirements.",
          "In iec-plc-copilot, generation is only one stage inside a 7-agent loop (Retrieval, Planner, Generator, Validator, Debugger, Simulator, and Monitor) backed by PostgreSQL state versioning and ChromaDB standards retrieval.",
        ],
      },
      {
        heading: "Separating Synthesis From Verification",
        bullets: [
          "Layer 1 & 2 (Syntax + Semantics): Verifies valid PROGRAM / FUNCTION_BLOCK declarations, typed variables, and cyclic scan behavior.",
          "Layer 3 (SIL 1–4 Safety): Enforces fail-safe defaults, emergency stop precedence, watchdog bounds, and interlock invariants.",
          "Layer 4 & 5 (Performance + Virtual Sim): Executes virtual I/O and fault-injection traces before surfacing code in the Monaco Editor UI.",
        ],
        paragraphs: [
          "Whenever any deterministic validator flags a violation, SelfHealingOrchestrator routes the structured diagnostic trace back to the Debugger agent instead of silently returning flawed code.",
        ],
      },
    ],
  },
  {
    slug: "concurrent-sta-ap-wifi-on-linux-single-radio",
    title: "Running Simultaneous Wi-Fi Client & Hotspot on a Single Linux Radio",
    description:
      "How gnome-concurrent-hotspot uses iw virtual ap0 interfaces, channel mirroring, PolicyKit, and GNOME Shell 50 filtering without dropping Wi-Fi.",
    date: "2026-11-28",
    readTime: "4 min read",
    tags: ["Linux", "GNOME Shell", "NetworkManager", "Systems"],
    coverImage: "/projects/hotspot.svg",
    sections: [
      {
        heading: "Why Desktop Hotspots Kill Your Wi-Fi Connection",
        paragraphs: [
          "On most Linux desktops, clicking 'Turn On Wi-Fi Hotspot' in GNOME Settings reconfigures your primary station interface (wlan0) into Access Point mode—immediately disconnecting you from upstream Wi-Fi.",
          "Yet modern mac80211 wireless drivers support concurrent STA + AP operation on the same physical radio as long as both interfaces share the same channel.",
        ],
      },
      {
        heading: "Architecture of a Clean Single-PHY Repeater",
        bullets: [
          "Virtual AP Interface: hotspot-helper inspects the active station frequency and spawns a virtual interface via `iw dev <sta> interface add ap0 type __ap` locked to the matching 2.4 GHz or 5 GHz channel.",
          "NetworkManager IPv4 Sharing + PolicyKit: Delegates NAT/DHCP cleanly to NetworkManager (`ipv4.method shared`) while PolicyKit authorizes active desktop sessions without root password popups.",
          "GNOME Shell 45–50+ Integration: Renders a native Quick Settings tile and hides the virtual `ap0` device from GNOME 50's native Wi-Fi submenu so normal networking stays untouched.",
        ],
        paragraphs: [
          "Paired with `flock` locking and a 30-second health watchdog, the extension works as a single-tap repeater packaged cleanly as a `.deb` installer.",
        ],
      },
    ],
  },
];
