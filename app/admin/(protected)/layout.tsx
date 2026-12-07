import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";
import {
  ADMIN_SESSION_COOKIE,
  verifyFirebaseIdToken,
} from "@/lib/firebase-auth-server";

export const dynamic = "force-dynamic";

export default async function AdminProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value || "";
  const verified = await verifyFirebaseIdToken(token);

  if (!verified) {
    redirect("/admin/login?expired=1");
  }

  return <AdminShell adminEmail={verified.email}>{children}</AdminShell>;
}
