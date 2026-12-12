export type SystemId =
  | "docvision"
  | "oct-classification"
  | "seo-intelligence"
  | "multimodal-podcast";

export interface FlagshipSystem {
  id: SystemId;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  aspectClass: "aspect-[16/9]" | "aspect-[16/10]";
  summary: string;
  architectureOverview: string;
  pipelineStages: readonly string[];
  scopeTags: readonly string[];
  stack: readonly string[];
  repoKeywords: readonly string[];
  fallbackRepoUrl: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: readonly string[];
  stack: readonly string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export interface LogoMarkItem {
  id: "pytorch" | "docker" | "fastapi" | "mlflow" | "kubernetes" | "oracle-cloud";
  name: string;
  role: string;
}

export const PROFILE = {
  name: "Wassim Moussaif",
  wordmarkUpper: "WASSIM MOUSSAIF",
  email: "moussaifwassim52@gmail.com",
  githubHandle: "wassim-moussaif",
  githubUrl: "https://github.com/wassim-moussaif",
  linkedinHandle: "wassim-moussaif",
  linkedinUrl: "https://www.linkedin.com/in/wassim-moussaif",
  location: "Casablanca / Khouribga, Morocco",
  availabilityBadge: "Available for PFE · Feb 2027",
  targetRole:
    "6-month PFE internship starting February 2027 in Data Science, Machine Learning, or AI Engineering.",
} as const;

export const NAVIGATION_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Systems", href: "#systems" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO_COPY = {
  eyebrow: "AI Systems & MLOps Dossier",
  headline: "AI Systems & MLOps Engineering",
  lead: "Designing reproducible machine learning pipelines, multi-agent document workflows, and containerized inference microservices. Seeking a 6-month PFE internship starting February 2027 in Data Science, Machine Learning, or AI Engineering.",
  primaryCta: "Explore Systems",
  secondaryCta: "GitHub",
  trustCaption: "HPS · UNION IT · Master SIIA · Oracle Cloud AI 2026",
} as const;

