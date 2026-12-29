/**
 * All copy lives here. Replace with real content — nothing in the components
 * needs to change.
 */

export const site = {
  name: "Code By Jerry",
  role: "Freelance Full-Stack Developer",
  email: "hello@codebyjerry.online",
  phone: "+91 7092936243",
  whatsapp: "https://wa.me/917092936243",
  github: "https://github.com/code-by-jerry",
  linkedin: "https://www.linkedin.com/in/code-by-jerry/",
  domain: "codebyjerry.online",
  location: "Tiruppur, Tamil Nadu · Remote, India",
  areas: ["Bangalore", "Chennai", "Coimbatore", "Tiruppur", "Tamil Nadu"],
  specialties: [
    "E-commerce & Shopify Development",
    "Fashion Brand Websites",
    "Business Websites & Branding",
    "Business Operations Software",
    "Mobile Apps for Business",
    "Full-Stack Web Applications & Technical SEO",
  ],
  statement: "IDEA IN, PRODUCT OUT.",
  footerStatement: ["IDEA IN,", "PRODUCT OUT."],
  credits: "FREELANCE FULL-STACK DEVELOPER — WEB · E-COMMERCE · OPERATIONS · MOBILE APPS",
};

export const nav = [
  { index: "01", label: "Work", href: "/work" },
  { index: "02", label: "Services", href: "/#services" },
  { index: "03", label: "Stack", href: "/#stack" },
  { index: "04", label: "Blog", href: "/blog" },
  { index: "05", label: "Contact", href: "/#contact" },
];

export const hero = {
  kicker: "FREELANCE FULL-STACK, SHOPIFY & APP DEVELOPER · INDIA · REMOTE",
  title: ["IDEA IN,", "PRODUCT", "OUT."],
  lead: "I design and ship high-converting Shopify & e-commerce stores, fashion brand sites, business operations software, and mobile apps for businesses across India. Based in Tiruppur, Tamil Nadu. Working remotely with clients anywhere.",
  primaryCta: { label: "Start a project", href: "#contact" },
  link: { label: "Selected work", href: "#work" },
  proof: "24 LIVE BUILDS · WEB, E-COMMERCE & APPS · REPLIES WITHIN 2 WORKING DAYS",
  image: {
    src: "https://ik.imagekit.io/codebyjerry/assets/Cinematic%20Nighttime%20Developer%20Workspace.webp",
    alt: "Code By Jerry at his desk, working across two monitors at night",
    caption: "CODE BY JERRY, AT WORK",
  },
};

export type StackKey = "shopify" | "react" | "laravel" | "nextjs" | "wordpress";

export type Project = {
  number: string;
  index: string;
  domain: string;
  title: string;
  summary: string;
  stack: StackKey[];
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
  stack: StackKey[];
  image: {
    src: string;
    alt: string;
    fit?: "cover" | "contain";
    plateTheme?: "light" | "dark";
    badge?: string;
  };
};

export type BrandLogo = {
  name: string;
  src: string;
  href: string;
  large?: boolean;
};

