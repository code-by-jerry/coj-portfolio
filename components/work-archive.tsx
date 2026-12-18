"use client";

import Image from "next/image";
import { useState } from "react";
import {
  type SimpleIcon,
  siLaravel,
  siNextdotjs,
  siReact,
  siShopify,
  siWordpress,
} from "simple-icons";
import type { ArchiveWork, StackKey } from "@/content/site";

type ArchiveProps = {
  title: string;
  meta: string;
  note: string;
  items: ArchiveWork[];
};

const STACK_ORDER: StackKey[] = [
  "shopify",
  "nextjs",
  "react",
  "laravel",
  "wordpress",
];

const STACK_META: Record<StackKey, { label: string; icon: SimpleIcon }> = {
  shopify: { label: "Shopify", icon: siShopify },
  nextjs: { label: "Next.js", icon: siNextdotjs },
  react: { label: "React", icon: siReact },
  laravel: { label: "Laravel", icon: siLaravel },
  wordpress: { label: "WordPress", icon: siWordpress },
};

function StackIconSvg({
  stack,
  className,
}: {
  stack: StackKey;
  className?: string;
}) {
  const { label, icon } = STACK_META[stack];
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      role="img"
      aria-label={label}
      focusable="false"
    >
      <title>{label}</title>
      <path d={icon.path} />
    </svg>
  );
}

export function WorkArchive({
  archive,
  showHead = true,
  enableFilter = false,
}: {
  archive: ArchiveProps;
  showHead?: boolean;
  enableFilter?: boolean;
}) {
  const [activeStack, setActiveStack] = useState<StackKey | null>(null);

  const availableStacks = STACK_ORDER.filter((key) =>
    archive.items.some((item) => item.stack.includes(key)),
  );

  const visibleItems =
    enableFilter && activeStack
      ? archive.items.filter((item) => item.stack.includes(activeStack))
      : archive.items;

  return (
    <div className="shell">
      <div className="work-archive">
        {showHead ? (
          <div className="work-archive__head">
            <div>
              <h3 className="work-archive__title">{archive.title}</h3>
              <p className="work-archive__note">{archive.note}</p>
            </div>
            <span className="mono mono--sm work-archive__count">{archive.meta}</span>
          </div>
        ) : null}

        {enableFilter && availableStacks.length > 0 ? (
          <div
            className="work-filter-bar"
            role="toolbar"
            aria-label="Filter projects by technology stack"
          >
            <button
              type="button"
              className={`work-filter-btn work-filter-btn--all mono mono--sm${
                activeStack === null ? " is-active" : ""
              }`}
              aria-pressed={activeStack === null}
              onClick={() => setActiveStack(null)}
            >
              All ({archive.items.length})
            </button>

            <div className="work-filter-icons">
              {availableStacks.map((key) => {
                const isActive = activeStack === key;
                const { label } = STACK_META[key];
                return (
                  <button
                    key={key}
                    type="button"
                    className={`work-filter-btn work-filter-btn--icon${
                      isActive ? " is-active" : ""
                    }`}
                    aria-label={`Filter by ${label}`}
                    aria-pressed={isActive}
                    title={label}
                    onClick={() =>
                      setActiveStack((prev) => (prev === key ? null : key))
                    }
                  >
                    <StackIconSvg stack={key} className="work-filter-icon" />
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        <ul className="work-archive__grid">
          {visibleItems.map((item) => {
            const body = (
              <>
                <div
                  className={`plate work-archive__plate${
                    item.image.fit === "contain" ? " work-archive__plate--contain" : ""
                  }${
                    item.image.plateTheme === "dark" ? " work-archive__plate--dark" : ""
                  }${!item.image.src ? " work-archive__plate--text" : ""}`}
                >
                  {item.image.src ? (
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(max-width: 560px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="work-archive__plate-label">
                      <span className="mono mono--sm muted">
                        {item.image.badge || item.category}
                      </span>
                      <span className="work-archive__plate-title">
                        {item.title}
                      </span>
                    </div>
                  )}
                </div>

                <div className="work-archive__top">
                  <span className="mono mono--sm muted">{item.number}</span>
                  <span className="mono mono--sm muted work-archive__action">
                    {item.href ? "Visit ↗" : "Internal"}
                  </span>
                </div>

                <h4 className="work-archive__name">{item.title}</h4>
                <div className="work-archive__foot">
                  <p className="mono mono--sm work-archive__meta">
                    {item.category} · {item.year}
                  </p>

                  {item.stack.length > 0 ? (
                    <span
                      className="work-archive__stacks"
                      aria-label={`Built with ${item.stack
                        .map((k) => STACK_META[k].label)
                        .join(", ")}`}
                    >
                      {item.stack.map((key) => (
                        <span
                          key={key}
                          className="work-archive__stack-badge"
                          title={STACK_META[key].label}
                        >
                          <StackIconSvg
                            stack={key}
                            className="work-archive__stack-icon"
                          />
                        </span>
                      ))}
                    </span>
                  ) : null}
                </div>
              </>
            );

            return (
              <li key={item.number}>
                {item.href ? (
                  <a
                    className="work-archive__card"
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {body}
                  </a>
                ) : (
                  <div className="work-archive__card">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
