/**
 * Centralized, typed project and GitHub repository inventory for Pratik OS.
 *
 * Inventory source: verified public repositories from
 * https://github.com/upadhyepratik (15 repositories fetched via GitHub REST API).
 *
 * No repositories, descriptions, outcomes, or links are fabricated. Where a
 * GitHub repository has no description set, that is noted honestly.
 */

export type ProjectFilterCategory =
  | "All Projects"
  | "Data Analytics & BI"
  | "SQL & Data Engineering"
  | "AI / NLP & Web"
  | "Other Projects";

export type ProjectTier = "top3" | "next3" | "other";

export type ProjectArtifactType =
  | "Personal Project"
  | "Academic / Coursework"
  | "Experiment / Utility";

export interface ProjectLink {
  label: "GitHub" | "Report" | "Dashboard" | "Demo";
  href: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  code: string;
  rank: number;
  tier: ProjectTier;
  title: string;
  category: Exclude<ProjectFilterCategory, "All Projects">;
  artifactType: ProjectArtifactType;
  featured: boolean;
  repositoryUrl?: string;
  repoLanguage?: string;
  repoUpdatedAt?: string;
  tools: string[];
  focus: string;
  summary: string;
  problemStatement: string;
  businessContext: string;
  scope: string[];
  dataApproach: string[];
  keyFindings: string[];
  findingsArePlaceholder: boolean;
  links: ProjectLink[];
}

export const GITHUB_PROFILE_URL = "https://github.com/upadhyepratik";

export const PROJECT_FILTERS: ProjectFilterCategory[] = [
  "All Projects",
  "Data Analytics & BI",
  "SQL & Data Engineering",
  "AI / NLP & Web",
  "Other Projects",
];

