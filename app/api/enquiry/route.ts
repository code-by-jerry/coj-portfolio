import { NextResponse } from "next/server";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Enquiry = {
  name?: string;
  email?: string;
  business?: string;
  service?: string;
  brief?: string;
  website?: string;
};

const trim = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export async function POST(request: Request) {
  let body: Enquiry;

  try {
    body = (await request.json()) as Enquiry;
  } catch {
    return NextResponse.json({ error: "Could not read the form." }, { status: 400 });
  }

  // Honeypot: real people never fill this in.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = trim(body.name, 120);
  const email = trim(body.email, 200);
  const business = trim(body.business, 160);
  const service = trim(body.service, 90);
  const brief = trim(body.brief, 4000);

  if (!name) {
    return NextResponse.json({ error: "Please add your name." }, { status: 400 });
  }

  if (!EMAIL.test(email)) {
    return NextResponse.json({ error: "Please add a valid email address." }, { status: 400 });
  }

  if (brief.length < 20) {
    return NextResponse.json(
      { error: "Tell me a little more — at least a sentence about the project." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "The form is not connected to an inbox yet. Email hello@codebyjerry.online or message WhatsApp and it will reach me.",
      },
      { status: 503 },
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
      console.error("Resend rejected the enquiry", response.status, await response.text());
      return NextResponse.json(
        {
          error:
            "That did not go through. Email hello@codebyjerry.online or message WhatsApp and it will reach me.",
        },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("Enquiry send failed", error);
    return NextResponse.json(
      {
        error:
          "That did not go through. Email hello@codebyjerry.online or message WhatsApp and it will reach me.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
