"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Award,
  Briefcase,
  CheckCircle2,
  Cpu,
  ExternalLink,
  GraduationCap,
  Layers,
  Mail,
  TrendingUp,
  UserRound,
  X,
} from "lucide-react";
import { WindowFrame } from "@/components/windows/WindowFrame";
import {
  CERTIFICATIONS,
  EDUCATION_RECORDS,
  EXPERIENCE,
  JOB_SIMULATION,
  PROFESSIONAL_DEVELOPMENT,
  PROFILE,
  SKILL_GROUPS,
} from "@/data/profile";

type RecordId =
  | "experience"
  | "education"
  | "certifications"
  | "skills"
  | "development"
  | "simulation";

interface RecordTileMeta {
  id: RecordId;
  title: string;
  badge: string;
  icon: typeof Briefcase;
}

const SYSTEM_RECORD_TILES: RecordTileMeta[] = [
  {
    id: "experience",
    title: "Professional Experience",
    badge: "2 roles",
    icon: Briefcase,
  },
  {
    id: "education",
    title: "Education",
    badge: "3 credentials",
    icon: GraduationCap,
  },
  {
    id: "certifications",
    title: "Certifications",
    badge: "4 verified",
    icon: Award,
  },
  {
    id: "skills",
    title: "Skills & Capabilities",
    badge: "4 domains",
    icon: Cpu,
  },
  {
    id: "development",
    title: "Professional Development",
    badge: "Active track",
    icon: TrendingUp,
  },
  {
    id: "simulation",
    title: "Job Simulation",
    badge: "Forage · Tata",
    icon: Layers,
  },
];