export const FLAGSHIP_SYSTEMS: readonly FlagshipSystem[] = [
  {
    id: "docvision",
    index: "01",
    title: "DocVision — Intelligent Document Processing",
    shortTitle: "DocVision",
    category: "Agentic Document Pipeline",
    aspectClass: "aspect-[16/10]",
    summary:
      "4-stage document ingestion and structured extraction pipeline combining PyMuPDF vector parsing, PaddleOCR fallback, and LangGraph LLM orchestration inside Dockerized FastAPI services.",
    architectureOverview:
      "Built to handle heterogeneous enterprise documents across native PDFs and scanned pages. PyMuPDF extracts vector text and layout coordinates before routing low-density or image-only regions through PaddleOCR. A LangGraph state machine coordinates LLM schema validation and retry paths, exposed via a stateless FastAPI inference API packaged in Docker.",
    pipelineStages: [
      "PDF ingestion, page triage, and layout segmentation via PyMuPDF",
      "Optical text recovery and bounding-box normalization with PaddleOCR",
      "Stateful LangGraph routing and structured LLM field extraction",
      "Containerized REST inference endpoints via FastAPI and Docker",
    ],
    scopeTags: ["4-stage pipeline", "OCR + LLM fallback", "Dockerized FastAPI"],
    stack: [
      "Python",
      "PyMuPDF",
      "PaddleOCR",
      "LangGraph",
      "LLM",
      "FastAPI",
      "Docker",
    ],
    repoKeywords: ["docvision", "document", "ocr"],
    fallbackRepoUrl: "https://github.com/wassim-moussaif",
  },
  {
    id: "oct-classification",
    index: "02",
    title: "OCT Medical Image Classification",
    shortTitle: "OCT Medical Imaging",
    category: "Distributed Vision & MLOps",
    aspectClass: "aspect-[16/10]",
    summary:
      "End-to-end retinal OCT diagnostic pipeline pairing PySpark/SparkML distributed preprocessing with EfficientNet-B0 training, MLflow lineage tracking, and FastAPI Docker serving.",
    architectureOverview:
      "Separates large-scale image preprocessing from model training and online inference. PySpark and SparkML handle distributed dataset partitioning and feature pipelines; TensorFlow/Keras fine-tunes EfficientNet-B0 with reproducible runs, parameters, and artifact checkpoints logged in MLflow before deployment behind FastAPI and Docker.",
    pipelineStages: [
      "Distributed image metadata ingestion and partitioning via PySpark and SparkML",
      "Transfer-learning vision pipeline using TensorFlow/Keras and EfficientNet-B0",
      "Run lineage, metric logging, and model registry versioning in MLflow",
      "Production-ready inference microservice packaged with FastAPI and Docker",
    ],
    scopeTags: ["PySpark + SparkML", "EfficientNet-B0", "MLflow registry"],
    stack: [
      "PySpark",
      "SparkML",
      "TensorFlow/Keras",
      "EfficientNet-B0",
      "MLflow",
      "FastAPI",
      "Docker",
    ],
    repoKeywords: ["oct", "medical", "retinal"],
    fallbackRepoUrl: "https://github.com/wassim-moussaif",
  },
  {
    id: "seo-intelligence",
    index: "03",
    title: "SEO & Content Intelligence Platform",
    shortTitle: "SEO & Content Intelligence",
    category: "Async NLP & Vector Retrieval",
    aspectClass: "aspect-[16/10]",
    summary:
      "Asynchronous semantic search and editorial intelligence architecture combining Celery + Redis task queues, spaCy NLP parsing, FAISS vector indexing, and Llama 3.3 synthesis.",
    architectureOverview:
      "Decouples heavy corpus indexing and LLM synthesis from user requests. FastAPI enqueues crawling and linguistic analysis jobs through Redis into Celery workers; spaCy extracts named entities and syntactic structure while FAISS indexes dense embeddings for semantic clustering and Llama 3.3 brief generation, surfaced in a Next.js 14 dashboard.",
    pipelineStages: [
      "Non-blocking job orchestration with FastAPI, Celery workers, and Redis",
      "Linguistic preprocessing and entity extraction using spaCy",
      "Dense semantic indexing and similarity retrieval backed by FAISS",
      "Editorial synthesis via Llama 3.3 rendered in Next.js 14",
    ],
    scopeTags: ["Celery + Redis async", "FAISS vector search", "Llama 3.3 + Next.js 14"],
    stack: [
      "FastAPI",
      "Celery",
      "Redis",
      "spaCy",
      "FAISS",
      "Llama 3.3",
      "Next.js 14",
    ],
    repoKeywords: ["seo", "content", "intelligence"],
    fallbackRepoUrl: "https://github.com/wassim-moussaif",
  },
  {
    id: "multimodal-podcast",
    index: "04",
    title: "Multimodal Generative AI Podcast Platform",
    shortTitle: "Multimodal AI Podcast",
    category: "Audio-Visual Synthesis Pipeline",
    aspectClass: "aspect-[16/10]",
    summary:
      "3-modality generative synthesis pipeline orchestrating PyTorch RealVisXL image generation, Edge TTS neural speech synthesis, and SadTalker facial lip-sync animation.",
    architectureOverview:
      "Unifies three distinct generative modalities under a sequential PyTorch asset pipeline. Diffusers with RealVisXL synthesizes consistent studio presenter frames, Edge TTS produces natural prosodic speech tracks, and SadTalker aligns facial kinematics and lip movement to the generated audio stream.",
    pipelineStages: [
      "PyTorch runtime coordination across vision, speech, and motion stages",
      "Photorealistic presenter frame synthesis via Diffusers and RealVisXL",
      "Neural voice waveform generation using Edge TTS",
      "Audio-driven facial animation and lip synchronization via SadTalker",
    ],
    scopeTags: ["3-modality pipeline", "RealVisXL + Edge TTS", "SadTalker lip-sync"],
    stack: ["PyTorch", "Diffusers", "RealVisXL", "Edge TTS", "SadTalker"],
    repoKeywords: ["podcast", "multimodal", "sadtalker"],
    fallbackRepoUrl: "https://github.com/wassim-moussaif",
  },
];

