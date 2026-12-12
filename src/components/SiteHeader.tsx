"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowDownToLine, ChevronDown, Menu, X } from "lucide-react";
import { NAVIGATION_LINKS, PROFILE } from "@/data/portfolio";

export function SiteHeader() {
  const [cvMenuOpen, setCvMenuOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const cvMenuRef = useRef<HTMLDivElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      const target = event.target as Node;
      if (cvMenuRef.current && !cvMenuRef.current.contains(target)) {
        setCvMenuOpen(false);
      }
      if (mobileNavRef.current && !mobileNavRef.current.contains(target)) {
        setMobileNavOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setCvMenuOpen(false);
        setMobileNavOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="bg-ground">
      {/* Tier 1: Top Brand Row */}
      <div className="dossier-container py-3">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <a
            href="#top"
            className="relative py-1 text-[18px] font-medium leading-none tracking-[-0.01em] text-ink-primary after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-signal after:transition-transform after:duration-150 hover:after:scale-x-100"
          >
            Wassim&nbsp;Moussaif
          </a>

          <div className="flex items-center gap-2.5 text-[13px] font-normal leading-none tracking-[0.02em] text-ink-muted tabular-nums">
            <span
              className="inline-block h-[6px] w-[6px] rounded-full bg-status shrink-0"
              aria-hidden="true"
            />
            <span>Available for PFE · Feb&nbsp;2027</span>
          </div>
        </div>
      </div>

      {/* Tier 2: Full-width hairline-bordered navigation bar */}
      <div className="border-y border-hairline" ref={mobileNavRef}>
        <div className="dossier-container py-2.5">
          <div className="flex items-center justify-between gap-3">
            {/* Desktop inline navigation with #FFD333 hover line */}
            <nav aria-label="Primary navigation" className="hidden md:block">
              <ul className="flex items-center gap-7">
                {NAVIGATION_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="type-control relative inline-block py-2 text-ink-muted transition-colors duration-150 hover:text-ink-primary after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-signal after:transition-transform after:duration-150 hover:after:scale-x-100 focus-visible:after:scale-x-100"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Mobile menu trigger (< 768px) */}
            <div className="md:hidden">
              <button
                type="button"
                onClick={() => setMobileNavOpen((prev) => !prev)}
                aria-expanded={mobileNavOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={mobileNavOpen ? "Close navigation menu" : "Open navigation menu"}
                className="pill-secondary whitespace-nowrap !gap-1.5 !px-3 !py-2 !text-[12.5px] hover:!border-signal sm:!gap-2 sm:!px-4 sm:!py-2.5 sm:!text-[14px]"
              >
                {mobileNavOpen ? (
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Menu className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>Menu</span>
              </button>
            </div>

            {/* Pinned primary actions with #FFD333 hover border line */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="relative" ref={cvMenuRef}>
                <button
                  type="button"
                  onClick={() => setCvMenuOpen((prev) => !prev)}
                  aria-expanded={cvMenuOpen}
                  aria-haspopup="menu"
                  className="pill-secondary whitespace-nowrap !gap-1.5 !px-3 !py-2 !text-[12.5px] hover:!border-signal sm:!gap-2 sm:!px-4 sm:!py-2.5 sm:!text-[14px]"
                >
                  <ArrowDownToLine className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Download CV</span>
                  <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </button>

                {cvMenuOpen && (
                  <div
                    role="menu"
                    aria-label="Select CV language"
                    className="absolute right-0 top-full z-40 mt-2 w-48 border border-hairline bg-surface"
                  >
                    <a
                      role="menuitem"
                      href="/api/cv?lang=en"
                      download="Wassim_Moussaif_CV_EN.pdf"
                      onClick={() => setCvMenuOpen(false)}
                      className="flex items-center justify-between border-b border-hairline px-4 py-3 text-[13px] font-medium text-ink-primary transition-colors duration-150 hover:border-b-signal hover:bg-ground"
                    >
                      <span>CV — English</span>
                      <span className="text-ink-muted">PDF</span>
                    </a>
                    <a
                      role="menuitem"
                      href="/api/cv?lang=fr"
                      download="Wassim_Moussaif_CV_FR.pdf"
                      onClick={() => setCvMenuOpen(false)}
                      className="flex items-center justify-between border-b border-transparent px-4 py-3 text-[13px] font-medium text-ink-primary transition-colors duration-150 hover:border-b-signal hover:bg-ground"
                    >
                      <span>CV — Français</span>
                      <span className="text-ink-muted">PDF</span>
                    </a>
                  </div>
                )}
              </div>

              <a
                href="#contact"
                aria-label={`Get in touch with ${PROFILE.name}`}
                className="pill-primary whitespace-nowrap !px-3 !py-2 !text-[12.5px] hover:!border-ink-primary sm:!px-4 sm:!py-2.5 sm:!text-[14px]"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>

        {/* Sharp 0px mobile navigation drawer with #FFD333 hover line */}
        {mobileNavOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="border-t border-hairline bg-surface md:hidden"
          >
            <ul className="dossier-container divide-y divide-hairline">
              {NAVIGATION_LINKS.map((item, idx) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileNavOpen(false)}
                    className="relative flex items-center justify-between py-3.5 type-control text-ink-primary transition-colors duration-150 hover:text-signal after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-signal after:transition-transform after:duration-150 hover:after:scale-x-100"
                  >
                    <span>{item.label}</span>
                    <span className="type-meta tabular-nums text-ink-muted">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
