import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PlaceholderPlate } from "@/components/placeholder-plate";
import { SectionHead } from "@/components/section-head";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { caseStudies, getCaseStudyBySlug } from "@/content/case-studies";
import { site } from "@/content/site";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudies.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) {
    return { title: "Case study not found" };
  }

  const cleanTitle = cs.title.replace(/\.$/, "");
  return {
    title: `${cleanTitle} Case Study — ${cs.domain}`,
    description: cs.summary,
    alternates: { canonical: `/case-studies/${cs.slug}` },
    openGraph: {
      title: `${cleanTitle} Case Study — ${site.name}`,
      description: cs.summary,
      url: `/case-studies/${cs.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${cleanTitle} Case Study — ${site.name}`,
      description: cs.summary,
    },
  };
}

export default async function CaseStudyTemplatePage({
  params,
}: CaseStudyPageProps) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);

  if (!cs) {
    notFound();
  }

  const cleanTitle = cs.title.replace(/\.$/, "");

  return (
    <>
      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <article className="section article-page" id="top">
          <div className="shell">
            <Link className="text-link work-page__back" href="/case-studies">
              <span aria-hidden="true">←</span> All case studies
            </Link>

            <header className="article-head">
              <div className="article-head__meta mono mono--sm muted">
                <span>{cs.number}</span>
                <span>·</span>
                <span>{cs.domain}</span>
                <span>·</span>
                <span>{cs.year}</span>
                <span>·</span>
                <span>CASE STUDY TEMPLATE</span>
              </div>

              <h1 className="article-head__title">{cleanTitle}</h1>
              <p className="article-head__excerpt">{cs.summary}</p>
            </header>

            <figure className="article-cover">
              <div className="plate article-cover__plate">
                <img src={cs.heroImage.src} alt={cs.heroImage.alt} />
              </div>
              <figcaption className="mono mono--sm hero__caption">
                {cs.heroImage.caption}
              </figcaption>
            </figure>

            <dl className="project__facts cs-facts">
              {cs.facts.map((fact) => (
                <div className="fact" key={fact.label}>
                  <dt className="mono mono--sm">{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="cs-sections">
              <section className="cs-block">
                <SectionHead
                  number="01"
                  title="Problem & Goal"
                  meta="TEMPLATE SLOT"
                />
                <p className="cs-block__copy">
                  {cs.templateSections.problemPrompt}
                </p>
              </section>

              <section className="cs-block">
                <SectionHead
                  number="02"
                  title="What Was Built"
                  meta="ENGINEERING"
                />
                <ul className="cs-list">
                  {cs.templateSections.builtHighlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="cs-placeholder-slot">
                  <PlaceholderPlate
                    label="IMAGE PLACEHOLDER — DETAIL SCREENSHOT"
                    hint={cs.templateSections.secondaryImageHint}
                    aspect="16/9"
                  />
                </div>
              </section>

              <section className="cs-block">
                <SectionHead
                  number="03"
                  title="Outcome & Metrics"
                  meta="RESULTS"
                />
                <div className="cs-metrics">
                  {cs.templateSections.outcomePlaceholders.map((metric) => (
                    <div className="cs-metric" key={metric.label}>
                      <span className="mono mono--sm muted">
                        {metric.label}
                      </span>
                      <strong className="cs-metric__val">{metric.hint}</strong>
                    </div>
                  ))}
                </div>
              </section>

              <section className="cs-block">
                <SectionHead
                  number="04"
                  title="Client Quote"
                  meta="OPTIONAL"
                />
                <div className="quote cs-quote">
                  <p>{cs.templateSections.quotePlaceholder}</p>
                  <span className="mono mono--sm">
                    CLIENT TESTIMONIAL SLOT · {cleanTitle}
                  </span>
                </div>
              </section>
            </div>

            <div className="works__more seo-page__more">
              <p className="mono mono--sm muted">
                Want to build a similar system or storefront?
              </p>
              <div className="works__more-actions">
                {cs.liveUrl ? (
                  <a
                    className="btn btn--outline"
                    href={cs.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit live site <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
                <Link className="btn btn--solid" href="/#contact">
                  Start a project <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </article>
      </main>

      <SiteFooter />
    </>
  );
}
