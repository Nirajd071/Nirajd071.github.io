export interface ProtocolStage {
  stage: string;
  title: string;
  summary: string;
  deliverable: string;
}

export interface EngineeringRuleGroup {
  heading: string;
  items: { title: string; detail: string }[];
}

export interface FlagshipEvolutionRow {
  slug: string;
  name: string;
  domainEdge: string;
  shippedFoundation: string;
  plannedUpgrades: {
    track: string;
    focusArea: string;
    milestone: string;
  }[];
}

export const engineeringFocus = {
  nicheEdge: {
    badge: "Domain Specialization",
    title: "Industrial, Physical & Clinical AI Systems Edge",
    description:
      "Rather than stopping at generic text wrappers, my repositories span clinical knowledge-graph RAG (TRIAGE), IEC-61131-3 PLC verification (iec-plc-copilot), and high-frequency CNC/3D printer telemetry (MachinexAI)—focusing on simulation-grounded agents, polarity-safe retrieval, temporal anomaly detection, and deterministic safety interlocks.",
  },
};

export const masteryProtocol: ProtocolStage[] = [
  {
    stage: "01 · First Principles",
    title: "Math & Architecture Intuition",
    summary:
      "Study primary specifications, RFCS, and foundational papers (Attention, RAG, ReAct, LoRA, DPO, PagedAttention) to model system constraints before adding abstractions.",
    deliverable: "Typed design specs & trade-off derivations",
  },
  {
    stage: "02 · Raw Primitives",
    title: "From-Scratch Implementation",
    summary:
      "Build core mechanisms directly in raw Python, NumPy, PyTorch, SQL, or HTTP SDKs before introducing higher-level orchestration or wrapper frameworks.",
    deliverable: "Minimal-dependency reference implementations",
  },
  {
    stage: "03 · Hardening",
    title: "Validation & Failure Injection",
    summary:
      "Enforce Pydantic v2 schemas, bounded async concurrency, Docker isolation, automated pytest suites, and fault testing to uncover silent failure modes early.",
    deliverable: "Reproducible containers & documented failure taxonomy",
  },
  {
    stage: "04 · Proof-of-Work",
    title: "Measured Verification",
    summary:
      "Report baseline comparisons alongside exact evaluation splits, inference latency (TTFT, p50/p95), security boundaries, and reproducible documentation.",
    deliverable: "11-point production READMEs & empirical benchmarks",
  },
];

export const engineeringPrinciples: EngineeringRuleGroup[] = [
  {
    heading: "Engineering Standards",
    items: [
      {
        title: "Primitives Before Frameworks",
        detail:
          "Understand and implement the underlying HTTP loop, retrieval math, or training step directly before wrapping it in orchestration libraries.",
      },
      {
        title: "Completion = Verified Behavior",
        detail:
          "Treat a feature or repo as complete only when backed by automated tests, explicit boundary checks, and reproducible execution steps.",
      },
      {
        title: "Explicit Security & Latency Budgets",
        detail:
          "Separate read-only vs. consequential tools, protect data boundaries, and track latency, token throughput, and per-request spend limits.",
      },
    ],
  },
  {
    heading: "Avoided Anti-Patterns",
    items: [
      {
        title: "No Unanchored Headline Numbers",
        detail:
          "Every evaluation metric is reported alongside its exact definition, sample count, dataset split, and naive baseline comparison.",
      },
      {
        title: "Strict Shipped-vs-Planned Separation",
        detail:
          "Shipped GitHub repositories and active verification results are kept strictly separate from upcoming architectural upgrades.",
      },
      {
        title: "No Unexplained Wrapper Stacks",
        detail:
          "Avoid chaining frameworks without documenting retrieval mechanics, abstention behavior, OWASP LLM threat vectors, and rejected alternatives.",
      },
    ],
  },
];

export const readMeStandard11: string[] = [
  "Clear problem statement & target user persona",
  "System architecture diagram (Mermaid / SVG)",
  "Reproducible setup & typed env configuration",
  "Automated test suites & runnable API/curl examples",
  "Evaluation dataset, exact metric definitions & naive baseline",
  "Inference cost & latency table (TTFT, tok/s, p50/p95, $/1k)",
  "Deployment, observability & timed rollback steps",
  "Hard spend, timeout & per-IP rate-limit controls",
  "Threat model mapped to OWASP LLM Top 10 (2026)",
  "Known limitations, failure modes & rejected alternatives",
  "Concise architecture walkthrough & live demo capture",
];

