import { cookies } from "next/headers";
import { firebaseConfig } from "@/lib/firebase";

export const ADMIN_SESSION_COOKIE = "coj_admin_session";
export const ADMIN_SESSION_MAX_AGE = 60 * 60; // 1 hour (matches Firebase ID token TTL)

export type VerifiedAdmin = {
  uid: string;
  email: string;
};

type LookupResponse = {
  users?: Array<{
    localId?: string;
    email?: string;
    disabled?: boolean;
  }>;
};

/**
 * Verifies a Firebase ID token against Firebase Identity Toolkit REST API.
 * Works on Vercel serverless/edge without needing firebase-admin or paid plans.
 */
export async function verifyFirebaseIdToken(
  idToken: string,
): Promise<VerifiedAdmin | null> {
  if (!idToken || idToken.length < 20 || !firebaseConfig.apiKey) return null;

  try {
    const response = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseConfig.apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      },
    );

    if (!response.ok) return null;

    const data = (await response.json()) as LookupResponse;
    const user = data.users?.[0];
    if (!user?.localId || !user.email || user.disabled) return null;

    const allowedEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    if (allowedEmail && user.email.toLowerCase() !== allowedEmail) {
      return null;
    }

    return {
      uid: user.localId,
      email: user.email,
    };
  } catch {
    return null;
  }
}

/**
 * Extracts a Firebase ID token from Authorization: Bearer or the admin session cookie
 * and returns the verified admin user if valid.
 */
export async function getVerifiedAdminFromRequest(
  request: Request,
): Promise<VerifiedAdmin | null> {
  const authHeader = request.headers.get("authorization") ?? "";
  const bearerMatch = authHeader.match(/^Bearer\s+(.+)$/i);
  const bearerToken = bearerMatch?.[1]?.trim() ?? "";

  if (bearerToken) {
    const verified = await verifyFirebaseIdToken(bearerToken);
    if (verified) return verified;
  }

  const cookieStore = await cookies();
  const cookieToken = cookieStore.get(ADMIN_SESSION_COOKIE)?.value?.trim() ?? "";
  if (!cookieToken) return null;

  return verifyFirebaseIdToken(cookieToken);
}
