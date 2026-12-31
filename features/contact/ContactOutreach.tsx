"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Check,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  X,
} from "lucide-react";
import { WindowFrame } from "@/components/windows/WindowFrame";
import { SocialIcon } from "@/components/shared/SocialIcons";
import {
  CONTACT_CONFIG,
  PRIMARY_SOCIAL_LINKS,
  PROFILE,
  SECONDARY_SOCIAL_LINKS,
} from "@/data/profile";

function buildResumeEmail(name: string, company: string, note: string) {
  const trimmedName = name.trim();
  const trimmedCompany = company.trim();
  const trimmedNote = note.trim();

  const subject =
    trimmedName || trimmedCompany
      ? `Resume Request — ${trimmedName || "Hiring Team"}${
          trimmedCompany ? ` (${trimmedCompany})` : ""
        }`
      : "Resume Request — Portfolio Inquiry";

  const body = [
    "Hi Pratik,",
    "",
    "I came across your portfolio and am interested in your profile for a Data / BI / Business Analyst opportunity. Could you please share your latest resume?",
    "",
    `Name: ${trimmedName || "—"}`,
    `Company / Role: ${trimmedCompany || "—"}`,
    `Note: ${trimmedNote || "—"}`,
    "",
    "Thanks,",
    trimmedName,
  ].join("\n");

  const mailtoHref = `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;

  return { subject, body, mailtoHref };
}

export function ContactOutreach() {
  const [emailCopied, setEmailCopied] = useState(false);
  const [messageCopied, setMessageCopied] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const [visitorName, setVisitorName] = useState("");
  const [visitorCompany, setVisitorCompany] = useState("");
  const [visitorNote, setVisitorNote] = useState("");

  const linkedin = PRIMARY_SOCIAL_LINKS.find((link) => link.id === "linkedin");

  useEffect(() => {
    if (!modalOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [modalOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const { subject, body, mailtoHref } = buildResumeEmail(
    visitorName,
    visitorCompany,
    visitorNote,
  );

  const handleCopyMessage = async () => {
    const formatted = `To: ${CONTACT_CONFIG.email}\nSubject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setMessageCopied(true);
      window.setTimeout(() => setMessageCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <>
      <WindowFrame
        title="Contact — Mail & Outreach"
        icon={<Mail className="h-4 w-4" />}
        maxWidthClassName="max-w-4xl"
        bodyClassName="p-5 sm:p-7"
        toolbar={
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: "var(--accent)" }}
              />
              <span className="font-ui font-semibold">
                Open to Data Analyst, BI Analyst &amp; Business Analyst roles
              </span>
            </div>
            <span
              className="font-mono text-[11px]"
              style={{ color: "var(--text-muted)" }}
            >
              Mumbai / Remote
            </span>
          </div>
        }
        statusBar={
          <>
            <span className="font-mono text-[11px]">
              Direct email: {CONTACT_CONFIG.displayEmail}
            </span>
            <span>{PROFILE.location}</span>
          </>
        }
      >
        <div className="space-y-6">
          {/* Direct Outreach Action Bar */}
          <section
            aria-label="Direct outreach actions"
            className="os-surface space-y-4 rounded-[2px] border-l-[3px] p-5"
            style={{ borderLeftColor: "var(--accent)" }}
          >
            <div className="space-y-1.5">
              <p
                className="font-mono text-[10.5px] tracking-[0.08em] uppercase"
                style={{ color: "var(--accent)" }}
              >
                Direct Outreach
              </p>
              <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
                Let’s connect
              </h1>
              <p
                className="max-w-[60ch] text-xs leading-relaxed sm:text-sm"
                style={{ color: "var(--text-muted)" }}
              >
                Reach out directly via email or LinkedIn for Data Analyst,
                Business Analyst, or BI Developer roles, analytics
                collaborations, or resume requests.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={CONTACT_CONFIG.mailtoHref}
                className="os-btn-primary-retro inline-flex items-center gap-1.5 rounded-[2px] px-3.5 py-2 text-xs font-semibold"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Send Email</span>
                <ExternalLink className="h-3 w-3 opacity-85" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="os-btn-retro inline-flex items-center gap-1.5 rounded-[2px] px-3.5 py-2 text-xs font-semibold"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied ✓</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              {linkedin ? (
                <a
                  href={linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="os-btn-retro inline-flex items-center gap-1.5 rounded-[2px] px-3.5 py-2 text-xs font-semibold"
                >
                  <SocialIcon id="linkedin" className="h-3.5 w-3.5" />
                  <span>Connect on LinkedIn</span>
                  <ExternalLink className="h-3 w-3 opacity-70" />
                </a>
              ) : null}

              <button
                type="button"
                onClick={() => {
                  setMessageCopied(false);
                  setModalOpen(true);
                }}
                className="os-btn-retro inline-flex items-center gap-1.5 rounded-[2px] px-3 py-2 text-xs font-semibold"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Request Resume</span>
              </button>
            </div>
          </section>

          {/* Primary Channels (Email, LinkedIn, GitHub) */}
          <section className="space-y-2.5">
            <h2
              className="font-mono text-[10.5px] font-semibold tracking-[0.08em] uppercase"
              style={{ color: "var(--text-subtle)" }}
            >
              Primary Channels
            </h2>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {/* Email pastel card (spans 2 cols on desktop for clean 1+2 balance) */}
              <a
                href={CONTACT_CONFIG.mailtoHref}
                className="os-tile-retro group flex items-center justify-between gap-3 rounded-[2px] p-3.5 sm:col-span-2"
                style={{ backgroundColor: "var(--social-email-bg)" }}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border"
                    style={{
                      backgroundColor: "var(--surface-inset)",
                      borderColor: "var(--window-border-inner)",
                      color: "var(--accent)",
                    }}
                  >
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold group-hover:underline">
                      Email
                    </p>
                    <p
                      className="truncate font-mono text-[11px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {CONTACT_CONFIG.displayEmail}
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-65 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              {PRIMARY_SOCIAL_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="os-tile-retro group flex items-center justify-between gap-3 rounded-[2px] p-3.5"
                  style={{ backgroundColor: link.tintVar }}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border"
                      style={{
                        backgroundColor: "var(--surface-inset)",
                        borderColor: "var(--window-border-inner)",
                        color: "var(--text-main)",
                      }}
                    >
                      <SocialIcon id={link.id} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold group-hover:underline">
                        {link.label}
                      </p>
                      <p
                        className="truncate font-mono text-[11px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {link.handle}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-65 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ))}
            </div>
          </section>

          {/* Writing, Video & Social (YouTube, X, Substack, Instagram) */}
          <section className="space-y-2.5">
            <h2
              className="font-mono text-[10.5px] font-semibold tracking-[0.08em] uppercase"
              style={{ color: "var(--text-subtle)" }}
            >
              Writing, Video &amp; Social
            </h2>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {SECONDARY_SOCIAL_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="os-tile-retro group flex items-center justify-between gap-3 rounded-[2px] p-3.5"
                  style={{ backgroundColor: link.tintVar }}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border"
                      style={{
                        backgroundColor: "var(--surface-inset)",
                        borderColor: "var(--window-border-inner)",
                        color: "var(--text-main)",
                      }}
                    >
                      <SocialIcon id={link.id} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold group-hover:underline">
                        {link.label}
                      </p>
                      <p
                        className="truncate font-mono text-[11px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {link.handle}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-65 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ))}
            </div>
          </section>

          <div>
            <Link
              href="/"
              className="os-btn-retro inline-flex rounded-[2px] px-3.5 py-1.5 text-xs font-semibold"
            >
              Back to This PC
            </Link>
          </div>
        </div>
      </WindowFrame>

      {/* Retro Request Resume Quick-Mail Modal */}
      {modalOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5"
          onPointerDown={(event) => {
            if (event.target === event.currentTarget) setModalOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="request-resume-title"
            className="os-window flex max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden rounded-[4px]"
          >
            <div className="os-titlebar flex h-9 shrink-0 items-center justify-between gap-2 px-3">
              <div className="flex min-w-0 items-center gap-2">
                <FileText className="h-4 w-4 shrink-0" />
                <h2
                  id="request-resume-title"
                  className="truncate text-[13px] font-bold"
                >
                  Request Resume
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close Request Resume dialog"
                className="inline-flex h-6 w-6 items-center justify-center rounded-[2px] border border-white/30 text-white"
                style={{ backgroundColor: "var(--titlebar-close-bg)" }}
              >
                <X className="h-3.5 w-3.5" strokeWidth={2.5} />
              </button>
            </div>

            <div
              className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5 text-xs"
              style={{ backgroundColor: "var(--surface-inset)" }}
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label htmlFor="resume-visitor-name" className="block space-y-1.5">
                  <span className="font-ui font-semibold">
                    Your Name{" "}
                    <span style={{ color: "var(--text-subtle)" }}>
                      (optional)
                    </span>
                  </span>
                  <input
                    id="resume-visitor-name"
                    name="visitorName"
                    type="text"
                    value={visitorName}
                    onChange={(event) => setVisitorName(event.target.value)}
                    placeholder="e.g. Rohan Mehta"
                    className="os-surface w-full rounded-[2px] px-2.5 py-1.5 font-sans text-xs focus-visible:outline-offset-0"
                    style={{ color: "var(--text-main)" }}
                  />
                </label>

                <label htmlFor="resume-visitor-company" className="block space-y-1.5">
                  <span className="font-ui font-semibold">
                    Company / Role{" "}
                    <span style={{ color: "var(--text-subtle)" }}>
                      (optional)
                    </span>
                  </span>
                  <input
                    id="resume-visitor-company"
                    name="visitorCompany"
                    type="text"
                    value={visitorCompany}
                    onChange={(event) => setVisitorCompany(event.target.value)}
                    placeholder="e.g. Analytics Team — Data Analyst"
                    className="os-surface w-full rounded-[2px] px-2.5 py-1.5 font-sans text-xs focus-visible:outline-offset-0"
                    style={{ color: "var(--text-main)" }}
                  />
                </label>
              </div>

              <label htmlFor="resume-visitor-note" className="block space-y-1.5">
                <span className="font-ui font-semibold">
                  Short Note{" "}
                  <span style={{ color: "var(--text-subtle)" }}>
                    (optional)
                  </span>
                </span>
                <textarea
                  id="resume-visitor-note"
                  name="visitorNote"
                  rows={2}
                  value={visitorNote}
                  onChange={(event) => setVisitorNote(event.target.value)}
                  placeholder="Optional context or role details..."
                  className="os-surface w-full resize-none rounded-[2px] px-2.5 py-1.5 font-sans text-xs focus-visible:outline-offset-0"
                  style={{ color: "var(--text-main)" }}
                />
              </label>

              {/* Live mail preview */}
              <div
                className="space-y-2 rounded-[2px] border p-3 font-mono text-[11px] leading-relaxed"
                style={{
                  backgroundColor: "var(--surface-subtle)",
                  borderColor: "var(--window-border-inner)",
                }}
              >
                <p>
                  <span style={{ color: "var(--text-subtle)" }}>To:</span>{" "}
                  <strong>{CONTACT_CONFIG.email}</strong>
                </p>
                <p>
                  <span style={{ color: "var(--text-subtle)" }}>Subject:</span>{" "}
                  {subject}
                </p>
                <pre
                  className="whitespace-pre-wrap border-t pt-2 font-mono text-[10.5px]"
                  style={{
                    borderColor: "var(--rule-subtle)",
                    color: "var(--text-muted)",
                  }}
                >
                  {body}
                </pre>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={mailtoHref}
                  className="os-btn-primary-retro inline-flex items-center gap-1.5 rounded-[2px] px-3.5 py-2 text-xs font-semibold"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Open in Email App</span>
                  <ExternalLink className="h-3 w-3 opacity-85" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="os-btn-retro inline-flex items-center gap-1.5 rounded-[2px] px-3.5 py-2 text-xs font-semibold"
                >
                  {messageCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied ✓</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div
              className="flex shrink-0 items-center justify-between border-t px-4 py-2 text-[11px]"
              style={{
                backgroundColor: "var(--status-bg)",
                borderColor: "var(--status-border)",
                color: "var(--text-muted)",
              }}
            >
              <span>Esc to close</span>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="os-btn-retro rounded-[2px] px-3 py-1 text-xs font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
