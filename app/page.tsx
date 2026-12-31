import Link from "next/link";
import { ArrowRight, ExternalLink, Mail, Monitor } from "lucide-react";
import { WindowFrame } from "@/components/windows/WindowFrame";
import { MiniSqlIdeStrip } from "@/components/home/MiniSqlIdeStrip";
import { SocialIcon } from "@/components/shared/SocialIcons";
import { PROFILE, SOCIAL_LINKS } from "@/data/profile";
import { TOP_3_PROJECTS } from "@/data/projects";

export default function HomePage() {
  const quickSocials = SOCIAL_LINKS;

  return (
    <WindowFrame
      title="Welcome"
      icon={<Monitor className="h-4 w-4" />}
      closeHref=""
      maxWidthClassName="max-w-5xl"
      bodyClassName="p-6 sm:p-8"
      statusBar={
        <>
          <span>
            {PROFILE.cityShort} · {PROFILE.availabilityShort}
          </span>
          <span className="font-mono text-[10.5px] opacity-80">
            Data Analytics · Business Intelligence · SQL · Python
          </span>
        </>
      }
    >
      <div className="space-y-6">
        {/* Hero: Balanced 4:5 portrait centered on mobile, flush on desktop */}
        <section
          aria-label="Pratik Upadhye introduction"
          className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:gap-8 sm:text-left"
        >
          <div
            className="mx-auto w-44 shrink-0 overflow-hidden rounded-[2px] border p-[2px] sm:mx-0 sm:w-44 md:w-[196px]"
            style={{
              borderColor: "var(--portrait-border)",
              backgroundColor: "var(--portrait-matte)",
            }}
          >
            <div className="aspect-[4/5] w-full overflow-hidden bg-[#14161A]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/pratik-portrait.jpg"
                alt="Pratik Prasanna Upadhye — Data & BI Analyst"
                className="h-full w-full object-cover object-[50%_20%] grayscale contrast-[1.04]"
                loading="eager"
              />
            </div>
          </div>

          <div className="flex min-w-0 flex-1 flex-col items-center justify-center space-y-3.5 sm:items-start">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight sm:text-[42px] sm:leading-[1.08]">
                {PROFILE.name}
              </h1>

              <p
                className="max-w-[60ch] text-sm leading-relaxed sm:text-[15px]"
                style={{ color: "var(--text-muted)" }}
              >
                Data Analyst, Business Analyst, and BI Developer in Mumbai
                building reliable Power BI dashboards, SQL and Python models,
                and automated reporting workflows that support clear business
                decisions.
              </p>
            </div>

            {/* Compact Connections / Social row with icons inside intro block */}
            <div
              aria-label="Professional connections"
              className="flex flex-wrap items-center justify-center gap-1.5 pt-0.5 sm:justify-start"
            >
              {quickSocials.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="os-btn-retro group inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-1 text-[11px] font-semibold"
                  style={{ backgroundColor: link.tintVar }}
                >
                  <SocialIcon id={link.id} className="h-3.5 w-3.5 shrink-0" />
                  <span>{link.label}</span>
                  <ExternalLink className="h-2.5 w-2.5 opacity-65 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ))}
            </div>

            {/* Primary CTA Row (identical retro bevel styling) */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1 sm:justify-start">
              <Link
                href="/projects"
                className="os-btn-primary-retro group inline-flex min-w-[162px] items-center justify-center gap-2 rounded-[2px] px-4 py-2 text-xs font-semibold"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/about"
                className="os-btn-retro group inline-flex min-w-[162px] items-center justify-center gap-2 rounded-[2px] px-4 py-2 text-xs font-semibold"
              >
                <span>More About Me</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contact"
                className="os-btn-retro group inline-flex min-w-[144px] items-center justify-center gap-2 rounded-[2px] px-4 py-2 text-xs font-semibold"
              >
                <Mail className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-y-0.5" />
                <span>Contact Me</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Mini SQL IDE Strip */}
        <MiniSqlIdeStrip />

        {/* Top 3 Projects — clean retro beveled cards without PRJ codes */}
        <section
          aria-label="Featured analytics and business intelligence projects"
          className="space-y-3 border-t pt-5"
          style={{ borderColor: "var(--rule-subtle)" }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2
              className="font-mono text-[11px] font-semibold tracking-[0.08em] uppercase"
              style={{ color: "var(--text-subtle)" }}
            >
              Top 3 Projects
            </h2>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 font-ui text-xs font-medium hover:underline"
              style={{ color: "var(--accent)" }}
            >
              <span>All Projects</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {TOP_3_PROJECTS.map((project) => (
              <Link
                key={project.id}
                href="/projects"
                className="os-tile-retro group flex flex-col gap-2 rounded-[2px] border-t-[2px] p-4"
                style={{ borderTopColor: "var(--accent)" }}
              >
                <h3 className="text-[14.5px] font-bold leading-snug group-hover:underline">
                  {project.title}
                </h3>

                <p
                  className="line-clamp-2 text-xs leading-relaxed"
                  style={{ color: "var(--text-muted)" }}
                >
                  {project.focus}
                </p>

                <p
                  className="mt-auto pt-1 font-mono text-[10.5px]"
                  style={{ color: "var(--text-subtle)" }}
                >
                  {project.tools.slice(0, 4).join(" · ")}
                </p>

                <span
                  className="inline-flex items-center gap-1 pt-0.5 font-ui text-xs font-semibold"
                  style={{ color: "var(--accent)" }}
                >
                  <span>View</span>
                  <ArrowRight className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </WindowFrame>
  );
}
