# Portfolio Refinement Prompt — Wassim Moussaif

Read `AGENTS.md` and `docs/graphic-charter.md` before making any edits. Apply the following targeted visual, structural, and UX improvements to the Next.js portfolio while strictly preserving the existing design system (`#000000` ground, `#0B0B0B` surfaces, `1px solid #1D1D1D` hairlines, `#FFD333` signal yellow CTAs/highlights, `#A3CFFF` status-only accent, `Host Grotesk` single font family, `0px` surface corners, `9999px` pill buttons).

## 1. Hero Section — Name Hierarchy & Split Portrait Layout

* **Promote Name to Primary `H1`:** Make **Wassim Moussaif** the primary display headline (`64px` at `1440px`, `48px` at `390px`, weight `500`, tracking `-0.03em`).

* **Role Subtitle:** Place **AI Systems & MLOps Engineering** directly beneath the name as a prominent, high-contrast subtitle (`#E5E5E4` or `#FFD333` accent treatment consistent with the charter).

* **Split Desktop Composition (`1440px`):** Arrange the Hero as a balanced 2-column split:

  * **Left Column:** Eyebrow label, `Wassim Moussaif` (`H1`), `AI Systems & MLOps Engineering` subtitle, lead bio paragraph, primary (`Explore Systems` `#FFD333` pill) + secondary (`GitHub ↗` outlined pill) actions, and trust caption (`HPS · UNION IT · Master SIIA · Oracle Cloud AI 2026`).

  * **Right Column:** Add the `wassim_portfolio` stylized dark portrait with `#FFD333` wireframe accents (locate `wassim_portfolio` in `public/images/` or the project root/public directory and wire it into `next/image`).

* **Portrait Framing Rules:**

  * Strictly sharp **`0px` border-radius** rectangle (no circles or rounded corners).

  * Frame with `1px solid #1D1D1D` border on `#000000` ground, zero drop shadows.

  * Use `object-cover` with clean optical alignment against the text column.

* **Mobile Behavior (`390px`):** Keep the portrait compact (e.g., cropped landscape/square or positioned cleanly) so the `H1`, subtitle, and primary CTA buttons remain immediately accessible without excessive scrolling.

## 2. Selected Systems (Gallery) — Tighter Proportions & Direct Repo Links

* **Tighten Schematic Aspect Ratio:** Reduce the vertical height of the 4 project schematic containers (**DocVision**, **OCT Medical Image Classification**, **SEO & Content Intelligence Platform**, **Multimodal Generative AI Podcast Platform**) to a wider aspect ratio (`aspect-[16/9]` or `aspect-[16/10]`) so cards are punchier and require less vertical scrolling.

* **Add Direct `GitHub ↗` Link on Every Card:** Next to the existing `Inspect ↗` trigger on each project card, add a subtle, direct `GitHub ↗` (or `Code ↗`) link opening the corresponding repository in a new tab (`target="_blank" rel="noopener noreferrer"`).

## 3. Production Stack (Logo Cloud) — Add Icon Labels

* **Label All 6 Stack Icons:** Directly beneath each of the 6 minimal outline SVGs (`PyTorch`, `Docker`, `FastAPI`, `MLflow`, `Kubernetes`, `Oracle Cloud`), add a small muted text label (`13px`, `Host Grotesk`, `#D6D6D5`, brightening to `#F9F8F9` on hover) so recruiters immediately identify each technology.

* Keep all 6 icons locked to one uniform cap height (`24px` desktop / `20px` mobile) and clean `2x3` grid collapse at `390px`.

## 4. Engineering Experience & Projects — Metric-Driven Copy

* Update the bullet points in `src/data/portfolio.ts` for **HPS (Hightech Payment Systems)**, **UNION IT**, and the 4 flagship projects to include concrete, scannable engineering metrics wherever applicable (e.g., inference latency, model accuracy/F1, pipeline throughput, or number of VMs migrated).

* Apply `font-variant-numeric: tabular-nums` to all dates and metric figures.

## 5. Mobile Header (`390px`) — Reduce Horizontal Density

* On mobile viewports (`< 768px`), collapse the 4 navigation links (`Work`, `Systems`, `Stack`, `Contact`) into a clean, accessible menu button/drawer (`0px` corners, `1px solid #1D1D1D` border).

* Keep the primary actions (`Download CV` and `Get in Touch`) pinned, unobstructed, and comfortably tappable without crowding.

## 6. Verification Checklist

1. Run `npm run build` and verify zero TypeScript, ESLint, or Next.js build errors.

2. Inspect rendered screenshots at **`1440px`** and **`390px`**:

   * Confirm `Wassim Moussaif` is the largest display headline and the `wassim_portfolio` portrait sits cleanly on the right of the Hero.

   * Confirm all 6 Production Stack icons have readable labels.

   * Confirm each project card has a tighter schematic height and both `Inspect ↗` and `GitHub ↗` links.

   * Confirm the mobile header has no horizontal crowding or overflow.

   * Confirm `Host Grotesk` is the only font family loaded and no rounded corners (`> 0px`) appear on cards, frames, or inputs.