export const works = {
  number: "02",
  title: "Selected works",
  meta: "01 — 24",
  brandsNote: "Brands & businesses shipped for",
  brands: [
    {
      name: "Tilde",
      src: "https://ik.imagekit.io/codebyjerry/assets/logo-tilde-sym.webp?updatedAt=1794586759694",
      href: "https://tildeonline.com/",
    },
    {
      name: "Mikazo Watches",
      src: "https://ik.imagekit.io/codebyjerry/assets/mikazo-logo-black.avif?updatedAt=1794587073284",
      href: "https://mikazo.in/",
    },
    {
      name: "Weblanks",
      src: "https://ik.imagekit.io/codebyjerry/assets/weblanks-logo-black_320x.avif?updatedAt=1794588054988",
      href: "https://weblanks.com/",
    },
    {
      name: "Fitobee",
      src: "https://ik.imagekit.io/codebyjerry/assets/fitobee_logo.webp?updatedAt=1794587504659",
      href: "https://fitobee.com/",
    },
    {
      name: "Teebuy Clothing",
      src: "/images/brands/teebuy-logo.png",
      href: "https://www.teebuyclothing.com/",
      large: true,
    },
    {
      name: "Baybee",
      src: "https://ik.imagekit.io/codebyjerry/contibutions%20-%20logo/Baybee_logo.svg?updatedAt=1779037891024",
      href: "https://baybee.co.in/",
    },
    {
      name: "Lotus International",
      src: "https://ik.imagekit.io/codebyjerry/assets/lotusintl-logo.png?updatedAt=1794587889242",
      href: "https://lotusinternationaltextiles.com/",
    },
    {
      name: "Wepix Sourcing",
      src: "https://ik.imagekit.io/codebyjerry/assets/wepixsourcing-logo.webp?updatedAt=1794588300740",
      href: "https://wepixsourcing.com/",
    },
    {
      name: "Krishna Hosierys",
      src: "https://ik.imagekit.io/codebyjerry/assets/KH_Logo.webp?updatedAt=1794589296134",
      href: "https://www.krishnahosierys.com/",
      large: true,
    },
  ] satisfies BrandLogo[],
  projects: [
    {
      number: "01",
      index: "01 / 16",
      domain: "Fashion & Commerce",
      title: "TILDE.",
      stack: ["shopify"],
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
        caption: "TILDE, STOREFRONT HOMEPAGE",
      },
      href: "https://tildeonline.com/",
    },
    {
      number: "02",
      index: "02 / 16",
      domain: "Watches & Accessories",
      title: "MIKAZO WATCHES.",
      stack: ["shopify"],
      summary:
        "A luxury watch and accessories storefront — curated Signature Series hero, mens and womens collections, bracelet stacks, wishlist and quick cart flows.",
      facts: [
        { label: "Category", value: "Watch Brand" },
        { label: "Type", value: "D2C storefront" },
        { label: "Surface", value: "Web & mobile" },
        { label: "Year", value: "2025" },
      ],
      theme: "dark",
      layout: "wide",
      image: {
        src: "/images/works/mikazo.webp",
        alt: "Mikazo Watches storefront homepage featuring the Signature Collection and navigation",
        caption: "MIKAZO WATCHES, STOREFRONT HOMEPAGE",
      },
      href: "https://mikazo.in/",
    },
    {
      number: "03",
      index: "03 / 16",
      domain: "Construction",
      title: "ATHA CONSTRUCTIONS.",
      stack: ["react", "laravel"],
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
        caption: "ATHA CONSTRUCTIONS, HOMEPAGE",
      },
      href: "https://athaconstruction.in/",
    },
    {
      number: "04",
      index: "04 / 16",
      domain: "Men's Streetwear",
      title: "WEBLANKS.",
      stack: ["shopify"],
      summary:
        "An oversized streetwear and acid-wash essentials storefront — editorial campaign layout, collection filtering, wishlist and fast mobile checkout.",
      facts: [
        { label: "Category", value: "Men's Fashion" },
        { label: "Type", value: "D2C storefront" },
        { label: "Surface", value: "Web & mobile" },
        { label: "Year", value: "2025" },
      ],
      theme: "light",
      layout: "wide",
      image: {
        src: "/images/works/weblanks.webp",
        alt: "Weblanks streetwear storefront homepage featuring oversized acid-wash collection",
        caption: "WEBLANKS, STOREFRONT HOMEPAGE",
      },
      href: "https://weblanks.com/",
    },
  ] satisfies Project[],
  archive: {
    title: "Work archive",
    meta: "05 — 24",
    note: "More live builds — brand storefronts, commerce and internal systems.",
    items: [
      {
        number: "05",
        title: "JIPPYMART",
        category: "Food & Grocery",
        year: "2025",
        href: "https://jippymart.wasmer.app/",
        stack: ["laravel"],
        image: {
          src: "https://ik.imagekit.io/codebyjerry/assets/jippymart_home.png",
          alt: "JippyMart online mart homepage with a search bar, category tiles and daily offers",
        },
      },
      {
        number: "06",
        title: "JIPPYMART ADMIN",
        category: "Commerce Operations",
        year: "2025",
        href: "https://jippymartadmin.wasmer.app/",
        stack: ["laravel"],
        image: {
          src: "https://ik.imagekit.io/codebyjerry/assets/Jippymart_admin.png",
          alt: "JippyMart Admin operations console dashboard",
        },
      },
      {
        number: "07",
        title: "AREA24ONE",
        category: "Property Services",
        year: "2025",
        href: "https://area24one.com/",
        stack: ["laravel"],
        image: {
          src: "/images/works/area24one.webp",
          alt: "Area24One platform homepage listing construction, interiors and real estate services",
        },
      },
      {
        number: "08",
        title: "ONLYBAMBUU",
        category: "Knitwear Brand",
        year: "2025",
        href: "https://onlybambuu.in/",
        stack: ["shopify"],
        image: {
          src: "/images/works/onlybambuu.webp",
          alt: "onlybambuu knitwear storefront with a campaign hero of kids' socks",
        },
      },
      {
        number: "09",
        title: "FITOBEE",
        category: "Men's Fashion",
        year: "2025",
        href: "https://fitobee.com/",
        stack: ["shopify"],
        image: {
          src: "/images/works/fitobee.webp",
          alt: "Fitobee menswear storefront homepage",
        },
      },
      {
        number: "11",
        title: "LOTUS INTERNATIONAL",
        category: "Apparel Website",
        year: "2025",
        href: "https://lotusinternationaltextiles.com/",
        stack: ["nextjs"],
        image: {
          src: "/images/works/lotus-international.webp",
          alt: "Lotus International apparel website homepage",
        },
      },
      {
        number: "12",
        title: "WEPIX SOURCING",
        category: "Apparel Website",
        year: "2025",
        href: "https://wepixsourcing.com/",
        stack: ["wordpress"],
        image: {
          src: "/images/works/wepix-sourcing.webp",
          alt: "Wepix Sourcing apparel sourcing website homepage",
        },
      },
      {
        number: "13",
        title: "KRISHNA HOSIERYS",
        category: "Knitwear Website",
        year: "2025",
        href: "https://www.krishnahosierys.com/",
        stack: ["nextjs"],
        image: {
          src: "/images/works/krishna-hosierys.webp",
          alt: "Krishna Hosierys knitwear website homepage",
        },
      },
      {
        number: "14",
        title: "BAYBEE",
        category: "Commerce",
        year: "2024",
        href: "https://baybee.co.in/",
        stack: ["shopify"],
        image: {
          src: "/images/works/baybee.webp",
          alt: "Baybee baby products online store homepage",
        },
      },
      {
        number: "15",
        title: "NESTHETIX DESIGNS",
        category: "Interior Design",
        year: "2025",
        href: "https://nesthetixdesigns.com/",
        stack: ["react", "laravel"],
        image: {
          src: "/images/works/nesthetix-designs.webp",
          alt: "Nesthetix Designs interior design website homepage",
        },
      },
      {
        number: "16",
        title: "AREA24REALTY",
        category: "Real Estate",
        year: "2025",
        href: "https://area24realty.wasmer.app/",
        stack: ["react", "laravel"],
        image: {
          src: "/images/works/area24realty.webp",
          alt: "Area24Realty luxury property advisory homepage",
        },
      },
      {
        number: "17",
        title: "CODEXSUN",
        category: "Operations",
        year: "2024",
        href: "https://codexsun.wasmer.app/",
        stack: ["laravel"],
        image: {
          src: "https://ik.imagekit.io/codebyjerry/assets/codexsun.png",
          alt: "Codexsun billing and operations software interface",
        },
      },
      {
        number: "18",
        title: "TECHBUDS",
        category: "Digital Solutions",
        year: "2025",
        href: "https://techbuds.wasmer.app/",
        stack: ["react", "laravel"],
        image: {
          src: "https://ik.imagekit.io/codebyjerry/assets/techbuds.png",
          alt: "Techbuds digital solutions website homepage",
        },
      },
      {
        number: "19",
        title: "TABBASSAM",
        category: "Smart Ledger Web App",
        year: "2025",
        href: "https://tabbassam.wasmer.app/",
        stack: ["laravel"],
        image: {
          src: "https://ik.imagekit.io/codebyjerry/assets/tabbassam.png",
          alt: "Tabbassam smart ledger web application",
        },
      },
      {
        number: "20",
        title: "DESTRO SOLUTIONS",
        category: "SDV Website",
        year: "2025",
        href: "https://destro-solutions.wasmer.app/",
        stack: ["laravel"],
        image: {
          src: "https://ik.imagekit.io/codebyjerry/assets/destrosolution_home.png",
          alt: "Destro Solutions SDV website homepage",
        },
      },
      {
        number: "21",
        title: "VALUE TEXTILES",
        category: "Garments Export",
        year: "2025",
        href: "https://valuetextile.vercel.app/",
        stack: ["nextjs"],
        image: {
          src: "https://ik.imagekit.io/codebyjerry/assets/valuetextiles.png?updatedAt=1797560606393",
          alt: "Value Textiles garments export website homepage",
        },
      },
      {
        number: "22",
        title: "NIMBLE HOLIDAYS",
        category: "Travel & Holidays",
        year: "2025",
        href: "https://nimble-holidays.vercel.app/",
        stack: ["nextjs"],
        image: {
          src: "https://ik.imagekit.io/codebyjerry/assets/nimble_holidays.png",
          alt: "Nimble Holidays travel website homepage",
        },
      },
      {
        number: "23",
        title: "TEEBUY CLOTHING",
        category: "Apparel & D2C",
        year: "2025",
        href: "https://www.teebuyclothing.com/",
        stack: ["shopify"],
        image: {
          src: "https://ik.imagekit.io/codebyjerry/assets/teebuyclothing.png",
          alt: "Teebuy Clothing Shopify storefront homepage",
        },
      },
      {
        number: "24",
        title: "THE DARTE",
        category: "Fashion & D2C",
        year: "2025",
        href: "https://thedarte.com/",
        stack: ["shopify"],
        image: {
          src: "https://ik.imagekit.io/codebyjerry/assets/thedarte.png",
          alt: "The Darte Shopify storefront homepage",
        },
      },
      {
        number: "25",
        title: "SRISHANMUGASILKS",
        category: "Saree Brand",
        year: "2025",
        href: "https://srishanmugasilks-w3eituat.myshopify.com/",
        stack: ["shopify"],
        image: {
          src: "/images/works/srishanmugasilks.webp",
          alt: "Sri Shanmuga Silks Diwali sale storefront",
        },
      },
    ] satisfies ArchiveWork[],
  },
};

