import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { HERO_COPY, PROFILE } from "@/data/portfolio";

export function HeroBand() {
  return (
    <section
      id="work"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-ground pt-6 pb-10 md:pt-8 md:pb-12"
    >
      <div className="dossier-container">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-10">
          {/* Left Column: Name H1, Role Subtitle, Bio, CTAs, Trust Caption */}
          <div className="md:col-span-7">
            <p className="type-meta mb-2 text-ink-muted">
              {HERO_COPY.eyebrow}
            </p>

            <h1 id="hero-heading" className="type-display mb-2">
              Wassim&nbsp;Moussaif
            </h1>

            <p className="mb-4 border-l-2 border-signal pl-3.5 text-[20px] font-medium leading-[1.2] tracking-[-0.02em] text-ink-secondary md:text-[26px]">
              {HERO_COPY.headline}
            </p>

            <p className="type-body mb-5 max-w-[56ch] text-ink-secondary">
              Designing reproducible machine learning pipelines, multi-agent
              document workflows, and containerized{" "}
              <span className="whitespace-nowrap">FastAPI</span> inference
              microservices. Seeking a{" "}
              <span className="tabular-nums">6-month</span> PFE internship
              starting{" "}
              <span className="tabular-nums whitespace-nowrap">
                Feb&nbsp;2027
              </span>{" "}
              in Data Science, Machine Learning, or AI Engineering.
            </p>

            <div className="mb-5 flex flex-wrap items-center gap-3">
              <a href="#systems" className="pill-primary">
                {HERO_COPY.primaryCta}
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-secondary"
              >
                <span>{HERO_COPY.secondaryCta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <p className="type-meta tabular-nums text-ink-muted">
              {HERO_COPY.trustCaption}
            </p>
          </div>

          {/* Right Column: Sharp 0px-framed dark portrait with #FFD333 wireframe accents */}
          <div className="md:col-span-5 md:flex md:justify-end">
            <div className="relative w-full overflow-hidden border border-hairline bg-ground aspect-[16/10] sm:aspect-[4/3] md:max-w-[460px] md:aspect-square">
              <Image
                src="/images/wassim_portfolio.jpeg"
                alt="Wassim Moussaif — AI Systems and MLOps Engineer portrait with geometric neural wireframe overlay"
                fill
                priority
                sizes="(max-width: 767px) 100vw, 460px"
                className="object-cover object-[50%_24%] md:object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