export const flagshipMatrix: FlagshipEvolutionRow[] = [
  {
    slug: "triage",
    name: "TRIAGE (HCAD-RAG)",
    domainEdge: "Clinical & Biomedical RAG",
    shippedFoundation:
      "SciSpacy + SapBERT entity linking, [E; R; M] orthogonalization, PrimeKG hyperedges, Heaviside + JEV gate, local 4-bit Ollama (0.0% polarity error, 82.80 Granite score, 43 pytest suites).",
    plannedUpgrades: [
      {
        track: "Retrieval Ablation",
        focusArea: "Hybrid BM25+RRF & CRAG",
        milestone:
          "Benchmark Hybrid BM25+RRF and Corrective RAG fallback graders under identical evidence budgets.",
      },
      {
        track: "Evaluation CI",
        focusArea: "DeepEval & RAGAS Gates",
        milestone:
          "Attach automated CI/CD regression gates and synthetic failure feedback loops over curated clinical sets.",
      },
      {
        track: "AI Security",
        focusArea: "Doc ACLs & OWASP Red-Team",
        milestone:
          "Add document-level access controls and an automated OWASP LLM Top 10 adversarial regression suite.",
      },
      {
        track: "Document Vision",
        focusArea: "Visual Clinical PDF RAG",
        milestone:
          "Extend text+graph retrieval with page-image visual parsing (ColPali style) for scanned clinical tables and charts.",
      },
    ],
  },
  {
    slug: "iec-plc-copilot",
    name: "IEC PLC Copilot",
    domainEdge: "Physical / Industrial AI",
    shippedFoundation:
      "7-agent Structured Text synthesis & self-healing debugger, 5-layer SIL 1–4 validator, ChromaDB standards RAG, FastAPI, PostgreSQL (13 models), Redis, Monaco UI & 8-service Compose stack.",
    plannedUpgrades: [
      {
        track: "Agent Protocols",
        focusArea: "MCP + A2A + Temporal + E2B",
        milestone:
          "Expose tools via a typed MCP server with A2A discovery, durable crash-safe workflows, E2B sandboxing & HITL approval gates.",
      },
      {
        track: "Context Engineering",
        focusArea: "Long-Horizon Harness",
        milestone:
          "Add rolling tool-output compaction and durable task-state offloading to cut multi-step token usage by >60%.",
      },
      {
        track: "Agent Evals",
        focusArea: "Trajectory & Fault Injection",
        milestone:
          "Evaluate tool selection accuracy, step efficiency, and recovery under simulated API/validator fault injection.",
      },
      {
        track: "LLMOps & Observability",
        focusArea: "Langfuse & Prometheus/Grafana",
        milestone:
          "Integrate versioned prompt labels, request trace inspection, alerting dashboards, and timed rollback drills.",
      },
    ],
  },
  {
    slug: "machinex-ai",
    name: "MachinexAI",
    domainEdge: "Physical / Predictive Telemetry",
    shippedFoundation:
      "Coupled CNC/3D printer physics & Linux hwmon WebSocket streams, IsolationForest + Random Forest XAI/RUL scoring, ISO 10816-3 PDF work orders, React 19 UI & 15 test suites.",
    plannedUpgrades: [
      {
        track: "Cloud Infrastructure",
        focusArea: "JWT RBAC, K8s/Helm & Terraform",
        milestone:
          "Add JWT RBAC, Redis cache-aside with idempotent worker queues, Kubernetes Helm charts & modular Terraform IaC.",
      },
      {
        track: "Classical MLOps",
        focusArea: "Feast Feature Store & Drift Alerts",
        milestone:
          "Wire offline/online feature parity (Feast), Evidently PSI drift detection, and continuous training pipelines.",
      },
      {
        track: "Edge Hybrid AI",
        focusArea: "Local Edge SLM Telemetry Triage",
        milestone:
          "Run quantized local SLMs (llama.cpp / ONNX) for offline anomaly summaries with selective cloud escalation.",
      },
    ],
  },
  {
    slug: "talentos-ai",
    name: "TalentOS-AI",
    domainEdge: "Enterprise SaaS & Schema Reliability",
    shippedFoundation:
      "React 19 + Express + MongoDB SaaS with 35 UI routes, 34 Mongoose schemas, 13 NVIDIA NIM workflows, stripPIIForAI redaction middleware & 3-strike proctored exam hooks.",
    plannedUpgrades: [
      {
        track: "Schema & Prompts",
        focusArea: "Repair Loops & 50-Case Benchmark",
        milestone:
          "Add automated Pydantic JSON repair state machines for resume parsing plus a 50-case quantitative prompt suite.",
      },
      {
        track: "Quality & Fairness",
        focusArea: "Bias & Rubric Evaluation",
        milestone:
          "Enforce automated evaluation checks for candidate scoring consistency, extraction accuracy, and rubric calibration.",
      },
      {
        track: "Model Routing",
        focusArea: "LiteLLM Gateway & Spend Caps",
        milestone:
          "Centralize external NIM/API calls behind a unified model gateway with per-tenant spend caps and provider fallback.",
      },
    ],
  },
  {
    slug: "campusai-hub",
    name: "CampusAI-Hub",
    domainEdge: "Multilingual RAG & Voice",
    shippedFoundation:
      "12-language 4-stage detection cascade, decoupled NLLB-200 microservice, Redis 30m memory, Telegram bot & 7 Docker containers.",
    plannedUpgrades: [
      {
        track: "Speech & Realtime Voice",
        focusArea: "Whisper + Kokoro (<800ms Barge-In)",
        milestone:
          "Extend multilingual text workflows with Whisper streaming STT, Kokoro TTS, VAD endpointing & sub-800ms barge-in voice turns.",
      },
      {
        track: "Gateway Fallback",
        focusArea: "Multi-Provider Cost Controls",
        milestone:
          "Add gateway-level caching, automatic model failover, and hard per-session rate caps.",
      },
    ],
  },
  {
    slug: "swargan-studio",
    name: "SwarGANStudio",
    domainEdge: "Audio ML & Open-Weight Serving",
    shippedFoundation:
      "Demucs stem isolation, librosa/PyWorld F0 feature extraction & AutoVC PyTorch timbre conversion across a 6-page studio.",
    plannedUpgrades: [
      {
        track: "Inference Economics",
        focusArea: "vLLM / SGLang Serving Benchmark",
        milestone:
          "Publish a 3-rung serving comparison (API Baseline vs. vLLM FP16 vs. Quantized + Prefix Cached) across TTFT, tok/s, p50/p95, $/1k & eval score.",
      },
      {
        track: "Parameter-Efficient Tuning",
        focusArea: "LoRA / DPO Adapter Evaluation",
        milestone:
          "Build and evaluate reproducible LoRA/DPO fine-tuning against strong prompted baselines without off-task regression.",
      },
    ],
  },
];

export function getLivingLabEvolution(slug: string): FlagshipEvolutionRow | undefined {
  return flagshipMatrix.find((item) => item.slug === slug);
}