export const EXPERIENCE_ITEMS: readonly ExperienceItem[] = [
  {
    company: "HPS (Hightech Payment Systems)",
    role: "Data Science & AI Engineering Intern",
    period: "Jun 2026 – Aug 2026",
    location: "Casablanca",
    highlights: [
      "Engineered real-time ETL ingestion pipelines using Python and Logstash",
      "Trained behavioral ML models on payment time-series streams with Scikit-learn and PyTorch",
      "Built RAG analytical summaries served through Dockerized FastAPI microservices",
    ],
    stack: ["Python", "Logstash", "Scikit-learn", "PyTorch", "RAG", "FastAPI", "Docker"],
  },
  {
    company: "UNION IT",
    role: "Infrastructure & Virtualization Intern",
    period: "Apr 2024 – Jun 2024",
    location: "Casablanca",
    highlights: [
      "Administered enterprise virtualization clusters across VMware vSphere, ESXi, and Horizon",
      "Standardized golden VM templates and executed physical-to-virtual (P2V) migrations",
    ],
    stack: ["VMware vSphere", "ESXi", "Horizon", "Golden Templates", "P2V"],
  },
];

export const EDUCATION_ITEMS: readonly EducationItem[] = [
  {
    degree: "Master d'Excellence en Systèmes d'Information et IA",
    institution: "Université Sultan Moulay Slimane (USMS)",
    location: "Khouribga",
    period: "2025–2027",
  },
  {
    degree: "Licence d'Excellence SIIA",
    institution: "USMS",
    location: "Khouribga",
    period: "2024–2025",
  },
  {
    degree: "DUT Administration des Réseaux Informatiques",
    institution: "EST Béni Mellal",
    location: "Béni Mellal",
    period: "2022–2024",
  },
];

export const CERTIFICATION_ITEMS: readonly CertificationItem[] = [
  {
    title: "Oracle Cloud Infrastructure 2026 AI Foundations Associate",
    issuer: "Oracle Cloud Infrastructure",
    year: "2026",
  },
  {
    title: "Oracle Cloud Infrastructure 2026 Agentic AI Foundations Associate",
    issuer: "Oracle Cloud Infrastructure",
    year: "2026",
  },
];

export const LOGO_CLOUD_ITEMS: readonly LogoMarkItem[] = [
  { id: "pytorch", name: "PyTorch", role: "Deep Learning" },
  { id: "docker", name: "Docker", role: "Containerization" },
  { id: "fastapi", name: "FastAPI", role: "Model Serving" },
  { id: "mlflow", name: "MLflow", role: "Experiment Tracking" },
  { id: "kubernetes", name: "Kubernetes", role: "Orchestration" },
  { id: "oracle-cloud", name: "Oracle Cloud", role: "Cloud Infrastructure" },
];

export interface ExtendedStackItem {
  name: string;
  domain: string;
}

export const EXTENDED_STACK_ITEMS: readonly ExtendedStackItem[] = [
  { name: "Python", domain: "Core Runtime" },
  { name: "TensorFlow / Keras", domain: "Deep Vision" },
  { name: "PySpark", domain: "Distributed ETL" },
  { name: "LangGraph", domain: "Agent Workflows" },
  { name: "Scikit-learn", domain: "Time-Series ML" },
  { name: "FAISS", domain: "Vector Search" },
  { name: "Celery", domain: "Task Workers" },
  { name: "Redis", domain: "Queue Broker" },
  { name: "PaddleOCR", domain: "Document OCR" },
  { name: "Next.js 14", domain: "Web Frontend" },
  { name: "Logstash", domain: "Log Pipelines" },
  { name: "VMware vSphere", domain: "Virtualization" },
];
