import { site, works } from "@/content/site";

export type SeoFaq = {
  question: string;
  answer: string;
};

export type SeoPlaceholder = {
  label: string;
  hint: string;
  aspect?: "16/9" | "4/3";
};

export type SeoLandingData = {
  slug:
    | "ecommerce-fashion-websites"
    | "business-operations-mobile-apps"
    | "business-websites-branding";
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  sectionNumber: string;
  sectionTitle: string;
  sectionMeta: string;
  headline: string;
  lead: string;
  enquiryService: string;
  serviceType: string;
  blogCategories: string[];
  placeholders: SeoPlaceholder[];
  deliverables: { number: string; title: string; body: string }[];
  relatedWorkTitles: string[];
  faqs: SeoFaq[];
  ctaNote: string;
};

export const seoPages: Record<SeoLandingData["slug"], SeoLandingData> = {
  "ecommerce-fashion-websites": {
    slug: "ecommerce-fashion-websites",
    navLabel: "E-Commerce & Shopify",
    metaTitle: "E-Commerce, Shopify & Fashion Brand Websites",
    metaDescription: `Freelance Shopify and custom e-commerce developer based in Tiruppur, working remotely with fashion and retail brands across India. Fast D2C storefronts built by ${site.name}.`,
    keywords: [
      "shopify developer india",
      "ecommerce website developer india",
      "fashion brand website developer india",
      "d2c storefront developer tiruppur",
      "shopify speed optimization india",
      "custom ecommerce developer remote india",
    ],
    sectionNumber: "01",
    sectionTitle: "E-Commerce & Fashion",
    sectionMeta: "SHOPIFY · D2C · STOREFRONTS",
    headline: "FAST STOREFRONTS BUILT TO CONVERT.",
    lead: "I design and engineer Shopify themes, headless Next.js storefronts, and custom D2C stores for fashion, knitwear, accessories, and retail brands across India from Tiruppur.",
    enquiryService: "Shopify or e-commerce store",
    serviceType: "E-commerce & Shopify Development",
    blogCategories: ["E-Commerce", "Fashion Brands"],
    placeholders: [
      {
        label: "IMAGE PLACEHOLDER — 01",
        hint: "Drop a mobile checkout or Shopify product-page speed comparison screenshot here (1200×675 WebP).",
        aspect: "16/9",
      },
    ],
    deliverables: [
      {
        number: "01",
        title: "Custom Shopify & headless builds.",
        body: "Clean theme architecture and custom Next.js storefronts with fast collection filtering, size selectors, wishlists, and distraction-free product pages.",
      },
      {
        number: "02",
        title: "Mobile checkout & payment reliability.",
        body: "Razorpay and Stripe integrations, COD/prepaid flows, cart drawers, and instant interactions tuned for mid-range Indian Android devices.",
      },
      {
        number: "03",
        title: "Technical SEO & catalogue structure.",
        body: "Schema markup, clean canonicals, optimized image delivery, and Core Web Vitals built into every product and collection template.",
      },
    ],
    relatedWorkTitles: [
      "TILDE.",
      "MIKAZO WATCHES.",
      "WEBLANKS.",
      "ONLYBAMBUU",
      "TEEBUY CLOTHING",
      "THE DARTE",
      "FITOBEE",
      "SRISHANMUGASILKS",
    ],
    faqs: [
      {
        question: "Do you build on Shopify or custom stacks?",
        answer:
          "Both. For most D2C fashion and retail brands I build custom Shopify themes or headless Shopify + Next.js storefronts, depending on catalogue complexity and custom checkout needs.",
      },
      {
        question: "Can you optimize an existing slow Shopify store?",
        answer:
          "Yes — I audit render-blocking scripts, heavy apps, layout shifts, and image delivery to bring mobile load times down without breaking your theme.",
      },
      {
        question: "Do you work with apparel and textile brands in Tiruppur, Coimbatore & Bangalore?",
        answer:
          "Yes. Several live storefronts in my portfolio are apparel, knitwear, and D2C brands across Tamil Nadu and Bangalore.",
      },
    ],
    ctaNote:
      "Launching a D2C fashion store or migrating an existing catalogue to Shopify?",
  },

  "business-operations-mobile-apps": {
    slug: "business-operations-mobile-apps",
    navLabel: "Ops & Android Apps",
    metaTitle: "Business Operations Software & Android Mobile Apps",
    metaDescription: `Freelance developer for custom business operations software, billing systems, and Android / React Native mobile apps working remotely across India — ${site.name}.`,
    keywords: [
      "android app developer india",
      "business operations software developer",
      "react native developer india",
      "custom billing software developer india",
      "inventory and dispatch app developer india",
      "mobile app developer for business remote india",
    ],
    sectionNumber: "01",
    sectionTitle: "Operations & Mobile Apps",
    sectionMeta: "ANDROID · INTERNAL TOOLS · SYSTEMS",
    headline: "OPERATIONS SOFTWARE & ANDROID APPS.",
    lead: "Available for custom Android apps (React Native) and internal business software — billing, inventory, field-team workflows, order dispatch, and customer portals built around how your business actually operates.",
    enquiryService: "Mobile app",
    serviceType: "Business Operations Software & Mobile Apps",
    blogCategories: ["Business Operations", "Mobile Apps", "Engineering"],
    placeholders: [
      {
        label: "IMAGE PLACEHOLDER — ANDROID APP PROOF",
        hint: "Add Android / React Native mobile app UI screens or Play Store mockup here (1200×675 WebP).",
        aspect: "16/9",
      },
      {
        label: "IMAGE PLACEHOLDER — OPERATIONS DASHBOARD",
        hint: "Add billing, dispatch, or inventory admin dashboard screenshot here (1200×675 WebP).",
        aspect: "16/9",
      },
    ],
    deliverables: [
      {
        number: "01",
        title: "Android & cross-platform mobile apps.",
        body: "React Native apps sharing one typed codebase and API backend — suitable for customer ordering, field sales, delivery tracking, and internal approvals.",
      },
      {
        number: "02",
        title: "Billing, inventory & workflow portals.",
        body: "Role-based admin panels, GST-ready invoicing, stock sync, and automated webhooks that replace scattered spreadsheets.",
      },
      {
        number: "03",
        title: "Reliable APIs & offline-resilient UX.",
        body: "Clean Node.js, Laravel, and PostgreSQL/MySQL backends engineered to stay fast on slow mobile networks.",
      },
    ],
    relatedWorkTitles: [
      "CODEXSUN",
      "JIPPYMART",
      "JIPPYMART ADMIN",
      "TABBASSAM",
      "AREA24ONE",
      "ATHA CONSTRUCTIONS.",
    ],
    faqs: [
      {
        question: "Do you take new Android mobile app projects right now?",
        answer:
          "Yes — I take on Android and cross-platform React Native business apps, connected to custom web dashboards and REST/GraphQL backends.",
      },
      {
        question: "Can one backend power both our web admin panel and Android app?",
        answer:
          "Yes. I design a single typed API and database schema so your web operations dashboard and mobile app share real-time data without duplicate logic.",
      },
      {
        question: "What kind of business operations tools do you build?",
        answer:
          "Custom billing systems, order dispatch & tracking tools, estimator calculators, vendor portals, and automated inventory/notification workflows.",
      },
    ],
    ctaNote:
      "Need an Android app for your team or custom operations software to replace spreadsheets?",
  },

  "business-websites-branding": {
    slug: "business-websites-branding",
    navLabel: "Business & Branding",
    metaTitle: "Business Websites & Brand-Led Digital Presence",
    metaDescription: `Freelance business website and branding-led web developer working remotely with exporters, builders, clinics, and B2B firms across India by ${site.name}.`,
    keywords: [
      "business website developer india",
      "branding website developer india",
      "exporter catalogue website developer",
      "b2b website developer india",
      "freelance web designer developer tiruppur",
      "editorial business website developer",
    ],
    sectionNumber: "01",
    sectionTitle: "Business Sites & Branding",
    sectionMeta: "IDENTITY · ARCHITECTURE · LEAD GEN",
    headline: "CREDIBLE BRANDS THAT WIN ENQUIRIES.",
    lead: "Available for brand-led business websites — clear positioning, Swiss editorial typography, interactive estimators, and high-trust lead flows built for exporters, construction firms, clinics, and service businesses.",
    enquiryService: "Brand or business website",
    serviceType: "Business Websites & Branding",
    blogCategories: ["Business Websites", "Technical SEO"],
    placeholders: [
      {
        label: "IMAGE PLACEHOLDER — BRANDING IDENTITY",
        hint: "Add brand typography, colour system, or visual identity board preview here (1200×675 WebP).",
        aspect: "16/9",
      },
      {
        label: "IMAGE PLACEHOLDER — B2B / BRAND WEBSITE",
        hint: "Add desktop + mobile responsive showcase mockup for a branding website here (1200×675 WebP).",
        aspect: "16/9",
      },
    ],
    deliverables: [
      {
        number: "01",
        title: "Brand-led visual systems in code.",
        body: "Cohesive typography, spacing, colour tokens, and custom SVG/editorial layouts built directly in the browser — never generic templates.",
      },
      {
        number: "02",
        title: "Conversion architecture & interactive tools.",
        body: "Clear service hierarchy, cost estimators, WhatsApp/email enquiry routing, and lead qualification forms tailored to your buyers.",
      },
      {
        number: "03",
        title: "Local & national technical SEO.",
        body: "Fast server-rendered Next.js pages, structured JSON-LD schema, sitemaps, and clean semantic HTML built to rank.",
      },
    ],
    relatedWorkTitles: [
      "ATHA CONSTRUCTIONS.",
      "TECHBUDS",
      "DESTRO SOLUTIONS",
      "NESTHETIX DESIGNS",
      "AREA24REALTY",
      "LOTUS INTERNATIONAL",
      "WEPIX SOURCING",
      "VALUE TEXTILES",
      "NIMBLE HOLIDAYS",
    ],
    faqs: [
      {
        question: "Do you handle both branding direction and website development?",
        answer:
          "Yes — I take projects covering visual identity direction on the web (typography, layout system, art direction) together with full-stack Next.js implementation.",
      },
      {
        question: "How is a custom-coded business website better than a generic template?",
        answer:
          "You get faster page speeds, clean technical SEO, zero plugin bloat, and custom interactive tools (like quote estimators) that templates cannot do well.",
      },
      {
        question: "Can we add a blog or CMS later for SEO?",
        answer:
          "Yes. Every business site can include an authenticated admin panel and SEO blog out of the box so your team can publish guides anytime.",
      },
    ],
    ctaNote:
      "Need a sharp business website or brand-led redesign that turns visitors into real enquiries?",
  },
};

export const seoPageList: SeoLandingData[] = [
  seoPages["ecommerce-fashion-websites"],
  seoPages["business-operations-mobile-apps"],
  seoPages["business-websites-branding"],
];

export function resolveRelatedWorks(titles: string[]) {
  const featured = works.projects.map((p) => ({
    title: p.title,
    category: p.domain,
    year: p.facts.find((f) => f.label === "Year")?.value ?? "",
    href: p.href,
    image: p.image,
  }));

  const archived = works.archive.items.map((a) => ({
    title: a.title,
    category: a.category,
    year: a.year,
    href: a.href,
    image: a.image,
  }));

  const byTitle = new Map([...featured, ...archived].map((item) => [item.title, item]));
  return titles
    .map((title) => byTitle.get(title))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
}
