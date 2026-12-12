# Graphic Charter — Wassim Moussaif (v1.0)

**Subject:** AI Systems & MLOps Engineering Portfolio  
**Target Goal:** 6-Month PFE Internship Conversion (Starting February 2027)  
**Aesthetic Direction:** Pure-black brutalist-Swiss monochrome grid with surgical Signal Yellow (`#FFD333`) interactive accents and Ice-Blue (`#A3CFFF`) operational status indicators.

---

## 01. Color System & Role Separation

The palette is anchored on a pure black ground (`#000000`) with two strictly separated chromatic roles:
- **Signal Yellow (`#FFD333`):** Primary actions, keyboard focus rings, active input borders, and surgical wireframe highlights (~1–3% screen area; flat fill, no blurred neon glows).
- **Status Ice-Blue (`#A3CFFF`):** Reserved exclusively for live operational telemetry (PFE availability dot and contact form delivery states).

| Token | Hex | Assigned Role | Usage Rule |
| :--- | :--- | :--- | :--- |
| `--bg-ground` | `#000000` | Primary page & overscroll ground | Single unified background across all 6 bands |
| `--bg-surface` | `#0B0B0B` | Inset cards, channel cells, form fields | Subtle tonal step framed by hairlines; zero drop shadows |
| `--border-hairline` | `#1D1D1D` | Structural grid lines & section dividers | `1px solid` sharp dividers and secondary pill outlines |
| `--text-primary` | `#F9F8F9` | Headlines, wordmark, active nav | Primary reading ink on `#000000` / `#0B0B0B` |
| `--text-secondary` | `#E5E5E4` | Lead paragraphs, card descriptions | Fluent reading copy |
| `--text-muted` | `#D6D6D5` | Metadata, stack tags, trust captions | Subordinate labels (clears Lc 75 on dark ground) |
| `--accent-signal` | `#FFD333` | Primary pill CTAs, focus rings, key nodes | Flat fill only; never add blurred glow shadows |
| `--accent-signal-hover` | `#FFE066` | Primary pill CTA hover state | Crisp luminance lift on pointer hover |
| `--accent-status` | `#A3CFFF` | Status dot & form transmission states | Status only (`Available`, `Sending`, `Delivered`) |
| `--ink-inverse` | `#040404` | Label ink on `#FFD333` / `#EDEDED` pills | High-contrast dark ink on solid controls |
| `--surface-neutral-cta` | `#EDEDED` | Alternate inverse surface / neutral pill | Fallback inverse surface (`#EFEDEF` for utility tags) |

### Accessibility & Contrast Verification
WCAG 2.1 contrast ratios (`4.5:1` normal / `3:1` large) and APCA perceptual lightness (`Lc 75` body / `Lc 60` content / `Lc 45` display) are tracked separately:

| Foreground / Background Pairing | Hex Values | WCAG 2.1 Ratio | APCA Lc | Status |
| :--- | :--- | :--- | :--- | :--- |
| Primary Text on Ground | `#F9F8F9` / `#000000` | `19.82:1` | `-103.4` | Pass (AAA / Body) |
| Primary Text on Surface | `#F9F8F9` / `#0B0B0B` | `18.58:1` | `-103.3` | Pass (AAA / Body) |
| Secondary Text on Ground | `#E5E5E4` / `#000000` | `16.66:1` | `-91.0` | Pass (AAA / Body) |
| Muted Text on Ground | `#D6D6D5` / `#000000` | `14.44:1` | `-81.7` | Pass (AAA / Body) |
| Muted Text on Surface | `#D6D6D5` / `#0B0B0B` | `13.53:1` | `-81.5` | Pass (AAA / Body) |
| CTA Ink on Signal Yellow | `#040404` / `#FFD333` | `14.27:1` | `+83.0` | Pass (AAA / Controls) |
| Signal Yellow on Ground | `#FFD333` / `#000000` | `14.62:1` | `-82.7` | Pass (AAA / Highlights) |
| Signal Yellow on Surface | `#FFD333` / `#0B0B0B` | `13.70:1` | `-82.5` | Pass (AAA / Highlights) |
| Status Blue on Ground | `#A3CFFF` / `#000000` | `12.93:1` | `-75.1` | Pass (AAA / Status) |
| Status Blue on Surface | `#A3CFFF` / `#0B0B0B` | `12.12:1` | `-74.9` | Pass (Spot/Status only) |

---

## 02. Typography System

- **Single Font Family:** **Host Grotesk** (Google Fonts — weights `400`, `500`, `600`) across all display, heading, body, navigation, button, and index roles.
- **Numeric Discipline:** Apply `font-variant-numeric: tabular-nums` to dates (`Feb 2027`), counters, and system metrics.
- **Line-Break Discipline:** Use non-breaking spaces inside proper nouns and figures (`Wassim&nbsp;Moussaif`, `Feb&nbsp;2027`, `DocVision`, `FastAPI`) to prevent awkward wraps at `390px`.

