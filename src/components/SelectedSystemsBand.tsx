"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  CERTIFICATION_ITEMS,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  FLAGSHIP_SYSTEMS,
  type FlagshipSystem,
  type SystemId,
} from "@/data/portfolio";
import type { GitHubRepoSummary } from "@/lib/github";
import { SystemWireframe } from "@/components/SystemWireframe";
import { SystemDrawer } from "@/components/SystemDrawer";

interface SelectedSystemsBandProps {
  matchedBySystem: Record<SystemId, GitHubRepoSummary | null>;
  syncSource: "live" | "fallback";
}

export function SelectedSystemsBand({
  matchedBySystem,
  syncSource,
}: SelectedSystemsBandProps) {
  const [activeSystem, setActiveSystem] = useState<FlagshipSystem | null>(null);

  const renderCard = (system: FlagshipSystem) => {
    const matchedRepo = matchedBySystem[system.id];
    const repoUrl = matchedRepo?.htmlUrl ?? system.fallbackRepoUrl;

    return (
      <article
        key={system.id}
        className="group flex flex-col border border-hairline bg-surface transition-colors duration-150 hover:border-ink-primary"
      >
        {/* Clickable schematic preview opens the case-study drawer */}
        <button
          type="button"
          onClick={() => setActiveSystem(system)}
          aria-label={`Inspect ${system.title} architecture`}
          className={`relative block w-full cursor-pointer overflow-hidden border-b border-hairline bg-ground text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-signal ${system.aspectClass}`}
        >
          <SystemWireframe
            variant={system.id}
            className="h-full w-full transition-transform duration-150 group-hover:scale-[1.015]"
          />
        </button>

        <div className="flex flex-1 flex-col p-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <span className="type-meta tabular-nums text-ink-muted">
              {system.index} · {system.category}
            </span>

            {/* Sibling Inspect & Direct GitHub links (never nested) */}
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setActiveSystem(system)}
                className="inline-flex cursor-pointer items-center gap-1 type-meta text-signal link-hover"
              >
                <span>Inspect</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${system.shortTitle} on GitHub`}
                className="inline-flex items-center gap-1 type-meta text-ink-muted link-hover"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <h3 className="type-h3 mb-3">
            <button
              type="button"
              onClick={() => setActiveSystem(system)}
              className="cursor-pointer text-left link-hover"
            >
              {system.title}
            </button>
          </h3>

          <p className="type-body mb-4 text-ink-secondary">
            {system.summary}
          </p>

          <ul className="mb-4 flex flex-wrap gap-2">
            {system.scopeTags.map((tag) => (
              <li
                key={tag}
                className="type-meta tabular-nums border border-hairline bg-ground px-2.5 py-1 text-ink-muted"
              >
                {tag}
              </li>
            ))}
          </ul>

          <p className="type-meta mt-auto tabular-nums text-ink-muted">
            {system.stack.join(" · ")}
          </p>

          {matchedRepo && (
            <p className="type-meta mt-3 border-t border-hairline pt-3 text-ink-muted">
              GitHub: {matchedRepo.name}
              {matchedRepo.language ? ` · ${matchedRepo.language}` : ""}
            </p>
          )}
        </div>
      </article>
    );
  };

  return (
    <section
      id="systems"
      aria-labelledby="systems-heading"
      className="border-t border-hairline bg-ground band-padding"
    >
      <div className="dossier-container">
        <div className="mb-6 flex flex-col gap-2 md:mb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="type-meta mb-1.5 text-ink-muted">
              Production Case Studies
            </p>
            <h2 id="systems-heading" className="type-h2">
              Selected Systems
            </h2>
          </div>

          <p className="type-meta tabular-nums text-ink-muted">
            Inspect architecture or open repository directly
            {syncSource === "live" ? " · GitHub synced" : ""}
          </p>
        </div>

        {/* Tighter 16:10 2-column gallery in strict 01->04 order */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {FLAGSHIP_SYSTEMS.map(renderCard)}
        </div>

        {/* Verified Experience, Education & Certifications Ledger within Band 3 */}
        <div className="mt-10 border-t border-hairline pt-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Experience */}
            <div className="lg:col-span-7">
              <h3 className="type-meta mb-3.5 uppercase text-ink-muted">
                Engineering Experience
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {EXPERIENCE_ITEMS.map((exp) => (
                  <div
                    key={exp.company}
                    className="border border-hairline bg-surface p-6"
                  >
                    <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="type-h3">{exp.company}</h4>
                      <span className="type-meta tabular-nums text-ink-muted">
                        {exp.period} · {exp.location}
                      </span>
                    </div>
                    <p className="type-body mb-4 text-ink-primary">
                      {exp.role}
                    </p>
                    <ul className="mb-4 space-y-1.5 text-[15px] text-ink-secondary">
                      {exp.highlights.map((item) => (
                        <li key={item} className="tabular-nums">
                          — {item}
                        </li>
                      ))}
                    </ul>
                    <p className="type-meta text-ink-muted">
                      {exp.stack.join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Certifications */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div>
                <h3 className="type-meta mb-3.5 uppercase text-ink-muted">
                  Education
                </h3>
                <div className="divide-y divide-hairline border border-hairline bg-surface">
                  {EDUCATION_ITEMS.map((edu) => (
                    <div key={edu.degree} className="p-5">
                      <div className="mb-1 flex items-baseline justify-between gap-3">
                        <span className="type-body font-medium text-ink-primary">
                          {edu.degree}
                        </span>
                        <span className="type-meta shrink-0 tabular-nums text-ink-muted">
                          {edu.period}
                        </span>
                      </div>
                      <p className="type-meta text-ink-muted">
                        {edu.institution} · {edu.location}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="type-meta mb-3.5 uppercase text-ink-muted">
                  Certifications
                </h3>
                <div className="divide-y divide-hairline border border-hairline bg-surface">
                  {CERTIFICATION_ITEMS.map((cert) => (
                    <div key={cert.title} className="p-5">
                      <p className="type-body font-medium text-ink-primary">
                        {cert.title}
                      </p>
                      <p className="type-meta mt-1 tabular-nums text-ink-muted">
                        {cert.issuer} · {cert.year}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SystemDrawer
        system={activeSystem}
        matchedRepo={activeSystem ? matchedBySystem[activeSystem.id] : null}
        onClose={() => setActiveSystem(null)}
      />
    </section>
  );
}
