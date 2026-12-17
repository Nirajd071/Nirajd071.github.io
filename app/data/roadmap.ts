export interface ProtocolStage {
  stage: string;
  title: string;
  allocation: string;
  summary: string;
  deliverable: string;
}

export interface EngineeringRuleGroup {
  heading: string;
  items: { title: string; detail: string }[];
}

export interface MacroPhaseItem {
  id: string;
  phaseLabel: string;
  title: string;
  timeline: string;
  weeks: string;
  sessions: {
    ai: number;
    backend: number;
    total: number;
  };
  status: "active" | "planned";
  levels: string[];
  flagshipFocus: string;
  coreModules: {
    code: string;
    name: string;
    focus: string;
  }[];
  checkpointGate: string;
}

export interface HorizonStage {
  id: string;
  period: string;
  roleTitle: string;
  trackType: string;
  focus: string;
  pillars: string[];
  deferredNote?: string;
}

export interface MoatRow {
  commoditizing: string;
  compounding: string;
  curriculumAnchor: string;
}

export interface FlagshipEvolutionRow {
  slug: string;
  name: string;
  domainEdge: string;
  shippedFoundation: string;
  plannedUpgrades: {
    phase: string;
    level: string;
    milestone: string;
  }[];
}

export interface PaperCanonGroup {
  phase: string;
  papers: string[];
  implementedMechanisms: string;
}

export const blueprintOverview = {
  title: "AI Systems & Full-Stack Engineering: 5-Year Blueprint",
  subtitle:
    "A first-principles execution architecture evolving 7 shipped repositories from foundational systems through evaluations, red-teamed security, GPU inference economics, and Staff AI architecture (2026–2031).",
  horizon: "2026 – 2031",
  stats: [
    { label: "Deep-Mastery Sessions", value: "382", note: "332 AI + 50 Backend" },
    { label: "Milestone Capstones", value: "18 + 7", note: "Level & Portfolio Builds" },
    { label: "Shipped Living Labs", value: "7 Repos", note: "Active on GitHub Today" },
    { label: "Architecture Horizon", value: "5 Years", note: "2026 Residency → Staff AI" },
  ],
  nicheEdge: {
    badge: "2027–2031 Niche Advantage",
    title: "Industrial, Physical & Clinical AI Systems Edge",
    description:
      "Rather than stopping at generic text wrappers, existing repositories in clinical knowledge-graph RAG (TRIAGE), IEC-61131-3 PLC verification (iec-plc-copilot), and high-frequency CNC/3D printer telemetry (MachinexAI) form a practical bridge into Physical & Clinical AI: simulation-grounded agents, temporal sensor anomaly detection, polarity-safe retrieval, and deterministic safety interlocks.",
  },
};

export const masteryProtocol: ProtocolStage[] = [
  {
    stage: "Stage A",
    title: "First-Principles & Paper Intuition",
    allocation: "~25% per block",
    summary:
      "Read primary RFCs, specs, and seminal arXiv papers (Attention, RAG, ReAct, LoRA, DPO, PagedAttention) and derive the mathematical constraints before touching libraries.",
    deliverable: "Typed architecture notes & math trade-off derivations",
  },
  {
    stage: "Stage B",
    title: "From-Scratch Implementation",
    allocation: "~35% per block",
    summary:
      "Build core primitives directly in raw Python, NumPy, PyTorch, SQL, or HTTP SDKs (BPE, causal attention, cosine search, ReAct loops) before introducing orchestration wrappers.",
    deliverable: "Minimal dependency reference implementation",
  },
  {
    stage: "Stage C",
    title: "Production Hardening & Failure Injection",
    allocation: "~25% per block",
    summary:
      "Enforce Pydantic v2 schemas, bounded async concurrency, Docker packaging, pytest suites, and deliberate fault injection to expose silent failure modes.",
    deliverable: "Tested containers, CI quality gates & documented failure taxonomy",
  },
  {
    stage: "Stage D",
    title: "Verification & Public Proof-of-Work",
    allocation: "~15% per block",
    summary:
      "Publish clean Git history, baseline-compared evaluations, inference cost/latency tables, and concise technical breakdowns without hiding caveats.",
    deliverable: "Reproducible repo docs, benchmarks & technical articles",
  },
];

