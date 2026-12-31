import type { Metadata } from "next";
import { ProjectExplorer } from "@/features/projects/ProjectExplorer";
import { PRIMARY_PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects — Data Analytics, SQL & Power BI",
  description:
    "Explore 15 public GitHub repositories by Pratik Prasanna Upadhye (Mumbai, India) featuring UPI ecosystem Power BI analytics, PostgreSQL retail profitability SQL analysis, PL-300 star-schema DAX dashboards, NLP, and web engineering.",
};

const projectsSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Pratik Prasanna Upadhye — Data Analytics, SQL & BI Projects",
  description:
    "Portfolio-ranked public repositories in Data Analytics, Business Intelligence, SQL, PostgreSQL, Python, Power BI, DAX, ETL, Star Schema modeling, and NLP.",
  itemListElement: PRIMARY_PROJECTS.map((project, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "SoftwareSourceCode",
      name: project.title,
      description: project.summary,
      codeRepository: project.repositoryUrl,
      programmingLanguage: project.tools.join(", "),
      author: {
        "@type": "Person",
        name: "Pratik Prasanna Upadhye",
      },
    },
  })),
};

export default function ProjectsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsSchema) }}
      />
      <ProjectExplorer />
    </>
  );
}
