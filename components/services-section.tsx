import type { ReactNode } from "react";
import { SectionHead } from "@/components/section-head";
import { ServiceBriefLink } from "@/components/service-brief-link";
import "./services-section.css";

/* ------------------------------------------------------------------ */
/*  Shared icon wrapper                                                */
/*  viewBox 140x72, hairline 1px, currentColor only.                   */
/*  vector-effect, .faint (opacity .35) and .mask (surface fill) are   */
/*  handled in services-section.css so each shape stays short.         */
/* ------------------------------------------------------------------ */
function Svg({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 140 72"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="butt"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/* 01 · Web development: browser window with code brackets */
function WebIcon() {
  return (
    <Svg>
      <line className="faint" x1="4" y1="68" x2="104" y2="68" />
      <rect x="4" y="6" width="100" height="58" rx="2" />
      <line x1="4" y1="16" x2="104" y2="16" />
      <circle className="mask" cx="12" cy="11" r="1.5" />
      <circle className="mask" cx="18" cy="11" r="1.5" />
      <circle className="mask" cx="24" cy="11" r="1.5" />
      <polyline className="svc-pulse" points="40,30 28,40 40,50" />
      <polyline className="svc-pulse svc-pulse--delay" points="68,30 80,40 68,50" />
      <line x1="58" y1="28" x2="50" y2="52" />
    </Svg>
  );
}

/* 02 · Mobile apps: phone with elbow callouts */
function MobileIcon() {
  return (
    <Svg>
      <line className="faint" x1="4" y1="68" x2="130" y2="68" />
      <g className="faint">
        <path d="M64 40H112" />
        <path d="M64 51H84V60H112" />
      </g>
      <path className="svc-flow" strokeDasharray="6 6" d="M64 21H84V12H112" />
      <rect x="30" y="4" width="34" height="60" rx="4" />
      <line className="faint" x1="40" y1="9" x2="54" y2="9" />
      <rect x="36" y="16" width="10" height="10" />
      <rect x="48" y="16" width="10" height="10" />
      <rect x="36" y="30" width="10" height="10" />
      <rect x="48" y="30" width="10" height="10" />
      <rect className="faint" x="36" y="44" width="22" height="6" />
      <line className="faint" x1="42" y1="58" x2="52" y2="58" />
      <circle className="mask svc-pulse" cx="112" cy="12" r="3" />
      <circle className="mask" cx="112" cy="40" r="3" />
      <circle className="mask" cx="112" cy="60" r="3" />
    </Svg>
  );
}

/* 03 · AI: small neural network with one highlighted path */
const L1 = [18, 36, 54];
const L2 = [12, 28, 44, 60];
const L3 = [24, 48];

function AiIcon() {
  return (
    <Svg>
      <line className="faint" x1="4" y1="68" x2="104" y2="68" />
      <g className="faint">
        {L1.flatMap((a) =>
          L2.map((b) => (
            <line key={`a-${a}-${b}`} x1="16" y1={a} x2="56" y2={b} />
          )),
        )}
        {L2.flatMap((a) =>
          L3.map((b) => (
            <line key={`b-${a}-${b}`} x1="56" y1={a} x2="96" y2={b} />
          )),
        )}
      </g>
      <polyline className="svc-flow" strokeDasharray="7 5" points="16,36 56,28 96,24 121.5,24" />
      {L1.map((y) => (
        <circle key={`n1-${y}`} className="mask" cx="16" cy={y} r="3" />
      ))}
      {L2.map((y) => (
        <circle key={`n2-${y}`} className="mask" cx="56" cy={y} r="3" />
      ))}
      {L3.map((y) => (
        <circle key={`n3-${y}`} className="mask" cx="96" cy={y} r="3" />
      ))}
      <rect className="mask svc-pulse" x="121.5" y="21.5" width="5" height="5" />
    </Svg>
  );
}

/* 04 · Shopify / e-commerce: bag with checkmark + product grid */
function CommerceIcon() {
  return (
    <Svg>
      <line className="faint" x1="4" y1="68" x2="136" y2="68" />
      <path d="M42 24V18A10 10 0 0 1 62 18V24" />
      <rect x="30" y="24" width="44" height="40" />
      <line className="faint" x1="30" y1="34" x2="74" y2="34" />
      <polyline className="svc-pulse" points="44,48 50,54 62,42" />
      <rect className="svc-pulse svc-pulse--delay" x="86" y="12" width="22" height="18" />
      <line x1="90" y1="24" x2="104" y2="24" className="faint" />
      <g className="faint">
        <rect x="112" y="12" width="22" height="18" />
        <rect x="86" y="36" width="22" height="18" />
        <rect x="112" y="36" width="22" height="18" />
      </g>
    </Svg>
  );
}

/* 05 · Web operations: monitoring panel with status rows */
function OpsIcon() {
  return (
    <Svg>
      <line className="faint" x1="4" y1="68" x2="120" y2="68" />
      <rect x="4" y="6" width="116" height="58" />
      <line x1="4" y1="16" x2="120" y2="16" />
      <circle className="mask" cx="12" cy="11" r="2" />
      <line className="faint" x1="22" y1="11" x2="60" y2="11" />
      <g className="faint">
        <line x1="12" y1="28" x2="96" y2="28" />
        <line x1="12" y1="40" x2="96" y2="40" />
        <line x1="12" y1="52" x2="96" y2="52" />
      </g>
      <line x1="12" y1="28" x2="80" y2="28" />
      <line x1="12" y1="40" x2="56" y2="40" />
      <line x1="12" y1="52" x2="88" y2="52" />
      <line x1="80" y1="25" x2="80" y2="31" />
      <line x1="56" y1="37" x2="56" y2="43" />
      <line x1="88" y1="49" x2="88" y2="55" />
      <circle className="mask svc-pulse" cx="108" cy="28" r="3" />
      <circle className="mask svc-pulse svc-pulse--delay" cx="108" cy="40" r="3" />
      <circle className="mask svc-pulse" cx="108" cy="52" r="3" />
    </Svg>
  );
}

/* 06 · Payments: card connected to a confirmed transaction */
function PaymentsIcon() {
  return (
    <Svg>
      <line className="faint" x1="4" y1="68" x2="104" y2="68" />
      <rect x="6" y="14" width="78" height="48" rx="2" />
      <line x1="6" y1="26" x2="84" y2="26" />
      <rect x="14" y="34" width="14" height="11" />
      <line className="faint" x1="14" y1="39.5" x2="28" y2="39.5" />
      <line className="faint" x1="21" y1="34" x2="21" y2="45" />
      <g className="faint">
        <line x1="14" y1="55" x2="24" y2="55" />
        <line x1="28" y1="55" x2="38" y2="55" />
        <line x1="42" y1="55" x2="52" y2="55" />
        <line x1="56" y1="55" x2="66" y2="55" />
      </g>
      <path className="svc-flow" strokeDasharray="6 6" d="M84 38H104V22H120" />
      <circle className="mask" cx="84" cy="38" r="3" />
      <rect className="mask svc-pulse" x="120" y="14" width="16" height="16" />
      <polyline points="124,22 127.5,26 132,18" />
    </Svg>
  );
}

/* 07 · Logistics: orthogonal route from origin to destination */
const TICKS = Array.from({ length: 23 }, (_, i) => 4 + i * 6);

function LogisticsIcon() {
  return (
    <Svg>
      <g className="faint">
        <line x1="4" y1="68" x2="136" y2="68" />
        {TICKS.map((x) => (
          <line key={`t-${x}`} x1={x} y1="65" x2={x} y2="68" />
        ))}
      </g>
      <polyline className="svc-flow" strokeDasharray="7 6" points="10,56 46,56 46,34 88,34 88,16 122,16" />
      <circle className="mask" cx="10" cy="56" r="3" />
      <circle className="mask svc-pulse" cx="46" cy="45" r="3" />
      <circle className="mask svc-pulse svc-pulse--delay" cx="88" cy="25" r="3" />
      <rect className="mask" x="122" y="8" width="14" height="16" />
      <line className="faint" x1="129" y1="8" x2="129" y2="24" />
    </Svg>
  );
}

/* 08 · Automation: trigger → action → result, with a feedback loop */
function AutomationIcon() {
  return (
    <Svg>
      <line className="faint" x1="4" y1="68" x2="136" y2="68" />
      <path className="faint" d="M122 44V60H18V44" />
      <polyline className="faint" points="14,49 18,44 22,49" />
      <rect x="6" y="24" width="24" height="20" />
      <polyline points="20,28 14,35 20,35 15,41" />
      <rect x="58" y="24" width="24" height="20" />
      <line className="faint" x1="64" y1="31" x2="76" y2="31" />
      <line className="faint" x1="64" y1="37" x2="72" y2="37" />
      <rect x="110" y="24" width="24" height="20" />
      <polyline className="svc-pulse" points="118,34 122,38 128,30" />
      <line className="svc-flow" strokeDasharray="5 5" x1="30" y1="34" x2="58" y2="34" />
      <polyline points="54,30 58,34 54,38" />
      <line className="svc-flow" strokeDasharray="5 5" x1="82" y1="34" x2="110" y2="34" />
      <polyline points="106,30 110,34 106,38" />
      <circle className="mask" cx="30" cy="34" r="3" />
      <circle className="mask" cx="82" cy="34" r="3" />
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */
interface Service {
  index: string;
  title: string;
  copy: string;
  enquiryService: string;
  icon: ReactNode;
}

const services: Service[] = [
  {
    index: "01",
    title: "Web development",
    copy: "Fast, accessible websites and web apps built in Next.js and React, with clean architecture, typed code and pages that stay quick as they grow.",
    enquiryService: "Custom web app",
    icon: <WebIcon />,
  },
  {
    index: "02",
    title: "Mobile apps",
    copy: "Cross-platform apps for iOS and Android with React Native, sharing one codebase and API so releases stay quick and the experience feels native.",
    enquiryService: "Mobile app",
    icon: <MobileIcon />,
  },
  {
    index: "03",
    title: "AI",
    copy: "Practical AI features woven into real workflows: assistants, search, content and document tools, built on solid APIs with guardrails and sensible costs.",
    enquiryService: "SaaS product",
    icon: <AiIcon />,
  },
  {
    index: "04",
    title: "Shopify & e-commerce",
    copy: "Shopify themes, headless storefronts and custom stores designed around conversion, with clear catalogue structure, speed and clean migrations from older platforms.",
    enquiryService: "Shopify or e-commerce store",
    icon: <CommerceIcon />,
  },
  {
    index: "05",
    title: "Web operations",
    copy: "Hosting, deployments, monitoring and backups handled for you, so the site stays fast, secure and online without anyone needing to think about it.",
    enquiryService: "SEO & performance",
    icon: <OpsIcon />,
  },
  {
    index: "06",
    title: "Payments",
    copy: "Stripe and Razorpay checkout, subscriptions, refunds and webhooks wired in carefully, so every payment is reconciled and nothing gets lost between systems.",
    enquiryService: "Shopify or e-commerce store",
    icon: <PaymentsIcon />,
  },
  {
    index: "07",
    title: "Logistics",
    copy: "Shipping rates, courier integrations, order tracking and inventory sync connected to the storefront, so fulfilment runs without manual copy and paste.",
    enquiryService: "Custom web app",
    icon: <LogisticsIcon />,
  },
  {
    index: "08",
    title: "Automation",
    copy: "Queues, webhooks and scheduled jobs that replace repetitive manual work: order syncing, notifications, reports and data cleanup running in the background.",
    enquiryService: "Custom web app",
    icon: <AutomationIcon />,
  },
];

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */
export default function ServicesSection() {
  return (
    <section
      id="services"
      className="section services"
      aria-labelledby="services-title"
    >
      <div className="shell">
        <SectionHead number="03" title="Services" meta="08 DISCIPLINES" />

        <header className="services__head">
          <h2 id="services-title" className="services__title">
            One pair of hands, eight disciplines.
          </h2>
          <p className="services__lede">
            From the first screen to the last shipment, the whole product
            runs through one person, with no handoff gaps.
          </p>
        </header>

        <ol className="services__grid">
          {services.map((s) => (
            <li key={s.index} className="services__item">
              <div className="services__icon">{s.icon}</div>
              <div className="services__body">
                <h3 className="services__name">{s.title}</h3>
                <p className="services__copy">{s.copy}</p>
                <ServiceBriefLink service={s.enquiryService}>
                  Discuss this <span aria-hidden="true">→</span>
                </ServiceBriefLink>
              </div>
            </li>
          ))}
        </ol>

        <div className="services__foot">
          <p className="mono mono--sm muted">
            Need a storefront, web platform, or mobile build scoped cleanly?
          </p>
          <a className="btn btn--solid" href="#contact">
            Start a project <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
