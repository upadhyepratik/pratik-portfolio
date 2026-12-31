import fs from "node:fs";
import path from "node:path";
import { ARTICLES_MANIFEST } from "@/data/articles";

const ARTICLES_DIR = path.join(process.cwd(), "data", "articles");

/**
 * Normalizes any Markdown image reference so it cleanly resolves under
 * `/articles/<slug>/<filename>.webp` served from `public/articles/`.
 */
function normalizeArticleMarkdown(slug: string, raw: string): string {
  // Strip leading timestamped H1 so the reader displays the clean manifest title once
  const withoutLeadingH1 = raw
    .replace(/^\uFEFF/, "")
    .replace(/^#\s+[^\r\n]+\r?\n+/, "");

  // Normalize image paths to /articles/<slug>/<filename>.webp
  const normalizedImages = withoutLeadingH1.replace(
    /!\[([^\]]*)\]\(([^)]+)\)/g,
    (_match, alt: string, rawSrc: string) => {
      const cleaned = rawSrc.trim();
      if (/^\/articles\//.test(cleaned)) {
        return `![${alt}](${cleaned})`;
      }
      if (/^https?:\/\//i.test(cleaned)) {
        return `![${alt}](${cleaned})`;
      }
      const filename = path.basename(cleaned);
      return `![${alt}](/articles/${slug}/${filename})`;
    },
  );

  // Strip stray pilcrow markers from section headings (`## ¶ Heading`)
  return normalizedImages.replace(/^(#{2,4})\s*¶\s*/gm, "$1 ");
}

/**
 * Server-side loader using Node `fs` (Next.js App Router compatible).
 * Reads all Markdown article bodies keyed by slug from the typed manifest.
 */
export function loadAllArticleBodies(): Record<string, string> {
  const bodies: Record<string, string> = {};

  for (const article of ARTICLES_MANIFEST) {
    const safeSlug = path.basename(article.slug);
    const filePath = path.join(ARTICLES_DIR, `${safeSlug}.md`);
    try {
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, "utf8");
        bodies[article.slug] = normalizeArticleMarkdown(article.slug, raw);
      } else {
        bodies[article.slug] = "";
      }
    } catch {
      bodies[article.slug] = "";
    }
  }

  return bodies;
}
