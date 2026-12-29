import Image from "next/image";
import Link from "next/link";
import { BannerSlideshow } from "@/components/banner-slideshow";
import { BrandProof } from "@/components/brand-proof";
import { EnquiryForm } from "@/components/enquiry-form";
import {
  GetEnquiriesIcon,
  SaveTimeIcon,
  SellOnlineIcon,
} from "@/components/pillars-section";
import { ProjectCard } from "@/components/project";
import { SectionHead } from "@/components/section-head";
import ServicesSection from "@/components/services-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import StackList from "@/components/stack-list";
import SystemDiagram from "@/components/SystemDiagram";
import {
  approach,
  contact,
  hero,
  notes,
  site,
  stack,
  works,
} from "@/content/site";
import { getPublishedPosts } from "@/lib/blog-firestore";
import { formatPostDate } from "@/lib/blog-types";

export const dynamic = "force-dynamic";

export default async function Home() {
  const latestPosts = (await getPublishedPosts()).slice(0, 3);

  return (
    <>
      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        {/* 01 — Hero */}
        <section className="hero" id="top">
          <div className="shell">
            <div className="hero__grid">
              <h1 className="hero__title">
                <span className="hero__kicker mono mono--sm">{hero.kicker}</span>
                {hero.title.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h1>

              <figure className="hero__figure">
                <div className="plate hero__plate">
                  <Image
                    src={hero.image.src}
                    alt={hero.image.alt}
                    fill
                    priority
                    sizes="(max-width: 820px) 100vw, 42vw"
                  />
                </div>
                <figcaption className="mono mono--sm hero__caption">
                  {hero.image.caption}
                </figcaption>
              </figure>

              <div className="hero__foot">
                <p className="hero__lead">{hero.lead}</p>

                <div className="hero__actions">
                  <a className="btn btn--solid" href={hero.primaryCta.href}>
                    {hero.primaryCta.label} <span aria-hidden="true">→</span>
                  </a>
                  <a className="btn btn--outline" href={hero.link.href}>
                    {hero.link.label} <span aria-hidden="true">→</span>
                  </a>
                </div>

                <p className="mono mono--sm muted">{hero.proof}</p>
              </div>
            </div>
          </div>
        </section>

        {/* 02 — Selected works */}
        <section className="works" id="work">
          <div className="shell">
            <SectionHead number={works.number} title={works.title} meta={works.meta} />
          </div>

          <BrandProof note={works.brandsNote} brands={works.brands} />

          <div className="shell">
            <div className="works__grid">
              {works.projects.map((project) => (
                <ProjectCard key={project.index} project={project} />
              ))}
            </div>

            <div className="works__more">
              <p className="mono mono--sm muted">{works.archive.note}</p>
              <div className="works__more-actions">
                <Link className="btn btn--outline" href="/work">
                  View all works <span aria-hidden="true">→</span>
                </Link>
                <a className="btn btn--solid" href="#contact">
                  Start a project <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 03 — What I do */}
        <section className="section theme-dark" id="approach">
          <div className="shell">
            <SectionHead
              number={approach.number}
              title={approach.title}
              meta={approach.meta}
            />

            <h2 id="approach-headline" className="headline headline--mixed">
              {approach.headline}
            </h2>

            <div className="section__body">
              <div className="section__copy">
                <p>{approach.intro}</p>
              </div>
            </div>

            <div className="pillars" aria-labelledby="approach-headline">
              <ol className="pillars__grid pillars__grid--three">
                {approach.cards.map((card, idx) => {
                  const Icon =
                    idx === 0
                      ? SellOnlineIcon
                      : idx === 1
                        ? GetEnquiriesIcon
                        : SaveTimeIcon;
                  return (
                    <li className="pillars__item" key={card.index} tabIndex={0}>
                      <div className="pillars__icon">
                        <Icon />
                      </div>
                      <span className="pillars__index">{card.index}</span>
                      <h3 className="pillars__title">{card.title}</h3>
                      <p className="pillars__copy">{card.copy}</p>
                      <p className="mono mono--sm pillars__for">{card.forLine}</p>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="how-it-works">
              <h3 className="mono mono--sm muted how-it-works__title">
                {approach.howItWorksTitle}
              </h3>
              <ol className="how-it-works__grid">
                {approach.steps.map((step) => (
                  <li className="how-it-works__step" key={step.number}>
                    <strong className="how-it-works__label">{step.label}</strong>{" "}
                    <span className="how-it-works__detail">{step.detail}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="what-i-do__foot">
              <p className="what-i-do__closing">{approach.closingLine}</p>
              <a
                className="btn btn--solid"
                href={site.whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                {approach.ctaLabel} <span aria-hidden="true">→</span>
              </a>
            </div>

            <BannerSlideshow banners={approach.banners} />
          </div>
        </section>

        {/* 04 — Services */}
        <ServicesSection />

        {/* Store banner 3 */}
        <section className="promo-banner" aria-label="Featured architecture banner">
          <div className="shell">
            <BannerSlideshow banners={[stack.banner]} />
          </div>
        </section>

        {/* 05 — Engineering & Stack */}
        <section className="section theme-dark stack" id="stack">
          <div className="shell">
            <SectionHead number={stack.number} title={stack.title} meta={stack.meta} />

            <h2 className="headline">{stack.headline}</h2>

            <div className="section__body">
              <div className="section__copy">
                {stack.copy.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <StackList />

            <div className="stack__figure">
              <SystemDiagram />
            </div>

            <div className="works__more stack__foot">
              <p className="mono mono--sm muted">
                Frontend, backend, checkout, and technical SEO in one codebase.
              </p>
              <a className="btn btn--outline" href={stack.link.href}>
                {stack.link.label} <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        {/* 06 — Notes & Guides (SEO Blog Hub) */}
        <section className="section home-blog" id="notes">
          <div className="shell">
            <SectionHead number={notes.number} title={notes.title} meta={notes.meta} />

            <h2 className="headline">{notes.headline}</h2>

            <div className="section__body">
              <div className="section__copy">
                <p>{notes.lead}</p>
              </div>
            </div>

            {latestPosts.length > 0 ? (
              <ol className="blog-list">
                {latestPosts.map((post, idx) => (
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
                      {post.coverImage ? (
                        <Link
                          className="blog-row__thumb"
                          href={`/blog/${post.slug}`}
                          tabIndex={-1}
                          aria-hidden="true"
                        >
                          <img src={post.coverImage} alt="" loading="lazy" />
                        </Link>
                      ) : null}
                    </div>

                    <div className="blog-row__body">
                      <h3 className="blog-row__title">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>
                      <p className="blog-row__excerpt">{post.excerpt}</p>

                      <div className="blog-row__foot">
                        <Link className="text-link" href={`/blog/${post.slug}`}>
                          Read article <span aria-hidden="true">→</span>
                        </Link>

                        {post.tags.length > 0 ? (
                          <span className="mono mono--sm muted">
                            {post.tags.slice(0, 3).join(" · ")}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            ) : null}

            <div className="works__more home-blog__more">
              <p className="mono mono--sm muted">
                Playbooks on Shopify speed, custom builds, and technical SEO.
              </p>
              <div className="works__more-actions">
                <Link className="btn btn--outline" href="/blog">
                  All articles <span aria-hidden="true">→</span>
                </Link>
                <a className="btn btn--solid" href="#contact">
                  Start a project <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 07 — Contact */}
        <section className="section contact" id="contact">
          <div className="shell">
            <SectionHead
              number={contact.number}
              title={contact.title}
              meta={contact.meta}
            />

            <h2 className="contact__headline">
              {contact.headline.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h2>

            <div className="contact__foot">
              <div className="contact__col">
                <p className="contact__copy">{contact.copy}</p>
                <p className="mono mono--sm muted">
                  Based in Tiruppur. Working with businesses in Coimbatore, across
                  Tamil Nadu, and remotely across India.
                </p>

                <div className="contact__actions">
                  {contact.actions.map((action) => (
                    <a
                      key={action.label}
                      className={`btn btn--${action.style}`}
                      href={action.href}
                      {...(action.href.startsWith("http")
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                    >
                      {action.label} <span aria-hidden="true">→</span>
                    </a>
                  ))}
                </div>

                <p className="mono mono--sm muted">
                  {site.email} · {site.phone} · {site.location}
                </p>
              </div>

              <div className="contact__form">
                <EnquiryForm />
              </div>
            </div>

            <div className="seo-faq-section" aria-labelledby="home-faq-title">
              <p className="mono mono--sm muted" id="home-faq-title">
                Common questions
              </p>
              <dl className="seo-faq-list">
                <div className="seo-faq-item">
                  <dt className="seo-faq-item__q">Where are you based?</dt>
                  <dd className="seo-faq-item__a">
                    Based in Tiruppur, Tamil Nadu — working with businesses in
                    Coimbatore, across Tamil Nadu, and remotely across India.
                  </dd>
                </div>
                <div className="seo-faq-item">
                  <dt className="seo-faq-item__q">
                    Do you work with businesses in Chennai, Bangalore or Hyderabad?
                  </dt>
                  <dd className="seo-faq-item__a">
                    Yes, remotely. Discovery, builds, reviews, and launch support
                    run smoothly over video calls and async updates.
                  </dd>
                </div>
                <div className="seo-faq-item">
                  <dt className="seo-faq-item__q">What do you build?</dt>
                  <dd className="seo-faq-item__a">
                    Shopify and custom e-commerce stores, business and brand
                    websites, custom operations software, and Android /
                    cross-platform mobile apps.
                  </dd>
                </div>
                <div className="seo-faq-item">
                  <dt className="seo-faq-item__q">How do we start a project?</dt>
                  <dd className="seo-faq-item__a">
                    Send your brief in the form above or message me on WhatsApp.
                    You will get a reply within two working days with scope,
                    pricing, and timeline.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
