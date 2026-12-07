import { NextResponse } from "next/server";
import { getVerifiedAdminFromRequest } from "@/lib/firebase-auth-server";

export async function DELETE(request: Request) {
  const admin = await getVerifiedAdminFromRequest(request);
  if (!admin) {
    return NextResponse.json(
      { error: "Unauthorized. Please sign in again." },
      { status: 401 },
    );
  }

  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY?.trim();
  if (!privateKey) {
    return NextResponse.json(
      { error: "ImageKit private key is not configured on the server." },
      { status: 500 },
    );
  }

  let fileId = "";
  try {
    const body = (await request.json()) as { fileId?: unknown };
    if (typeof body.fileId === "string") {
      fileId = body.fileId.trim();
    }
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!/^[a-zA-Z0-9_-]{8,128}$/.test(fileId)) {
    return NextResponse.json({ error: "Invalid ImageKit fileId." }, { status: 400 });
  }

  const authHeader = `Basic ${Buffer.from(`${privateKey}:`).toString("base64")}`;

  try {
    const response = await fetch(
      `https://api.imagekit.io/v1/files/${encodeURIComponent(fileId)}`,
      {
        method: "DELETE",
        headers: {
          Authorization: authHeader,
        },
        signal: AbortSignal.timeout(8000),
      },
    );

    if (response.ok || response.status === 404) {
      return NextResponse.json({ ok: true });
    }

    const detail = await response.text().catch(() => "");
    return NextResponse.json(
      { error: detail || "Failed to delete file from ImageKit." },
      { status: 502 },
    );
  } catch {
    return NextResponse.json(
      { error: "Could not reach ImageKit API." },
      { status: 502 },
    );
  }
}
