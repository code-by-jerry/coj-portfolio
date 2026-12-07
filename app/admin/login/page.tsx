"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/content/site";
import { getFirebaseAuth } from "@/lib/firebase";

function mapAuthError(code: string): string {
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Invalid email or password.";
    case "auth/invalid-email":
      return "Enter a valid email address.";
    case "auth/too-many-requests":
      return "Too many failed attempts. Wait a few minutes and try again.";
    case "auth/network-request-failed":
      return "Network error while contacting Firebase Auth.";
    default:
      return "Sign-in failed. Check your Firebase Email/Password settings and credentials.";
  }
}

function AdminLoginInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next");
  const expired = searchParams.get("expired") === "1";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(
    expired ? "Your session expired. Sign in again to continue." : "",
  );

  useEffect(() => {
    if (expired) {
      fetch("/api/admin/session", { method: "DELETE" }).catch(() => undefined);
    }
  }, [expired]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    setLoading(true);
    setError("");

    try {
      const auth = getFirebaseAuth();
      const credential = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password,
      );
      const idToken = await credential.user.getIdToken();

      const sessionRes = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
      });

      if (!sessionRes.ok) {
        const data = (await sessionRes.json().catch(() => ({}))) as {
          error?: string;
        };
        setError(data.error || "This account is not authorized for admin access.");
        setLoading(false);
        return;
      }

      const target =
        nextPath && nextPath.startsWith("/admin") ? nextPath : "/admin/dashboard";
      router.replace(target);
      router.refresh();
    } catch (err: unknown) {
      const code =
        typeof err === "object" && err !== null && "code" in err
          ? String((err as { code: unknown }).code)
          : "";
      setError(mapAuthError(code));
      setLoading(false);
    }
  }

  return (
    <div className="admin-login-page">
      <header className="admin-login-top">
        <div className="shell admin-login-top__inner">
          <Link className="brand" href="/">
            {site.name}
          </Link>
          <div className="admin-login-top__right">
            <Link className="mono mono--sm muted admin-back-link" href="/">
              ← Portfolio
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="admin-login-main">
        <div className="admin-login-card">
          <div className="admin-login-card__head">
            <span className="mono mono--sm muted">Admin Access</span>
            <h1 className="admin-login-card__title">Sign in.</h1>
            <p className="admin-login-card__sub">
              Manage blog posts, drafts, and SEO metadata for{" "}
              <span className="mono mono--sm">{site.domain}</span>.
            </p>
          </div>

          <form
            className="admin-login-form"
            onSubmit={handleSubmit}
            aria-busy={loading}
          >
            <label className="field">
              <span className="mono mono--sm field__label">Email</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="hello@codebyjerry.online"
              />
            </label>

            <label className="field">
              <div className="admin-field-row">
                <span className="mono mono--sm field__label">Password</span>
                <button
                  type="button"
                  className="mono mono--sm admin-text-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
              />
            </label>

            {error ? (
              <p className="enquiry__status mono mono--sm" role="alert">
                {error}
              </p>
            ) : null}

            <button
              className="btn btn--solid admin-login-submit"
              type="submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Enter dashboard"}{" "}
              <span aria-hidden="true">→</span>
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={null}>
      <AdminLoginInner />
    </Suspense>
  );
}
