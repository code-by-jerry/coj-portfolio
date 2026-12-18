export type CaseStudyTemplate = {
  slug: string;
  number: string;
  title: string;
  domain: string;
  year: string;
  liveUrl?: string;
  summary: string;
  heroImage: {
    src: string;
    alt: string;
    caption: string;
  };
  facts: { label: string; value: string }[];
  templateSections: {
    problemPrompt: string;
    builtHighlights: string[];
    outcomePlaceholders: { label: string; hint: string }[];
    quotePlaceholder: string;
    secondaryImageHint: string;
  };
};

export const caseStudies: CaseStudyTemplate[] = [
  {
    slug: "tilde",
    number: "01",
    title: "TILDE.",
    domain: "Fashion & Commerce",
    year: "2025",
    liveUrl: "https://tildeonline.com/",
    summary:
      "A womenswear storefront built around campaign imagery — collection browsing, size selection on the product page, wishlist and a cart that stays out of the way of the clothes.",
    heroImage: {
      src: "/images/works/tilde.webp",
      alt: "Tilde womenswear storefront homepage with a full-width campaign image and product navigation",
      caption: "TILDE — STOREFRONT HOMEPAGE",
    },
    facts: [
      { label: "Category", value: "Women's Fashion" },
      { label: "Type", value: "D2C storefront" },
      { label: "Surface", value: "Web & mobile" },
      { label: "Year", value: "2025" },
    ],
    templateSections: {
      problemPrompt:
        "[Case Study Context Pending] Describe what Tilde needed before launch — e.g. editorial lookbook presentation without sacrificing mobile load speed or quick size-selection UX.",
      builtHighlights: [
        "Campaign-led storefront layout with distraction-free product imagery",
        "Inline size selection, wishlist, and low-friction cart drawer",
        "[Add specific Shopify / checkout / speed architecture details]",
      ],
      outcomePlaceholders: [
        { label: "Mobile Load / CWV", hint: "[Add Lighthouse / LCP metric]" },
        { label: "Conversion / Orders", hint: "[Add conversion or cart impact]" },
        { label: "Launch Scope", hint: "D2C Storefront · Web & Mobile" },
      ],
      quotePlaceholder:
        "[Optional Client Quote — Add 1–2 sentences from the Tilde team + name & role]",
      secondaryImageHint:
        "Add a mobile product page or cart drawer screenshot for Tilde (1200×675 WebP).",
    },
  },
  {
    slug: "mikazo-watches",
    number: "02",
    title: "MIKAZO WATCHES.",
    domain: "Watches & Accessories",
    year: "2025",
    liveUrl: "https://mikazo.in/",
    summary:
      "A luxury watch and accessories storefront — curated Signature Series hero, mens and womens collections, bracelet stacks, wishlist and quick cart flows.",
    heroImage: {
      src: "/images/works/mikazo.webp",
      alt: "Mikazo Watches storefront homepage featuring the Signature Collection and navigation",
      caption: "MIKAZO WATCHES — STOREFRONT HOMEPAGE",
    },
    facts: [
      { label: "Category", value: "Watch Brand" },
      { label: "Type", value: "D2C storefront" },
      { label: "Surface", value: "Web & mobile" },
      { label: "Year", value: "2025" },
    ],
    templateSections: {
      problemPrompt:
        "[Case Study Context Pending] Describe Mikazo Watches' brief — e.g. elevating perceived luxury for watches & bracelet stacks while keeping mobile browsing instant.",
      builtHighlights: [
        "Curated Signature Series hero and gender-segmented collections",
        "Accessory cross-sell (bracelet stacks), wishlist, and quick cart",
        "[Add payment, merchandising, or speed optimization notes]",
      ],
      outcomePlaceholders: [
        { label: "Mobile Load / CWV", hint: "[Add Lighthouse / LCP metric]" },
        { label: "AOV / Cart Flow", hint: "[Add cross-sell or checkout metric]" },
        { label: "Launch Scope", hint: "D2C Storefront · Web & Mobile" },
      ],
      quotePlaceholder:
        "[Optional Client Quote — Add 1–2 sentences from Mikazo Watches + name & role]",
      secondaryImageHint:
        "Add a collection grid or product detail screenshot for Mikazo Watches (1200×675 WebP).",
    },
  },
  {
    slug: "atha-constructions",
    number: "03",
    title: "ATHA CONSTRUCTIONS.",
    domain: "Construction",
    year: "2026",
    liveUrl: "https://athaconstruction.in/",
    summary:
      "A construction company's site with build packages, completed projects and a cost calculator that turns a plot size into an estimate before the first call.",
    heroImage: {
      src: "/images/works/atha-constructions.webp",
      alt: "Atha Constructions homepage with build packages, project photography and a cost calculator",
      caption: "ATHA CONSTRUCTIONS — HOMEPAGE",
    },
    facts: [
      { label: "Category", value: "Construction" },
      { label: "Type", value: "Brand site & estimator" },
      { label: "Surface", value: "Web" },
      { label: "Year", value: "2026" },
    ],
    templateSections: {
      problemPrompt:
        "[Case Study Context Pending] Describe Atha Constructions' goal — e.g. qualifying residential/commercial leads before the first phone call using transparent package comparisons and an interactive estimator.",
      builtHighlights: [
        "Interactive plot-size construction cost calculator",
        "Structured build package comparison and project showcase",
        "[Add lead capture routing & SEO ranking details]",
      ],
      outcomePlaceholders: [
        { label: "Lead Quality", hint: "[Add enquiry or estimator usage metric]" },
        { label: "Page Speed", hint: "[Add Lighthouse / Core Web Vitals]" },
        { label: "Launch Scope", hint: "Brand Site & Estimator · Web" },
      ],
      quotePlaceholder:
        "[Optional Client Quote — Add 1–2 sentences from Atha Constructions + name & role]",
      secondaryImageHint:
        "Add a screenshot of the Atha Constructions cost calculator UI (1200×675 WebP).",
    },
  },
  {
    slug: "weblanks",
    number: "04",
    title: "WEBLANKS.",
    domain: "Men's Streetwear",
    year: "2025",
    liveUrl: "https://weblanks.com/",
    summary:
      "An oversized streetwear and acid-wash essentials storefront — editorial campaign layout, collection filtering, wishlist and fast mobile checkout.",
    heroImage: {
      src: "/images/works/weblanks.webp",
      alt: "Weblanks streetwear storefront homepage featuring oversized acid-wash collection",
      caption: "WEBLANKS — STOREFRONT HOMEPAGE",
    },
    facts: [
      { label: "Category", value: "Men's Fashion" },
      { label: "Type", value: "D2C storefront" },
      { label: "Surface", value: "Web & mobile" },
      { label: "Year", value: "2025" },
    ],
    templateSections: {
      problemPrompt:
        "[Case Study Context Pending] Describe Weblanks' challenge — e.g. showcasing oversized streetwear drops with fast collection filtering and mobile-first checkout.",
      builtHighlights: [
        "Editorial campaign homepage paired with clean product filtering",
        "Wishlist and mobile checkout optimized for young streetwear buyers",
        "[Add technical stack / drop performance notes]",
      ],
      outcomePlaceholders: [
        { label: "Mobile Speed", hint: "[Add Lighthouse / LCP metric]" },
        { label: "Checkout Flow", hint: "[Add conversion or bounce metric]" },
        { label: "Launch Scope", hint: "D2C Storefront · Web & Mobile" },
      ],
      quotePlaceholder:
        "[Optional Client Quote — Add 1–2 sentences from Weblanks + name & role]",
      secondaryImageHint:
        "Add a collection filter or mobile storefront screenshot for Weblanks (1200×675 WebP).",
    },
  },
  {
    slug: "codexsun",
    number: "05",
    title: "CODEXSUN.",
    domain: "Business Operations",
    year: "2024",
    liveUrl: "https://codexsun.wasmer.app/",
    summary:
      "Custom billing and business operations system built to streamline invoicing, daily transactions, and operational reporting without spreadsheet friction.",
    heroImage: {
      src: "https://ik.imagekit.io/codebyjerry/assets/codexsun.png",
      alt: "Codexsun billing and operations software interface",
      caption: "CODEXSUN — OPERATIONS SYSTEM",
    },
    facts: [
      { label: "Category", value: "Operations" },
      { label: "Type", value: "Billing & workflow app" },
      { label: "Surface", value: "Web" },
      { label: "Year", value: "2024" },
    ],
    templateSections: {
      problemPrompt:
        "[Case Study Context Pending] Describe the manual billing/inventory pain points Codexsun replaced.",
      builtHighlights: [
        "Structured invoicing and customer ledger workflows",
        "Role-based operational views and reporting",
        "[Add database schema, stack, and automation highlights]",
      ],
      outcomePlaceholders: [
        { label: "Time Saved", hint: "[Add billing speed / manual hours saved]" },
        { label: "Reliability", hint: "[Add uptime / daily invoice volume]" },
        { label: "Launch Scope", hint: "Custom Operations System · Web" },
      ],
      quotePlaceholder:
        "[Optional Client Quote — Add 1–2 sentences from the operations team]",
      secondaryImageHint:
        "Add a billing dashboard or invoice screen capture for Codexsun (1200×675 WebP).",
    },
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudyTemplate | undefined {
  return caseStudies.find((item) => item.slug === slug);
}
