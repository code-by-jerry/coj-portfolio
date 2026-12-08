import Image from "next/image";
import Link from "next/link";
import { BrandProof } from "@/components/brand-proof";
import { EnquiryForm } from "@/components/enquiry-form";
import { PillarsSection } from "@/components/pillars-section";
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

          {works.projects.map((project) => (
            <ProjectCard key={project.index} project={project} />
          ))}

          <div className="shell">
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

        {/* 03 — Services */}
        <ServicesSection />

        {/* 04 — Engineering & Stack */}
        <section className="section stack" id="stack">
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

        {/* 05 — Approach */}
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
                {approach.copy.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <PillarsSection labelledBy="approach-headline" />

            <div className="quote">
              <p>{approach.quote}</p>
              <span className="mono mono--sm">{approach.quoteMeta}</span>
            </div>

            <div className="approach__actions">
              <a className="btn btn--solid" href={approach.link.href}>
                {approach.link.label} <span aria-hidden="true">→</span>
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
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