export function AboutSystemProperties() {
  const [activeRecord, setActiveRecord] = useState<RecordId | null>(null);

  useEffect(() => {
    if (!activeRecord) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveRecord(null);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeRecord]);

  const activeMeta = activeRecord
    ? SYSTEM_RECORD_TILES.find((tile) => tile.id === activeRecord) ?? null
    : null;

  return (
    <>
      <WindowFrame
        title="System Properties — About Me"
        icon={<UserRound className="h-4 w-4" />}
        maxWidthClassName="max-w-5xl"
        bodyClassName="p-5 sm:p-7"
        statusBar={
          <>
            <span>{PROFILE.availabilityShort}</span>
            <span>{PROFILE.location}</span>
          </>
        }
      >
        <div className="space-y-7">
          {/* Concise SEO/AEO/GEO System Profile */}
          <section className="grid grid-cols-1 gap-5 md:grid-cols-[1.35fr_0.9fr] md:items-start">
            <div className="space-y-3">
              <p
                className="font-mono text-[10.5px] tracking-[0.08em] uppercase"
                style={{ color: "var(--accent)" }}
              >
                System Profile
              </p>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {PROFILE.fullName}
              </h1>
              <p
                className="max-w-[62ch] text-sm leading-relaxed"
                style={{ color: "var(--text-muted)" }}
              >
                {PROFILE.intro}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Link
                  href="/contact"
                  className="os-btn-primary-retro inline-flex items-center gap-2 rounded-[2px] px-4 py-2 text-xs font-semibold"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Get in Touch</span>
                </Link>
                <Link
                  href="/projects"
                  className="os-btn-retro inline-flex items-center gap-2 rounded-[2px] px-3.5 py-2 text-xs font-semibold"
                >
                  <span>Browse Projects</span>
                </Link>
              </div>
            </div>

            <dl
              className="os-surface divide-y rounded-[2px] font-mono text-[11.5px]"
              style={{ borderColor: "var(--window-border-inner)" }}
            >
              <div className="flex justify-between gap-3 px-3.5 py-2.5">
                <dt style={{ color: "var(--text-subtle)" }}>Location</dt>
                <dd className="text-right font-medium">{PROFILE.cityShort}</dd>
              </div>
              <div className="flex justify-between gap-3 px-3.5 py-2.5">
                <dt style={{ color: "var(--text-subtle)" }}>Focus</dt>
                <dd className="text-right font-medium">Data / BI / Business</dd>
              </div>
              <div className="flex justify-between gap-3 px-3.5 py-2.5">
                <dt style={{ color: "var(--text-subtle)" }}>Background</dt>
                <dd className="text-right font-medium">B.E. EXTC · AI &amp; ML</dd>
              </div>
              <div className="flex justify-between gap-3 px-3.5 py-2.5">
                <dt style={{ color: "var(--text-subtle)" }}>Status</dt>
                <dd
                  className="text-right font-medium"
                  style={{ color: "var(--accent)" }}
                >
                  Open to roles
                </dd>
              </div>
            </dl>
          </section>

          {/* Clean 2×3 retro progressive-disclosure tile grid */}
          <section
            aria-label="System records"
            className="space-y-3 border-t pt-5"
            style={{ borderColor: "var(--rule-subtle)" }}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
              <h2
                className="font-mono text-[10.5px] font-semibold tracking-[0.08em] uppercase"
                style={{ color: "var(--text-subtle)" }}
              >
                System Records
              </h2>
              <span
                className="font-mono text-[10.5px]"
                style={{ color: "var(--text-subtle)" }}
              >
                Select any record to inspect
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {SYSTEM_RECORD_TILES.map((tile) => {
                const Icon = tile.icon;
                return (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => setActiveRecord(tile.id)}
                    className="os-tile-retro group flex items-center gap-3.5 rounded-[2px] p-4 text-left"
                  >
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border"
                      style={{
                        backgroundColor: "var(--surface-subtle)",
                        borderColor: "var(--window-border-inner)",
                        color: "var(--accent)",
                      }}
                    >
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.85} />
                    </span>
                    <div className="min-w-0 space-y-1">
                      <p className="text-sm font-bold leading-snug group-hover:underline">
                        {tile.title}
                      </p>
                      <span
                        className="inline-block rounded-[2px] border px-1.5 py-0.5 font-mono text-[10px]"
                        style={{
                          backgroundColor: "var(--surface-subtle)",
                          borderColor: "var(--window-border-inner)",
                          color: "var(--text-muted)",
                        }}
                      >
                        {tile.badge}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </WindowFrame>

      {/* System Record Inspector Dialog */}
      {activeRecord && activeMeta ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5"
          onPointerDown={(event) => {
            if (event.target === event.currentTarget) setActiveRecord(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="record-inspector-title"
            className="os-window flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-[4px]"
          >
            {/* Titlebar */}
            <div className="os-titlebar flex h-9 shrink-0 items-center justify-between gap-2 px-3">
              <div className="flex min-w-0 items-center gap-2">
                <activeMeta.icon className="h-4 w-4 shrink-0" />
                <h2
                  id="record-inspector-title"
                  className="truncate text-[13px] font-bold"
                >
                  {activeMeta.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveRecord(null)}
                aria-label={`Close ${activeMeta.title}`}
                className="inline-flex h-6 w-6 items-center justify-center rounded-[2px] border border-white/30 text-white"
                style={{ backgroundColor: "var(--titlebar-close-bg)" }}
              >
                <X className="h-3.5 w-3.5" strokeWidth={2.5} />
              </button>
            </div>

            {/* Body */}
            <div
              className="min-h-0 flex-1 overflow-y-auto p-5 text-xs leading-relaxed sm:text-[13px]"
              style={{ backgroundColor: "var(--surface-inset)" }}
            >
              {activeRecord === "experience" ? (
                <div className="space-y-3">
                  {EXPERIENCE.map((exp) => (
                    <article
                      key={exp.id}
                      className="space-y-2 rounded-[2px] border p-4"
                      style={{
                        borderColor: "var(--window-border-inner)",
                        backgroundColor: "var(--surface-subtle)",
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px]">
                        <span style={{ color: "var(--accent)" }}>
                          {exp.period}
                        </span>
                        <span style={{ color: "var(--text-subtle)" }}>
                          {exp.type} · {exp.location}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-sm font-bold">{exp.role}</h3>
                        <p style={{ color: "var(--text-muted)" }}>
                          {exp.organization}
                        </p>
                      </div>
                      <p style={{ color: "var(--text-muted)" }}>
                        {exp.summary}
                      </p>
                      <ul className="list-disc space-y-1 pl-4">
                        {exp.highlights.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              ) : null}

              {activeRecord === "education" ? (
                <div className="space-y-3">
                  {EDUCATION_RECORDS.map((edu) => (
                    <article
                      key={edu.id}
                      className="space-y-1.5 rounded-[2px] border p-4"
                      style={{
                        borderColor: "var(--window-border-inner)",
                        backgroundColor: "var(--surface-subtle)",
                      }}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-sm font-bold">{edu.degree}</h3>
                        {edu.period ? (
                          <span
                            className="font-mono text-[10.5px]"
                            style={{ color: "var(--accent)" }}
                          >
                            {edu.period}
                          </span>
                        ) : null}
                      </div>
                      <p style={{ color: "var(--text-muted)" }}>
                        {edu.institution} · {edu.location}
                      </p>
                      <p className="font-mono text-[11.5px] font-semibold">
                        {edu.score}
                      </p>
                      {edu.notableMentions && edu.notableMentions.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {edu.notableMentions.map((mention) => (
                            <span
                              key={mention}
                              className="rounded-[2px] border px-2 py-0.5 font-mono text-[10.5px] font-semibold"
                              style={{
                                borderColor: "var(--accent)",
                                backgroundColor: "var(--accent-soft)",
                                color: "var(--accent)",
                              }}
                            >
                              {mention}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </article>
                  ))}
                </div>
              ) : null}

              {activeRecord === "certifications" ? (
                <div className="space-y-3">
                  {CERTIFICATIONS.map((cert) => (
                    <article
                      key={cert.title}
                      className="flex flex-col gap-3 rounded-[2px] border p-4 sm:flex-row sm:items-center sm:justify-between"
                      style={{
                        borderColor: "var(--window-border-inner)",
                        backgroundColor: "var(--surface-subtle)",
                      }}
                    >
                      <div className="space-y-1">
                        <h3 className="text-sm font-bold">{cert.title}</h3>
                        <p
                          className="font-mono text-[11px]"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {cert.issuer} ·{" "}
                          <span style={{ color: "var(--accent)" }}>
                            {cert.status}
                          </span>
                        </p>
                      </div>

                      <a
                        href={cert.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="os-btn-primary-retro inline-flex shrink-0 items-center justify-center gap-1.5 rounded-[2px] px-3 py-1.5 text-[11px] font-semibold"
                      >
                        <span>View Certificate</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </article>
                  ))}
                </div>
              ) : null}

              {activeRecord === "skills" ? (
                <div className="space-y-4">
                  {SKILL_GROUPS.map((group) => (
                    <section
                      key={group.id}
                      className="space-y-2.5 rounded-[2px] border p-4"
                      style={{
                        borderColor: "var(--window-border-inner)",
                        backgroundColor: "var(--surface-subtle)",
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="font-mono text-[10.5px] font-semibold"
                          style={{ color: "var(--accent)" }}
                        >
                          {group.index}
                        </span>
                        <h3 className="text-sm font-bold">{group.title}</h3>
                      </div>
                      <ul className="flex list-none flex-wrap gap-1.5 p-0">
                        {group.items.map((skill) => (
                          <li
                            key={skill}
                            className="rounded-[2px] border px-2 py-1 font-mono text-[11px]"
                            style={{
                              backgroundColor: "var(--surface-inset)",
                              borderColor: "var(--window-border-inner)",
                              color: "var(--text-main)",
                            }}
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              ) : null}

              {activeRecord === "development" ? (
                <div className="space-y-4">
                  <section
                    className="space-y-2.5 rounded-[2px] border p-4"
                    style={{
                      borderColor: "var(--window-border-inner)",
                      backgroundColor: "var(--surface-subtle)",
                    }}
                  >
                    <h3 className="text-sm font-bold">Completed</h3>
                    <ul className="space-y-2">
                      {PROFESSIONAL_DEVELOPMENT.completed.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0"
                            style={{ color: "var(--accent)" }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section
                    className="space-y-2.5 rounded-[2px] border p-4"
                    style={{
                      borderColor: "var(--window-border-inner)",
                      backgroundColor: "var(--surface-subtle)",
                    }}
                  >
                    <h3 className="text-sm font-bold">Current Focus</h3>
                    <ul className="list-disc space-y-1.5 pl-4">
                      {PROFESSIONAL_DEVELOPMENT.currentFocus.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>
                </div>
              ) : null}

              {activeRecord === "simulation" ? (
                <article
                  className="space-y-3 rounded-[2px] border p-4"
                  style={{
                    borderColor: "var(--window-border-inner)",
                    backgroundColor: "var(--surface-subtle)",
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px]">
                    <span style={{ color: "var(--accent)" }}>
                      Completed: {JOB_SIMULATION.completedDate}
                    </span>
                    <span style={{ color: "var(--text-subtle)" }}>
                      Program period: {JOB_SIMULATION.programPeriod}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-bold">
                      {JOB_SIMULATION.title}
                    </h3>
                    <p style={{ color: "var(--text-muted)" }}>
                      {JOB_SIMULATION.organization}
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-mono text-[10.5px] font-semibold uppercase" style={{ color: "var(--text-subtle)" }}>
                      Key Tasks Completed
                    </h4>
                    <ul className="list-disc space-y-1 pl-4">
                      {JOB_SIMULATION.tasks.map((task) => (
                        <li key={task}>{task}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-2">
                    <a
                      href={JOB_SIMULATION.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="os-btn-primary-retro inline-flex items-center gap-1.5 rounded-[2px] px-3.5 py-2 text-xs font-semibold"
                    >
                      <span>View Certificate</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ) : null}
            </div>

            {/* Footer */}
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
                onClick={() => setActiveRecord(null)}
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
