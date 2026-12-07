import { NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_MAX_AGE,
  verifyFirebaseIdToken,
} from "@/lib/firebase-auth-server";

export async function POST(request: Request) {
  let idToken = "";

  try {
    const body = (await request.json()) as { idToken?: unknown };
    if (typeof body.idToken === "string") {
      idToken = body.idToken.trim();
    }
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const verified = await verifyFirebaseIdToken(idToken);
  if (!verified) {
    return NextResponse.json(
      { error: "Unauthorized account or expired session." },
      { status: 401 },
    );
  }

  const response = NextResponse.json({
    ok: true,
    email: verified.email,
  });

  response.cookies.set(ADMIN_SESSION_COOKIE, idToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ADMIN_SESSION_MAX_AGE,
  });

  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.delete(ADMIN_SESSION_COOKIE);
  return response;
}
