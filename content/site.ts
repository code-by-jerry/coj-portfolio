/**
 * All copy lives here. Replace the placeholders with real content — nothing in
 * the components needs to change.
 */

export const site = {
  name: "Code By Jerry",
  role: "Full-Stack Product Engineer",
  email: "hello@codebyjerry.online",
  phone: "+91 70929236243",
  whatsapp: "https://wa.me/9170929236243",
  github: "https://github.com/code-by-jerry",
  linkedin: "https://www.linkedin.com/in/code-by-jerry/",
  domain: "codebyjerry.online",
  location: "Bangalore · Tiruppur",
  statement: "IDEA IN, PRODUCT OUT.",
  footerStatement: ["IDEA IN,", "PRODUCT OUT."],
  credits: "FULL-STACK PRODUCT ENGINEER — WEB · COMMERCE · SAAS · APPS",
};

export const nav = [
  { index: "01", label: "Work", href: "#work" },
  { index: "02", label: "Stack", href: "#stack" },
  { index: "03", label: "Contact", href: "#contact" },
];

export const hero = {
  title: ["IDEA IN,", "PRODUCT", "OUT."],
  lead: "I design and build the websites and software a business actually runs on — brand sites, Shopify stores, SaaS products, custom web apps and mobile apps. One person, brief to launch, SEO included.",
  link: { label: "Selected work", href: "#work" },
  image: {
    src: "/images/portrait.jpg",
    alt: "Code By Jerry at his desk, working across two monitors at night",
    caption: "FIG. 01 — CODE BY JERRY, AT WORK · BANGALORE",
  },
};

export const manifesto = {
  number: "02",
  title: "Manifesto",
  meta: "DESIGN · BUILD · SHIP",
  headline: "SHIP WHAT HOLDS UP.",
  copy: [
    "Most projects do not fail at launch. They fail a year later, when a second feature arrives and nothing fits. The work is to build the second feature before it is asked for.",
    "A storefront, a booking flow, an admin panel — each one is a set of decisions about structure. I make them once, write them down, and keep the whole stack legible from the first commit to the last migration.",
  ],
  items: [
    {
      number: "01",
      title: "Interface.",
      body: "Interfaces are the product. Component systems, responsive layouts and movement that reads on a phone in one hand — designed in the browser, not handed over as a picture.",
    },
    {
      number: "02",
      title: "Architecture.",
      body: "APIs, data models and auth that survive the next feature. Node services, Laravel backends, typed contracts between them, and tests where the money moves.",
    },
    {
      number: "03",
      title: "Commerce.",
      body: "Shopify themes, headless storefronts and WordPress builds. Merchandising, checkout and technical SEO treated as product decisions, not admin work.",
    },
  ],
};

export type Project = {
  number: string;
  index: string;
  domain: string;
  title: string;
  summary: string;
  facts: { label: string; value: string }[];
  theme: "light" | "dark" | "stone";
  layout: "wide" | "portrait";
  image: { src: string; alt: string; caption: string };
  secondary?: { src: string; alt: string; caption: string };
  href: string;
};

export type ArchiveWork = {
  number: string;
  title: string;
  category: string;
  year: string;
  href?: string;
  image: { src: string; alt: string; fit?: "cover" | "contain" };
};

