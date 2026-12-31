"use client";

import type { ReactNode } from "react";
import { Film } from "lucide-react";

/**
 * Lightweight, zero-dependency semantic Markdown renderer for Signal Tiles.
 * Handles headings, paragraphs, bold/italic/code, links, fenced code blocks,
 * blockquotes, ordered/unordered lists, horizontal rules, normalized WebP
 * images, and `<!-- VIDEO_EXTRACTED: ... -->` placeholder notes safely.
 */

function isSafeUrl(url: string): boolean {
  return (
    url.startsWith("/") ||
    url.startsWith("https://") ||
    url.startsWith("http://")
  );
}

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern =
    /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith("[")) {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (linkMatch && isSafeUrl(linkMatch[2].trim())) {
        const href = linkMatch[2].trim();
        const isExternal = /^https?:\/\//i.test(href);
        nodes.push(
          <a
            key={key++}
            href={href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="underline underline-offset-2 hover:opacity-80"
            style={{ color: "var(--accent)" }}
          >
            {linkMatch[1]}
          </a>,
        );
      } else {
        nodes.push(token);
      }
    } else if (token.startsWith("**")) {
      nodes.push(
        <strong key={key++} className="font-semibold" style={{ color: "var(--text-main)" }}>
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith("`")) {
      nodes.push(
        <code
          key={key++}
          className="rounded-[2px] border px-1 py-0.5 font-mono text-[0.88em]"
          style={{
            backgroundColor: "var(--surface-subtle)",
            borderColor: "var(--rule-subtle)",
            color: "var(--text-main)",
          }}
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith("*")) {
      nodes.push(
        <em key={key++} className="italic">
          {token.slice(1, -1)}
        </em>,
      );
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

export function MarkdownBody({ markdown }: { markdown: string }) {
  const lines = markdown.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    if (!line) {
      i += 1;
      continue;
    }

    // Extracted video placeholder comment
    const videoMatch = /^<!--\s*VIDEO_EXTRACTED:\s*([\s\S]*?)-->$/i.exec(line);
    if (videoMatch) {
      blocks.push(
        <aside
          key={blockKey++}
          className="os-surface flex items-center gap-2.5 rounded-[2px] px-3.5 py-2.5 text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          <Film className="h-4 w-4 shrink-0" style={{ color: "var(--accent)" }} />
          <span>
            <strong style={{ color: "var(--text-main)" }}>Video clip omitted:</strong>{" "}
            {videoMatch[1].trim() || "Referenced media clip removed to keep the portfolio lightweight."}
          </span>
        </aside>,
      );
      i += 1;
      continue;
    }

    // Ignore other HTML comments cleanly
    if (line.startsWith("<!--") && line.endsWith("-->")) {
      i += 1;
      continue;
    }

    // Fenced code block
    if (line.startsWith("```")) {
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push(
        <pre
          key={blockKey++}
          className="os-surface overflow-x-auto rounded-[2px] p-3.5 font-mono text-xs leading-relaxed"
          style={{ color: "var(--text-main)" }}
        >
          <code>{codeLines.join("\n")}</code>
        </pre>,
      );
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(line)) {
      blocks.push(
        <hr
          key={blockKey++}
          className="border-0 border-t"
          style={{ borderColor: "var(--rule-subtle)" }}
        />,
      );
      i += 1;
      continue;
    }

    // Headings
    const headingMatch = /^(#{2,4})\s+(.*)$/.exec(line);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const content = renderInline(headingMatch[2]);
      if (level === 2) {
        blocks.push(
          <h2
            key={blockKey++}
            className="pt-2 text-lg font-bold tracking-tight sm:text-xl"
            style={{ color: "var(--text-main)" }}
          >
            {content}
          </h2>,
        );
      } else if (level === 3) {
        blocks.push(
          <h3
            key={blockKey++}
            className="pt-1 text-base font-bold tracking-tight"
            style={{ color: "var(--text-main)" }}
          >
            {content}
          </h3>,
        );
      } else {
        blocks.push(
          <h4
            key={blockKey++}
            className="text-sm font-bold"
            style={{ color: "var(--text-main)" }}
          >
            {content}
          </h4>,
        );
      }
      i += 1;
      continue;
    }

    // Standalone Markdown image
    const imgMatch = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(line);
    if (imgMatch && isSafeUrl(imgMatch[2].trim())) {
      const src = imgMatch[2].trim();
      const alt = imgMatch[1].trim() || "Article illustration";
      blocks.push(
        <figure key={blockKey++} className="space-y-1.5 py-1">
          <div
            className="overflow-hidden rounded-[2px] border"
            style={{ borderColor: "var(--window-border-inner)" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className="block max-h-[420px] w-full object-cover"
            />
          </div>
          {alt && !/^Image\s+\d+$/i.test(alt) ? (
            <figcaption
              className="font-mono text-[10.5px]"
              style={{ color: "var(--text-subtle)" }}
            >
              {alt}
            </figcaption>
          ) : null}
        </figure>,
      );
      i += 1;
      continue;
    }

    // Blockquote
    if (line.startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i += 1;
      }
      blocks.push(
        <blockquote
          key={blockKey++}
          className="border-l-[3px] py-1 pl-4 text-sm italic leading-relaxed"
          style={{
            borderColor: "var(--accent)",
            color: "var(--text-main)",
          }}
        >
          {renderInline(quoteLines.join(" "))}
        </blockquote>,
      );
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i += 1;
      }
      blocks.push(
        <ul key={blockKey++} className="list-disc space-y-1.5 pl-5 text-[14.5px] leading-relaxed">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      blocks.push(
        <ol key={blockKey++} className="list-decimal space-y-1.5 pl-5 text-[14.5px] leading-relaxed">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    // Subtle media credit line
    if (line.startsWith("Media Credit:")) {
      const urlPart = line.replace(/^Media Credit:\s*/, "").trim();
      blocks.push(
        <p
          key={blockKey++}
          className="break-all font-mono text-[10.5px]"
          style={{ color: "var(--text-subtle)" }}
        >
          Media Credit:{" "}
          {isSafeUrl(urlPart) ? (
            <a
              href={urlPart}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:opacity-80"
            >
              {urlPart}
            </a>
          ) : (
            urlPart
          )}
        </p>,
      );
      i += 1;
      continue;
    }

    // Default paragraph
    blocks.push(
      <p
        key={blockKey++}
        className="text-[14.5px] leading-[1.72]"
        style={{ color: "var(--text-muted)" }}
      >
        {renderInline(line)}
      </p>,
    );
    i += 1;
  }

  return <div className="space-y-4">{blocks}</div>;
}