export const engineeringPrinciples: EngineeringRuleGroup[] = [
  {
    heading: "Non-Negotiable Engineering Standards",
    items: [
      {
        title: "Primitives Before Frameworks",
        detail:
          "Never adopt LangChain, LangGraph, Qdrant, or scikit-learn for a mechanism until the raw Python/HTTP loop, NumPy cosine search, or analytical backprop is built first.",
      },
      {
        title: "Completion = Live Verification",
        detail:
          "A module counts as shipped only once deployed or verified with reproducible automated tests, clear failure modes, and zero hand-waved dependencies.",
      },
      {
        title: "Explicit Security & Cost Boundaries",
        detail:
          "Document per-step latency (TTFT, tokens/sec, p50/p95), $/1k requests, read-only vs. consequential tool scopes, and least-privilege access controls.",
      },
    ],
  },
  {
    heading: "Banned Portfolio Anti-Patterns",
    items: [
      {
        title: "No Unanchored Headline Metrics",
        detail:
          "Never quote accuracy figures without exact metric formulas, dataset splits, sample counts, and naive baseline comparisons.",
      },
      {
        title: "Precision in Terminology",
        detail:
          "Never describe parameter-efficient tuning (SFT, LoRA, QLoRA, DPO) as 'training an LLM from scratch', or present planned roadmap goals as shipped work.",
      },
      {
        title: "No Black-Box Wrapper Repos",
        detail:
          "Never publish 'Framework + Vector DB' integrations without retrieval mechanics, abstention rules, OWASP LLM Top 10 risk mapping, and rejected alternatives.",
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

export const moatMatrix: MoatRow[] = [
  {
    commoditizing: "Basic prompting, thin API wrappers & boilerplate syntax",
    compounding: "Evals Engineering & CI Quality Gates (deterministic + calibrated judges)",
    curriculumAnchor: "L7, L10.4 + Year 2 SLA Regression Ownership",
  },
  {
    commoditizing: "Vanilla vector-only RAG & single-turn stateless chatbots",
    compounding: "Durable Multi-Agent Execution & Protocols (MCP, A2A Agent Cards, Temporal/Restate)",
    curriculumAnchor: "L4, L5, L6 Harness + Year 2 Production Workflows",
  },
  {
    commoditizing: "Prompt-only 'ignore injection' defenses without trust boundaries",
    compounding: "Agentic Machine Identity & Red-Teaming (delegated OAuth/SPIFFE, PyRIT, Garak, ATLAS)",
    curriculumAnchor: "L8 (OWASP LLM Top 10) + Year 2 Zero-Trust Audits",
  },
  {
    commoditizing: "Unmeasured LoRA/SFT runs or unprofiled GPU/API token spend",
    compounding: "Inference Economics, Disaggregated Serving & RLVR/RAFT (vLLM, SGLang, Triton, Hybrid Edge NPU)",
    curriculumAnchor: "L10.5, M12.12, L13 + Years 2–3 Deep Systems",
  },
];

export const macroPhases: MacroPhaseItem[] = [
  {
    id: "phase-1",
    phaseLabel: "Phase I",
    title: "Software, Backend & Classical ML Bedrock",
    timeline: "Dec 2026 – Mar 2027",
    weeks: "Weeks 1–14",
    sessions: { ai: 41, backend: 28, total: 69 },
    status: "active",
    levels: ["Level 0 (22)", "Level 0.5 (19)", "Backend Track Pt 1 (28)"],
    flagshipFocus: "MachinexAI Backend Hardening & Classical ML Drift Baseline",
    coreModules: [
      {
        code: "L0 · M0.1–M0.7",
        name: "Typed Python, FastAPI, PostgreSQL & Dockerized Services",
        focus: "uv/pyproject.toml, Pydantic v2, asyncio concurrency, SQLAlchemy, multi-stage Docker & clean REST contracts.",
      },
      {
        code: "B1–B5 + DSA Pt 1",
        name: "SQL Optimization, Linux Diagnostics, JWT Auth, Redis & Queues",
        focus: "Window functions, EXPLAIN plans, OAuth2/JWT RBAC, cache-aside stampede guards, async idempotency & 64 DSA problems.",
      },
      {
        code: "L0.5 · M0.5.1–M0.5.5",
        name: "Math, 10M-Row SQL, NumPy Backprop & Classical ML + PSI Drift",
        focus: "Cosine/CART/MLP from scratch in NumPy, GBDT/PyTorch training, Airflow/dbt/DVC pipelines, and PSI drift monitoring.",
      },
    ],
    checkpointGate:
      "Live demo of a zero-LLM FastAPI/PostgreSQL REST service + deployed tabular ML endpoint with PSI drift checks and timed SQL proficiency.",
  },
  {
    id: "phase-2",
    phaseLabel: "Phase II",
    title: "LLM Internals, API Orchestration & Cloud Infrastructure",
    timeline: "Mar 2027 – Jun 2027",
    weeks: "Weeks 15–26",
    sessions: { ai: 48, backend: 22, total: 70 },
    status: "planned",
    levels: ["Level 1 (16)", "Level 2 Full (19)", "Level 3 (13)", "Backend Track Pt 2 (22)"],
    flagshipFocus: "TalentOS-AI Schema Repair + 50-Case Prompt Benchmark & MachinexAI K8s/IaC",
    coreModules: [
      {
        code: "L1 · M1.1–M1.12",
        name: "From-Scratch BPE Tokenizer, Causal Attention & Sparse MoE Router",
        focus: "minbpe implementation, PyTorch scaled dot-product attention, KV-cache prefill vs. decode math, needle-in-a-haystack tests & 3-model memo.",
      },
      {
        code: "B6–B10 + DSA Pt 2",
        name: "Distributed Systems, 6 System Designs, Kubernetes/Helm & Terraform IaC",
        focus: "100+ DSA problems complete, consistent hashing, K8s manifests/Helm charts, modular Terraform VPC/Postgres/Redis & OSS reading PR.",
      },
      {
        code: "L2–L3 · M2.1–M3.8",
        name: "SSE Streaming, Raw Tool Loops, Framework Lab & Prompt Regression",
        focus: "Raw SDK -> LangChain/LlamaIndex/LangGraph/DSPy comparison (M2.11), >80% prefix caching, and 50-example 4-version prompt benchmarks.",
      },
    ],
    checkpointGate:
      "Cloud-native Backend Capstone on Kubernetes/Terraform + Streaming Tool-Using Assistant + quantitative Level 3 Prompt Benchmark report.",
  },
  {
    id: "phase-3",
    phaseLabel: "Phase III",
    title: "Production RAG, Autonomous Agents, Voice & Context Engineering",
    timeline: "Jun 2027 – Sep 2027",
    weeks: "Weeks 27–40",
    sessions: { ai: 67, backend: 0, total: 67 },
    status: "planned",
    levels: ["Level 4 (27)", "Level 5 Full (24)", "M12.8 Voice (3)", "Level 6 Full (13)"],
    flagshipFocus: "TRIAGE Hybrid+CRAG Upgrade · PLC MCP/A2A/Temporal Agent · CampusAI Realtime Voice",
    coreModules: [
      {
        code: "L4 · M4.1–M4.14",
        name: "NumPy Semantic Search -> Qdrant/pgvector Hybrid BM25+RRF -> CRAG & GraphRAG",
        focus: "Layout-aware ingestion, Cross-Encoder reranking, HyDE, strict inline abstention, Self-RAG/CRAG/GraphRAG, and raw-vs-LangChain parity.",
      },
      {
        code: "L5 · M5.1–M5.11",
        name: "Raw ReAct Loops, Production MCP Servers, A2A, LangGraph, Temporal & Browser Agents",
        focus: "Typed stdio/SSE MCP servers, /.well-known/agent-card.json A2A, Durable Execution (Temporal/Restate), E2B sandboxes, 5-framework lab & browser trials.",
      },
      {
        code: "M12.8 & L6 · M6.1–M6.8",
        name: "Sub-800ms Realtime Voice Agents & Long-Horizon Context Harnesses",
        focus: "VAD/barge-in handling across cascaded & speech-to-speech loops, rolling compaction, dynamic tool filtering, and >60% token savings over 50+ steps.",
      },
    ],
    checkpointGate:
      "Live demos of Hybrid/CRAG retrieval on TRIAGE, LangGraph+MCP+Temporal PLC agent, sub-800ms voice loop, and 50+ step context harness.",
  },
  {
    id: "phase-4",
    phaseLabel: "Phase IV",
    title: "Eval Engineering, AI Security & Production System Design",
    timeline: "Sep 2027 – Nov 2027",
    weeks: "Weeks 41–50",
    sessions: { ai: 50, backend: 0, total: 50 },
    status: "planned",
    levels: ["Level 7 (18)", "Level 8 (16)", "Level 9 (16)"],
    flagshipFocus: "CI/CD DeepEval Gates + OWASP Top 10 Red-Teaming on TRIAGE & PLC",
    coreModules: [
      {
        code: "L7 · M7.1–M7.9",
        name: "4-Layer RAG Evals, 6-Dimension Agent Trajectory Evals & CI Regression Gates",
        focus: "Bias-calibrated judges, Golden Datasets via DeepEval/RAGAS, API fault-injection recovery checks, and blocking CI accuracy/cost gates.",
      },
      {
        code: "L8 · M8.1–M8.9",
        name: "OWASP LLM Top 10 (2026), RAG Doc ACLs, Delegated SPIFFE Identity & PyRIT/Garak",
        focus: "Prompt injection boundaries, cross-tenant RAG ACL enforcement, Presidio PII redaction, EU AI Act & India DPDP mapping, and ASR reduction.",
      },
      {
        code: "L9 · M9.1–M9.9",
        name: "Model Cascades, 4-Layer Caching & 4 Complete AI System Design RFCs",
        focus: "Exact/Prefix/Retrieval/Semantic cache tiers, circuit breakers, and full RFCs (Enterprise Copilot, Repo Coding Agent, Deep Research, Flagship).",
      },
    ],
    checkpointGate:
      "Automated CI regression eval gates + published OWASP Top 10 red-team ASR reduction report + 4 defended System Design RFCs.",
  },
  {
    id: "phase-5",
    phaseLabel: "Phase V",
    title: "Production LLMOps, Classical MLOps, GPU Inference & Enterprise Clouds",
    timeline: "Nov 2027 – Feb 2028",
    weeks: "Weeks 51–62",
    sessions: { ai: 61, backend: 0, total: 61 },
    status: "planned",
    levels: ["Level 10 (23)", "Level 10.5 (20)", "Level 11 Full (18)"],
    flagshipFocus: "AWS Blue/Green LLMOps · vLLM/SGLang 5-Number Benchmark · LiteLLM Gateway",
    coreModules: [
      {
        code: "L10 · M10.1–M10.10",
        name: "MLflow, Langfuse Prompt Registry, AWS IaC Blue/Green Deploy & Grafana Alerts",
        focus: "Decoupled versioned configs, DeepEval CI gates, Guardrails latency benchmarks, Prometheus/Langfuse tracing & timed rollback drills.",
      },
      {
        code: "L10.5 · M10.5.1–M10.5.8",
        name: "Feast Feature Store, Evidently Drift, vLLM/SGLang Serving & Quantization",
        focus: "Point-in-time feature parity, CUPED A/B experiments, GPU VRAM math, PagedAttention/speculative decoding & FP8/INT4 post-quant eval verification.",
      },
      {
        code: "L11 · M11.1–M11.9",
        name: "Bedrock / Vertex / Azure PrivateLink, IAM Zero-Key Auth & Multi-Cloud Gateways",
        focus: "India data residency & zero-retention contracts, LiteLLM semantic cache + failover, and empirical build-vs-buy Platform Decision Records.",
      },
    ],
    checkpointGate:
      "AWS-deployed LLMOps pipeline with rollback demo, reproducible 3-rung vLLM/SGLang 5-number benchmark, Feast/Evidently loop & LiteLLM gateway.",
  },
  {
    id: "phase-6",
    phaseLabel: "Phase VI",
    title: "Multimodal Frontier, PEFT/DPO/RAFT Fine-Tuning & Flagship Defense",
    timeline: "Feb 2028 – Apr 2028",
    weeks: "Weeks 63–72",
    sessions: { ai: 65, backend: 0, total: 65 },
    status: "planned",
    levels: ["Level 12 Rest (17)", "Level 13 Full (16)", "Level 14 (16)", "Level 15 (16)"],
    flagshipFocus: "Visual Medical Document RAG · Code-Mixed Hindi/English Audio · LoRA on Multi-LoRA vLLM",
    coreModules: [
      {
        code: "L12 · M12.1–M12.12",
        name: "Visual Document RAG (ColPali), Whisper/Kokoro Speech, CLIP & Edge SLM Routing",
        focus: "Scanned/table PDF grounding, Whisper diarization + Kokoro TTS, 30-min deep research agent, and local llama.cpp/ONNX edge-cloud escalation.",
      },
      {
        code: "L13 · M13.1–M13.9",
        name: "From-Scratch PyTorch LoRA, QLoRA (Unsloth), DPO, RAFT, RFT & Multi-LoRA vLLM",
        focus: "Baseline-failure gate first, assistant-only masking, DPO preference pairs, deterministic RFT graders, distillation & multi-LoRA serving.",
      },
      {
        code: "L14–L15 · P14.1–M15.9",
        name: "5 Flagship Releases (11-Point Standard) & Adversarial Systems Defense",
        focus: "Complete 11-point production READMEs, architecture walkthrough videos, 100× scale bottlenecks, and 4-round systems debugging readiness.",
      },
    ],
    checkpointGate:
      "Cross-modal production build + served LoRA/DPO adapter beating strong prompted baselines + 5 hardened flagship repositories.",
  },
];

export const fiveYearHorizon: HorizonStage[] = [
  {
    id: "year-2",
    period: "Year 1.5 – Year 2 (May 2028 – Early 2029)",
    roleTitle: "Production AI Engineer",
    trackType: "Live Traffic, Unit Economics & Optional Enterprise Java Side Track",
    focus: "Owning external-traffic AI services under strict latency, reliability, and cost SLAs.",
    pillars: [
      "Manage weekly eval regressions, provider outages, canary/shadow rollouts, and durable multi-hour workflows using Temporal or Restate.",
      "Instrument cost-per-resolved-task telemetry and reduce inference unit spend via prefix caching, model cascades, hybrid edge–cloud SLM routing, and distillation.",
      "Enforce zero-trust agent execution in production with delegated OAuth / SPIFFE machine identity, cryptographic audit logs, and scheduled PyRIT/Garak scans.",
    ],
    deferredNote:
      "Intentional Deferred Side Track (6–8 weeks post-core): Java 21 (virtual threads, records) + Spring Boot 3, Spring Data JPA, Spring Security (OAuth2/JWT), Kafka, Resilience4j, Testcontainers & Spring AI for Java-heavy GCC backend interoperability.",
  },
  {
    id: "year-3",
    period: "Year 2 – Year 3 (2029 – 2030)",
    roleTitle: "Senior AI / ML Systems Engineer",
    trackType: "Distributed Training, Custom Kernels & RLVR Post-Training",
    focus: "Scaling multi-GPU training/inference infrastructure and verifiable self-improving data flywheels.",
    pillars: [
      "Distributed PyTorch engineering across multi-GPU nodes: DDP, FSDP, DeepSpeed ZeRO-1/2/3, activation checkpointing, and gradient accumulation.",
      "Multi-node inference architecture: Tensor/Pipeline parallelism (H100/A100/L40S), disaggregated prefill vs. decode serving, Ray Serve/K8s GPU Operator, and KV-cache offloading.",
      "Custom GPU kernel optimization via OpenAI Triton (fused softmax, RMSNorm, quantized matmul) + torch.compile + Nsight Systems flamegraphs.",
      "Verifiable post-training pipelines (RLVR / GRPO / RAFT) converting production failure traces into hard-negative mining and eval-gated weekly updates.",
    ],
  },
  {
    id: "year-4",
    period: "Year 3 – Year 4 (2030 – 2031)",
    roleTitle: "Staff / Principal AI Architect",
    trackType: "Multi-Team Platforms, Open-Source Maintainership & Applied Research",
    focus: "Designing shared platform primitives across multiple engineering teams and publishing grounded systems work.",
    pillars: [
      "Architect internal AI platforms serving 5–10 product teams: unified multi-cloud gateway, centralized eval registry, tenant vector/feature stores, and compliance audit trails.",
      "Lead build-vs.-train-vs.-buy economics decisions across committed throughput, reserved GPU capacity, and API endpoints.",
      "Graduate from individual OSS PRs to maintaining core ecosystem extensions (vLLM, SGLang, LangGraph, DeepEval, or TRIAGE) and publishing benchmark-grounded technical papers or workshop talks.",
    ],
  },
  {
    id: "year-5",
    period: "Year 4 – Year 5 (2031+)",
    roleTitle: "Staff AI Engineer / Applied AI Lead / Technical Founder",
    trackType: "Multi-Year Strategy & Defensible Domain Moats",
    focus: "Translating frontier reasoning and edge-cloud shifts into durable product and organizational leverage.",
    pillars: [
      "Define multi-year AI architecture roadmaps spanning reasoning compute scaling, agentic reliability, and edge-NPU vs. cloud economics.",
      "Partner across engineering and leadership to turn complex domain problems in Healthcare, Manufacturing/IoT, and Enterprise Workflows into defensible AI systems.",
    ],
  },
];

export const flagshipMatrix: FlagshipEvolutionRow[] = [
  {
    slug: "triage",
    name: "TRIAGE (HCAD-RAG)",
    domainEdge: "Clinical & Biomedical RAG",
    shippedFoundation:
      "SciSpacy + SapBERT entity linking, [E; R; M] orthogonalization, PrimeKG hyperedges, Heaviside + JEV gate, local 4-bit Ollama (0.0% polarity error, 82.80 Granite score, 43 pytest suites).",
    plannedUpgrades: [
      { phase: "Phase III (L4)", level: "L4 / M4.13", milestone: "Controlled Hybrid BM25+RRF + CRAG baseline ablation suite" },
      { phase: "Phase IV (L7)", level: "L7 / M7.8", milestone: "Automated CI/CD DeepEval + RAGAS gate & Golden Set failure loop" },
      { phase: "Phase IV (L8)", level: "L8 / M8.9", milestone: "Document-level RAG ACLs + OWASP LLM Top 10 adversarial red-team suite" },
      { phase: "Phase VI (L12)", level: "L12 / M12.4", milestone: "Visual RAG (ColPali-style) over scanned clinical PDFs & charts" },
    ],
  },
  {
    slug: "iec-plc-copilot",
    name: "IEC PLC Copilot",
    domainEdge: "Physical / Industrial AI",
    shippedFoundation:
      "7-agent Structured Text synthesis & self-healing debugger, 5-layer SIL 1–4 validator, ChromaDB standards RAG, FastAPI, PostgreSQL (13 models), Redis, Monaco UI & 8-service Compose stack.",
    plannedUpgrades: [
      { phase: "Phase III (L5)", level: "L5 / M5.4–5.7", milestone: "Typed MCP server + A2A Agent Card + Temporal/Restate durable workflows + E2B sandbox + HITL gate" },
      { phase: "Phase III (L6)", level: "L6 / M6.8", milestone: "Multi-context long-horizon harness achieving >60% token cost reduction" },
      { phase: "Phase IV (L7)", level: "L7 / M7.9", milestone: "6-dimension trajectory & fault-injection evaluation harness" },
      { phase: "Phase V (L10)", level: "L10", milestone: "Langfuse prompt registry, Prometheus/Grafana alerts & rollback drill" },
    ],
  },
  {
    slug: "machinex-ai",
    name: "MachinexAI",
    domainEdge: "Physical / Predictive Telemetry",
    shippedFoundation:
      "Coupled CNC/3D printer physics & Linux hwmon WebSocket streams, IsolationForest + Random Forest XAI/RUL scoring, ISO 10816-3 PDF work orders, React 19 UI & 15 test suites.",
    plannedUpgrades: [
      { phase: "Phase I–II (Backend)", level: "L0 + B3–B9", milestone: "JWT RBAC, Redis cache-aside, idempotent worker queues, Kubernetes Helm chart & Terraform IaC" },
      { phase: "Phase V (L10.5)", level: "L10.5", milestone: "Feast offline/online feature parity + Evidently PSI drift alerts + CT loop" },
      { phase: "Phase VI (L12)", level: "M12.12", milestone: "Edge SLM (llama.cpp/ONNX) anomaly triage with cloud escalation" },
    ],
  },
  {
    slug: "talentos-ai",
    name: "TalentOS-AI",
    domainEdge: "Enterprise SaaS & Schema Reliability",
    shippedFoundation:
      "React 19 + Express + MongoDB SaaS with 35 UI routes, 34 Mongoose schemas, 13 NVIDIA NIM workflows, stripPIIForAI redaction middleware & 3-strike proctored exam hooks.",
    plannedUpgrades: [
      { phase: "Phase II (L2–L3)", level: "M2.4 & L3", milestone: "Automated Pydantic JSON schema repair loop + 50-case 4-iteration prompt benchmark" },
      { phase: "Phase IV (L7)", level: "L7 / L14.2", milestone: "Bias, extraction accuracy & structured rubric evaluation gates" },
      { phase: "Phase V (L11)", level: "M11.7", milestone: "LiteLLM multi-provider gateway with virtual team spend caps & fallback" },
    ],
  },
  {
    slug: "campusai-hub",
    name: "CampusAI-Hub",
    domainEdge: "Multilingual RAG & Voice",
    shippedFoundation:
      "12-language 4-stage detection cascade, decoupled NLLB-200 microservice, Redis 30m memory, Telegram bot & 7 Docker containers.",
    plannedUpgrades: [
      { phase: "Phase III (M12.8)", level: "M12.7 / M12.8", milestone: "Extend multilingual chat with Whisper streaming STT, Kokoro TTS & sub-800ms barge-in Realtime Voice" },
      { phase: "Phase V (L11)", level: "L11 / M11.7", milestone: "Route LLM fallback tiers through a unified gateway with per-tenant spend caps" },
    ],
  },
  {
    slug: "swargan-studio",
    name: "SwarGANStudio",
    domainEdge: "Audio ML & Open-Weight Serving",
    shippedFoundation:
      "Demucs stem isolation, librosa/PyWorld F0 feature extraction & AutoVC PyTorch timbre conversion across a 6-page studio.",
    plannedUpgrades: [
      { phase: "Phase V (L10.5)", level: "L10.5", milestone: "Benchmark open-weight 7–8B domain serving across API Baseline vs. vLLM FP16 vs. Quantized + Prefix Cached (5 mandatory metrics)" },
      { phase: "Phase VI (L13)", level: "L13", milestone: "Train reproducible SFT/LoRA/DPO adapter beating strong prompted baselines on a curated domain dataset" },
    ],
  },
];

export function getLivingLabEvolution(slug: string): FlagshipEvolutionRow | undefined {
  return flagshipMatrix.find((item) => item.slug === slug);
}

export const papersCanon: PaperCanonGroup[] = [
  {
    phase: "Phases I–II (L0.5 & L1)",
    papers: [
      "Attention Is All You Need (Vaswani et al.)",
      "Karpathy minbpe & nanoGPT",
      "Outrageously Large Neural Networks / Mixtral MoE",
    ],
    implementedMechanisms:
      "Scaled dot-product causal self-attention, byte-pair tokenization from scratch, sparse MoE top-k routing, and KV-cache sizing.",
  },
  {
    phase: "Phases III & VI (L4 & L12)",
    papers: [
      "RAG (Lewis et al.)",
      "HyDE · Self-RAG · CRAG",
      "GraphRAG · ColPali (Visual Document Retrieval)",
    ],
    implementedMechanisms:
      "NumPy cosine search, RRF hybrid fusion, corrective grading fallback, entity-relation graphs, and page-image visual retrieval.",
  },
  {
    phase: "Phase III (L5 & L6)",
    papers: [
      "ReAct (Yao et al.) · Reflexion",
      "Anthropic Building Effective Agents & Context Engineering",
      "Model Context Protocol (MCP) & A2A Specifications",
    ],
    implementedMechanisms:
      "Raw ReAct loops, read-only vs. consequential tool isolation, rolling context compaction, and durable file-based agent harnesses.",
  },
  {
    phase: "Phases V–VI (L10.5 & L13)",
    papers: [
      "PagedAttention / vLLM (Kwon et al.) · SGLang",
      "LoRA (Hu et al.) · QLoRA (Dettmers et al.) · DPO",
      "RAFT (Zhang et al.) · AWQ",
    ],
    implementedMechanisms:
      "Custom PyTorch LoRA wrapper, KV-cache memory budgeting, prefix caching, distractor-rejecting fine-tuning, and post-quant eval verification.",
  },
  {
    phase: "Years 2–5 (Production → Staff)",
    papers: [
      "FlashAttention-2/3 · DeepSeek-R1 / GRPO",
      "DistServe (Disaggregated Prefill/Decode) · ZeRO / FSDP",
      "MITRE ATLAS · Chip Huyen AI Engineering",
    ],
    implementedMechanisms:
      "FSDP/ZeRO distributed training, Triton kernels, verifiable RL post-training, multi-node PD serving, and delegated agentic identity.",
  },
];
