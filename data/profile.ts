/**
 * Verified personal profile, experience, education, certifications,
 * job simulation, skills, and centralized social/contact configuration
 * for Pratik Prasanna Upadhye.
 *
 * Resume access is intentionally surfaced only on the Contact page
 * ("available on request"); no public resume file is bundled or linked.
 *
 * Platforms without a confirmed URL (such as X) remain unconfigured and are
 * never rendered as broken or fabricated links.
 */

export type SocialPlatformId =
  | "linkedin"
  | "github"
  | "youtube"
  | "x"
  | "substack"
  | "instagram";

export interface SocialLink {
  id: SocialPlatformId;
  label: string;
  handle: string;
  href: string;
  tier: "primary" | "secondary";
  description: string;
  tintVar: string;
}

export interface ExperienceEntry {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  type: "Professional" | "Internship";
  summary: string;
  workAreas: string[];
  highlights: string[];
}

export interface EducationEntry {
  id: string;
  degree: string;
  honors?: string;
  institution: string;
  boardOrUniversity?: string;
  location: string;
  period?: string;
  score: string;
  notableMentions?: string[];
}

export interface CertificationEntry {
  title: string;
  issuer: string;
  status: string;
  completed: boolean;
  certificateUrl: string;
}

export interface JobSimulationEntry {
  title: string;
  organization: string;
  completedDate: string;
  programPeriod: string;
  tasks: string[];
  certificateUrl: string;
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  items: string[];
}

const configuredEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
  "pratikupadhye.career@gmail.com";

export const CONTACT_CONFIG = {
  email: configuredEmail,
  displayEmail: configuredEmail,
  mailtoHref: `mailto:${configuredEmail}`,
  envKey: "NEXT_PUBLIC_CONTACT_EMAIL",
};

export const PROFILE = {
  shellName: "Pratik OS",
  versionLabel: "Upadhye OS v2.0",
  name: "Pratik Upadhye",
  fullName: "Pratik Prasanna Upadhye",
  location: "Mumbai, Maharashtra, India",
  cityShort: "Mumbai, India",
  availability: "Open to Data Analyst, BI Analyst, and Business Analyst roles",
  availabilityShort: "Open to Data / BI / Business Analyst roles",
  focusRoles: ["Data Analyst", "Business Analyst", "BI Developer"],
  positioning:
    "Data Analyst, Business Analyst, and BI Developer in Mumbai building reliable Power BI dashboards, SQL and Python models, and automated reporting workflows that support clear business decisions.",
  intro:
    "Data Analyst, Business Analyst, and BI Developer in Mumbai, India. I turn raw, messy data into dependable Power BI dashboards, SQL and Python models, and automated reporting workflows using DAX, PostgreSQL, and n8n—supporting clear business decisions across analytics, SEO attribution, and operations.",
  portraitPath: "/images/pratik-portrait.jpg",
  education: {
    id: "be-extc",
    degree: "B.E. Electronics & Telecommunication Engineering",
    honors: "Honors in AI & Machine Learning",
    institution: "VES Institute of Technology",
    boardOrUniversity: "University of Mumbai",
    location: "Mumbai, Maharashtra, India",
    period: "2020 – May 2024",
    score: "CGPA: 9.16 / 10 (81.48%)",
  },
};

export const EDUCATION_RECORDS: EducationEntry[] = [
  {
    id: "be-extc",
    degree: "B.E. Electronics & Telecommunication Engineering (Honors in AI & ML)",
    institution: "VES Institute of Technology (Mumbai University)",
    location: "Mumbai, Maharashtra, India",
    period: "2020 – May 2024",
    score: "CGPA: 9.16 / 10 (81.48%)",
  },
  {
    id: "hsc-12",
    degree: "12th (HSC), Science — Electronics",
    institution: "Navneet College of Arts, Commerce and Science",
    location: "Mumbai",
    score: "Science (Electronics)",
  },
  {
    id: "ssc-10",
    degree: "10th (SSC)",
    institution: "St. Xavier's High School, Fort",
    location: "Mumbai",
    score: "92.40%",
    notableMentions: ["SSC School Topper", "Ripon Prize Holder"],
  },
];

/**
 * Centralized verified social & outreach configuration synced across
 * Home, Start Menu, Contact, and structured JSON-LD schema.
 */
export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "Connect on LinkedIn",
    href: "https://www.linkedin.com/in/pratikupadhye",
    tier: "primary",
    description: "Direct outreach, role inquiries, and professional updates",
    tintVar: "var(--social-linkedin-bg)",
  },
  {
    id: "github",
    label: "GitHub",
    handle: "upadhyepratik",
    href: "https://github.com/upadhyepratik",
    tier: "primary",
    description: "Public analytics, SQL, Power BI, and web repositories",
    tintVar: "var(--social-github-bg)",
  },
  {
    id: "youtube",
    label: "YouTube",
    handle: "@pratikupadhye",
    href: "https://www.youtube.com/@pratikupadhye",
    tier: "secondary",
    description: "Video walkthroughs and analytical breakdowns",
    tintVar: "var(--social-youtube-bg)",
  },
  {
    id: "x",
    label: "X",
    handle: "@upadhyespratik",
    href: "https://x.com/upadhyespratik",
    tier: "secondary",
    description: "Short notes on analytics, BI, and tech systems",
    tintVar: "var(--social-x-bg)",
  },
  {
    id: "substack",
    label: "Substack",
    handle: "pratikupadhye.substack.com",
    href: "https://pratikupadhye.substack.com",
    tier: "secondary",
    description: "Long-form writing and analytical essays",
    tintVar: "var(--social-substack-bg)",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@whoelsepratik",
    href: "https://instagram.com/whoelsepratik",
    tier: "secondary",
    description: "Personal updates and creative notes",
    tintVar: "var(--social-instagram-bg)",
  },
];

