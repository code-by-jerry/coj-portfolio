import { createHmac, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getVerifiedAdminFromRequest } from "@/lib/firebase-auth-server";

export async function GET(request: Request) {
  const admin = await getVerifiedAdminFromRequest(request);
  if (!admin) {
    return NextResponse.json(
      { error: "Unauthorized. Please sign in again." },
      { status: 401 },
    );
  }

  const publicKey = process.env.IMAGEKIT_PUBLIC_KEY?.trim();
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY?.trim();

  if (!publicKey || !privateKey) {
    return NextResponse.json(
      { error: "ImageKit keys are not configured on the server." },
      { status: 500 },
    );
  }

  const token = randomUUID();
  const expire = Math.floor(Date.now() / 1000) + 60 * 10;
  const signature = createHmac("sha1", privateKey)
    .update(`${token}${expire}`)
    .digest("hex");

  return NextResponse.json(
    {
      token,
      expire,
      signature,
      publicKey,
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
