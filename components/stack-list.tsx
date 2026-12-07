import type { SimpleIcon } from "simple-icons";
import {
  siReact,
  siNextdotjs,
  siTypescript,
  siTailwindcss,
  siNodedotjs,
  siLaravel,
  siGraphql,
  siPostgresql,
  siMysql,
  siShopify,
  siWordpress,
  siStripe,
  siRazorpay,
  siVercel,
  siCloudflare,
} from "simple-icons";
import "./stack-list.css";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/*  `icon` is optional. Tools without a brand logo (concepts such as   */
/*  Core Web Vitals) render a small hollow square marker instead.      */
/* ------------------------------------------------------------------ */
interface Tool {
  name: string;
  icon?: SimpleIcon;
}

interface StackRow {
  index: string;
  title: string;
  copy: string;
  tools: Tool[];
}

const rows: StackRow[] = [
  {
    index: "01",
    title: "Frontend",
    copy: "Server components and routing that stay fast as the catalogue grows.",
    tools: [
      { name: "React", icon: siReact },
      { name: "Next.js", icon: siNextdotjs },
      { name: "TypeScript", icon: siTypescript },
      { name: "Tailwind CSS", icon: siTailwindcss },
    ],
  },
  {
    index: "02",
    title: "Backend",
    copy: "Queues, webhooks and background jobs for the slow parts.",
    tools: [
      { name: "Node.js", icon: siNodedotjs },
      { name: "Laravel", icon: siLaravel },
      { name: "REST" },
      { name: "GraphQL", icon: siGraphql },
      { name: "PostgreSQL", icon: siPostgresql },
      { name: "MySQL", icon: siMysql },
    ],
  },
  {
    index: "03",
    title: "Commerce",
    copy: "Themes, headless storefronts, checkout, subscriptions and migrations.",
    tools: [
      { name: "Shopify", icon: siShopify },
      { name: "WordPress", icon: siWordpress },
      { name: "Stripe", icon: siStripe },
      { name: "Razorpay", icon: siRazorpay },
    ],
  },
  {
    index: "04",
    title: "SEO & Delivery",
    copy: "Wired in from the start, not bolted on after launch.",
    tools: [
      { name: "Core Web Vitals" },
      { name: "Structured data" },
      { name: "Sitemaps" },
      { name: "Analytics" },
      { name: "Vercel", icon: siVercel },
      { name: "Cloudflare", icon: siCloudflare },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Pieces                                                             */
/* ------------------------------------------------------------------ */
function ToolMark({ icon }: { icon?: SimpleIcon }) {
  if (!icon) {
    return (
      <svg
        className="stack-tool__mark stack-tool__mark--plain"
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        <rect x="8.5" y="8.5" width="7" height="7" />
      </svg>
    );
  }

  return (
    <svg
      className="stack-tool__mark"
      viewBox="0 0 24 24"
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      <path d={icon.path} />
    </svg>
  );
}

export default function StackList() {
  return (
    <ol className="stack-list">
      {rows.map((row) => (
        <li key={row.index} className="stack-row">
          <div className="stack-row__head">
            <span className="stack-row__index">{row.index}</span>
            <h3 className="stack-row__title">{row.title}</h3>
          </div>

          <div className="stack-row__body">
            <p className="stack-row__copy">{row.copy}</p>

            <ul className="stack-row__tools" aria-label={`${row.title} tools`}>
              {row.tools.map((tool) => (
                <li key={tool.name} className="stack-tool">
                  <ToolMark icon={tool.icon} />
                  <span className="stack-tool__name">{tool.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
