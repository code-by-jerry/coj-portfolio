"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { onIdTokenChanged, signOut } from "firebase/auth";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/content/site";
import { getFirebaseAuth } from "@/lib/firebase";

type AdminShellProps = {
  adminEmail: string;
  children: React.ReactNode;
};

export function AdminShell({ adminEmail, children }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  const closeDrawer = useCallback((restoreFocus = false) => {
    setDrawerOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => menuBtnRef.current?.focus());
    }
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDrawer(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen, closeDrawer]);

  // Keep the server HttpOnly session cookie synced with Firebase Auth token refreshes.
  useEffect(() => {
    const auth = getFirebaseAuth();
    let initialized = false;

    const unsubscribe = onIdTokenChanged(auth, async (user) => {
      if (!initialized) {
        initialized = true;
        if (!user) return;
      }

      if (!user) {
        await fetch("/api/admin/session", { method: "DELETE" }).catch(
          () => undefined,
        );
        router.replace("/admin/login?expired=1");
        return;
      }

      try {
        const idToken = await user.getIdToken();
        await fetch("/api/admin/session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ idToken }),
        });
      } catch {
        /* ignore transient refresh failure */
      }
    });

    return () => unsubscribe();
  }, [router]);

  async function handleSignOut() {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await signOut(getFirebaseAuth());
    } catch {
      /* proceed to clear server cookie regardless */
    }
    await fetch("/api/admin/session", { method: "DELETE" }).catch(() => undefined);
    router.replace("/admin/login");
    router.refresh();
  }

  const isPostsActive =
    pathname === "/admin/blog" ||
    (pathname.startsWith("/admin/blog/") && pathname !== "/admin/blog/new");

  return (
    <div className="admin-layout">
      {/* Mobile top bar */}
      <header className="admin-mobile-bar">
        <div className="admin-mobile-bar__brand">
          <Link className="brand" href="/admin/dashboard">
            {site.name}
          </Link>
          <span className="admin-badge mono mono--sm">Admin</span>
        </div>

        <div className="admin-mobile-bar__tools">
          <ThemeToggle />
          <button
            ref={menuBtnRef}
            type="button"
            className="mono mono--sm admin-menu-btn"
            aria-expanded={drawerOpen}
            aria-controls="admin-sidebar"
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            {drawerOpen ? "Close ✕" : "Menu ≡"}
          </button>
        </div>
      </header>

      {drawerOpen ? (
        <div
          className="admin-backdrop"
          aria-hidden="true"
          onClick={() => closeDrawer(true)}
        />
      ) : null}

      <aside
        id="admin-sidebar"
        className={`admin-sidebar${drawerOpen ? " is-open" : ""}`}
        aria-label="Admin sidebar"
      >
        <div className="admin-sidebar__top">
          <div className="admin-sidebar__brand">
            <Link className="brand" href="/admin/dashboard">
              {site.name}
            </Link>
            <span className="admin-badge mono mono--sm">Admin</span>
          </div>
          <p className="mono mono--sm muted admin-sidebar__domain">
            {site.domain}
          </p>
        </div>

        <div className="admin-sidebar__body">
          <div className="admin-sidebar__group">
            <span className="mono mono--sm admin-sidebar__label">
              Workspace
            </span>
            <nav className="admin-sidenav" aria-label="Admin primary">
              <Link
                href="/admin/dashboard"
                className={`admin-sidenav__link${
                  pathname === "/admin/dashboard" ? " is-active" : ""
                }`}
              >
                <span className="mono mono--sm admin-sidenav__num">01</span>
                <span>Overview</span>
              </Link>
              <Link
                href="/admin/blog"
                className={`admin-sidenav__link${isPostsActive ? " is-active" : ""}`}
              >
                <span className="mono mono--sm admin-sidenav__num">02</span>
                <span>Blog posts</span>
              </Link>
              <Link
                href="/admin/blog/new"
                className={`admin-sidenav__link${
                  pathname === "/admin/blog/new" ? " is-active" : ""
                }`}
              >
                <span className="mono mono--sm admin-sidenav__num">03</span>
                <span>New post</span>
              </Link>
            </nav>
          </div>

          <div className="admin-sidebar__group">
            <span className="mono mono--sm admin-sidebar__label">Site</span>
            <nav className="admin-sidenav" aria-label="Public site links">
              <Link
                href="/blog"
                target="_blank"
                rel="noreferrer"
                className="admin-sidenav__link"
              >
                <span className="mono mono--sm admin-sidenav__num">↗</span>
                <span>Live blog</span>
              </Link>
              <Link
                href="/"
                target="_blank"
                rel="noreferrer"
                className="admin-sidenav__link"
              >
                <span className="mono mono--sm admin-sidenav__num">↗</span>
                <span>Portfolio</span>
              </Link>
            </nav>
          </div>
        </div>

        <div className="admin-sidebar__foot">
          <div className="admin-sidebar__account">
            <div className="admin-sidebar__user">
              <span className="mono mono--sm muted">Signed in</span>
              <span className="admin-sidebar__email" title={adminEmail}>
                {adminEmail}
              </span>
            </div>
            <ThemeToggle />
          </div>

          <button
            type="button"
            className="mono mono--sm admin-signout"
            onClick={handleSignOut}
            disabled={signingOut}
          >
            {signingOut ? "Signing out..." : "Sign out"}
          </button>
        </div>
      </aside>

      <main id="main-content" tabIndex={-1} className="admin-workspace">
        <div className="admin-workspace__inner">{children}</div>
      </main>
    </div>
  );
}
