"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { nav, site } from "@/content/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname]);

  const closeMenu = useCallback((restoreFocus: boolean) => {
    setOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => {
        menuButtonRef.current?.focus();
      });
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;

    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key === "Tab" && menuRef.current) {
        const focusables = Array.from(
          menuRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.classList.remove("menu-open");
    };
  }, [open, closeMenu]);

  return (
    <>
      <header className="site-header">
        <div className="shell site-header__inner">
          <Link className="brand" href="/" aria-label={`${site.name} — home`}>
            {site.name}
          </Link>
          <span className="mono header-role">{site.role}</span>

          <div className="header-tools">
            <nav className="header-nav mono" aria-label="Primary">
              {nav.map((item) => (
                <Link key={item.href} className="nav-link" href={item.href}>
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>

            <ThemeToggle />

            <button
              ref={menuButtonRef}
              type="button"
              className="menu-toggle mono"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen(true)}
            >
              Menu
              <span aria-hidden="true">≡</span>
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          ref={menuRef}
          className="menu"
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="menu__bar">
            <span className="brand menu__brand">{site.name}</span>
            <button
              ref={closeButtonRef}
              type="button"
              className="mono"
              onClick={() => closeMenu(true)}
            >
              Close ✕
            </button>
          </div>

          <nav className="menu__links" aria-label="Menu">
            {nav.map((item) => (
              <Link
                key={item.href}
                className="menu__link"
                href={item.href}
                onClick={() => closeMenu(false)}
              >
                <span className="menu__label">{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="menu__foot mono mono--sm">
            <span>{site.email}</span>
            <a href={site.whatsapp} target="_blank" rel="noreferrer">
              {site.phone}
            </a>
            <span>{site.location}</span>
          </div>
        </div>
      ) : null}
    </>
  );
}
