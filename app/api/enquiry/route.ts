import { NextResponse } from "next/server";

// Stricter email check: valid local part (no consecutive/edge dots), domain labels, >=2 char TLD.
const EMAIL =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

const LIMITS = {
  nameMin: 2,
  nameMax: 120,
  emailMax: 200,
  businessMax: 160,
  serviceMax: 90,
  briefMin: 20,
  briefMax: 4000,
} as const;

const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_MAX_REQUESTS = 5;

// TODO: Replace in-memory Map with Upstash Redis or Vercel KV for persistence across serverless instances.
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

type Enquiry = {
  name?: unknown;
  email?: unknown;
  business?: unknown;
  service?: unknown;
  brief?: unknown;
  website?: unknown;
};

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string, now = Date.now()): { limited: boolean; retryAfterSec: number } {
  if (rateBuckets.size > 1000) {
    for (const [key, entry] of rateBuckets) {
      if (entry.resetAt <= now) rateBuckets.delete(key);
    }
  }

  const current = rateBuckets.get(ip);
  if (!current || current.resetAt <= now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { limited: false, retryAfterSec: 0 };
  }

  if (current.count >= RATE_MAX_REQUESTS) {
    return {
      limited: true,
      retryAfterSec: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.count += 1;
  return { limited: false, retryAfterSec: 0 };
}

const cleanString = (value: unknown): string =>
  typeof value === "string" ? value.trim() : "";

const hasDoubleDots = (email: string): boolean => {
  const [local] = email.split("@");
  return !local || local.startsWith(".") || local.endsWith(".") || local.includes("..");
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = isRateLimited(ip);
  if (rate.limited) {
    return NextResponse.json(
      {
        error:
          "Too many enquiries sent. Please wait a few minutes or email hello@codebyjerry.online.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      },
    );
  }

  let body: Enquiry;

  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }
    body = parsed as Enquiry;
  } catch {
    return NextResponse.json({ error: "Could not read the form." }, { status: 400 });
  }

  // Honeypot: real people never fill this in.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = cleanString(body.name);
  const email = cleanString(body.email);
  const business = cleanString(body.business);
  const service = cleanString(body.service);
  const brief = cleanString(body.brief);

  if (name.length < LIMITS.nameMin) {
    return NextResponse.json({ error: "Please add your name." }, { status: 400 });
  }
  if (name.length > LIMITS.nameMax) {
    return NextResponse.json(
      { error: `Name must be ${LIMITS.nameMax} characters or fewer.` },
      { status: 400 },
    );
  }

  if (email.length > LIMITS.emailMax || !EMAIL.test(email) || hasDoubleDots(email)) {
    return NextResponse.json({ error: "Please add a valid email address." }, { status: 400 });
  }

  if (business.length > LIMITS.businessMax) {
    return NextResponse.json(
      { error: `Business name must be ${LIMITS.businessMax} characters or fewer.` },
      { status: 400 },
    );
  }

  if (service.length > LIMITS.serviceMax) {
    return NextResponse.json(
      { error: `Service selection must be ${LIMITS.serviceMax} characters or fewer.` },
      { status: 400 },
    );
  }

  if (brief.length < LIMITS.briefMin) {
    return NextResponse.json(
      { error: "Tell me a little more — at least a sentence about the project." },
      { status: 400 },
    );
  }
  if (brief.length > LIMITS.briefMax) {
    return NextResponse.json(
      { error: `Project brief must be ${LIMITS.briefMax} characters or fewer.` },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.error("Enquiry API misconfigured: RESEND_API_KEY environment variable is missing.");
    return NextResponse.json(
      {
        error:
          "Unable to send your enquiry right now. Please email hello@codebyjerry.online or message on WhatsApp.",
      },
      { status: 500 },
    );
  }

  const from = process.env.RESEND_FROM || "Code By Jerry <enquiries@codebyjerry.online>";
  const to = process.env.ENQUIRY_TO || "hello@codebyjerry.online";

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Business", business || "—"],
    ["Needs", service || "—"],
  ];

  const html = `
    <div style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;color:#191b1a;line-height:1.6">
      <p style="font-family:ui-monospace,monospace;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#444640;margin:0 0 20px">
        New enquiry · codebyjerry.online
      </p>
      <table style="border-collapse:collapse;margin-bottom:24px">${rows
        .map(
          ([label, value]) =>
            `<tr><td style="padding:4px 20px 4px 0;font-family:ui-monospace,monospace;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#444640;vertical-align:top">${label}</td><td style="padding:4px 0;font-size:15px">${escapeHtml(value)}</td></tr>`,
        )
        .join("")}</table>
      <p style="font-family:ui-monospace,monospace;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#444640;margin:0 0 8px">Brief</p>
      <p style="white-space:pre-wrap;margin:0;font-size:15px">${escapeHtml(brief)}</p>
    </div>
  `;

  const text = [
    "New enquiry · codebyjerry.online",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Brief:",
    brief,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `New enquiry — ${name}${service ? ` · ${service}` : ""}`,
        html,
        text,
      }),
    });

    if (!response.ok) {
      // Log status only; never log API key or full enquiry body.
      console.error("Resend API error while sending enquiry", { status: response.status });
      return NextResponse.json(
        {
          error:
            "That did not go through. Email hello@codebyjerry.online or message me on WhatsApp and I will pick it up there.",
        },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("Enquiry send failed", {
      reason: error instanceof Error ? error.message : "unknown",
    });
    return NextResponse.json(
      {
        error:
          "That did not go through. Email hello@codebyjerry.online or message me on WhatsApp and I will pick it up there.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
