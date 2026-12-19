import type { Metadata } from "next";
import Link from "next/link";
import { SectionHead } from "@/components/section-head";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { caseStudies } from "@/content/case-studies";
import { site } from "@/content/site";

const caseStudiesDesc = `Project case studies covering e-commerce storefronts, custom estimator sites, and business operations systems by ${site.name}.`;

export const metadata: Metadata = {
  title: "Case Studies — Architecture, Speed & Outcomes",
  description: caseStudiesDesc,
  robots: { index: false, follow: true },
  alternates: { canonical: "/case-studies" },
  openGraph: {
    title: `Case Studies — ${site.name}`,
    description: caseStudiesDesc,
    url: "/case-studies",
  },
  twitter: {
    card: "summary_large_image",
    title: `Case Studies — ${site.name}`,
    description: caseStudiesDesc,
  },
};

export default function CaseStudiesIndexPage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <section className="section work-page" id="top">
          <div className="shell">
            <Link className="text-link work-page__back" href="/">
              <span aria-hidden="true">←</span> Back to home
            </Link>

            <SectionHead
              title="Case studies"
              meta="ARCHITECTURE · OUTCOMES"
            />

            <h1 className="headline">HOW PROJECTS ARE BUILT.</h1>
            <p className="work-page__lead">
              Selected e-commerce, brand, and business operations builds — detailed
              breakdowns and metrics are being compiled.
            </p>

            <ol className="blog-list">
              {caseStudies.map((cs) => (
                <li className="blog-row" key={cs.slug}>
                  <div className="blog-row__meta mono mono--sm">
                    <span className="muted">{cs.number}</span>
                    <span>{cs.domain}</span>
                    <span className="muted">{cs.year}</span>
                    <div className="blog-row__thumb">
                      <img src={cs.heroImage.src} alt={cs.heroImage.alt} loading="lazy" />
                    </div>
                  </div>

                  <div className="blog-row__body">
                    <h2 className="blog-row__title">
                      {cs.liveUrl ? (
                        <a href={cs.liveUrl} target="_blank" rel="noreferrer">
                          {cs.title.replace(/\.$/, "")}
                        </a>
                      ) : (
                        cs.title.replace(/\.$/, "")
                      )}
                    </h2>
                    <p className="blog-row__excerpt">{cs.summary}</p>

                    <div className="blog-row__foot">
                      {cs.liveUrl ? (
                        <a
                          className="text-link"
                          href={cs.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Visit live site <span aria-hidden="true">↗</span>
                        </a>
                      ) : (
                        <span className="mono mono--sm muted">Internal system</span>
                      )}

                      <Link
                        className="mono mono--sm muted"
                        href="/#contact"
                      >
                        Build something similar →
                      </Link>
                    </div>
                  </div>
                </li>
              ))}
            </ol>

            <div className="works__more seo-page__more">
              <p className="mono mono--sm muted">
                Want to see all 24 shipped builds or discuss a new project?
              </p>
              <div className="works__more-actions">
                <Link className="btn btn--outline" href="/work">
                  All works <span aria-hidden="true">→</span>
                </Link>
                <Link className="btn btn--solid" href="/#contact">
                  Start a project <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
