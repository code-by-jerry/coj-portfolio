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

export const works = {
  number: "03",
  title: "Selected works",
  meta: "01 — 04",
  projects: [
    {
      number: "01",
      index: "01 / 04",
      domain: "Food & Delivery",
      title: "NIGHT KITCHEN.",
      summary:
        "A multi-restaurant delivery platform — storefront, cart and live order tracking on Next.js, with a Laravel API handling menus, kitchens and rider dispatch.",
      facts: [
        { label: "Stack", value: "Next.js, Node, Laravel" },
        { label: "Scope", value: "Full-stack build" },
        { label: "Surface", value: "Web app, rider app" },
        { label: "Year", value: "2025" },
      ],
      theme: "light",
      layout: "wide",
      image: {
        src: "/images/work-food.jpg",
        alt: "Placeholder: a restaurant kitchen pass at night",
        caption: "FIG. 02 — KITCHEN PASS, PLACEHOLDER IMAGE",
      },
      secondary: {
        src: "/images/interior.jpg",
        alt: "Placeholder: a minimal interior in daylight",
        caption: "FIG. 03 — INTERIOR, PLACEHOLDER IMAGE",
      },
      href: "#contact",
    },
    {
      number: "02",
      index: "02 / 04",
      domain: "Fashion & Commerce",
      title: "ATELIER MENSWEAR.",
      summary:
        "A headless Shopify storefront for a menswear label: collection pages, size guidance and a checkout that keeps the brand intact from campaign to cart.",
      facts: [
        { label: "Stack", value: "Next.js, Shopify Storefront API" },
        { label: "Scope", value: "Storefront, design system" },
        { label: "Surface", value: "D2C e-commerce" },
        { label: "Year", value: "2025" },
      ],
      theme: "dark",
      layout: "portrait",
      image: {
        src: "/images/work-fashion.jpg",
        alt: "Placeholder: a tailored blazer against a plaster wall",
        caption: "FIG. 04 — TAILORING, PLACEHOLDER IMAGE",
      },
      href: "#contact",
    },
    {
      number: "03",
      index: "03 / 04",
      domain: "Saree & Craft",
      title: "SIX YARDS.",
      summary:
        "A Shopify theme and WordPress editorial for a handloom saree house — weave-level product storytelling, wishlists and a journal that carries the SEO.",
      facts: [
        { label: "Stack", value: "Shopify Liquid, WordPress" },
        { label: "Scope", value: "Theme, CMS, SEO" },
        { label: "Surface", value: "Storefront, blog" },
        { label: "Year", value: "2024" },
      ],
      theme: "stone",
      layout: "wide",
      image: {
        src: "/images/work-saree.jpg",
        alt: "Placeholder: draped silk saree with a fine gold border",
        caption: "FIG. 05 — WEAVE DETAIL, PLACEHOLDER IMAGE",
      },
      href: "#contact",
    },
    {
      number: "04",
      index: "04 / 04",
      domain: "Construction & Interiors",
      title: "BUILT FORM.",
      summary:
        "A Laravel admin and Next.js marketing site for a construction and interior studio: project galleries, enquiry pipelines and quotes that stay in one place.",
      facts: [
        { label: "Stack", value: "Laravel, Next.js, MySQL" },
        { label: "Scope", value: "CMS, dashboard" },
        { label: "Surface", value: "Marketing, admin" },
        { label: "Year", value: "2024" },
      ],
      theme: "light",
      layout: "wide",
      image: {
        src: "/images/work-build.jpg",
        alt: "Placeholder: board-formed concrete under construction",
        caption: "FIG. 06 — STRUCTURE, PLACEHOLDER IMAGE",
      },
      secondary: {
        src: "/images/interior.jpg",
        alt: "Placeholder: a minimal interior in daylight",
        caption: "FIG. 07 — INTERIOR, PLACEHOLDER IMAGE",
      },
      href: "#contact",
    },
  ] satisfies Project[],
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
