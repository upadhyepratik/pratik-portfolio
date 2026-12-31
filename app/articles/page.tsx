import type { Metadata } from "next";
import { ARTICLES_MANIFEST } from "@/data/articles";
import { loadAllArticleBodies } from "@/utils/articlesLoader";
import { SignalTilesLibrary } from "@/features/articles/SignalTilesLibrary";

export const metadata: Metadata = {
  title: "Articles & Signal Tiles — Research, Strategy & Engineering",
  description:
    "21 published essays and analyses by Pratik Prasanna Upadhye (Data Analyst & BI Developer, Mumbai, India) including the WEF Future of Jobs Report (2020–2027) analysis, retro computing, game engines, early web protocols, and Ethereum mechanics.",
};

const articlesSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Signal Tiles — Articles by Pratik Upadhye",
  description:
    "Curated library of research essays and technical analyses covering future-of-work forecasts, Emacs, Quake, Mosaic, and Ethereum protocol mechanics.",
  author: {
    "@type": "Person",
    name: "Pratik Prasanna Upadhye",
  },
  hasPart: ARTICLES_MANIFEST.map((article) => ({
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    articleSection: article.category,
    author: {
      "@type": "Person",
      name: "Pratik Prasanna Upadhye",
    },
  })),
};

export default function ArticlesPage() {
  const bodies = loadAllArticleBodies();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articlesSchema) }}
      />
      <SignalTilesLibrary articles={ARTICLES_MANIFEST} bodies={bodies} />
    </>
  );
}
