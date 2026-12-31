import type { Metadata } from "next";
import { AboutSystemProperties } from "@/features/about/AboutSystemProperties";
import {
  CERTIFICATIONS,
  EDUCATION_RECORDS,
  PROFILE,
  SKILL_GROUPS,
} from "@/data/profile";

export const metadata: Metadata = {
  title: "About — Experience, Skills, Education & Certifications",
  description:
    "Pratik Prasanna Upadhye — Data Analyst, Business Analyst, and BI Developer in Mumbai, India. Verified Coursera certifications, Tata Forage simulation, Power BI, DAX, SQL, PostgreSQL, Python, GA4, and n8n automation.",
};

const aboutPersonSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.fullName,
  alternateName: PROFILE.name,
  jobTitle: PROFILE.focusRoles.join(", "),
  description: PROFILE.intro,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  alumniOf: EDUCATION_RECORDS.map((edu) => ({
    "@type": "EducationalOrganization",
    name: edu.institution,
  })),
  hasCredential: CERTIFICATIONS.map((cert) => ({
    "@type": "EducationalOccupationalCredential",
    name: cert.title,
    url: cert.certificateUrl,
    recognizedBy: {
      "@type": "Organization",
      name: cert.issuer,
    },
  })),
  knowsAbout: SKILL_GROUPS.flatMap((group) => group.items),
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPersonSchema) }}
      />
      <AboutSystemProperties />
    </>
  );
}
