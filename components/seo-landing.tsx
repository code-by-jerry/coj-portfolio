import type { Metadata } from "next";
import Link from "next/link";
import { SectionHead } from "@/components/section-head";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SpecList } from "@/components/spec-list";
import { resolveRelatedWorks, type SeoLandingData } from "@/content/seo-pages";
import { site } from "@/content/site";
import { getPublishedPosts } from "@/lib/blog-firestore";
import { formatPostDate } from "@/lib/blog-types";

export function buildSeoMetadata(data: SeoLandingData): Metadata {
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    keywords: data.keywords,
    alternates: { canonical: `/${data.slug}` },
    openGraph: {
      title: `${data.metaTitle} — ${site.name}`,
      description: data.metaDescription,
      url: `/${data.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${data.metaTitle} — ${site.name}`,
      description: data.metaDescription,
    },
  };
}

export async function SeoLandingPage({ data }: { data: SeoLandingData }) {
  const siteUrl = site.domain ? `https://${site.domain}` : "https://codebyjerry.online";
  const pageUrl = `${siteUrl}/${data.slug}`;
  const relatedWorks = resolveRelatedWorks(data.relatedWorkTitles);
  const allPosts = await getPublishedPosts();
  const relatedGuides = allPosts
    .filter((post) => data.blogCategories.includes(post.category))
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: data.metaTitle,
        serviceType: data.serviceType,
        description: data.metaDescription,
        url: pageUrl,
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        provider: {
          "@type": "Person",
          name: site.name,
          url: siteUrl,
          email: site.email,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: data.sectionTitle,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: data.faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* 01 — Intro & Placeholders */}
        <section className="section work-page" id="top">
          <div className="shell">
            <Link className="text-link work-page__back" href="/">
              <span aria-hidden="true">←</span> Back to home
            </Link>

            <SectionHead
              number={data.sectionNumber}
              title={data.sectionTitle}
              meta={data.sectionMeta}
            />

            <h1 className="headline">{data.headline}</h1>
            <p className="work-page__lead seo-page__lead">{data.lead}</p>

            <div className="seo-page__actions">
              <Link
                className="btn btn--solid"
                href={`/?service=${encodeURIComponent(data.enquiryService)}#contact`}
              >
                Start a project <span aria-hidden="true">→</span>
              </Link>
              <Link className="btn btn--outline" href="/case-studies">
                View case studies <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 02 — Deliverables */}
        <section className="section theme-dark">
          <div className="shell">
            <SectionHead
              number="02"
              title="Capabilities"
              meta="WHAT GETS DELIVERED"
            />
            <h2 className="headline">ENGINEERED FOR PRODUCTION.</h2>
            <SpecList items={data.deliverables} />
          </div>
        </section>

        {/* 03 — Related Proof */}
        {relatedWorks.length > 0 ? (
          <section className="section">
            <div className="shell">
              <SectionHead
                number="03"
                title="Related builds"
                meta="LIVE IN PRODUCTION"
              />

              <div className="work-archive__grid seo-related-grid">
                {relatedWorks.map((item) => (
                  <article className="work-archive__card" key={item.title}>
                    <div
                      className={`plate work-archive__plate${
                        "fit" in item.image && item.image.fit === "contain"
                          ? " work-archive__plate--contain"
                          : ""
                      }${
                        "plateTheme" in item.image &&
                        item.image.plateTheme === "dark"
                          ? " work-archive__plate--dark"
                          : ""
                      }${!item.image.src ? " work-archive__plate--text" : ""}`}
                    >
                      {item.image.src ? (
                        <img src={item.image.src} alt={item.image.alt} loading="lazy" />
                      ) : (
                        <div className="work-archive__plate-label">
                          <span className="mono mono--sm muted">
                            {"badge" in item.image &&
                            typeof item.image.badge === "string"
                              ? item.image.badge
                              : item.category}
                          </span>
                          <span className="work-archive__plate-title">
                            {item.title.replace(/\.$/, "")}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="work-archive__meta">
                      <div>
                        <h3 className="work-archive__title">
                          {item.title.replace(/\.$/, "")}
                        </h3>
                        <p className="mono mono--sm muted">
                          {item.category}
                          {item.year ? ` · ${item.year}` : ""}
                        </p>
                      </div>
                      {item.href ? (
                        <a
                          className="text-link"
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Live <span aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* 04 — Related Guides from Blog */}
        {relatedGuides.length > 0 ? (
          <section className="section seo-faq-section">
            <div className="shell">
              <SectionHead
                number="04"
                title="Related guides"
                meta="FROM THE BLOG"
              />

              <ol className="blog-list">
                {relatedGuides.map((post, idx) => (
                  <li className="blog-row" key={post.id}>
                    <div className="blog-row__meta mono mono--sm">
                      <span className="muted">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{post.category}</span>
                      <span className="muted">
                        {formatPostDate(post.publishedAt || post.updatedAt)} ·{" "}
                        {post.readingTime} min read
                      </span>
                    </div>

                    <div className="blog-row__body">
                      <h3 className="blog-row__title">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>
                      <p className="blog-row__excerpt">{post.excerpt}</p>
                      <div className="blog-row__foot">
                        <Link className="text-link" href={`/blog/${post.slug}`}>
                          Read guide <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ) : null}

        {/* FAQ */}
        <section className="section seo-faq-section">
          <div className="shell">
            <SectionHead number="04" title="FAQ" meta="COMMON QUESTIONS" />

            <dl className="seo-faq-list">
              {data.faqs.map((item) => (
                <div className="seo-faq-item" key={item.question}>
                  <dt className="seo-faq-item__q">{item.question}</dt>
                  <dd className="seo-faq-item__a">{item.answer}</dd>
                </div>
              ))}
            </dl>

            <div className="works__more seo-page__more">
              <p className="mono mono--sm muted">{data.ctaNote}</p>
              <div className="works__more-actions">
                <Link className="btn btn--outline" href="/work">
                  All 24 works <span aria-hidden="true">→</span>
                </Link>
                <Link className="btn btn--outline" href="/case-studies">
                  Case studies <span aria-hidden="true">→</span>
                </Link>
                <Link
                  className="btn btn--solid"
                  href={`/?service=${encodeURIComponent(data.enquiryService)}#contact`}
                >
                  Send a brief <span aria-hidden="true">→</span>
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
