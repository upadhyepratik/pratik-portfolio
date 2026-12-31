"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpDown,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FolderOpen,
  LayoutGrid,
  List,
  X,
} from "lucide-react";
import { WindowFrame } from "@/components/windows/WindowFrame";
import {
  GITHUB_PROFILE_URL,
  NEXT_3_PROJECTS,
  OTHER_PROJECTS,
  PROJECT_FILTERS,
  PROJECTS,
  TOP_3_PROJECTS,
  type ProjectFilterCategory,
  type ProjectItem,
} from "@/data/projects";

type SortKey = "rank" | "title" | "category" | "artifactType";
type DetailTab = "overview" | "approach";

function ProjectCard({
  project,
  featuredTier = false,
  onSelect,
}: {
  project: ProjectItem;
  featuredTier?: boolean;
  onSelect: (project: ProjectItem) => void;
}) {
  return (
    <article
      className={`os-tile group flex flex-col gap-2.5 rounded-[2px] p-4 text-left ${
        featuredTier ? "border-t-[3px]" : ""
      }`}
      style={featuredTier ? { borderTopColor: "var(--accent)" } : undefined}
    >
      <div className="flex w-full items-center justify-between gap-2">
        <span
          className="font-mono text-[10.5px] font-semibold"
          style={{ color: "var(--accent)" }}
        >
          {featuredTier ? `#${project.rank} · ${project.code}` : project.code}
        </span>
        <span
          className="rounded-[2px] border px-1.5 py-0.5 font-mono text-[9.5px]"
          style={{
            borderColor: "var(--window-border-inner)",
            backgroundColor: "var(--surface-subtle)",
            color: "var(--text-muted)",
          }}
        >
          {project.artifactType === "Personal Project"
            ? "Personal"
            : project.artifactType === "Academic / Coursework"
              ? "Coursework"
              : "Utility"}
        </span>
      </div>

      <button
        type="button"
        onClick={() => onSelect(project)}
        className="text-left"
      >
        <h3 className="text-[14.5px] font-semibold leading-snug group-hover:underline">
          {project.title}
        </h3>
      </button>

      <p
        className="text-xs leading-relaxed"
        style={{ color: "var(--text-muted)" }}
      >
        {project.summary}
      </p>

      <p
        className="font-mono text-[10.5px]"
        style={{ color: "var(--text-subtle)" }}
      >
        {project.tools.join(" · ")}
      </p>

      <div
        className="mt-auto flex flex-wrap items-center gap-2 border-t pt-2.5"
        style={{ borderColor: "var(--rule-subtle)" }}
      >
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="os-btn rounded-[2px] px-2.5 py-1 text-[11px] font-semibold"
        >
          View Details
        </button>

        {project.repositoryUrl ? (
          <a
            href={project.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="os-btn-primary inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-1 text-[11px] font-semibold"
          >
            <span>View GitHub Repository</span>
            <ExternalLink className="h-3 w-3 shrink-0" />
          </a>
        ) : null}
      </div>
    </article>
  );
}

export function ProjectExplorer() {
  const [filter, setFilter] = useState<ProjectFilterCategory>("All Projects");
  const [viewMode, setViewMode] = useState<"tiles" | "details">("tiles");
  const [sortKey, setSortKey] = useState<SortKey>("rank");
  const [sortAsc, setSortAsc] = useState(true);
  const [showOtherInAll, setShowOtherInAll] = useState(false);
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [detailTab, setDetailTab] = useState<DetailTab>("overview");

  useEffect(() => {
    if (!selected) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selected]);

  const filtered = PROJECTS.filter((project) =>
    filter === "All Projects" ? true : project.category === filter,
  );

  const sorted = [...filtered].sort((a, b) => {
    const compare =
      sortKey === "rank"
        ? a.rank - b.rank
        : a[sortKey].localeCompare(b[sortKey]);
    return sortAsc ? compare : -compare;
  });

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((prev) => !prev);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const openProject = (project: ProjectItem) => {
    setDetailTab("overview");
    setSelected(project);
  };

  return (
    <>
      <WindowFrame
        title="Project Explorer"
        icon={<FolderOpen className="h-4 w-4" />}
        maxWidthClassName="max-w-5xl"
        toolbar={
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 flex-1 items-center gap-2 text-xs">
              <span
                className="shrink-0 font-ui font-semibold"
                style={{ color: "var(--text-muted)" }}
              >
                Address:
              </span>
              <div className="os-surface min-w-0 flex-1 truncate rounded-[2px] px-2.5 py-1 font-mono text-[11.5px]">
                C:\Users\Pratik\My Projects\
                {filter !== "All Projects" ? `${filter}\\` : ""}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1 self-end sm:self-auto">
              <button
                type="button"
                onClick={() => setViewMode("tiles")}
                aria-pressed={viewMode === "tiles"}
                className={`inline-flex items-center gap-1 rounded-[2px] border px-2.5 py-1 font-ui text-[11px] font-medium ${
                  viewMode === "tiles" ? "os-btn-primary" : "os-btn"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>Tiles</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("details")}
                aria-pressed={viewMode === "details"}
                className={`inline-flex items-center gap-1 rounded-[2px] border px-2.5 py-1 font-ui text-[11px] font-medium ${
                  viewMode === "details" ? "os-btn-primary" : "os-btn"
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span>Details</span>
              </button>
            </div>
          </div>
        }
        statusBar={
          <>
            <span>
              {PROJECTS.length} public GitHub repositories indexed (
              {TOP_3_PROJECTS.length} Top · {NEXT_3_PROJECTS.length} Next ·{" "}
              {OTHER_PROJECTS.length} Other)
            </span>
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono hover:underline"
              style={{ color: "var(--accent)" }}
            >
              <span>github.com/upadhyepratik</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </>
        }
        bodyClassName="p-4 sm:p-6"
      >
        <div className="space-y-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-xl font-bold tracking-tight">My Projects</h1>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                Portfolio-ranked Data Analytics, SQL, Power BI, NLP, and web
                engineering repositories by Pratik Prasanna Upadhye in Mumbai,
                India.
              </p>
            </div>
          </div>

          {/* Filter pills */}
          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap gap-1.5"
          >
            {PROJECT_FILTERS.map((cat) => {
              const active = filter === cat;
              const count =
                cat === "All Projects"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`rounded-[2px] px-3 py-1.5 text-[11.5px] font-medium ${
                    active ? "os-btn-primary" : "os-btn"
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          {/* View content */}
          {viewMode === "tiles" ? (
            filter === "All Projects" ? (
              <div className="space-y-6">
                {/* Top 3 Projects */}
                <section aria-label="Top 3 Projects" className="space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <h2
                      className="font-mono text-[11px] font-semibold tracking-[0.08em] uppercase"
                      style={{ color: "var(--accent)" }}
                    >
                      Top 3 Projects
                    </h2>
                    <span
                      className="font-mono text-[10.5px]"
                      style={{ color: "var(--text-subtle)" }}
                    >
                      Flagship Power BI, PostgreSQL, DAX &amp; Star Schema work
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {TOP_3_PROJECTS.map((project) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        featuredTier
                        onSelect={openProject}
                      />
                    ))}
                  </div>
                </section>

                {/* Next 3 Projects */}
                <section
                  aria-label="Next 3 Projects"
                  className="space-y-3 border-t pt-5"
                  style={{ borderColor: "var(--rule-subtle)" }}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <h2
                      className="font-mono text-[11px] font-semibold tracking-[0.08em] uppercase"
                      style={{ color: "var(--text-subtle)" }}
                    >
                      Next 3 Projects (Ranks 4–6)
                    </h2>
                    <span
                      className="font-mono text-[10.5px]"
                      style={{ color: "var(--text-subtle)" }}
                    >
                      BI Reporting, Python NLP &amp; Full-Stack Web
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {NEXT_3_PROJECTS.map((project) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        onSelect={openProject}
                      />
                    ))}
                  </div>
                </section>

                {/* Other Projects (collapsible inside All Projects to reduce clutter) */}
                <section
                  aria-label="Other Projects"
                  className="space-y-3 border-t pt-5"
                  style={{ borderColor: "var(--rule-subtle)" }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2
                        className="font-mono text-[11px] font-semibold tracking-[0.08em] uppercase"
                        style={{ color: "var(--text-subtle)" }}
                      >
                        Other Projects ({OTHER_PROJECTS.length})
                      </h2>
                      <p
                        className="text-[11.5px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        Additional experiments, Python notebooks, utilities, and
                        supporting repositories on GitHub.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowOtherInAll((prev) => !prev)}
                      aria-expanded={showOtherInAll}
                      className="os-btn inline-flex items-center gap-1.5 rounded-[2px] px-3 py-1.5 text-xs font-medium"
                    >
                      <span>{showOtherInAll ? "Hide" : "Show"} Other Projects</span>
                      {showOtherInAll ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  {showOtherInAll ? (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {OTHER_PROJECTS.map((project) => (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          onSelect={openProject}
                        />
                      ))}
                    </div>
                  ) : null}
                </section>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {sorted.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    featuredTier={project.tier === "top3"}
                    onSelect={openProject}
                  />
                ))}
              </div>
            )
          ) : (
            <div className="os-surface overflow-x-auto rounded-[2px]">
              <table className="w-full min-w-[660px] border-collapse text-left text-xs">
                <thead>
                  <tr
                    className="border-b font-ui text-[11px]"
                    style={{
                      backgroundColor: "var(--surface-subtle)",
                      borderColor: "var(--window-border-inner)",
                    }}
                  >
                    <th className="px-3 py-2 font-semibold">
                      <button
                        type="button"
                        onClick={() => handleSort("rank")}
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        Rank <ArrowUpDown className="h-3 w-3 opacity-60" />
                      </button>
                    </th>
                    <th className="px-3 py-2 font-semibold">
                      <button
                        type="button"
                        onClick={() => handleSort("title")}
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        Name <ArrowUpDown className="h-3 w-3 opacity-60" />
                      </button>
                    </th>
                    <th className="px-3 py-2 font-semibold">
                      <button
                        type="button"
                        onClick={() => handleSort("category")}
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        Category <ArrowUpDown className="h-3 w-3 opacity-60" />
                      </button>
                    </th>
                    <th className="px-3 py-2 font-semibold">Tools</th>
                    <th className="px-3 py-2 font-semibold">Repository</th>
                  </tr>
                </thead>
                <tbody
                  className="divide-y"
                  style={{ borderColor: "var(--rule-subtle)" }}
                >
                  {sorted.map((project) => (
                    <tr
                      key={project.id}
                      onClick={() => openProject(project)}
                      className="cursor-pointer transition-colors hover:bg-[var(--accent-soft)]"
                    >
                      <td
                        className="px-3 py-2.5 font-mono text-[11px]"
                        style={{
                          color:
                            project.tier === "top3"
                              ? "var(--accent)"
                              : "var(--text-subtle)",
                        }}
                      >
                        #{project.rank}
                      </td>
                      <td className="px-3 py-2.5 font-semibold">
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            openProject(project);
                          }}
                          className="text-left hover:underline"
                        >
                          {project.title}
                        </button>
                      </td>
                      <td
                        className="px-3 py-2.5"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {project.category}
                      </td>
                      <td
                        className="px-3 py-2.5 font-mono text-[10.5px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {project.tools.slice(0, 4).join(", ")}
                      </td>
                      <td className="px-3 py-2.5">
                        {project.repositoryUrl ? (
                          <a
                            href={project.repositoryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(event) => event.stopPropagation()}
                            className="inline-flex items-center gap-1 font-mono text-[11px] font-medium hover:underline"
                            style={{ color: "var(--accent)" }}
                          >
                            <span>GitHub</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : (
                          <span style={{ color: "var(--text-subtle)" }}>—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </WindowFrame>

      {/* Consolidated 2-tab Project Properties dialog */}
      {selected ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/48 p-3 sm:p-5"
          onPointerDown={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-detail-title"
            className="os-window flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-[4px]"
          >
            <div className="os-titlebar flex h-9 shrink-0 items-center justify-between px-3">
              <div className="flex min-w-0 items-center gap-2">
                <FolderOpen className="h-4 w-4 shrink-0" />
                <h2
                  id="project-detail-title"
                  className="truncate text-[13px] font-bold"
                >
                  {selected.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="inline-flex h-6 w-6 items-center justify-center rounded-[2px] border border-white/30 text-white"
                style={{ backgroundColor: "var(--titlebar-close-bg)" }}
              >
                <X className="h-3.5 w-3.5" strokeWidth={2.5} />
              </button>
            </div>

            {/* 2-tab header bar + single GitHub Repository button */}
            <div
              className="flex shrink-0 flex-col gap-2 border-b px-4 pt-2.5 sm:flex-row sm:items-end sm:justify-between"
              style={{
                backgroundColor: "var(--surface-subtle)",
                borderColor: "var(--window-border-inner)",
              }}
            >
              <div
                role="tablist"
                aria-label="Project sections"
                className="flex gap-1"
              >
                {(
                  [
                    { id: "overview", label: "Overview" },
                    { id: "approach", label: "Approach & Findings" },
                  ] as { id: DetailTab; label: string }[]
                ).map((tab) => {
                  const active = detailTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setDetailTab(tab.id)}
                      className="whitespace-nowrap rounded-t-[2px] border border-b-0 px-3 py-1.5 font-ui text-xs font-medium"
                      style={{
                        backgroundColor: active
                          ? "var(--surface-inset)"
                          : "transparent",
                        borderColor: active
                          ? "var(--window-border-inner)"
                          : "transparent",
                        color: active ? "var(--text-main)" : "var(--text-muted)",
                        marginBottom: active ? "-1px" : 0,
                      }}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {selected.repositoryUrl ? (
                <a
                  href={selected.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="os-btn-primary mb-2 inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-[2px] px-2.5 py-1 text-[11px] font-semibold sm:mb-1.5"
                >
                  <span>View GitHub Repository</span>
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
              ) : null}
            </div>

            {/* Body */}
            <div
              className="min-h-0 flex-1 overflow-y-auto p-5 text-xs leading-relaxed sm:text-[13px]"
              style={{ backgroundColor: "var(--surface-inset)" }}
            >
              {detailTab === "overview" ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2 font-mono text-[10.5px]">
                    <span
                      className="border px-2 py-0.5 font-semibold"
                      style={{
                        borderColor: "var(--window-border-inner)",
                        backgroundColor: "var(--surface-subtle)",
                        color: "var(--accent)",
                      }}
                    >
                      Rank #{selected.rank} · {selected.code}
                    </span>
                    <span
                      className="border px-2 py-0.5"
                      style={{
                        borderColor: "var(--window-border-inner)",
                        backgroundColor: "var(--surface-subtle)",
                      }}
                    >
                      {selected.category}
                    </span>
                    <span
                      className="border px-2 py-0.5"
                      style={{
                        borderColor: "var(--window-border-inner)",
                        backgroundColor: "var(--surface-subtle)",
                      }}
                    >
                      {selected.artifactType}
                    </span>
                  </div>

                  <div>
                    <h3 className="mb-1 font-ui text-xs font-bold">
                      Summary
                    </h3>
                    <p style={{ color: "var(--text-muted)" }}>
                      {selected.summary}
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-1 font-ui text-xs font-bold">
                      Problem Statement
                    </h3>
                    <p style={{ color: "var(--text-muted)" }}>
                      {selected.problemStatement}
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-1 font-ui text-xs font-bold">
                      Business Context &amp; Deliverables
                    </h3>
                    <p style={{ color: "var(--text-muted)" }}>
                      {selected.businessContext}
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-1 font-ui text-xs font-bold">
                      Tools &amp; Stack
                    </h3>
                    <p className="font-mono text-xs">
                      {selected.tools.join(" · ")}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <section className="space-y-2">
                    <h3 className="font-ui text-xs font-bold">
                      Data Pipeline &amp; Modeling
                    </h3>
                    <p
                      className="font-mono text-[11px]"
                      style={{ color: "var(--accent)" }}
                    >
                      Stack: {selected.tools.join(" · ")}
                    </p>
                    <ol
                      className="list-decimal space-y-1.5 pl-4"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {selected.dataApproach.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </section>

                  <section
                    className="space-y-2 border-t pt-4"
                    style={{ borderColor: "var(--rule-subtle)" }}
                  >
                    <h3 className="font-ui text-xs font-bold">
                      Key Findings &amp; Scope
                    </h3>
                    <ul
                      className="list-disc space-y-1.5 pl-4"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {selected.keyFindings.map((finding) => (
                        <li key={finding}>{finding}</li>
                      ))}
                      {selected.scope.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>
                </div>
              )}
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
                onClick={() => setSelected(null)}
                className="os-btn rounded-[2px] px-3 py-1 text-xs font-medium"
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
