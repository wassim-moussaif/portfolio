# AGENTS.md — Wassim Moussaif Portfolio

This file defines the product positioning, system architecture, strict design-system rules, and coding guardrails for **Wassim Moussaif's AI Systems & MLOps Engineering Portfolio**. Every AI coding agent and contributor must follow these rules before writing or modifying code.

---

## 1. Project Identity & Goal

- **Owner:** Wassim Moussaif (`github.com/wassim-moussaif`, `linkedin.com/in/wassim-moussaif`, `moussaifwassim52@gmail.com`)
- **Location:** Casablanca / Khouribga, Morocco
- **Positioning:** Production AI Systems & MLOps Engineering dossier (not a generic student template).
- **Primary Conversion Goal:** Convert technical recruiters and engineering leads for a **6-month PFE internship starting February 2027** in Data Science, Machine Learning, or AI Engineering.
- **Language Strategy:** English default across the landing page, with an EN/FR CV download option.

---

## 2. Tech Stack & System Architecture

- **Framework:** Next.js (App Router, TypeScript, strict mode).
- **Styling:** Tailwind CSS mapped 1:1 to CSS custom properties defined in `graphic-charter.md`.
- **Typography:** `next/font/google` loading **Host Grotesk** (`400`, `500`, `600`, `display: swap`).
- **Content Registry (`/src/data/portfolio.ts`):** Strongly typed TypeScript schema for the 4 flagship projects, experience highlights, certifications, and copy. Zero external CMS dependency.
- **GitHub Sync (`/src/lib/github.ts`):** Server-side fetch to `https://api.github.com/users/wassim-moussaif/repos` with `next: { revalidate: 3600 }` (1-hour ISR) and static fallback data so the UI never breaks on API rate limits.
- **Contact Endpoint (`/src/app/api/contact/route.ts`):** Next.js Route Handler with `Zod` validation, honeypot spam field, lightweight rate limiting, and transactional email dispatch via **Resend** to `moussaifwassim52@gmail.com`.
- **Deployment & CI/CD:** GitHub Actions (`tsc --noEmit`, `eslint`, `next build`) deploying to Vercel or containerized via multi-stage `Dockerfile` for Oracle Cloud Infrastructure (OCI).

---

## 3. Non-Negotiable Design Rules (Reference: `graphic-charter.md`)

### Color & Role Separation
- **Ground:** `#000000` (single unified background across all 6 bands and overscroll ground).
- **Inset Surface:** `#0B0B0B` (cards, channel cells, form inputs).
- **Hairlines:** `#1D1D1D` (`1px solid` structural dividers and secondary pill outlines).
- **Text Ink:** `#F9F8F9` (primary), `#E5E5E4` (secondary), `#D6D6D5` (muted).
- **Signal Yellow (`#FFD333`):** Primary pill CTAs (`#040404` label), keyboard focus rings, active input borders, and surgical wireframe highlights (~1–3% screen area). **Never apply neon glow shadows (`box-shadow` / `text-shadow`).**
- **Status Ice-Blue (`#A3CFFF`):** Strictly reserved for live operational status (`Available for PFE · Feb 2027` dot and contact form states: `Sending`, `Delivered`).

### Typography
- **Single Font Family:** `Host Grotesk` everywhere. **Do not introduce monospace or secondary serif/sans fonts.**
- **Scale:** `64px` desktop (`48px` mobile) Hero H1 (`weight 500`, `leading 1.05`, `tracking -0.03em`); `32px` desktop (`26px` mobile) H2; `16px` body (`weight 400`, `leading 1.55`).
- **Formatting:** Use `font-variant-numeric: tabular-nums` on dates, counters, and metrics. Use non-breaking spaces (`&nbsp;`) inside proper nouns and dates (`Wassim&nbsp;Moussaif`, `Feb&nbsp;2027`, `DocVision`, `FastAPI`).

### Geometry & Layout
- **Container:** `max-width: 1376px`, centered, with symmetrical `24px` left/right outer margins at every viewport width.
- **Band Padding:** `128px` top / `85px` bottom at `1440px`; `85px` top / `64px` bottom at `390px`.
- **Corners:** Strictly `0px` on all cards, gallery frames, inputs, drawers, and channel cells. Strictly `9999px` (pill) on all buttons.
- **Depth:** Flat brutalist-Swiss elevation using `1px solid #1D1D1D` hairlines and `#000000` → `#0B0B0B` steps. **Zero blurred drop shadows.**

