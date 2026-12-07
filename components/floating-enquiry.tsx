"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { EnquiryForm } from "@/components/enquiry-form";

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
        onClick={() => setOpen(true)}
      >
        Enquire
      </button>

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
                  Start a project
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