| Role | Desktop (`1440px`) | Mobile (`390px`) | Weight | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display (Hero H1)** | `64px` (`4.0×` body) | `48px` (`3.0×` body) | `500` | `1.05` | `-0.03em` |
| **Section Heading (H2)** | `32px` | `26px` | `500` | `1.15` | `-0.02em` |
| **Card / Channel Title (H3)** | `20px` | `18px` | `500` | `1.25` | `-0.01em` |
| **Body / Lead Copy** | `16px` | `16px` | `400` | `1.55` | `0em` |
| **Controls / Nav Links** | `14px` | `14px` | `500` | `1.0` | `0em` |
| **Captions / Stack Meta** | `13px` | `13px` | `400` | `1.4` | `+0.02em` |
| **Footer Display Wordmark** | `clamp(40px, 9.5vw, 136px)` | `clamp(32px, 9vw, 44px)` | `500` | `0.92` | `-0.04em` |

---

## 03. Layout, Grid & Geometry

| Property | Specification |
| :--- | :--- |
| **Container Width** | Max `1376px`, centered |
| **Outer Page Margin** | Symmetrical `24px` left and right at all viewport widths |
| **Band Padding (`1440px`)** | `128px` top / `85px` bottom |
| **Band Padding (`390px`)** | `85px` top / `64px` bottom |
| **Surface Corner Radius** | Strictly `0px` (sharp 90° corners) on all cards, gallery frames, inputs, drawers, and channel cells |
| **Control Corner Radius** | Strictly `9999px` (full pill) on all buttons |
| **Elevation & Dividers** | Flat architecture separated by `1px solid #1D1D1D` hairlines and `#000000` → `#0B0B0B` tonal steps |

---

## 04. Controls, Interactive States & UI Chrome

- **Primary Pill Button:**
  - Rest: `#FFD333` background, `#040404` label.
  - Hover: `#FFE066` background.
  - Active: `transform: scale(0.98)`.
  - Disabled: `#1D1D1D` background, `#7A7A79` label (`cursor: not-allowed`).
- **Secondary Pill Button:**
  - Rest: `#000000` background, `1px solid #1D1D1D` border, `#F9F8F9` label.
  - Hover: `#0B0B0B` background, `1px solid #F9F8F9` border.
- **Form Inputs (`0px` sharp):**
  - Fill: `#0B0B0B`, border: `1px solid #1D1D1D`, persistent visible `<label>` above each field.
  - Focus: `1px solid #FFD333` border with `#FFD333` caret.
- **Focus-Visible & Selection:**
  - Keyboard focus: `2px solid #FFD333`, `outline-offset: 3px`.
  - Text selection (`::selection`): `#FFD333` background, `#040404` ink.
  - Link hover: `1px` underline with `text-underline-offset: 4px`.
- **Motion:**
  - Standard transition: `150ms cubic-bezier(0.2, 0, 0, 1)` for borders, fills, and drawer reveals.
  - Reduced motion: `@media (prefers-reduced-motion: reduce)` disables non-essential transitions while preserving all final visible states.

---

## 05. Wordmark, Logo Cloud & Imagery Rules

- **Header Wordmark:** `Wassim Moussaif` in `Host Grotesk 500`, `18px`, `#F9F8F9`, paired across the top brand bar with a `6px` `#A3CFFF` circular status dot and `Available for PFE · Feb 2027`.
- **Footer Wordmark:** Full-width uppercase `WASSIM MOUSSAIF` spanning the `1376px` container above social links, copyright, and Casablanca / Khouribga location note.
- **Logo Cloud (6 Marks):** Single horizontal row (`PyTorch`, `Docker`, `FastAPI`, `MLflow`, `Kubernetes`, `Oracle Cloud`) rendered as monochrome SVGs locked to a uniform cap height (`24px` desktop / `20px` mobile) in `#D6D6D5` (`#F9F8F9` on hover).
- **Technical Wireframe Illustrations (90/10 Rule):** Full-bleed edge-to-edge inside sharp `0px` frames. `90%` neutral graphite (`#2E2E2E`–`#8A8A8A`) geometric schematics on `#000000`; `10%` surgical `#FFD333` active nodes, paths, or inference curves highlighting the core AI mechanism.

---

## 06. CSS Custom Properties (Design Tokens)

```css
:root {
  /* Grounds & Surfaces */
  --bg-ground: #000000;
  --bg-surface: #0b0b0b;
  --border-hairline: #1d1d1d;

  /* Typography Ink */
  --text-primary: #f9f8f9;
  --text-secondary: #e5e5e4;
  --text-muted: #d6d6d5;
  --ink-inverse: #040404;

  /* Chromatic Accents (Strict Role Separation) */
  --accent-signal: #ffd333;
  --accent-signal-hover: #ffe066;
  --accent-status: #a3cfff;
  --surface-inverse: #efedef;
  --surface-neutral-cta: #ededed;

  /* Typography */
  --font-sans: "Host Grotesk", system-ui, -apple-system, sans-serif;
  --text-display: 4rem;        /* 64px @ 1440px */
  --text-display-sm: 3rem;     /* 48px @ 390px */
  --text-body: 1rem;           /* 16px */

  /* Layout & Geometry */
  --container-max: 1376px;
  --page-margin: 24px;
  --band-pt: 128px;
  --band-pb: 85px;
  --band-pt-sm: 85px;
  --band-pb-sm: 64px;
  --radius-surface: 0px;
  --radius-control: 9999px;
}
```