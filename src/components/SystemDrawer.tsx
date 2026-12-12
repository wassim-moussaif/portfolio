"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { FlagshipSystem } from "@/data/portfolio";
import type { GitHubRepoSummary } from "@/lib/github";
import { SystemWireframe } from "@/components/SystemWireframe";

interface SystemDrawerProps {
  system: FlagshipSystem | null;
  matchedRepo: GitHubRepoSummary | null;
  onClose: () => void;
}

export function SystemDrawer({
  system,
  matchedRepo,
  onClose,
}: SystemDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!system) return;

    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [system, onClose]);

  if (!system) return null;

  const repoUrl = matchedRepo?.htmlUrl ?? system.fallbackRepoUrl;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-system-title"
      className="fixed inset-0 z-50 flex justify-end bg-ground/80"
      onClick={onClose}
    >
      {/* Sharp 0px cornered case-study drawer */}
      <div
        className="relative flex h-full w-full max-w-[680px] flex-col overflow-y-auto border-l border-hairline bg-ground"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-hairline bg-ground px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="type-meta tabular-nums text-signal">
              {system.index}
            </span>
            <span className="type-meta text-ink-muted">{system.category}</span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close system case study"
            className="pill-secondary !px-3.5 !py-2"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        {/* Wireframe schematic preview */}
        <div className="border-b border-hairline bg-ground">
          <div className="aspect-[16/9] w-full overflow-hidden">
            <SystemWireframe
              variant={system.id}
              className="h-full w-full"
            />
          </div>
        </div>

        {/* Case study details */}
        <div className="flex flex-1 flex-col gap-8 p-6 md:p-8">
          <div>
            <h3 id="drawer-system-title" className="type-h2 mb-3">
              {system.title}
            </h3>
            <p className="type-body text-ink-secondary">
              {system.architectureOverview}
            </p>
          </div>

          <div className="border-t border-hairline pt-6">
            <h4 className="type-meta mb-4 uppercase text-ink-muted">
              Pipeline Architecture
            </h4>
            <ol className="space-y-3">
              {system.pipelineStages.map((stage, idx) => (
                <li
                  key={stage}
                  className="flex items-start gap-4 border border-hairline bg-surface px-4 py-3.5"
                >
                  <span className="type-meta tabular-nums text-signal">
                    0{idx + 1}
                  </span>
                  <span className="type-body text-[15px] text-ink-secondary">
                    {stage}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="border-t border-hairline pt-6">
            <h4 className="type-meta mb-4 uppercase text-ink-muted">
              Verified Technology Stack
            </h4>
            <ul className="flex flex-wrap gap-2">
              {system.stack.map((tech) => (
                <li
                  key={tech}
                  className="type-meta border border-hairline bg-surface px-3 py-1.5 text-ink-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {matchedRepo && (
            <div className="border border-hairline bg-surface p-4">
              <p className="type-meta mb-1 text-ink-muted">
                Synced GitHub Repository
              </p>
              <p className="type-body text-[15px] font-medium text-ink-primary">
                {matchedRepo.name}
              </p>
              {matchedRepo.description && (
                <p className="type-meta mt-1 text-ink-secondary">
                  {matchedRepo.description}
                </p>
              )}
            </div>
          )}

          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-primary"
            >
              <span>{matchedRepo ? "Open Repository" : "View GitHub Profile"}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a href="#contact" onClick={onClose} className="pill-secondary">
              Discuss Architecture
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