export const stack = {
  number: "04",
  title: "Engineering & Stack",
  meta: "BUILD · ARCHITECTURE",
  headline: "EVERY LAYER, IN ONE PAIR OF HANDS.",
  copy: [
    "Most projects do not fail at launch — they fail a year later, when a second feature arrives and nothing fits. I build the schema, API, storefront, and component library in one coherent stack so the second feature lands as cleanly as the first.",
    "No handoff gaps between a front-end team and a back-end team: one person owns the Lighthouse score, the checkout reliability, and the production deployment.",
  ],
  link: { label: "Discuss your stack", href: "#contact" },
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
    src: "/images/hero.jpg",
    alt: "Matte black mechanical keyboard, leather notebook and ceramic cup on a desk",
    caption: "STUDIO DESK, TOOLS AT WORK",
  },
  banner: {
    desktopSrc:
      "https://ik.imagekit.io/codebyjerryofficial/store%20banner%20desktop%203.webp",
    mobileSrc:
      "https://ik.imagekit.io/codebyjerryofficial/store%20banner%20mobile%203.webp",
    alt: "Code By Jerry full-stack commerce and web architecture banner",
    href: "#contact",
  },
};

export const approach = {
  number: "05",
  title: "What I do",
  meta: "SELL · GROW · SAVE TIME",
  headline:
    "Websites, online stores and business tools that help you sell and save time.",
  intro: "Freelance developer in Tiruppur, working with businesses across India.",
  cards: [
    {
      index: "01",
      title: "Sell online",
      copy: "Online stores with secure payments, so customers can order by themselves.",
      forLine: "For: fashion brands, shops, product makers",
    },
    {
      index: "02",
      title: "Get enquiries",
      copy: "Fast, mobile-friendly websites and catalogues that make it easy to contact you.",
      forLine: "For: exporters, construction, clinics, services",
    },
    {
      index: "03",
      title: "Save time",
      copy: "Order, stock and task automation that cuts repeated manual work.",
      forLine: "For: any business doing things by hand",
    },
  ],
  howItWorksTitle: "How it works",
  steps: [
    {
      number: "01",
      label: "1. We talk:",
      detail: "you tell me what you need.",
    },
    {
      number: "02",
      label: "2. You get a plan:",
      detail: "scope, price and timeline in writing.",
    },
    {
      number: "03",
      label: "3. I build:",
      detail: "you see progress and give feedback.",
    },
    {
      number: "04",
      label: "4. We launch:",
      detail: "I set it up and show you how to use it.",
    },
  ],
  closingLine: "Tell me what's slowing your business down.",
  ctaLabel: "Message me on WhatsApp",
  banners: [
    {
      desktopSrc:
        "https://ik.imagekit.io/codebyjerryofficial/store%20banner%20desktop.webp",
      mobileSrc:
        "https://ik.imagekit.io/codebyjerryofficial/store%20banner%20mobile.webp",
      alt: "Code By Jerry online store and business solutions banner",
      href: "#contact",
    },
    {
      desktopSrc:
        "https://ik.imagekit.io/codebyjerryofficial/store%20banner%20desktop%202.webp",
      mobileSrc:
        "https://ik.imagekit.io/codebyjerryofficial/store%20banner%20mobile%202.webp",
      alt: "Code By Jerry custom web and store development banner",
      href: "#contact",
    },
  ],
};