export const works = {
  number: "03",
  title: "Selected works",
  meta: "01 — 16",
  projects: [
    {
      number: "01",
      index: "01 / 16",
      domain: "Fashion & Commerce",
      title: "TILDE.",
      summary:
        "A womenswear storefront built around campaign imagery — collection browsing, size selection on the product page, wishlist and a cart that stays out of the way of the clothes.",
      facts: [
        { label: "Category", value: "Women's Fashion" },
        { label: "Type", value: "D2C storefront" },
        { label: "Surface", value: "Web & mobile" },
        { label: "Year", value: "2025" },
      ],
      theme: "light",
      layout: "wide",
      image: {
        src: "/images/works/tilde.webp",
        alt: "Tilde womenswear storefront homepage with a full-width campaign image and product navigation",
        caption: "FIG. 02 — TILDE, STOREFRONT HOMEPAGE",
      },
      href: "https://tildeonline.com/",
    },
    {
      number: "02",
      index: "02 / 16",
      domain: "Food & Grocery",
      title: "JIPPYMART.",
      summary:
        "An everyday-essentials online mart: delivery area check, category-led browsing, live offers and a cart built for the weekly repeat order.",
      facts: [
        { label: "Category", value: "Food & Grocery" },
        { label: "Type", value: "Online mart" },
        { label: "Surface", value: "Web storefront" },
        { label: "Year", value: "2025" },
      ],
      theme: "dark",
      layout: "wide",
      image: {
        src: "/images/works/jippymart.webp",
        alt: "JippyMart online mart homepage with a search bar, category tiles and daily offers",
        caption: "FIG. 03 — JIPPYMART, MART HOMEPAGE",
      },
      href: "https://jippymart.in/mart/",
    },
    {
      number: "03",
      index: "03 / 16",
      domain: "Construction",
      title: "ATHA CONSTRUCTIONS.",
      summary:
        "A construction company's site with build packages, completed projects and a cost calculator that turns a plot size into an estimate before the first call.",
      facts: [
        { label: "Category", value: "Construction" },
        { label: "Type", value: "Brand site & estimator" },
        { label: "Surface", value: "Web" },
        { label: "Year", value: "2026" },
      ],
      theme: "stone",
      layout: "wide",
      image: {
        src: "/images/works/atha-constructions.webp",
        alt: "Atha Constructions homepage with build packages, project photography and a cost calculator",
        caption: "FIG. 04 — ATHA CONSTRUCTIONS, HOMEPAGE",
      },
      href: "https://athaconstruction.in/",
    },
    {
      number: "04",
      index: "04 / 16",
      domain: "Property Services",
      title: "AREA24ONE.",
      summary:
        "A multi-service property platform that routes one enquiry to construction, interiors or real estate — service selection, consultation intake and lead hand-off.",
      facts: [
        { label: "Category", value: "Property services" },
        { label: "Type", value: "Multi-service platform" },
        { label: "Surface", value: "Web platform" },
        { label: "Year", value: "2025" },
      ],
      theme: "light",
      layout: "wide",
      image: {
        src: "/images/works/area24one.webp",
        alt: "Area24One platform homepage listing construction, interiors and real estate services",
        caption: "FIG. 05 — AREA24ONE, SERVICE PLATFORM",
      },
      href: "https://area24one.com/",
    },
  ] satisfies Project[],
  archive: {
    title: "Work archive",
    meta: "05 — 16",
    note: "More live builds — brand storefronts, commerce and internal systems.",
    items: [
      {
        number: "05",
        title: "MIKAZO WATCHES",
        category: "Watch Brand",
        year: "2025",
        href: "https://mikazo.in/",
        image: {
          src: "/images/works/mikazo.webp",
          alt: "Mikazo Watches storefront homepage",
        },
      },
      {
        number: "06",
        title: "ONLYBAMBUU",
        category: "Knitwear Brand",
        year: "2025",
        href: "https://onlybambuu.in/",
        image: {
          src: "/images/works/onlybambuu.webp",
          alt: "onlybambuu knitwear storefront with a campaign hero of kids' socks",
        },
      },
      {
        number: "07",
        title: "FITOBEE",
        category: "Men's Fashion",
        year: "2025",
        href: "https://fitobee.com/",
        image: {
          src: "/images/works/fitobee.webp",
          alt: "Fitobee menswear storefront homepage",
        },
      },
      {
        number: "08",
        title: "SRISHANMUGASILKS",
        category: "Saree Brand",
        year: "2025",
        href: "https://srishanmugasilks.com/",
        image: {
          src: "/images/works/srishanmugasilks.webp",
          alt: "Sri Shanmuga Silks Diwali sale storefront",
        },
      },
      {
        number: "09",
        title: "LOTUS INTERNATIONAL",
        category: "Apparel Website",
        year: "2025",
        href: "https://lotusinternationaltextiles.com/",
        image: {
          src: "/images/works/lotus-international.webp",
          alt: "Lotus International apparel website homepage",
        },
      },
      {
        number: "10",
        title: "WEBLANKS",
        category: "Men's Fashion Brand",
        year: "2025",
        href: "https://weblanks.com/",
        image: {
          src: "/images/works/weblanks.webp",
          alt: "Weblanks streetwear storefront homepage",
        },
      },
      {
        number: "11",
        title: "WEPIX SOURCING",
        category: "Apparel Website",
        year: "2025",
        href: "https://wepixsourcing.com/",
        image: {
          src: "/images/works/wepix-sourcing.webp",
          alt: "Wepix Sourcing apparel sourcing website homepage",
        },
      },
      {
        number: "12",
        title: "KRISHNA HOSIERYS",
        category: "Knitwear Website",
        year: "2025",
        href: "https://www.krishnahosierys.com/",
        image: {
          src: "/images/works/krishna-hosierys.webp",
          alt: "Krishna Hosierys knitwear website homepage",
        },
      },
      {
        number: "13",
        title: "BAYBEE",
        category: "Commerce",
        year: "2024",
        href: "https://baybee.co.in/",
        image: {
          src: "/images/works/baybee.webp",
          alt: "Baybee baby products online store homepage",
        },
      },
      {
        number: "14",
        title: "AREA24REALTY",
        category: "Real Estate",
        year: "2025",
        image: {
          src: "/images/works/area24realty.webp",
          alt: "Area24Realty luxury property advisory homepage",
        },
      },
      {
        number: "15",
        title: "NESTHETIX DESIGNS",
        category: "Interior Design",
        year: "2025",
        href: "https://nesthetixdesigns.com/",
        image: {
          src: "/images/works/nesthetix-designs.webp",
          alt: "Nesthetix Designs interior design website homepage",
        },
      },
      {
        number: "16",
        title: "AARAN BILLING",
        category: "Operations",
        year: "2024",
        image: {
          src: "/images/works/aaran-billing-logo.png",
          alt: "Aaran Billing logo",
          fit: "contain",
        },
      },
    ] satisfies ArchiveWork[],
  },
};

