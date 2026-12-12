"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

type SubmissionState =
  | { status: "idle" }
  | { status: "sending" }
  | { status: "delivered"; detail: string }
  | { status: "error"; detail: string };

export function ContactBand() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [submission, setSubmission] = useState<SubmissionState>({
    status: "idle",
  });

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmission({ status: "sending" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          organization,
          message,
          website,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setSubmission({
          status: "error",
          detail:
            payload.error ??
            "Unable to deliver message right now. Use direct email above.",
        });
        return;
      }

      setSubmission({
        status: "delivered",
        detail:
          payload.message ??
          "Delivered — your inquiry has been transmitted to Wassim Moussaif.",
      });
      setName("");
      setEmail("");
      setOrganization("");
      setMessage("");
    } catch {
      setSubmission({
        status: "error",
        detail: "Network error during transmission. Please use direct email.",
      });
    }
  }

  const isSending = submission.status === "sending";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-hairline bg-ground band-padding"
    >
      <div className="dossier-container">
        <div className="mb-6 flex flex-col gap-2 md:mb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="type-meta mb-1.5 text-ink-muted">
              PFE Internship · Starting Feb&nbsp;2027
            </p>
            <h2 id="contact-heading" className="type-h2">
              Contact
            </h2>
          </div>

          <p className="type-body max-w-[46ch] text-ink-secondary">
            Direct channels for engineering leads and technical recruiters
            hiring for Data Science, ML, or AI Engineering PFE roles.
          </p>
        </div>

        {/* 3 equal hairline-separated channel cells */}
        <div className="mb-8 grid grid-cols-1 border border-hairline bg-surface md:grid-cols-3">
          {/* Email cell */}
          <div className="flex flex-col justify-between gap-6 border-b border-hairline p-6 md:border-b-0 md:border-r">
            <div>
              <p className="type-meta mb-2 text-ink-muted">01 · Email</p>
              <h3 className="type-h3 break-all">{PROFILE.email}</h3>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="pill-secondary !px-4 !py-2.5"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
              <a
                href={`mailto:${PROFILE.email}`}
                className="pill-secondary !px-4 !py-2.5"
              >
                <span>Open</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* LinkedIn cell */}
          <div className="flex flex-col justify-between gap-6 border-b border-hairline p-6 md:border-b-0 md:border-r">
            <div>
              <p className="type-meta mb-2 text-ink-muted">02 · LinkedIn</p>
              <h3 className="type-h3">
                linkedin.com/in/{PROFILE.linkedinHandle}
              </h3>
            </div>
            <div>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-secondary !px-4 !py-2.5"
              >
                <span>Open Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* GitHub cell */}
          <div className="flex flex-col justify-between gap-6 p-6">
            <div>
              <p className="type-meta mb-2 text-ink-muted">03 · GitHub</p>
              <h3 className="type-h3">github.com/{PROFILE.githubHandle}</h3>
            </div>
            <div>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-secondary !px-4 !py-2.5"
              >
                <span>Open Repositories</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Compact sharp-cornered message form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="border border-hairline bg-ground p-6 md:p-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
            <h3 className="type-h3">Send Direct Message</h3>

            <div
              role="status"
              aria-live="polite"
              className="flex items-center gap-2 text-[13px] font-medium leading-none"
            >
              {submission.status === "idle" && (
                <span className="text-ink-muted">
                  Direct dispatch to {PROFILE.email}
                </span>
              )}
              {submission.status === "sending" && (
                <>
                  <span
                    className="inline-block h-[6px] w-[6px] rounded-full bg-status"
                    aria-hidden="true"
                  />
                  <span className="text-status">Sending transmission...</span>
                </>
              )}
              {submission.status === "delivered" && (
                <>
                  <span
                    className="inline-block h-[6px] w-[6px] rounded-full bg-status"
                    aria-hidden="true"
                  />
                  <span className="text-status">{submission.detail}</span>
                </>
              )}
              {submission.status === "error" && (
                <span className="text-signal">{submission.detail}</span>
              )}
            </div>
          </div>

          {/* Honeypot anti-spam field */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div>
              <label
                htmlFor="contact-name"
                className="type-meta mb-2 block text-ink-muted"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your full name"
                className="sharp-input placeholder:text-ink-muted/45"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="type-meta mb-2 block text-ink-muted"
              >
                Work Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@company.com"
                className="sharp-input placeholder:text-ink-muted/45"
              />
            </div>

            <div>
              <label
                htmlFor="contact-org"
                className="type-meta mb-2 block text-ink-muted"
              >
                Company / Team
              </label>
              <input
                id="contact-org"
                name="organization"
                type="text"
                value={organization}
                onChange={(event) => setOrganization(event.target.value)}
                placeholder="Optional organization"
                className="sharp-input placeholder:text-ink-muted/45"
              />
            </div>
          </div>

          <div className="mt-5">
            <label
              htmlFor="contact-message"
              className="type-meta mb-2 block text-ink-muted"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              minLength={10}
              rows={4}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Role scope, team stack, or PFE internship timeline (Feb 2027)..."
              className="sharp-input resize-y placeholder:text-ink-muted/45"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <button
              type="submit"
              disabled={isSending}
              className="pill-primary"
            >
              {isSending ? "Sending..." : "Send Message"}
            </button>

            <span className="type-meta text-ink-muted">
              Casablanca / Khouribga · PFE Availability Feb&nbsp;2027
            </span>
          </div>
        </form>
      </div>
    </section>
  );
}
