"use client";

import { useEffect, useRef, useState } from "react";
import "./SystemDiagram.css";

export default function SystemDiagram() {
  const figureRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = figureRef.current;
    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <figure
      ref={figureRef}
      className={`system-figure ${visible ? "is-visible" : ""}`}
    >
      <div className="system-scroll">
        <svg
          className="system-diagram"
          viewBox="0 0 1200 510"
          width="100%"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="System architecture diagram: client, frontend, API, data and queues, and commerce, with edge delivery, webhooks and SEO."
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g aria-hidden="true">
            {/* Drafting grid */}
            <g className="diagram-grid">
              {Array.from({ length: 25 }, (_, i) => (
                <path key={`grid-${i}`} d={`M${24 + i * 48} 24V486`} />
              ))}
            </g>

            {/* Header */}
            <g className="diagram-meta">
              <text x="24" y="43">
                SYS. DIAGRAM — COMMERCE BUILD
              </text>
              <text x="24" y="61">
                SHEET 06 / 06
              </text>
              <text x="1176" y="43" textAnchor="end">
                REV. 2026
              </text>
            </g>

            {/* Main flow connectors */}
            <g className="diagram-connectors">
              <path className="draw-line" pathLength={1} d="M216 252H264" />
              <path className="draw-line" pathLength={1} d="M456 252H504" />
              <path className="draw-line" pathLength={1} d="M696 252H744" />
              <path className="draw-line" pathLength={1} d="M936 252H984" />

              {/* Frontend → CDN / Edge */}
              <path
                className="draw-line secondary-connector"
                pathLength={1}
                d="M360 288V336H216V360"
              />

              {/* API → Webhooks → Commerce */}
              <path
                className="draw-line secondary-connector"
                pathLength={1}
                d="M600 288V360"
              />
              <path
                className="draw-line secondary-connector"
                pathLength={1}
                d="M696 384H816V336H1080V288"
              />

              {/* Data → SEO */}
              <path
                className="draw-line secondary-connector"
                pathLength={1}
                d="M840 216V168H936V144"
              />
            </g>

            {/* Connector junctions */}
            <g className="diagram-junctions">
              {[
                [216, 252],
                [264, 252],
                [456, 252],
                [504, 252],
                [696, 252],
                [744, 252],
                [936, 252],
                [984, 252],
                [360, 288],
                [360, 336],
                [216, 336],
                [216, 360],
                [600, 288],
                [600, 360],
                [696, 384],
                [816, 336],
                [1080, 336],
                [840, 216],
                [840, 168],
                [936, 168],
                [936, 144],
              ].map(([x, y], i) => (
                <circle
                  key={`junction-${i}`}
                  cx={x}
                  cy={y}
                  r="3"
                  className="junction"
                />
              ))}
            </g>

            {/* Primary node badges */}
            <g className="diagram-badges">
              <text x="24" y="202">
                01
              </text>

              <g className="active-badge">
                <rect x="264" y="184" width="27" height="24" />
                <text x="277.5" y="200" textAnchor="middle">
                  02
                </text>
              </g>

              <text x="504" y="202">
                03
              </text>
              <text x="744" y="202">
                04
              </text>
              <text x="984" y="202">
                05
              </text>
            </g>

            {/* Primary architecture nodes */}
            <g className="primary-nodes">
              <Node x={24} title="CLIENT" lines={["BROWSER / MOBILE"]} />

              <Node x={264} title="FRONTEND" lines={["NEXT.JS · REACT · TS"]} />

              <Node
                x={504}
                title="API"
                lines={["NODE · LARAVEL ·", "REST / GRAPHQL"]}
              />

              <Node
                x={744}
                title="DATA + QUEUES"
                lines={["POSTGRES · MYSQL", "JOBS"]}
              />

              <Node
                x={984}
                title="COMMERCE"
                lines={["SHOPIFY · STRIPE ·", "RAZORPAY"]}
              />
            </g>

            {/* Secondary architecture nodes */}
            <g className="secondary-nodes">
              {/* CDN / Edge */}
              <rect x="120" y="360" width="192" height="48" />
              <text x="132" y="379" className="node-title">
                CDN / EDGE
              </text>
              <path d="M120 384H312" className="node-divider" />
              <text x="132" y="399" className="node-stack">
                VERCEL · CLOUDFLARE
              </text>

              {/* Webhooks */}
              <rect x="504" y="360" width="192" height="48" />
              <text x="516" y="379" className="node-title">
                WEBHOOKS
              </text>
              <path d="M504 384H696" className="node-divider" />
              <text x="516" y="399" className="node-stack">
                EVENTS · SYNC
              </text>

              {/* SEO */}
              <rect x="840" y="96" width="192" height="48" />
              <text x="852" y="115" className="node-title">
                SEO / DELIVERY
              </text>
              <path d="M840 120H1032" className="node-divider" />
              <text x="852" y="135" className="node-stack">
                CWV · SITEMAPS
              </text>
            </g>

            {/* Timeline baseline */}
            <g className="timeline">
              <path d="M24 470H1176" className="timeline-base" />

              {Array.from({ length: 25 }, (_, i) => {
                const x = 24 + i * 48;
                const major = i % 4 === 0;

                return (
                  <path
                    key={`tick-${i}`}
                    d={`M${x} 470V${major ? 459 : 465}`}
                    className={major ? "major-tick" : "minor-tick"}
                  />
                );
              })}

              <text x="24" y="493">
                T+0 MS
              </text>
              <text x="1176" y="493" textAnchor="end">
                T+LAUNCH
              </text>

              {/* Performance curve */}
              <path
                className="draw-line timing-curve"
                pathLength={1}
                d="M168 454 C340 454 400 427 540 435 S810 458 1014 440"
              />

              {/* Square anchors */}
              <rect x="165.5" y="451.5" width="5" height="5" />
              <rect x="537.5" y="432.5" width="5" height="5" />
              <rect x="1011.5" y="437.5" width="5" height="5" />

              {/* Dashed tangent handles */}
              <g className="tangent-handles">
                <path d="M144 454H190" />
                <path d="M516 435H562" />
                <path d="M990 440H1038" />

                <circle cx="144" cy="454" r="2.5" />
                <circle cx="190" cy="454" r="2.5" />
                <circle cx="516" cy="435" r="2.5" />
                <circle cx="562" cy="435" r="2.5" />
                <circle cx="990" cy="440" r="2.5" />
                <circle cx="1038" cy="440" r="2.5" />
              </g>
            </g>
          </g>
        </svg>
      </div>

      <figcaption>FIG. 06 — SYSTEM DIAGRAM, COMMERCE BUILD</figcaption>
    </figure>
  );
}

interface NodeProps {
  x: number;
  title: string;
  lines: string[];
}

function Node({ x, title, lines }: NodeProps) {
  return (
    <g className="architecture-node">
      <rect x={x} y="216" width="192" height="72" />

      <text x={x + 12} y="235" className="node-title">
        {title}
      </text>

      <path d={`M${x} 240H${x + 192}`} className="node-divider" />

      {lines.map((line, i) => (
        <text
          key={`${title}-${i}`}
          x={x + 12}
          y={i === 0 ? 260 : 276}
          className="node-stack"
        >
          {line}
        </text>
      ))}
    </g>
  );
}
