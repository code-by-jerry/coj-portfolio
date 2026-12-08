"use client";

import { useEffect, useState } from "react";
import { enquiry, site } from "@/content/site";

type Status = "idle" | "sending" | "success" | "error";

export const ENQUIRY_SERVICE_EVENT = "coj:select-service";

export function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [selectedService, setSelectedService] = useState<string>(
    enquiry.services[0],
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramService = params.get("service");
    if (
      paramService &&
      (enquiry.services as readonly string[]).includes(paramService)
    ) {
      setSelectedService(paramService);
    }

    const onSelectService = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (
        typeof detail === "string" &&
        (enquiry.services as readonly string[]).includes(detail)
      ) {
        setStatus("idle");
        setSelectedService(detail);
      }
    };

    window.addEventListener(ENQUIRY_SERVICE_EVENT, onSelectService);
    return () => {
      window.removeEventListener(ENQUIRY_SERVICE_EVENT, onSelectService);
    };
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    setStatus("sending");
    setMessage("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !result.ok) {
        setStatus("error");
        setMessage(result.error || enquiry.error);
        return;
      }

      form.reset();
      setSelectedService(enquiry.services[0]);
      setStatus("success");
    } catch {
      setStatus("error");
      setMessage(enquiry.error);
    }
  }

  if (status === "success") {
    return (
      <div className="enquiry enquiry--done" role="status">
        <p className="mono mono--sm muted">{enquiry.successLabel}</p>
        <h3 className="enquiry__done-title">{enquiry.successTitle}</h3>
        <p className="enquiry__done-copy">{enquiry.successCopy}</p>
        <button
          type="button"
          className="text-link enquiry__reset"
          onClick={() => setStatus("idle")}
        >
          {enquiry.again} <span aria-hidden="true">→</span>
        </button>
      </div>
    );
  }

  return (
    <form
      className="enquiry"
      onSubmit={handleSubmit}
      method="post"
      action="/api/enquiry"
      aria-busy={status === "sending"}
    >
      <div className="enquiry__head mono mono--sm">
        <span className="muted">{enquiry.meta}</span>
        <span>{enquiry.title}</span>
      </div>

      <div className="enquiry__grid">
        <label className="field">
          <span className="mono mono--sm field__label">{enquiry.fields.name}</span>
          <input name="name" type="text" autoComplete="name" required minLength={2} maxLength={120} />
        </label>

        <label className="field">
          <span className="mono mono--sm field__label">{enquiry.fields.email}</span>
          <input name="email" type="email" autoComplete="email" required maxLength={200} />
        </label>

        <label className="field">
          <span className="mono mono--sm field__label">{enquiry.fields.business}</span>
          <input name="business" type="text" autoComplete="organization" maxLength={160} />
        </label>

        <label className="field">
          <span className="mono mono--sm field__label">{enquiry.fields.service}</span>
          <select
            name="service"
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            required
          >
            {enquiry.services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </label>

        <label className="field field--full">
          <span className="mono mono--sm field__label">{enquiry.fields.brief}</span>
          <textarea
            name="brief"
            rows={4}
            required
            minLength={20}
            maxLength={4000}
            placeholder={enquiry.briefPlaceholder}
          />
        </label>
      </div>

      <div className="field--trap" aria-hidden="true">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="enquiry__foot">
        <button className="btn btn--solid" type="submit" disabled={status === "sending"}>
          {status === "sending" ? enquiry.sending : enquiry.submit}{" "}
          <span aria-hidden="true">→</span>
        </button>

        <p className="mono mono--sm muted enquiry__note">
          {enquiry.note}{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>

      {status === "error" ? (
        <p className="enquiry__status mono mono--sm" role="alert">
          {message}
        </p>
      ) : null}
    </form>
  );
}
