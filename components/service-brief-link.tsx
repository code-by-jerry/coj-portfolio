"use client";

import type { ReactNode } from "react";
import { ENQUIRY_SERVICE_EVENT } from "@/components/enquiry-form";

type ServiceBriefLinkProps = {
  service: string;
  className?: string;
  children: ReactNode;
};

export function ServiceBriefLink({
  service,
  className = "services__cta text-link",
  children,
}: ServiceBriefLinkProps) {
  return (
    <a
      className={className}
      href={`/#contact?service=${encodeURIComponent(service)}`}
      onClick={(event) => {
        window.dispatchEvent(
          new CustomEvent(ENQUIRY_SERVICE_EVENT, { detail: service }),
        );
        const contactEl = document.getElementById("contact");
        if (contactEl) {
          event.preventDefault();
          contactEl.scrollIntoView({ behavior: "smooth" });
        }
      }}
    >
      {children}
    </a>
  );
}
