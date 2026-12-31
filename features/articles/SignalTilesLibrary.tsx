"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LayoutGrid,
  List,
  Newspaper,
  X,
} from "lucide-react";
import { WindowFrame } from "@/components/windows/WindowFrame";
import { MarkdownBody } from "@/components/articles/MarkdownBody";
import { SocialIcon } from "@/components/shared/SocialIcons";
import {
  PASTEL_META,
  SIGNAL_CATEGORIES,
  type ArticleMeta,
  type SignalCategory,
} from "@/data/articles";

interface SignalTilesLibraryProps {
  articles: ArticleMeta[];
  bodies: Record<string, string>;
}

export function SignalTilesLibrary({
  articles,
  bodies,
}: SignalTilesLibraryProps) {
  const [category, setCategory] = useState<SignalCategory>("all");
  const [viewMode, setViewMode] = useState<"tiles" | "list">("tiles");
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const filtered =
    category === "all"
      ? articles
      : articles.filter((item) => item.category === category);

  const activeIndex = activeSlug
    ? filtered.findIndex((item) => item.slug === activeSlug)
    : -1;
  const activeArticle =
    activeIndex >= 0
      ? filtered[activeIndex]
      : activeSlug
        ? articles.find((item) => item.slug === activeSlug) ?? null
        : null;

  useEffect(() => {
    if (!activeArticle) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveSlug(null);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeArticle]);

  const openArticle = (slug: string) => {
    setGalleryIndex(0);
    setActiveSlug(slug);
  };

  const prevArticle =
    activeIndex > 0 ? filtered[activeIndex - 1] : null;
  const nextArticle =
    activeIndex >= 0 && activeIndex < filtered.length - 1
      ? filtered[activeIndex + 1]
      : null;

  return (
    <>
      <WindowFrame
        title="Articles — Signal Tiles"
        icon={<Newspaper className="h-4 w-4" />}
        maxWidthClassName="max-w-5xl"
        toolbar={
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-2">
              <Link
                href="/"
                className="os-btn-retro inline-flex shrink-0 items-center gap-1 rounded-[2px] px-2.5 py-1 text-[11px] font-semibold"
              >
                <ArrowLeft className="h-3 w-3" />
                <span>Home</span>
              </Link>
              <span
                className="truncate font-mono text-[11px]"
                style={{ color: "var(--text-muted)" }}
              >
                {filtered.length}{" "}
                {filtered.length === 1 ? "article" : "articles"} in{" "}
                <strong>{category}</strong>
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1 self-end sm:self-auto">
              <button
                type="button"
                onClick={() => setViewMode("tiles")}
                aria-pressed={viewMode === "tiles"}
                className={`inline-flex items-center gap-1 rounded-[2px] px-2.5 py-1 font-ui text-[11px] font-semibold ${
                  viewMode === "tiles" ? "os-btn-primary-retro" : "os-btn-retro"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>Tiles</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                aria-pressed={viewMode === "list"}
                className={`inline-flex items-center gap-1 rounded-[2px] px-2.5 py-1 font-ui text-[11px] font-semibold ${
                  viewMode === "list" ? "os-btn-primary-retro" : "os-btn-retro"
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span>List</span>
              </button>
            </div>
          </div>
        }
        statusBar={
          <>
            <span>{articles.length} published essays &amp; analyses</span>
            <span>Signal Tiles · Pratik Upadhye</span>
          </>
        }
        bodyClassName="p-4 sm:p-6"
      >
        <div className="space-y-5">
          {/* Masthead */}
          <header className="space-y-1.5">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Signal Tiles
            </h1>
            <p
              className="max-w-[65ch] text-xs leading-relaxed sm:text-sm"
              style={{ color: "var(--text-muted)" }}
            >
              Research essays and technical deep dives by Pratik Upadhye across
              future-of-work strategy, retro computing, game engines, early web
              history, and decentralized protocol mechanics.
            </p>
          </header>

          {/* Category filter nav bar */}
          <nav
            aria-label="Article categories"
            className="flex flex-wrap gap-1.5"
          >
            {SIGNAL_CATEGORIES.map((cat) => {
              const isActive = category === cat.id;
              const count =
                cat.id === "all"
                  ? articles.length
                  : articles.filter((a) => a.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setCategory(cat.id)}
                  className={`rounded-[2px] px-2.5 py-1.5 font-mono text-[11px] font-medium lowercase ${
                    isActive ? "os-btn-primary-retro" : "os-btn-retro"
                  }`}
                >
                  {cat.label} ({count})
                </button>
              );
            })}
          </nav>

          {/* Tiles vs List view */}
          {viewMode === "tiles" ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((article) => {
                const pastel = PASTEL_META[article.pastelAccent];
                const isWide = Boolean(article.isWide && category === "all");

                return (
                  <article
                    key={article.slug}
                    className={`group flex flex-col overflow-hidden rounded-[2px] border transition-transform duration-150 hover:-translate-y-0.5 ${
                      isWide ? "sm:col-span-2 lg:col-span-2" : ""
                    }`}
                    style={{
                      backgroundColor: pastel.bgVar,
                      borderColor: pastel.borderVar,
                      boxShadow:
                        "inset 1px 1px 0 var(--bevel-light), inset -1px -1px 0 var(--bevel-dark)",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => openArticle(article.slug)}
                      className="block w-full overflow-hidden border-b text-left"
                      style={{ borderColor: pastel.borderVar }}
                    >
                      <div
                        className={`w-full overflow-hidden ${
                          isWide ? "aspect-[16/7] bg-[#F7F3E6] dark:bg-[#1C1A13]" : "aspect-[16/9] bg-black/5"
                        }`}
                        style={isWide ? { backgroundColor: pastel.bgVar } : undefined}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={article.webpCover}
                          alt={`${article.title} cover illustration`}
                          loading={article.featured ? "eager" : "lazy"}
                          className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                            isWide ? "object-contain p-1.5" : "object-cover"
                          }`}
                        />
                      </div>
                    </button>

                    <div className="flex flex-1 flex-col gap-2 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                        <span
                          className="font-semibold uppercase tracking-[0.04em]"
                          style={{ color: pastel.accentVar }}
                        >
                          {article.featured ? "Featured · " : ""}
                          {article.category}
                        </span>
                        <span style={{ color: "var(--text-muted)" }}>
                          {article.readTime}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => openArticle(article.slug)}
                        className="text-left"
                      >
                        <h2
                          className={`font-bold leading-snug tracking-tight group-hover:underline ${
                            isWide ? "text-lg sm:text-xl" : "text-[15px]"
                          }`}
                          style={{ color: "var(--text-main)" }}
                        >
                          {article.title}
                        </h2>
                      </button>

                      <p
                        className="line-clamp-3 text-xs leading-relaxed"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {article.summary}
                      </p>

                      <div
                        className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t pt-2.5"
                        style={{ borderColor: pastel.borderVar }}
                      >
                        <button
                          type="button"
                          onClick={() => openArticle(article.slug)}
                          className="inline-flex items-center gap-1 font-ui text-xs font-semibold hover:underline"
                          style={{ color: pastel.accentVar }}
                        >
                          <span>Read Article</span>
                          <ArrowRight className="h-3 w-3" />
                        </button>

                        {article.substackUrl ? (
                          <div className="flex items-center gap-2">
                            <a
                              href={article.substackUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="os-btn-retro inline-flex items-center gap-1 rounded-[2px] px-2 py-0.5 text-[10.5px] font-semibold"
                              style={{ backgroundColor: "var(--social-substack-bg)" }}
                            >
                              <SocialIcon id="substack" className="h-3 w-3" />
                              <span>Substack</span>
                              <ExternalLink className="h-2.5 w-2.5" />
                            </a>
                            {article.externalUrl ? (
                              <a
                                href={article.externalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="os-btn-retro inline-flex items-center gap-1 rounded-[2px] px-2 py-0.5 text-[10.5px] font-semibold"
                                style={{ backgroundColor: "var(--social-linkedin-bg)" }}
                              >
                                <SocialIcon id="linkedin" className="h-3 w-3" />
                                <span>LinkedIn</span>
                                <ExternalLink className="h-2.5 w-2.5" />
                              </a>
                            ) : null}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div
              className="os-surface divide-y rounded-[2px]"
              style={{ borderColor: "var(--window-border-inner)" }}
            >
              {filtered.map((article) => {
                const pastel = PASTEL_META[article.pastelAccent];
                return (
                  <button
                    key={article.slug}
                    type="button"
                    onClick={() => openArticle(article.slug)}
                    className="flex w-full items-center justify-between gap-4 border-l-[4px] px-4 py-3 text-left transition-colors hover:bg-[var(--accent-soft)]"
                    style={{
                      borderColor: "var(--rule-subtle)",
                      borderLeftColor: pastel.accentVar,
                    }}
                  >
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
                        <span
                          className="font-semibold uppercase"
                          style={{ color: pastel.accentVar }}
                        >
                          {article.featured ? "Featured · " : ""}
                          {article.category}
                        </span>
                        <span style={{ color: "var(--text-subtle)" }}>
                          · {article.readTime}
                        </span>
                      </div>
                      <h2 className="text-sm font-semibold">{article.title}</h2>
                      <p
                        className="line-clamp-1 text-xs"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {article.summary}
                      </p>
                    </div>
                    <span
                      className="shrink-0 font-ui text-xs font-semibold"
                      style={{ color: pastel.accentVar }}
                    >
                      Read →
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </WindowFrame>

      {/* Distraction-free 65ch reader modal */}
      {activeArticle ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-5"
          onPointerDown={(event) => {
            if (event.target === event.currentTarget) setActiveSlug(null);
          }}
        >
          <article
            role="dialog"
            aria-modal="true"
            aria-labelledby="signal-reader-title"
            className="os-window flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-[4px]"
          >
            {/* Titlebar */}
            <div className="os-titlebar flex h-9 shrink-0 items-center justify-between gap-2 px-3">
              <div className="flex min-w-0 items-center gap-2">
                <Newspaper className="h-4 w-4 shrink-0" />
                <span className="truncate text-[13px] font-bold">
                  {activeArticle.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveSlug(null)}
                aria-label="Close article reader"
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[2px] border border-white/30 text-white"
                style={{ backgroundColor: "var(--titlebar-close-bg)" }}
              >
                <X className="h-3.5 w-3.5" strokeWidth={2.5} />
              </button>
            </div>

            {/* Reader content */}
            <div
              className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8"
              style={{ backgroundColor: "var(--surface-inset)" }}
            >
              <div className="mx-auto max-w-[65ch] space-y-6">
                <header
                  className="space-y-3 border-b pb-5"
                  style={{ borderColor: "var(--rule-subtle)" }}
                >
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px]">
                    <span
                      className="rounded-[2px] border px-2 py-0.5 font-semibold uppercase"
                      style={{
                        backgroundColor:
                          PASTEL_META[activeArticle.pastelAccent].bgVar,
                        borderColor:
                          PASTEL_META[activeArticle.pastelAccent].borderVar,
                        color: PASTEL_META[activeArticle.pastelAccent].accentVar,
                      }}
                    >
                      {activeArticle.category}
                    </span>
                    <span style={{ color: "var(--text-subtle)" }}>
                      · {activeArticle.readTime}
                    </span>
                  </div>

                  <h1
                    id="signal-reader-title"
                    className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
                  >
                    {activeArticle.title}
                  </h1>

                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {activeArticle.summary}
                  </p>

                  {activeArticle.substackUrl || activeArticle.externalUrl ? (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {activeArticle.substackUrl ? (
                        <a
                          href={activeArticle.substackUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="os-btn-primary-retro inline-flex items-center gap-1.5 rounded-[2px] px-3 py-1.5 text-xs font-semibold"
                        >
                          <SocialIcon id="substack" className="h-3.5 w-3.5" />
                          <span>View on Substack</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : null}
                      {activeArticle.externalUrl ? (
                        <a
                          href={activeArticle.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="os-btn-retro inline-flex items-center gap-1.5 rounded-[2px] px-3 py-1.5 text-xs font-semibold"
                          style={{ backgroundColor: "var(--social-linkedin-bg)" }}
                        >
                          <SocialIcon id="linkedin" className="h-3.5 w-3.5" />
                          <span>Connect on LinkedIn</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </header>

                {/* Optional WEF visual slide deck viewer */}
                {activeArticle.galleryImages &&
                activeArticle.galleryImages.length > 0 ? (
                  <section
                    aria-label="Visual report slides"
                    className="space-y-2.5"
                  >
                    <div
                      className="overflow-hidden rounded-[2px] border"
                      style={{ borderColor: "var(--window-border-inner)" }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={activeArticle.galleryImages[galleryIndex]}
                        alt={`${activeArticle.title} — visual slide ${galleryIndex + 1} of ${activeArticle.galleryImages.length}`}
                        className="block w-full object-contain"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() =>
                          setGalleryIndex((prev) =>
                            prev === 0
                              ? activeArticle.galleryImages!.length - 1
                              : prev - 1,
                          )
                        }
                        className="os-btn-retro inline-flex items-center gap-1 rounded-[2px] px-2.5 py-1 text-[11px] font-semibold"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                        <span>Prev Slide</span>
                      </button>
                      <span
                        className="font-mono text-[11px]"
                        style={{ color: "var(--text-subtle)" }}
                      >
                        Slide {galleryIndex + 1} /{" "}
                        {activeArticle.galleryImages.length}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setGalleryIndex(
                            (prev) =>
                              (prev + 1) % activeArticle.galleryImages!.length,
                          )
                        }
                        className="os-btn-retro inline-flex items-center gap-1 rounded-[2px] px-2.5 py-1 text-[11px] font-semibold"
                      >
                        <span>Next Slide</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </section>
                ) : null}

                {/* Stripped semantic Markdown body */}
                <MarkdownBody markdown={bodies[activeArticle.slug] || ""} />
              </div>
            </div>

            {/* Footer nav */}
            <div
              className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t px-4 py-2 text-[11px]"
              style={{
                backgroundColor: "var(--status-bg)",
                borderColor: "var(--status-border)",
                color: "var(--text-muted)",
              }}
            >
              <button
                type="button"
                onClick={() => setActiveSlug(null)}
                className="os-btn-retro inline-flex items-center gap-1 rounded-[2px] px-2.5 py-1 text-[11px] font-semibold"
              >
                <ArrowLeft className="h-3 w-3" />
                <span>Back (Esc)</span>
              </button>

              <div className="flex items-center gap-1.5">
                {prevArticle ? (
                  <button
                    type="button"
                    onClick={() => openArticle(prevArticle.slug)}
                    className="os-btn-retro inline-flex items-center gap-1 rounded-[2px] px-2.5 py-1 text-[11px] font-semibold"
                  >
                    <ChevronLeft className="h-3 w-3" />
                    <span>Prev</span>
                  </button>
                ) : null}
                {nextArticle ? (
                  <button
                    type="button"
                    onClick={() => openArticle(nextArticle.slug)}
                    className="os-btn-retro inline-flex items-center gap-1 rounded-[2px] px-2.5 py-1 text-[11px] font-semibold"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-3 w-3" />
                  </button>
                ) : null}
              </div>
            </div>
          </article>
        </div>
      ) : null}
    </>
  );
}
