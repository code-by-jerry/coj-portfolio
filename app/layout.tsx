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
const defaultTitle = `${site.name} — ${site.role}`;
const description =
  "Code By Jerry designs and builds brand websites, Shopify and e-commerce stores, SaaS products, custom web apps and mobile apps — React, Next.js, Node, Laravel, Shopify and WordPress, with SEO built in.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s — ${site.name}`,
  },
  description,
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
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: site.name,
      jobTitle: site.role,
      url: siteUrl,
      email: site.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: site.location,
      },
      sameAs: [site.linkedin, site.github],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#service`,
      name: site.name,
      description,
      url: siteUrl,
      email: site.email,
      areaServed: site.location,
      provider: {
        "@id": `${siteUrl}/#person`,
      },
      sameAs: [site.linkedin, site.github],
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
