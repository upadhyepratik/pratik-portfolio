import type { Metadata } from "next";
import { ContactOutreach } from "@/features/contact/ContactOutreach";
import { CONTACT_CONFIG, PROFILE, SOCIAL_LINKS } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact — Open to Data, BI & Business Analyst Roles",
  description:
    "Contact Pratik Prasanna Upadhye (Mumbai, Maharashtra, India) at pratikupadhye.career@gmail.com or connect on LinkedIn, GitHub, YouTube, X, Substack, and Instagram for Data Analyst, BI Analyst, and Business Analyst opportunities.",
};

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Pratik Prasanna Upadhye",
  mainEntity: {
    "@type": "Person",
    name: PROFILE.fullName,
    email: CONTACT_CONFIG.email,
    sameAs: SOCIAL_LINKS.map((link) => link.href),
  },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <ContactOutreach />
    </>
  );
}
