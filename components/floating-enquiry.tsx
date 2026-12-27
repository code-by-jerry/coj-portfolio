"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ENQUIRY_SERVICE_EVENT, EnquiryForm } from "@/components/enquiry-form";
import { site } from "@/content/site";

export function FloatingEnquiry() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const closeModal = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("modal-open", open);
    if (!open) return;

    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([tabindex="-1"]), select, textarea, [tabindex]:not([tabindex="-1"])',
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
      document.documentElement.classList.remove("modal-open");
    };
  }, [open, closeModal]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="floating-enquiry mono"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="enquiry-modal"
        onClick={() => {
          setOpen(true);
          requestAnimationFrame(() => {
            window.dispatchEvent(
              new CustomEvent(ENQUIRY_SERVICE_EVENT, { detail: "Hire me" }),
            );
          });
        }}
      >
        Hire me
      </button>

      <a
        href={site.whatsapp}
        target="_blank"
        rel="noreferrer"
        className="floating-whatsapp"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
          className="floating-whatsapp__icon"
        >
          <path d="M3 21l1.65-3.8A9 9 0 1 1 7.2 19.65L3 21z" />
          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
        </svg>
      </a>

      {open ? (
        <div
          className="enquiry-modal__backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div
            ref={dialogRef}
            id="enquiry-modal"
            className="enquiry-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-modal-title"
          >
            <div className="enquiry-modal__bar">
              <div>
                <p className="mono mono--sm muted">Quick brief</p>
                <h2 id="enquiry-modal-title" className="enquiry-modal__title">
                  Hire me / Start a project
                </h2>
              </div>

              <button
                ref={closeRef}
                type="button"
                className="mono enquiry-modal__close"
                onClick={closeModal}
              >
                Close ✕
              </button>
            </div>

            <EnquiryForm />
          </div>
        </div>
      ) : null}
    </>
  );
}
