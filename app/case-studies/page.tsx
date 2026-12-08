import type { Metadata } from "next";
import Link from "next/link";
import { SectionHead } from "@/components/section-head";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { caseStudies } from "@/content/case-studies";
import { site } from "@/content/site";

const caseStudiesDesc = `Structured project case study templates covering e-commerce storefronts, custom estimator sites, and business operations systems by ${site.name}.`;

export const metadata: Metadata = {
  title: "Case Studies — Architecture, Speed & Outcomes",
  description: caseStudiesDesc,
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
              number="01"
              title="Case studies"
              meta="TEMPLATE · CONTEXT PENDING"
            />

            <h1 className="headline">HOW PROJECTS ARE BUILT.</h1>
            <p className="work-page__lead">
              Structured case study templates for flagship e-commerce, brand,
              and operations builds. Select an entry to review or fill in problem
              context, engineering decisions, metrics, and client quotes.
            </p>

            <ol className="blog-list">
              {caseStudies.map((cs) => (
                <li className="blog-row" key={cs.slug}>
                  <div className="blog-row__meta mono mono--sm">
                    <span className="muted">{cs.number}</span>
                    <span>{cs.domain}</span>
                    <span className="muted">{cs.year} · Template</span>
                    <Link
                      className="blog-row__thumb"
                      href={`/case-studies/${cs.slug}`}
                      tabIndex={-1}
                      aria-hidden="true"
                    >
                      <img src={cs.heroImage.src} alt="" loading="lazy" />
                    </Link>
                  </div>

                  <div className="blog-row__body">
                    <h2 className="blog-row__title">
                      <Link href={`/case-studies/${cs.slug}`}>
                        {cs.title.replace(/\.$/, "")}
                      </Link>
                    </h2>
                    <p className="blog-row__excerpt">{cs.summary}</p>

                    <div className="blog-row__foot">
                      <Link
                        className="text-link"
                        href={`/case-studies/${cs.slug}`}
                      >
                        Open case study template <span aria-hidden="true">→</span>
                      </Link>

                      {cs.liveUrl ? (
                        <a
                          className="mono mono--sm muted"
                          href={cs.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Live URL ↗
                        </a>
                      ) : null}
                    </div>
                  </div>
                </li>
              ))}
            </ol>

            <div className="works__more seo-page__more">
              <p className="mono mono--sm muted">
                Want to see all 16 shipped builds or discuss a new project?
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