export const stack = {
  number: "04",
  title: "Stack",
  meta: "FRONTEND · BACKEND · COMMERCE",
  headline: "EVERY LAYER, IN ONE PAIR OF HANDS.",
  copy: [
    "No handoff between a front-end team and a back-end team. One person owns the schema, the API, the component library and the Lighthouse score.",
    "That means fewer meetings and fewer surprises — and one person accountable when the checkout is slow on a mid-range Android phone.",
  ],
  items: [
    {
      number: "01",
      title: "Frontend",
      body: "React, Next.js, TypeScript, Tailwind CSS. Server components and routing that stay fast as the catalogue grows.",
    },
    {
      number: "02",
      title: "Backend",
      body: "Node.js, Laravel, REST and GraphQL, PostgreSQL and MySQL. Queues, webhooks and background jobs for the slow parts.",
    },
    {
      number: "03",
      title: "Commerce",
      body: "Shopify themes and headless storefronts, WordPress builds, Stripe and Razorpay checkout, subscriptions and migrations.",
    },
    {
      number: "04",
      title: "SEO & Delivery",
      body: "Core Web Vitals, structured data, sitemaps and analytics wired in from the start, deployed on Vercel or Cloudflare.",
    },
  ],
  image: {
    src: "/images/interior.jpg",
    alt: "Placeholder: an empty minimal interior with daylight",
    caption: "FIG. 08 — ROOM FOR THE NEXT FEATURE, PLACEHOLDER IMAGE",
  },
};

export const approach = {
  number: "05",
  title: "Approach",
  meta: "PHILOSOPHY · METHOD",
  headline: "A practice of few dependencies and long attention.",
  copy: [
    "The method is reduction: one clear data model per product, as few moving parts as the brief allows, and as much time on the real content as the build needs.",
    "Content and structure come before animation. Detail arrives last, and only where a thumb or an eye will actually meet it.",
  ],
  items: [
    {
      number: "01",
      title: "Brief",
      body: "Read the business before the design. Who pays, what they need to see first, and what has to work on a slow connection.",
    },
    {
      number: "02",
      title: "Structure",
      body: "Schema, routes and states first. Screens are cheap once the model is honest.",
    },
    {
      number: "03",
      title: "Build",
      body: "Components, APIs and content in parallel, reviewed weekly on a real URL — not a screenshot.",
    },
    {
      number: "04",
      title: "Ship",
      body: "Performance budget, analytics, redirects and a handover document the next developer can read.",
    },
  ],
  quote: "The fastest page is the one that never has to load.",
  quoteMeta: "WORKING MAXIM · CODE BY JERRY",
  link: { label: "About me", href: "#contact" },
};

export const contact = {
  number: "06",
  title: "Contact",
  meta: "ENQUIRIES",
  headline: ["LET'S BUILD", "WHAT COMES", "NEXT."],
  copy: "Open for new enquiries — a brand or business website, a Shopify store, a SaaS product, a custom web app or a mobile app. Send the brief, the deadline and the stack you are stuck with; I reply within two working days.",
  actions: [
    { label: "Start a project", href: "mailto:hello@codebyjerry.online", style: "solid" as const },
    { label: "WhatsApp", href: site.whatsapp, style: "outline" as const },
    { label: "LinkedIn", href: site.linkedin, style: "outline" as const },
    { label: "View GitHub", href: site.github, style: "outline" as const },
  ],
};

export const enquiry = {
  title: "Project brief",
  meta: "06.1",
  submit: "Send the brief",
  sending: "Sending",
  note: "Prefer email?",
  briefPlaceholder:
    "What are you building, who is it for, and what has to ship first? Links to anything that already exists help.",
  fields: {
    name: "Your name",
    email: "Email",
    business: "Business or brand",
    service: "What you need",
    brief: "The brief",
  },
  services: [
    "Brand or business website",
    "Shopify or e-commerce store",
    "SaaS product",
    "Custom web app",
    "Mobile app",
    "SEO & performance",
    "Something else",
  ],
  successLabel: "ENQUIRY RECEIVED",
  successTitle: "TALK SOON.",
  successCopy:
    "Your brief is in my inbox. I read every one myself and reply within two working days, usually sooner.",
  again: "Send another",
  error:
    "That did not go through. Email hello@codebyjerry.online or message me on WhatsApp and I will pick it up there.",
};

export const footer = {
  index: nav,
  studio: { title: "Studio", lines: ["Brand sites, stores and", "product builds, end to end."] },
  credits: "CODE BY JERRY — FULL-STACK PRODUCT ENGINEER · BUILT WITH NEXT.JS",
};
