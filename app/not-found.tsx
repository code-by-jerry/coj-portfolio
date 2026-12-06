import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return (
    <>
      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="not-found">
        <div className="shell">
          <div className="not-found__inner">
            <span className="mono mono--sm not-found__code">404</span>
            <h1 className="not-found__title">Page not found.</h1>
            <p className="not-found__copy">
              The route you requested does not exist or has moved.
            </p>
            <Link className="btn btn--outline" href="/">
              Back to home <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
