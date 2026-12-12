import {
  FLAGSHIP_SYSTEMS,
  NAVIGATION_LINKS,
  PROFILE,
} from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline bg-ground pt-10 pb-8 md:pt-14">
      <div className="dossier-container">
        {/* 3 grouped link columns */}
        <div className="grid grid-cols-1 gap-8 pb-10 sm:grid-cols-3 md:pb-12">
          <div>
            <h2 className="type-meta mb-4 uppercase text-ink-muted">
              Navigation
            </h2>
            <ul className="space-y-2.5">
              {NAVIGATION_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="type-body text-[15px] text-ink-secondary link-hover"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="type-meta mb-4 uppercase text-ink-muted">
              Projects
            </h2>
            <ul className="space-y-2.5">
              {FLAGSHIP_SYSTEMS.map((sys) => (
                <li key={sys.id}>
                  <a
                    href="#systems"
                    className="type-body text-[15px] text-ink-secondary link-hover"
                  >
                    {sys.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="type-meta mb-4 uppercase text-ink-muted">
              Profiles
            </h2>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-body text-[15px] text-ink-secondary link-hover"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-body text-[15px] text-ink-secondary link-hover"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="type-body text-[15px] text-ink-secondary link-hover"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href="/api/cv?lang=en"
                  download="Wassim_Moussaif_CV_EN.pdf"
                  className="type-body text-[15px] text-ink-secondary link-hover"
                >
                  CV (EN)
                </a>
              </li>
              <li>
                <a
                  href="/api/cv?lang=fr"
                  download="Wassim_Moussaif_CV_FR.pdf"
                  className="type-body text-[15px] text-ink-secondary link-hover"
                >
                  CV (FR)
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Full-width edge-to-edge uppercase display wordmark */}
        <div className="border-y border-hairline py-6 md:py-8">
          <p className="footer-wordmark select-none whitespace-nowrap">
            {PROFILE.wordmarkUpper}
          </p>
        </div>

        {/* Bottom metadata bar */}
        <div className="flex flex-col justify-between gap-4 pt-6 sm:flex-row sm:items-center">
          <p className="type-meta tabular-nums text-ink-muted">
            © 2026 Wassim&nbsp;Moussaif. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="type-meta text-ink-muted link-hover"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="type-meta text-ink-muted link-hover"
            >
              LinkedIn
            </a>
            <span className="type-meta text-ink-muted">{PROFILE.location}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
