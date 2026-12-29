import type { Metadata } from "next";
import { DM_Sans, IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import { FloatingEnquiry } from "@/components/floating-enquiry";
import { site } from "@/content/site";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = site.domain ? `https://${site.domain}` : "https://codebyjerry.online";
const defaultTitle =
  "Freelance Shopify Developer in Tiruppur | Code By Jerry";
const description =
  "Freelance full-stack and Shopify developer in Tiruppur. Online stores, business systems and mobile apps for businesses in Coimbatore and across India.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s — ${site.name}`,
  },
  description,
  keywords: [
    "freelance developer bangalore",
    "freelance web developer chennai",
    "freelance developer coimbatore",
    "freelance developer tamil nadu",
    "freelance full stack developer india",
    "shopify ecommerce developer",
    "fashion brand website developer",
    "business operations software developer",
    "mobile app developer for business",
    "business website and branding developer",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: defaultTitle,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Code By Jerry",
      alternateName: ["Jerry Code", "Jerry Developer"],
      url: siteUrl,
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: site.name,
      jobTitle: site.role,
      description,
      url: siteUrl,
      email: site.email,
      telephone: site.phone,
      knowsAbout: site.specialties,
      homeLocation: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Tiruppur",
          addressRegion: "Tamil Nadu",
          addressCountry: "IN",
        },
      },
      sameAs: [site.linkedin, site.github],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#service`,
      name: "Code By Jerry",
      serviceType: site.specialties,
      description,
      url: siteUrl,
      email: site.email,
      telephone: site.phone,
      sameAs: [site.linkedin, site.github],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Tiruppur",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "Tiruppur" },
        { "@type": "City", name: "Coimbatore" },
        { "@type": "State", name: "Tamil Nadu" },
        { "@type": "Country", name: "India" },
      ],
      provider: {
        "@id": `${siteUrl}/#person`,
      },
    },
  ],
};

// Dark theme is the default; only switch to light when explicitly saved by the visitor.
const themeScript = `(function(){try{var s=localStorage.getItem("theme");document.documentElement.dataset.theme=s==="light"?"light":"dark";}catch(e){document.documentElement.dataset.theme="dark";}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {children}
        <FloatingEnquiry />
      </body>
    </html>
  );
}
