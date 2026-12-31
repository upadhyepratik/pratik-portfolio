import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { ShellProvider } from "@/components/desktop/ShellContext";
import { DesktopShell } from "@/components/desktop/DesktopShell";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  
  metadataBase: new URL("https://pratik-portfolio-lac.vercel.app/"), // <-- replace with your exact Vercel URL
  title: {
    default: "Pratik Upadhye — Data Analyst, Business Analyst & BI Developer",
    template: "%s — Pratik Upadhye",
  
  title: {
    default: "Pratik Upadhye — Data Analyst, Business Analyst & BI Developer",
    template: "%s — Pratik Upadhye",
  },
  description:
    "Portfolio of Pratik Prasanna Upadhye, a Mumbai-based Data Analyst, Business Analyst, and BI Developer specializing in SQL, Python, Power BI, DAX, Excel, data visualization, and workflow automation.",
  keywords: [
    "Pratik Upadhye",
    "Pratik Prasanna Upadhye",
    "Data Analyst Portfolio",
    "Business Analyst Portfolio",
    "BI Developer",
    "Power BI Developer",
    "SQL",
    "Python",
    "Excel",
    "DAX",
    "Data Visualization",
    "Dashboard",
    "Mumbai Data Analyst",
    "Open to Data Analyst Roles",
    "ETL",
    "PostgreSQL",
  ],
  authors: [{ name: "Pratik Prasanna Upadhye" }],
  creator: "Pratik Prasanna Upadhye",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Pratik Upadhye — Data Analyst, Business Analyst & BI Developer",
    description:
      "Interactive personal desktop portfolio showcasing Power BI dashboards, SQL and Python analytics, star-schema modeling, and workflow automation by Pratik Upadhye in Mumbai, India.",
    type: "website",
    locale: "en_IN",
    siteName: "Pratik OS",
    images: [
      {
        url: "/images/pratik-portrait.jpg",
        width: 800,
        height: 1000,
        alt: "Pratik Upadhye - Data Analyst, Business Analyst and BI Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pratik Upadhye — Data Analyst & BI Developer Portfolio",
    description:
      "Mumbai-based Data Analyst, Business Analyst, and BI Developer working with SQL, Python, Power BI, DAX, Excel, and workflow automation.",
    images: ["/images/pratik-portrait.jpg"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Pratik Prasanna Upadhye",
      alternateName: "Pratik Upadhye",
      jobTitle: "Data Analyst, Business Analyst & BI Developer",
      description:
        "Engineering graduate based in Mumbai, India specializing in SQL, Python, Power BI, DAX, Excel, data visualization, ETL, and workflow automation.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "VES Institute of Technology, University of Mumbai",
      },
      knowsAbout: [
        "Data Analysis",
        "Business Analysis",
        "Business Intelligence",
        "Power BI",
        "DAX",
        "Power Query",
        "SQL",
        "PostgreSQL",
        "Python",
        "Excel",
        "Data Visualization",
        "ETL",
        "Star Schema Modeling",
        "n8n Workflow Automation",
        "Google Analytics 4",
        "Technical SEO",
      ],
      email: "pratikupadhye.career@gmail.com",
      sameAs: [
        "https://www.linkedin.com/in/pratikupadhye",
        "https://github.com/upadhyepratik",
        "https://www.youtube.com/@pratikupadhye",
        "https://x.com/upadhyespratik",
        "https://pratikupadhye.substack.com",
        "https://instagram.com/whoelsepratik",
      ],
    },
    {
      "@type": "WebSite",
      name: "Pratik Upadhye Portfolio",
      description:
        "Interactive desktop-style portfolio of Pratik Upadhye — Data Analyst, Business Analyst, and BI Developer.",
      inLanguage: "en",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What roles is Pratik Upadhye open to?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Pratik Upadhye is open to Data Analyst, Business Intelligence (BI) Analyst, and Business Analyst roles in Mumbai, India or remote.",
          },
        },
        {
          "@type": "Question",
          name: "What tools and technologies does Pratik Upadhye specialize in?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "His core stack includes SQL, PostgreSQL, Python, Excel, Power BI, DAX, Power Query, ETL, star-schema data modeling, n8n workflow automation, Google Analytics 4, and Google Search Console.",
          },
        },
        {
          "@type": "Question",
          name: "Where is Pratik Upadhye based?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Pratik Prasanna Upadhye is based in Mumbai, Maharashtra, India.",
          },
        },
      ],
    },
  ],
};

const themeInitScript = `
(function() {
  try {
    var key = "pratik_os_theme_override";
    var saved = window.localStorage.getItem(key);
    var theme;
    if (saved === "light" || saved === "dark") {
      theme = saved;
    } else {
      var h = new Date().getHours();
      var timeTheme = (h >= 4 && h < 18) ? "light" : "dark";
      // Check OS preference; default conflict rule prioritizes time-of-day.
      if (typeof window.matchMedia === "function") {
        window.matchMedia("(prefers-color-scheme: dark)");
      }
      theme = timeTheme;
    }
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    var fallbackHour = new Date().getHours();
    document.documentElement.dataset.theme = (fallbackHour >= 4 && fallbackHour < 18) ? "light" : "dark";
  }
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      data-os-version="Upadhye OS v2.0"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <ShellProvider>
            <DesktopShell>{children}</DesktopShell>
          </ShellProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