export const notes = {
  number: "06",
  title: "Notes & Guides",
  meta: "TECHNICAL SEO · E-COMMERCE",
  headline: "WRITING ON WHAT ACTUALLY CONVERTS.",
  lead: "Deep dives on Shopify speed, custom storefronts, engineering architecture, and technical SEO for growing Indian brands.",
};

export const contact = {
  number: "07",
  title: "Contact",
  meta: "ENQUIRIES",
  headline: ["LET'S BUILD", "WHAT COMES", "NEXT."],
  copy: "Available for freelance projects across India, remote-first. Send the brief and timeline; I reply within two working days.",
  actions: [
    { label: "Start a project", href: "mailto:hello@codebyjerry.online", style: "solid" as const },
    { label: "WhatsApp", href: site.whatsapp, style: "outline" as const },
    { label: "LinkedIn", href: site.linkedin, style: "outline" as const },
    { label: "View GitHub", href: site.github, style: "outline" as const },
  ],
};

export const enquiry = {
  title: "Project brief",
  meta: "07.1",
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
    "Hire me",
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
  studio: {
    title: "Freelance",
    lines: ["Based in Tiruppur ·", "Working remotely across India."],
  },
  credits: "CODE BY JERRY — FREELANCE FULL-STACK DEVELOPER · BUILT WITH NEXT.JS",
};