export const ALL_SOCIAL_PLATFORMS = SOCIAL_LINKS;

export const PRIMARY_SOCIAL_LINKS = SOCIAL_LINKS.filter(
  (link) => link.tier === "primary",
);

export const SECONDARY_SOCIAL_LINKS = SOCIAL_LINKS.filter(
  (link) => link.tier === "secondary",
);

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: "cointab",
    period: "December 2024 – January 2026",
    role: "Website & SEO Specialist",
    organization: "Cointab Software Pvt. Ltd.",
    location: "Mumbai, India",
    type: "Professional",
    summary:
      "Led technical SEO, content strategy, digital performance analytics, and workflow automation across web and acquisition channels.",
    workAreas: [
      "SEO, AEO, and GEO",
      "Content strategy",
      "Google Analytics 4",
      "Google Search Console",
      "UTM-based measurement",
      "n8n workflow automation",
      "Website and technical optimization",
      "Digital performance analysis",
    ],
    highlights: [
      "Scaled monthly article publishing from ~25–30 to 100–200 articles/month via n8n workflows with human review.",
      "Improved mobile PageSpeed scores by 40% through structured performance and technical SEO execution.",
      "Increased paid campaign CTR by 20% through sharper landing-page alignment and reporting.",
    ],
  },
  {
    id: "prodigy-infotech",
    period: "December 2023 – January 2024",
    role: "Data Science Intern",
    organization: "Prodigy Infotech",
    location: "Remote",
    type: "Internship",
    summary:
      "Completed structured exploratory data analysis, data profiling, and visualization workflows using Python and SQL.",
    workAreas: [
      "Python and SQL",
      "Exploratory data analysis",
      "Data profiling",
      "Visualization",
      "Data science project work",
    ],
    highlights: [
      "Performed EDA, data cleaning, and profiling on structured datasets using Python and SQL.",
      "Presented distributions, correlations, and findings through clear statistical visualizations.",
    ],
  },
];

export const JOB_SIMULATION: JobSimulationEntry = {
  title: "Data Visualisation: Empowering Business with Effective Insights",
  organization: "Tata × Forage (Virtual Job Simulation)",
  completedDate: "April 19, 2026",
  programPeriod: "April 2024 – April 2026",
  tasks: [
    "Framing the Business Scenario",
    "Choosing the Right Visuals",
    "Creating Effective Visuals",
    "Communicating Insights and Analysis",
  ],
  certificateUrl:
    "https://drive.google.com/drive/u/1/folders/13WhbZL3YBwprOL_1Xd6Yf9AQUUvSfxmM",
};

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    title: "Microsoft Power BI Data Analyst Professional Certificate",
    issuer: "Coursera",
    status: "Completed",
    completed: true,
    certificateUrl:
      "https://www.coursera.org/account/accomplishments/specialization/certificate/33U5574VSCFK",
  },
  {
    title: "Google Data Analytics Professional Certificate",
    issuer: "Coursera",
    status: "Completed",
    completed: true,
    certificateUrl:
      "https://www.coursera.org/account/accomplishments/specialization/certificate/UG2Q4MD96TYU",
  },
  {
    title: "Digital Marketing Fundamentals",
    issuer: "Simplilearn",
    status: "Completed",
    completed: true,
    certificateUrl:
      "https://drive.google.com/file/d/1TuSlpqLJ9xyrCmqJDqvMIU7eSvGXlKzN/view",
  },
  {
    title: "Web Development Certificate",
    issuer: "Internshala",
    status: "Completed",
    completed: true,
    certificateUrl:
      "https://drive.google.com/file/d/18B5fWPohF87-Fb0jrUWbquW4h7uIrR0t/view?usp=drive_link",
  },
];

export const PROFESSIONAL_DEVELOPMENT = {
  completed: [
    "Google Data Analytics Professional Certificate",
    "Microsoft Power BI Data Analyst Professional Certificate (Coursera)",
    "Tata Data Visualisation Job Simulation (Forage)",
  ],
  currentFocus: [
    "PL-300 (Microsoft Power BI Data Analyst) Exam Preparation",
    "Applied BI & Star Schema Engineering",
    "AI Engineering Workflows & Automated Reporting Pipelines",
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "bi-visualization",
    index: "01",
    title: "BI & Visualization",
    items: [
      "Power BI",
      "DAX",
      "Power Query",
      "Star Schema Data Modeling",
      "Tableau",
      "Advanced Excel (Pivot Tables, VLOOKUP, VBA)",
      "Google Sheets",
    ],
  },
  {
    id: "programming-databases",
    index: "02",
    title: "Programming & Databases",
    items: [
      "SQL",
      "PostgreSQL",
      "MySQL",
      "Python (Pandas, NumPy, Matplotlib, Seaborn, NLTK, Scikit-learn)",
      "Git",
    ],
  },
  {
    id: "analytics-web-attribution",
    index: "03",
    title: "Analytics & Web Attribution",
    items: [
      "Google Analytics 4 (GA4)",
      "Google Search Console (GSC)",
      "Google Tag Manager (GTM)",
      "Technical SEO",
      "On-Page SEO",
      "AEO",
      "GEO",
      "Ahrefs",
      "SEMrush",
    ],
  },
  {
    id: "automation-web",
    index: "04",
    title: "Automation & Web",
    items: [
      "n8n Workflow Automation",
      "WordPress",
      "HTML/CSS/JavaScript",
      "React",
      "TypeScript",
      "Next.js",
      "PHP",
    ],
  },
];
