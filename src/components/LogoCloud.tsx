import {
  EXTENDED_STACK_ITEMS,
  LOGO_CLOUD_ITEMS,
  type LogoMarkItem,
} from "@/data/portfolio";

function BrandMarkSvg({ id }: { id: LogoMarkItem["id"] }) {
  switch (id) {
    case "pytorch":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[20px] w-[20px] md:h-[24px] md:w-[24px] shrink-0"
          aria-hidden="true"
        >
          <path
            d="M17.2 7.2A7.5 7.5 0 1 1 6.7 7.1L12 1.8V5.1L8.5 8.6a5 5 0 1 0 7 0l1.7-1.4Z"
            fill="currentColor"
          />
          <circle cx="15.2" cy="4.8" r="1.4" fill="currentColor" />
        </svg>
      );

    case "docker":
      return (
        <svg
          viewBox="0 0 28 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[20px] w-[23px] md:h-[24px] md:w-[28px] shrink-0"
          aria-hidden="true"
        >
          <rect x="6" y="4" width="3.5" height="3.2" fill="currentColor" />
          <rect x="10.5" y="4" width="3.5" height="3.2" fill="currentColor" />
          <rect x="6" y="8.2" width="3.5" height="3.2" fill="currentColor" />
          <rect x="10.5" y="8.2" width="3.5" height="3.2" fill="currentColor" />
          <rect x="15" y="8.2" width="3.5" height="3.2" fill="currentColor" />
          <rect x="1.5" y="8.2" width="3.5" height="3.2" fill="currentColor" />
          <path
            d="M1 12.6H21.2c1.4 0 2.6-.7 3.4-1.8.8.8 1.4 2.1.8 3.6-.8 2-2.7 3-4.6 3.2-1.8 2.1-4.8 3.4-8.7 3.4-6.1 0-10.7-3.4-11.1-8.4Z"
            fill="currentColor"
          />
        </svg>
      );

    case "fastapi":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[20px] w-[20px] md:h-[24px] md:w-[24px] shrink-0"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8" />
          <path d="M13.2 5.5 7.5 13h4.2l-.9 5.5L16.5 11h-4.2l.9-5.5Z" fill="currentColor" />
        </svg>
      );

    case "mlflow":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[20px] w-[20px] md:h-[24px] md:w-[24px] shrink-0"
          aria-hidden="true"
        >
          <path
            d="M3 16.5C5.2 10 9.5 6.5 15.5 6.5h4.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="square"
          />
          <path
            d="M16.8 3.8 20.5 6.5l-3.7 2.7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="square"
          />
          <path
            d="M21 12.5c-2.2 5-6 7.5-11.5 7.5H5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="square"
          />
        </svg>
      );

    case "kubernetes":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[20px] w-[20px] md:h-[24px] md:w-[24px] shrink-0"
          aria-hidden="true"
        >
          <polygon
            points="12,2.2 20.4,6.4 21.8,15.4 15.6,21.5 8.4,21.5 2.2,15.4 3.6,6.4"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <circle cx="12" cy="12.5" r="2.8" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M12 6.5v3.2M12 15.3v3.2M6.8 9.5l2.8 1.6M14.4 13.9l2.8 1.6M17.2 9.5l-2.8 1.6M9.6 13.9l-2.8 1.6"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );

    case "oracle-cloud":
      return (
        <svg
          viewBox="0 0 32 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[20px] w-[27px] md:h-[24px] md:w-[32px] shrink-0"
          aria-hidden="true"
        >
          <rect
            x="2"
            y="5.5"
            width="28"
            height="13"
            rx="6.5"
            stroke="currentColor"
            strokeWidth="2.4"
          />
        </svg>
      );
  }
}

export function LogoCloud() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="border-t border-hairline bg-ground band-padding"
    >
      <div className="dossier-container">
        <div className="mb-6 flex flex-col gap-2 md:mb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="stack-heading" className="type-h2">
              Production Stack
            </h2>
          </div>
          <p className="type-meta text-ink-muted">
            Core ML frameworks, serving, data pipelines &amp; cloud orchestration
          </p>
        </div>

        {/* Row 1: Primary 6 stack marks with continuous horizontal marquee motion */}
        <div className="stack-marquee-row overflow-hidden border border-hairline bg-surface">
          <div className="stack-marquee-track">
            <ul
              aria-label="Core engineering technologies"
              className="flex shrink-0"
            >
              {LOGO_CLOUD_ITEMS.map((item) => (
                <li
                  key={item.id}
                  className="group relative flex w-[160px] shrink-0 flex-col items-center justify-center gap-2.5 border-r border-hairline bg-surface px-4 py-6 text-ink-muted transition-colors duration-150 hover:text-ink-primary sm:w-[196px] md:w-[229px] md:py-7"
                  title={`${item.name} — ${item.role}`}
                >
                  <BrandMarkSvg id={item.id} />
                  <span className="type-meta text-center text-ink-muted transition-colors duration-150 group-hover:text-ink-primary">
                    {item.name}
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-signal transition-transform duration-150 group-hover:scale-x-100"
                  />
                </li>
              ))}
            </ul>

            {/* Seamless loop duplicate */}
            <ul
              aria-hidden="true"
              className="flex shrink-0 motion-reduce:hidden"
            >
              {LOGO_CLOUD_ITEMS.map((item) => (
                <li
                  key={`${item.id}-dup`}
                  className="group relative flex w-[160px] shrink-0 flex-col items-center justify-center gap-2.5 border-r border-hairline bg-surface px-4 py-6 text-ink-muted transition-colors duration-150 hover:text-ink-primary sm:w-[196px] md:w-[229px] md:py-7"
                >
                  <BrandMarkSvg id={item.id} />
                  <span className="type-meta text-center text-ink-muted transition-colors duration-150 group-hover:text-ink-primary">
                    {item.name}
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-signal transition-transform duration-150 group-hover:scale-x-100"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Row 2: Extended engineering stack line moving in reverse direction */}
        <div className="stack-marquee-row overflow-hidden border-x border-b border-hairline bg-ground">
          <div className="stack-marquee-track-reverse">
            <ul
              aria-label="Extended production stack"
              className="flex shrink-0"
            >
              {EXTENDED_STACK_ITEMS.map((tech) => (
                <li
                  key={tech.name}
                  className="group relative flex shrink-0 items-center gap-3 border-r border-hairline px-5 py-3.5 transition-colors duration-150 hover:bg-surface"
                >
                  <span className="type-control text-ink-secondary transition-colors duration-150 group-hover:text-ink-primary">
                    {tech.name}
                  </span>
                  <span className="type-meta text-ink-muted">
                    · {tech.domain}
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-signal transition-transform duration-150 group-hover:scale-x-100"
                  />
                </li>
              ))}
            </ul>

            <ul
              aria-hidden="true"
              className="flex shrink-0 motion-reduce:hidden"
            >
              {EXTENDED_STACK_ITEMS.map((tech) => (
                <li
                  key={`${tech.name}-dup`}
                  className="group relative flex shrink-0 items-center gap-3 border-r border-hairline px-5 py-3.5 transition-colors duration-150 hover:bg-surface"
                >
                  <span className="type-control text-ink-secondary transition-colors duration-150 group-hover:text-ink-primary">
                    {tech.name}
                  </span>
                  <span className="type-meta text-ink-muted">
                    · {tech.domain}
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-signal transition-transform duration-150 group-hover:scale-x-100"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
