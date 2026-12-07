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

const SPLITFORMS_ENDPOINT = "https://splitforms.com/api/submit";
const DEFAULT_SPLITFORMS_ACCESS_KEY = "fb96f3520a004414a6235358a73e07ea";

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

  const accessKey =
    process.env.SPLITFORMS_ACCESS_KEY || DEFAULT_SPLITFORMS_ACCESS_KEY;

  if (!accessKey) {
    console.error("Enquiry API misconfigured: SPLITFORMS_ACCESS_KEY is missing.");
    return NextResponse.json(
      {
        error:
          "Unable to send your enquiry right now. Please email hello@codebyjerry.online or message on WhatsApp.",
      },
      { status: 500 },
    );
  }

  try {
    const response = await fetch(SPLITFORMS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        name,
        email,
        business: business || "—",
        service: service || "—",
        message: brief,
        subject: `New enquiry — ${name}${service ? ` · ${service}` : ""}`,
        replyto: email,
        from_name: "Code By Jerry",
        botcheck: "",
      }),
    });

    const result = (await response.json().catch(() => ({}))) as {
      success?: boolean;
      code?: string;
    };

    if (!response.ok || result.success !== true) {
      // Log status/code only; never log access key or full enquiry body.
      console.error("SplitForms API error while sending enquiry", {
        status: response.status,
        code: result.code,
      });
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