### Accessibility & States
- Maintain WCAG AA (`4.5:1` normal / `3:1` large) and APCA `Lc ≥ 75` for body text.
- Every form input must have a persistent visible `<label>` (never placeholder-only).
- Keyboard focus: `2px solid #FFD333` with `outline-offset: 3px`.
- Text selection: `#FFD333` background with `#040404` ink.
- Respect `@media (prefers-reduced-motion: reduce)` on all transitions (`150ms cubic-bezier(0.2, 0, 0, 1)`).

---

## 4. Fixed 6-Section Page Architecture

Maintain this exact section order on the landing page:

1. **Site Header:** Two-tier layout. Top brand row (`Wassim Moussaif` left + `#A3CFFF` status dot `Available for PFE · Feb 2027` right) above a full-width hairline-bordered navigation bar with 4 links (`Work`, `Systems`, `Stack`, `Contact`) and 2 pill actions (`Download CV`, `Get in Touch`).
2. **Hero:** Copy over a full-bleed monochrome + `#FFD333` technical neural/architecture wireframe illustration. Includes H1 (`AI Systems & MLOps Engineering`), lead copy, primary pill CTA (`Explore Systems`), secondary pill CTA (`GitHub`), and trust caption (`HPS · UNION IT · Master SIIA · Oracle Cloud AI 2026`).
3. **Gallery (`Selected Systems`):** Asymmetric mixed-height columns with 4 full-bleed `0px` framed monochrome/signal illustrations. Clicking any card opens a sharp-cornered case-study drawer with architecture details, stack, and GitHub link:
   - **DocVision — Intelligent Document Processing:** `Python · PyMuPDF · PaddleOCR · LangGraph · LLM · FastAPI · Docker`
   - **OCT Medical Image Classification:** `PySpark · SparkML · TensorFlow/Keras · EfficientNet-B0 · MLflow · FastAPI · Docker`
   - **SEO & Content Intelligence Platform:** `FastAPI · Celery · Redis · spaCy · FAISS · Llama 3.3 · Next.js 14`
   - **Multimodal Generative AI Podcast Platform:** `PyTorch · Diffusers · RealVisXL · Edge TTS · SadTalker`
4. **Logo Cloud:** Single horizontal row of 6 uniform cap-height monochrome SVGs (`24px` desktop / `20px` mobile) in `#D6D6D5` under a restrained caption: `PyTorch`, `Docker`, `FastAPI`, `MLflow`, `Kubernetes`, `Oracle Cloud`.
5. **Contact:** 3 equal hairline-separated channel cells (`Email`, `LinkedIn`, `GitHub` with copy/open actions) above a compact sharp-cornered message form with `#A3CFFF` delivery status feedback.
6. **Footer:** 3 grouped link columns (`Navigation`, `Projects`, `Profiles`) above an edge-to-edge uppercase `WASSIM MOUSSAIF` display wordmark, with social links, copyright, and Casablanca / Khouribga location note below.

---

## 5. Verified Personal Facts (Do Not Fabricate)

- **Experience:**
  - *HPS (Hightech Payment Systems)* — Data Science & AI Engineering Intern (Jun 2026 – Aug 2026, Casablanca): Real-time ETL (`Python`, `Logstash`), behavioral ML on time-series (`Scikit-learn`, `PyTorch`), RAG analytical summaries, Dockerized `FastAPI` microservices.
  - *UNION IT* — Infrastructure & Virtualization Intern (Apr 2024 – Jun 2024, Casablanca): `VMware vSphere/ESXi/Horizon`, golden templates, P2V migrations.
- **Education:**
  - Master d'Excellence en Systèmes d'Information et IA — Université Sultan Moulay Slimane (USMS), Khouribga (2025–2027).
  - Licence d'Excellence SIIA — USMS, Khouribga (2024–2025).
  - DUT Administration des Réseaux Informatiques — EST Béni Mellal (2022–2024).
- **Certifications:**
  - Oracle Cloud Infrastructure 2026 AI Foundations Associate.
  - Oracle Cloud Infrastructure 2026 Agentic AI Foundations Associate.

---

## 6. Agent Guardrails & Verification Checklist

Before marking any UI or feature task complete, verify:
- [ ] Only **Host Grotesk** is loaded and rendered—no fallback monospace or secondary fonts.
- [ ] All cards, inputs, and drawers use `0px` corners; all buttons use `9999px` pill corners.
- [ ] `#FFD333` has zero glow/blur effects and `#A3CFFF` appears strictly on status indicators.
- [ ] Both `1440px` desktop and `390px` mobile layouts have symmetrical `24px` margins, zero horizontal overflow, and clean line breaks.
- [ ] No invented metrics, fictional testimonials, or unverified GitHub stats are hardcoded.
- [ ] `npm run build` and TypeScript type-checking pass with zero errors.