export const PROJECTS: ProjectItem[] = [
  /* ── TOP 3 PROJECTS ─────────────────────────────────────────────── */
  {
    id: "UPI_Ecosystem_Intelligence",
    slug: "upi-ecosystem-intelligence",
    code: "PRJ-01",
    rank: 1,
    tier: "top3",
    title: "UPI Ecosystem Intelligence",
    category: "Data Analytics & BI",
    artifactType: "Personal Project",
    featured: true,
    repositoryUrl:
      "https://github.com/upadhyepratik/upi-ecosystem-intelligence-platform",
    repoLanguage: "Python",
    repoUpdatedAt: "2026-07-20",
    tools: ["Python", "Excel", "Power BI", "DAX", "ETL", "SQL"],
    focus: "National digital payments KPI & trend reporting (2016–2025)",
    summary:
      "End-to-end UPI analytics platform by Pratik Prasanna Upadhye (Data Analyst & BI Developer, Mumbai, India) using Python ETL, SQL, feature engineering, Star Schema modeling, and an executive Power BI DAX dashboard spanning 2016–2025 with 19+ KPIs.",
    problemStatement:
      "Tracking nearly a decade of India's national digital payment ecosystem (2016–2025) requires normalized monthly extracts, consistent entity naming, and auditable KPI definitions across volume, value, and share metrics.",
    businessContext:
      "Built as a flagship Business Intelligence and Data Analytics portfolio deliverable demonstrating Python ETL, relational Star Schema design, DAX measure authoring, and executive Power BI reporting. Hosted publicly on GitHub with source code, notebooks, and dashboard assets.",
    scope: [
      "Dataset & timeframe: aggregate national UPI ecosystem series spanning 2016–2025 (macro ecosystem level rather than merchant- or user-level transaction records).",
      "Verified deliverables: Python/Excel data preparation pipeline, Star Schema model, and Power BI dashboard structure with 19+ structured KPIs.",
    ],
    dataApproach: [
      "Extract and standardize monthly UPI grain, entity naming, and currency units using Python and Excel.",
      "Apply ETL cleaning and feature engineering to feed a Star Schema separating fact transactions from calendar and entity dimensions.",
      "Author 19+ DAX measures in Power BI covering transaction volume, value, market share, and longitudinal trend reporting.",
    ],
    keyFindings: [
      "Structured 2016–2025 national UPI reporting unifies 19+ KPIs across volume, value, and entity share inside one reproducible Power BI semantic model; specific chart callouts remain scoped to the published repository.",
    ],
    findingsArePlaceholder: true,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/upadhyepratik/upi-ecosystem-intelligence-platform",
      },
    ],
  },
  {
    id: "Retail_POS_SQL_Analysis",
    slug: "retail-pos-sql-analysis",
    code: "PRJ-02",
    title: "Retail POS SQL Analysis",
    rank: 2,
    tier: "top3",
    category: "SQL & Data Engineering",
    artifactType: "Personal Project",
    featured: true,
    repositoryUrl: "https://github.com/upadhyepratik/retail-pos-sql-analysis",
    repoLanguage: "Jupyter Notebook",
    repoUpdatedAt: "2026-10-25",
    tools: ["PostgreSQL", "Python", "Power BI"],
    focus: "Retail sales, product profitability & customer analytics",
    summary:
      "Retail profitability and customer analytics solution by Pratik Prasanna Upadhye (Data Analyst, Mumbai, India) combining PostgreSQL SQL queries, Python Jupyter Notebooks, and Power BI reporting.",
    problemStatement:
      "Headline retail revenue can mask category-level margin pressure, discount variance, and differences in repeat customer purchasing behavior.",
    businessContext:
      "Built as a SQL & Data Engineering portfolio deliverable showcasing relational PostgreSQL querying, Python exploratory validation, and Business Intelligence presentation across retail order line-items.",
    scope: [
      "Dataset scope: retail order line-item tables with available cost, discount, and customer purchasing fields.",
      "Verified deliverables: PostgreSQL SQL analysis scripts, Jupyter Notebook validation workflow, and Power BI reporting structure hosted publicly on GitHub.",
    ],
    dataApproach: [
      "Ingest and clean retail order line-item tables inside PostgreSQL.",
      "Author relational SQL queries evaluating product profitability, sales variance, and customer purchasing behavior.",
      "Cross-check aggregations in Python and organize visual summaries for Power BI reporting.",
    ],
    keyFindings: [
      "Repository delivers an auditable SQL-to-BI workflow connecting revenue, discount intensity, and product profitability; quantitative summary metrics are kept strictly within the published notebooks.",
    ],
    findingsArePlaceholder: true,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/upadhyepratik/retail-pos-sql-analysis",
      },
    ],
  },
  {
    id: "Tailwind_Traders_Sales",
    slug: "tailwind-traders-sales",
    code: "PRJ-03",
    rank: 3,
    tier: "top3",
    title: "Tailwind Traders Sales",
    category: "Data Analytics & BI",
    artifactType: "Academic / Coursework",
    featured: true,
    repositoryUrl:
      "https://github.com/upadhyepratik/tailwind-traders-sales-analysis",
    repoUpdatedAt: "2026-07-20",
    tools: ["Power BI", "DAX", "Power Query", "Star Schema"],
    focus: "Microsoft PL-300 capstone sales & profit dashboard",
    summary:
      "Microsoft PL-300 capstone Power BI dashboard by Pratik Prasanna Upadhye (BI Developer & Business Analyst, Mumbai, India) featuring Power Query ETL, Star Schema modeling, and DAX sales/profit analytics.",
    problemStatement:
      "Multi-table commercial sales datasets require disciplined relational Star Schema modeling and reusable DAX logic before executive KPIs can be trusted.",
    businessContext:
      "Completed as the capstone Business Intelligence project for the Microsoft Power BI Data Analyst (PL-300) certification track, demonstrating Power Query transformation and executive sales/profit storytelling.",
    scope: [
      "Dataset scope: Tailwind Traders sample commercial dataset used strictly for PL-300 BI modeling and dashboard demonstration.",
      "Verified deliverables: Power Query ETL transformations, relational Star Schema model, DAX measures, and Power BI dashboard files on GitHub.",
    ],
    dataApproach: [
      "Transform and relate source commercial tables in Power Query into a clean Star Schema.",
      "Separate sales fact records from product, customer, and geography dimension tables.",
      "Build reusable DAX measures powering executive sales and profit dashboard views.",
    ],
    keyFindings: [
      "Demonstrates production-style Star Schema modeling and DAX governance over a sample commercial dataset; live screenshot exports remain scoped to the linked repository.",
    ],
    findingsArePlaceholder: true,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/upadhyepratik/tailwind-traders-sales-analysis",
      },
    ],
  },

  /* ── NEXT 3 PROJECTS (RANKS 4–6) ────────────────────────────────── */
  {
    id: "Placement_Management_Analytics",
    slug: "placement-management-analytics",
    code: "PRJ-04",
    rank: 4,
    tier: "next3",
    title: "Placement Management Analytics",
    category: "Data Analytics & BI",
    artifactType: "Academic / Coursework",
    featured: false,
    repositoryUrl:
      "https://github.com/upadhyepratik/Placement-Management-Analytics",
    repoUpdatedAt: "2026-07-04",
    tools: ["Power BI", "Power Query", "SQL", "Data Modeling"],
    focus: "Interactive placement trends & BI reporting",
    summary:
      "Interactive Business Intelligence dashboard by Pratik Prasanna Upadhye analyzing placement trends through SQL, Power Query data modeling, and Power BI reporting.",
    problemStatement:
      "Raw placement tracking spreadsheets make comparing cohorts, outcomes, and summary performance metrics slow and error-prone.",
    businessContext:
      "Structured academic BI deliverable transforming operational placement records into clean, interactive visual reporting for Business Analyst and BI Developer evaluation.",
    scope: [
      "Dataset scope: placement management records normalized for academic BI reporting (non-commercial portfolio artifact).",
      "Verified deliverables: data modeling schema, Power Query/SQL prep steps, and interactive Power BI report files hosted on GitHub.",
    ],
    dataApproach: [
      "Clean and standardize placement records into reporting-ready fields with Power Query and SQL.",
      "Define relational model relationships and consistent placement performance KPIs in Power BI.",
    ],
    keyFindings: [
      "Consolidates fragmented placement records into one structured BI reporting model; detailed record breakdowns stay in the public repository.",
    ],
    findingsArePlaceholder: true,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/upadhyepratik/Placement-Management-Analytics",
      },
    ],
  },
  {
    id: "Social_Media_Sentiment_NLP",
    slug: "social-media-sentiment-nlp",
    code: "PRJ-05",
    rank: 5,
    tier: "next3",
    title: "Social Media Sentiment Analysis",
    category: "AI / NLP & Web",
    artifactType: "Academic / Coursework",
    featured: false,
    repositoryUrl:
      "https://github.com/upadhyepratik/SocialMedia-Sentiment-Analysis",
    repoLanguage: "Jupyter Notebook",
    repoUpdatedAt: "2023-12-15",
    tools: ["Python", "Jupyter Notebook", "NLTK", "Scikit-learn"],
    focus: "NLP preprocessing & public sentiment classification",
    summary:
      "Applied NLP sentiment classification workflow in Python and Jupyter Notebook by Pratik Prasanna Upadhye using NLTK text preprocessing and Scikit-learn modeling on social media data.",
    problemStatement:
      "Unstructured social media text contains noise, inconsistent casing, and punctuation that must be cleaned before supervised sentiment classification.",
    businessContext:
      "Academic machine learning and Natural Language Processing (NLP) workflow exploring audience and brand sentiment classification with reproducible Python notebooks.",
    scope: [
      "Dataset scope: social media text dataset analyzed inside Jupyter Notebooks as an experimental NLP workflow.",
      "Verified deliverables: NLTK preprocessing pipeline and Scikit-learn baseline classification notebooks hosted on GitHub.",
    ],
    dataApproach: [
      "Normalize and tokenize raw social text using NLTK preprocessing steps in Python.",
      "Extract text features and evaluate supervised sentiment classification baselines with Scikit-learn.",
    ],
    keyFindings: [
      "Provides a reproducible NLP preprocessing-to-classification notebook workflow; exact accuracy metrics are cited only inside the verified repository notebooks.",
    ],
    findingsArePlaceholder: true,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/upadhyepratik/SocialMedia-Sentiment-Analysis",
      },
    ],
  },
  {
    id: "PGScout_Web_App",
    slug: "pgscout-web-app",
    code: "PRJ-06",
    rank: 6,
    tier: "next3",
    title: "PGScout Web App",
    category: "AI / NLP & Web",
    artifactType: "Academic / Coursework",
    featured: true,
    repositoryUrl: "https://github.com/upadhyepratik/PGScout",
    repoLanguage: "PHP",
    repoUpdatedAt: "2024-11-09",
    tools: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    focus: "Responsive PG accommodation discovery web application",
    summary:
      "Responsive full-stack PG accommodation discovery web application by Pratik Prasanna Upadhye built with PHP, MySQL relational modeling, HTML, CSS, and JavaScript.",
    problemStatement:
      "Discovering paying-guest (PG) accommodation is often fragmented across unstructured listings that are difficult to search and compare cleanly on mobile.",
    businessContext:
      "Academic/personal web engineering deliverable pairing a normalized MySQL relational schema and PHP backend with a responsive search interface.",
    scope: [
      "Application scope: city-level PG listing search, detailed accommodation views, and responsive frontend layout.",
      "Verified deliverables: PHP backend, MySQL relational database schema, and frontend source files hosted publicly on GitHub.",
    ],
    dataApproach: [
      "Model accommodation listings, locations, pricing, and details in a relational MySQL schema.",
      "Serve searchable, mobile-responsive views via PHP, HTML, CSS, and JavaScript.",
    ],
    keyFindings: [
      "Delivers a working relational-database-backed web search experience demonstrating full-stack SQL schema thinking alongside analytical work.",
    ],
    findingsArePlaceholder: true,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/upadhyepratik/PGScout",
      },
    ],
  },

  /* ── OTHER PROJECTS (ADDITIONAL PUBLIC REPOSITORIES) ────────────── */
  {
    id: "IPL_Data_Analysis",
    slug: "ipl-data-analysis",
    code: "OTH-01",
    rank: 7,
    tier: "other",
    title: "IPL Data Analysis",
    category: "Other Projects",
    artifactType: "Personal Project",
    featured: false,
    repositoryUrl: "https://github.com/upadhyepratik/IPL-DATA-ANALYSIS",
    repoLanguage: "Python",
    repoUpdatedAt: "2024-06-13",
    tools: ["Python"],
    focus: "Sports analytics, data cleaning & exploratory insights",
    summary:
      "End-to-end cricket analytics project using Python for data cleaning, exploratory analysis, and performance insights.",
    problemStatement:
      "Multi-season cricket datasets require cleaning and structured exploration to surface consistent performance comparisons.",
    businessContext:
      "Domain-focused exploratory Python analysis archived in the broader GitHub inventory.",
    scope: [
      "Covers Python-based data cleaning and exploratory analysis of IPL match data.",
      "Maintained as a supporting portfolio repository.",
    ],
    dataApproach: [
      "Clean and prepare match/player data using Python.",
      "Perform exploratory analysis to examine performance patterns.",
    ],
    keyFindings: [
      "See the public GitHub repository for notebooks and analysis output.",
    ],
    findingsArePlaceholder: true,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/upadhyepratik/IPL-DATA-ANALYSIS",
      },
    ],
  },
  {
    id: "Product_Purchase_Predictor",
    slug: "product-purchase-predictor",
    code: "OTH-02",
    rank: 8,
    tier: "other",
    title: "Product Purchase Predictor",
    category: "Other Projects",
    artifactType: "Experiment / Utility",
    featured: false,
    repositoryUrl:
      "https://github.com/upadhyepratik/Product-Purchase-Predictor",
    repoLanguage: "Jupyter Notebook",
    repoUpdatedAt: "2023-12-14",
    tools: ["Jupyter Notebook", "Python"],
    focus: "Public GitHub notebook repository",
    summary:
      "Jupyter Notebook repository exploring product purchase prediction. No repository description is currently set on GitHub.",
    problemStatement:
      "Repository title indicates a supervised purchase-prediction exercise; full problem notes reside in the repository.",
    businessContext:
      "Supporting data science notebook preserved for completeness in the GitHub inventory.",
    scope: [
      "Includes notebook implementation files hosted on GitHub.",
      "No verified summary description or performance metrics are listed here until reviewed in full.",
    ],
    dataApproach: ["Notebook-based experimentation hosted on GitHub."],
    keyFindings: [
      "Refer to the GitHub repository for exact notebook outputs.",
    ],
    findingsArePlaceholder: true,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/upadhyepratik/Product-Purchase-Predictor",
      },
    ],
  },
  {
    id: "Traffic_Accident_Analysis",
    slug: "traffic-accident-analysis",
    code: "OTH-03",
    rank: 9,
    tier: "other",
    title: "Traffic Accident Analysis",
    category: "Other Projects",
    artifactType: "Experiment / Utility",
    featured: false,
    repositoryUrl:
      "https://github.com/upadhyepratik/Traffic-Accident-Analysis",
    repoLanguage: "Jupyter Notebook",
    repoUpdatedAt: "2024-06-13",
    tools: ["Jupyter Notebook", "Python"],
    focus: "Public GitHub exploratory notebook",
    summary:
      "Jupyter Notebook repository for traffic accident data analysis. No repository description is currently set on GitHub.",
    problemStatement:
      "Exploratory analysis notebook examining traffic accident records; see GitHub source for details.",
    businessContext:
      "Supporting exploratory analysis repository included for complete GitHub coverage.",
    scope: [
      "Notebook repository hosted on GitHub.",
      "No unverified metrics or descriptions are fabricated beyond the repository metadata.",
    ],
    dataApproach: ["Notebook-based exploratory analysis hosted on GitHub."],
    keyFindings: [
      "Refer to the GitHub repository for exact notebook outputs.",
    ],
    findingsArePlaceholder: true,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/upadhyepratik/Traffic-Accident-Analysis",
      },
    ],
  },
  {
    id: "World_Bank_Distribution_Visualizer",
    slug: "world-bank-distribution-visualizer",
    code: "OTH-04",
    rank: 10,
    tier: "other",
    title: "World Bank Distribution Visualizer",
    category: "Other Projects",
    artifactType: "Experiment / Utility",
    featured: false,
    repositoryUrl:
      "https://github.com/upadhyepratik/Data-Distribution-Visualizer----World-Bank",
    repoLanguage: "Jupyter Notebook",
    repoUpdatedAt: "2024-06-13",
    tools: ["Jupyter Notebook", "Python"],
    focus: "Public GitHub visualization notebook",
    summary:
      "Jupyter Notebook repository focused on visualizing World Bank data distributions. No repository description is currently set on GitHub.",
    problemStatement:
      "Visualization exercise centered on World Bank distribution datasets; inspect the repository for full implementation.",
    businessContext:
      "Supporting visualization repository archived in the GitHub inventory.",
    scope: [
      "Public Jupyter Notebook repository.",
      "Listed cleanly under Other Projects to keep primary analytics work focused.",
    ],
    dataApproach: ["Notebook-based distribution visualization hosted on GitHub."],
    keyFindings: [
      "Refer to the GitHub repository for exact charts and findings.",
    ],
    findingsArePlaceholder: true,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/upadhyepratik/Data-Distribution-Visualizer----World-Bank",
      },
    ],
  },
  {
    id: "Titanic_Data_Exploration",
    slug: "titanic-data-exploration",
    code: "OTH-05",
    rank: 11,
    tier: "other",
    title: "Titanic Data Exploration",
    category: "Other Projects",
    artifactType: "Academic / Coursework",
    featured: false,
    repositoryUrl:
      "https://github.com/upadhyepratik/Titanic-Data-Exploration",
    repoLanguage: "Jupyter Notebook",
    repoUpdatedAt: "2023-12-09",
    tools: ["Jupyter Notebook", "Python"],
    focus: "Foundational EDA practice notebook",
    summary:
      "Jupyter Notebook repository for exploratory data analysis on the Titanic dataset. No repository description is currently set on GitHub.",
    problemStatement:
      "Classic exploratory data analysis exercise practicing structured inspection and cleaning.",
    businessContext:
      "Early-stage learning repository retained for transparency in the complete GitHub inventory.",
    scope: [
      "Foundational EDA notebook hosted publicly on GitHub.",
    ],
    dataApproach: ["Notebook-based exploratory inspection hosted on GitHub."],
    keyFindings: [
      "Refer to the GitHub repository for exact notebook outputs.",
    ],
    findingsArePlaceholder: true,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/upadhyepratik/Titanic-Data-Exploration",
      },
    ],
  },
  {
    id: "SecurOTP_Python_GUI",
    slug: "securotp-python-gui",
    code: "OTH-06",
    rank: 12,
    tier: "other",
    title: "SecurOTP — Python GUI",
    category: "Other Projects",
    artifactType: "Experiment / Utility",
    featured: false,
    repositoryUrl:
      "https://github.com/upadhyepratik/OTP_Generation_with_Python_GUI",
    repoUpdatedAt: "2023-08-12",
    tools: ["Python", "Tkinter", "SMTPLIB"],
    focus: "Six-digit OTP generation desktop GUI utility",
    summary:
      "Python desktop GUI project combining Tkinter, SMTPLIB email delivery, and random six-digit OTP generation with real-time updates and error handling.",
    problemStatement:
      "Demonstrates generating and delivering one-time passcodes through a lightweight local GUI interface.",
    businessContext:
      "Smaller Python utility project outside the primary Data / BI portfolio focus.",
    scope: [
      "Covers Tkinter GUI layout, random OTP generation, and SMTPLIB email dispatch.",
      "Preserved under Other Projects as a general Python scripting artifact.",
    ],
    dataApproach: ["Python desktop script using Tkinter and SMTPLIB."],
    keyFindings: [
      "Source script and README details are available on GitHub.",
    ],
    findingsArePlaceholder: true,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/upadhyepratik/OTP_Generation_with_Python_GUI",
      },
    ],
  },
  {
    id: "ExpenseTracker",
    slug: "expense-tracker",
    code: "OTH-07",
    rank: 13,
    tier: "other",
    title: "ExpenseTracker",
    category: "Other Projects",
    artifactType: "Experiment / Utility",
    featured: false,
    repositoryUrl: "https://github.com/upadhyepratik/ExpenseTracker",
    repoLanguage: "JavaScript",
    repoUpdatedAt: "2023-08-05",
    tools: ["JavaScript"],
    focus: "Lightweight JavaScript repository",
    summary:
      "Small JavaScript expense-tracking repository. No repository description is currently set on GitHub.",
    problemStatement:
      "Basic utility repository exploring client-side expense tracking logic.",
    businessContext:
      "Minor historical web repository preserved in the complete GitHub inventory.",
    scope: ["Lightweight JavaScript repository (6 KB on GitHub)."],
    dataApproach: ["Client-side JavaScript source files hosted on GitHub."],
    keyFindings: [
      "Inspect the GitHub repository directly for exact source code.",
    ],
    findingsArePlaceholder: true,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/upadhyepratik/ExpenseTracker",
      },
    ],
  },
  {
    id: "RFID_PC_Access_Control",
    slug: "rfid-pc-access-control",
    code: "OTH-08",
    rank: 14,
    tier: "other",
    title: "RFID PC Access Control",
    category: "Other Projects",
    artifactType: "Academic / Coursework",
    featured: false,
    repositoryUrl:
      "https://github.com/upadhyepratik/-Streamlining-Access-Control-Unlocking-Your-PC-with-RFID-Card-Technology",
    repoLanguage: "C++",
    repoUpdatedAt: "2023-08-12",
    tools: ["C++", "RFID Hardware"],
    focus: "Hardware-oriented PC unlock access control",
    summary:
      "Using RFID (Radio Frequency Identification) card technology to unlock a PC as a practical method to manage desk or computer access.",
    problemStatement:
      "Explores physical RFID card authentication paired with microcontroller/C++ code to streamline desktop access control.",
    businessContext:
      "Reflects electronics engineering background; grouped under Other Projects since it sits outside core analytics/BI.",
    scope: [
      "Electronics/embedded C++ repository hosted publicly on GitHub.",
    ],
    dataApproach: ["C++ RFID card verification and access-control logic."],
    keyFindings: [
      "Refer to the GitHub repository for implementation details.",
    ],
    findingsArePlaceholder: true,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/upadhyepratik/-Streamlining-Access-Control-Unlocking-Your-PC-with-RFID-Card-Technology",
      },
    ],
  },
  {
    id: "Pratik_Portfolio_Repo",
    slug: "pratik-portfolio-repo",
    code: "OTH-09",
    rank: 15,
    tier: "other",
    title: "pratik-portfolio",
    category: "Other Projects",
    artifactType: "Experiment / Utility",
    featured: false,
    repositoryUrl: "https://github.com/upadhyepratik/pratik-portfolio",
    repoUpdatedAt: "2026-12-28",
    tools: ["GitHub"],
    focus: "Portfolio repository placeholder",
    summary:
      "Empty public repository currently created on GitHub (0 KB, no description or primary language set).",
    problemStatement:
      "Placeholder repository reserved on GitHub profile.",
    businessContext:
      "Listed for full inventory transparency without claiming completed content.",
    scope: [
      "Repository exists publicly with no committed code size (0 KB) as of last API check.",
    ],
    dataApproach: ["No source files pushed to date."],
    keyFindings: ["Pending repository push."],
    findingsArePlaceholder: true,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/upadhyepratik/pratik-portfolio",
      },
    ],
  },
];

export const TOP_3_PROJECTS = PROJECTS.filter((p) => p.tier === "top3");
export const NEXT_3_PROJECTS = PROJECTS.filter((p) => p.tier === "next3");
export const OTHER_PROJECTS = PROJECTS.filter((p) => p.tier === "other");
export const PRIMARY_PROJECTS = PROJECTS.filter((p) => p.tier !== "other");
export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);
