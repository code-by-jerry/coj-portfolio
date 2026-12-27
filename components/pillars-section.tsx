import type { ComponentType } from "react";

type IconProps = {
  className?: string;
};

export function StructureIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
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
      <line x1="4" y1="68" x2="104" y2="68" opacity="0.35" vectorEffect="non-scaling-stroke" />
      <polyline points="34,20 45,20 45,44 56,44" vectorEffect="non-scaling-stroke" />
      <polyline points="90,44 99,44 99,18 108,18" vectorEffect="non-scaling-stroke" />
      <rect x="4" y="8" width="30" height="24" vectorEffect="non-scaling-stroke" />
      <line x1="4" y1="15" x2="34" y2="15" opacity="0.35" vectorEffect="non-scaling-stroke" />
      <rect x="56" y="30" width="34" height="28" vectorEffect="non-scaling-stroke" />
      <line x1="56" y1="38" x2="90" y2="38" opacity="0.35" vectorEffect="non-scaling-stroke" />
      <line x1="61" y1="45" x2="80" y2="45" opacity="0.35" vectorEffect="non-scaling-stroke" />
      <line x1="61" y1="51" x2="74" y2="51" opacity="0.35" vectorEffect="non-scaling-stroke" />
      <rect x="108" y="8" width="28" height="20" vectorEffect="non-scaling-stroke" />
      <line x1="108" y1="15" x2="136" y2="15" opacity="0.35" vectorEffect="non-scaling-stroke" />
      <circle cx="34" cy="20" r="3" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
      <circle cx="56" cy="44" r="3" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
      <circle cx="90" cy="44" r="3" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
      <circle cx="108" cy="18" r="3" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function FunctionalUiIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 140 72"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
    >
      <g opacity="0.35">
        <line x1="29" y1="2" x2="29" y2="68" vectorEffect="non-scaling-stroke" />
        <line x1="54" y1="2" x2="54" y2="68" vectorEffect="non-scaling-stroke" />
        <line x1="79" y1="2" x2="79" y2="68" vectorEffect="non-scaling-stroke" />
        <line x1="1" y1="21" x2="108" y2="21" vectorEffect="non-scaling-stroke" />
        <line x1="1" y1="41" x2="108" y2="41" vectorEffect="non-scaling-stroke" />
        <line x1="1" y1="54" x2="108" y2="54" vectorEffect="non-scaling-stroke" />
      </g>
      <rect x="4" y="6" width="100" height="58" rx="2" vectorEffect="non-scaling-stroke" />
      <line x1="4" y1="13" x2="104" y2="13" vectorEffect="non-scaling-stroke" />
      <rect x="9" y="18" width="42" height="28" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
      <line x1="58" y1="27" x2="98" y2="27" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      <line x1="58" y1="32" x2="88" y2="32" opacity="0.6" vectorEffect="non-scaling-stroke" />
      <line x1="58" y1="37" x2="78" y2="37" opacity="0.6" vectorEffect="non-scaling-stroke" />
      <rect x="9" y="50" width="28" height="10" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
      <rect x="40" y="50" width="28" height="10" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
      <rect x="71" y="50" width="28" height="10" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function FullStackIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 140 72"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="butt"
      aria-hidden="true"
      focusable="false"
    >
      <line x1="4" y1="66" x2="100" y2="66" opacity="0.35" vectorEffect="non-scaling-stroke" />
      <g opacity="0.35">
        <path d="M30 56 A10 10 0 0 1 40 66" vectorEffect="non-scaling-stroke" />
        <path d="M30 46 A20 20 0 0 1 50 66" vectorEffect="non-scaling-stroke" />
        <path d="M30 36 A30 30 0 0 1 60 66" vectorEffect="non-scaling-stroke" />
        <path d="M30 26 A40 40 0 0 1 70 66" vectorEffect="non-scaling-stroke" />
      </g>
      <path d="M30 16 A50 50 0 0 1 80 66" vectorEffect="non-scaling-stroke" />
      <line x1="30" y1="19" x2="30" y2="66" vectorEffect="non-scaling-stroke" />
      <circle cx="30" cy="16" r="3" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function PerformanceIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 140 72"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <g opacity="0.35">
        <line x1="4" y1="68" x2="130" y2="68" vectorEffect="non-scaling-stroke" />
        <line x1="8" y1="65" x2="8" y2="68" vectorEffect="non-scaling-stroke" />
        <line x1="36" y1="65" x2="36" y2="68" vectorEffect="non-scaling-stroke" />
        <line x1="64" y1="65" x2="64" y2="68" vectorEffect="non-scaling-stroke" />
        <line x1="92" y1="65" x2="92" y2="68" vectorEffect="non-scaling-stroke" />
        <line x1="120" y1="65" x2="120" y2="68" vectorEffect="non-scaling-stroke" />
      </g>
      <g opacity="0.35">
        <line x1="8" y1="58" x2="26" y2="58" vectorEffect="non-scaling-stroke" />
        <line x1="42" y1="16" x2="80" y2="16" vectorEffect="non-scaling-stroke" />
        <line x1="116" y1="36" x2="124" y2="26" vectorEffect="non-scaling-stroke" />
      </g>
      <path
        d="M8 58 C26 58 42 16 62 16 C80 16 88 40 100 40 C110 40 116 36 124 26"
        vectorEffect="non-scaling-stroke"
      />
      <circle cx="26" cy="58" r="2.5" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
      <circle cx="42" cy="16" r="2.5" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
      <circle cx="80" cy="16" r="2.5" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
      <circle cx="116" cy="36" r="2.5" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
      <rect x="5.5" y="55.5" width="5" height="5" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
      <rect x="59.5" y="13.5" width="5" height="5" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
      <rect x="121.5" y="23.5" width="5" height="5" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function SellOnlineIcon({ className }: IconProps) {
  return (
    <svg
      className={className ? `${className} svg-loop svg-loop--sell` : "svg-loop svg-loop--sell"}
      viewBox="0 0 156 76"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="butt"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
    >
      <line x1="4" y1="68" x2="152" y2="68" opacity="0.25" vectorEffect="non-scaling-stroke" />
      {/* Clean storefront window */}
      <rect x="8" y="14" width="50" height="44" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
      <line x1="8" y1="23" x2="58" y2="23" opacity="0.45" vectorEffect="non-scaling-stroke" />
      <rect x="14" y="29" width="17" height="22" opacity="0.45" vectorEffect="non-scaling-stroke" />
      <rect x="35" y="29" width="17" height="14" opacity="0.45" vectorEffect="non-scaling-stroke" />
      <line x1="35" y1="49" x2="52" y2="49" vectorEffect="non-scaling-stroke" />

      {/* Checkout flow */}
      <line x1="58" y1="38" x2="94" y2="38" opacity="0.25" vectorEffect="non-scaling-stroke" />
      <line
        className="svg-loop__flow"
        x1="58"
        y1="38"
        x2="94"
        y2="38"
        strokeDasharray="6 6"
        vectorEffect="non-scaling-stroke"
      />

      {/* Payment card + verified order */}
      <rect x="94" y="20" width="52" height="36" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
      <line x1="94" y1="30" x2="146" y2="30" opacity="0.45" vectorEffect="non-scaling-stroke" />
      <rect x="102" y="38" width="14" height="10" opacity="0.45" vectorEffect="non-scaling-stroke" />
      <circle className="svg-loop__pulse" cx="132" cy="43" r="8" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
      <polyline className="svg-loop__pulse" points="128,43 131,46 136,40" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function GetEnquiriesIcon({ className }: IconProps) {
  return (
    <svg
      className={className ? `${className} svg-loop svg-loop--enquiries` : "svg-loop svg-loop--enquiries"}
      viewBox="0 0 156 76"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="butt"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
    >
      <line x1="4" y1="68" x2="152" y2="68" opacity="0.25" vectorEffect="non-scaling-stroke" />
      {/* Mobile catalogue screen */}
      <rect x="10" y="10" width="34" height="52" rx="3" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
      <line x1="21" y1="15" x2="33" y2="15" opacity="0.4" vectorEffect="non-scaling-stroke" />
      <rect x="15" y="22" width="24" height="16" opacity="0.4" vectorEffect="non-scaling-stroke" />
      <line x1="15" y1="44" x2="34" y2="44" opacity="0.55" vectorEffect="non-scaling-stroke" />
      <rect className="svg-loop__pulse" x="15" y="49" width="24" height="7" vectorEffect="non-scaling-stroke" />

      {/* Clean 2-arc signal wave */}
      <path className="svg-loop__wave-1" d="M56 26 A16 16 0 0 1 56 50" vectorEffect="non-scaling-stroke" />
      <path className="svg-loop__wave-2" d="M66 20 A24 24 0 0 1 66 56" vectorEffect="non-scaling-stroke" />

      {/* Incoming enquiry card */}
      <rect x="86" y="18" width="58" height="38" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
      <polyline points="86,18 115,39 144,18" vectorEffect="non-scaling-stroke" />
      <line x1="86" y1="56" x2="104" y2="42" opacity="0.3" vectorEffect="non-scaling-stroke" />
      <line x1="144" y1="56" x2="126" y2="42" opacity="0.3" vectorEffect="non-scaling-stroke" />
      <circle className="svg-loop__beacon" cx="144" cy="18" r="3.5" fill="var(--ink)" stroke="none" style={{ transformOrigin: "144px 18px" }} />
    </svg>
  );
}

export function SaveTimeIcon({ className }: IconProps) {
  return (
    <svg
      className={className ? `${className} svg-loop svg-loop--time` : "svg-loop svg-loop--time"}
      viewBox="0 0 156 76"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="butt"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
    >
      <line x1="4" y1="68" x2="152" y2="68" opacity="0.25" vectorEffect="non-scaling-stroke" />
      {/* Precision orbital clock */}
      <g className="svg-loop__spin-reverse" style={{ transformOrigin: "26px 38px" }}>
        <circle cx="26" cy="38" r="19" strokeDasharray="4 6" opacity="0.5" vectorEffect="non-scaling-stroke" />
      </g>
      <circle cx="26" cy="38" r="13" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
      <g className="svg-loop__spin" style={{ transformOrigin: "26px 38px" }}>
        <line x1="26" y1="38" x2="26" y2="28" vectorEffect="non-scaling-stroke" />
      </g>
      <line x1="26" y1="38" x2="33" y2="38" opacity="0.6" vectorEffect="non-scaling-stroke" />

      {/* Automated pipeline through sync node */}
      <line x1="45" y1="38" x2="104" y2="38" opacity="0.25" vectorEffect="non-scaling-stroke" />
      <line
        className="svg-loop__flow"
        x1="45"
        y1="38"
        x2="104"
        y2="38"
        strokeDasharray="6 6"
        vectorEffect="non-scaling-stroke"
      />
      <rect x="66" y="30" width="16" height="16" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
      <circle className="svg-loop__pulse" cx="74" cy="38" r="2.5" fill="var(--ink)" stroke="none" />

      {/* Automated task checklist */}
      <rect x="104" y="16" width="42" height="44" fill="var(--surface)" vectorEffect="non-scaling-stroke" />
      <line x1="112" y1="27" x2="138" y2="27" opacity="0.45" vectorEffect="non-scaling-stroke" />
      <line x1="112" y1="35" x2="132" y2="35" opacity="0.35" vectorEffect="non-scaling-stroke" />
      <polyline className="svg-loop__pulse" points="114,48 118,52 126,44" vectorEffect="non-scaling-stroke" />
      <line x1="130" y1="48" x2="138" y2="48" opacity="0.45" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export type Pillar = {
  index: string;
  title: string;
  copy: string;
  Icon: ComponentType<IconProps>;
};

export const pillars: Pillar[] = [
  {
    index: "01",
    title: "Structure first",
    copy: "Data models, routes, and states defined before screens, so feature two fits as cleanly as feature one.",
    Icon: StructureIcon,
  },
  {
    index: "02",
    title: "Functional UI",
    copy: "Interfaces designed directly in the browser for clarity, speed, and comfortable one-handed use on mobile.",
    Icon: FunctionalUiIcon,
  },
  {
    index: "03",
    title: "Full-stack ownership",
    copy: "Frontend, backend, commerce, and migrations handled end to end, with no handoff gaps between design and production.",
    Icon: FullStackIcon,
  },
  {
    index: "04",
    title: "Built to perform",
    copy: "Technical SEO, clean Core Web Vitals, and zero bloat, shipped fast on modern infrastructure.",
    Icon: PerformanceIcon,
  },
];

type PillarsSectionProps = {
  labelledBy?: string;
  items?: Pillar[];
};

export function PillarsSection({ labelledBy, items = pillars }: PillarsSectionProps) {
  return (
    <section
      className="pillars"
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : "Engineering pillars"}
    >
      <ol className="pillars__grid">
        {items.map(({ index, title, copy, Icon }) => (
          <li className="pillars__item" key={index} tabIndex={0}>
            <div className="pillars__icon">
              <Icon />
            </div>
            <span className="pillars__index">{index}</span>
            <h3 className="pillars__title">{title}</h3>
            <p className="pillars__copy">{copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
