import Image from "next/image";
import { EnquiryForm } from "@/components/enquiry-form";
import { ProjectCard } from "@/components/project";
import { SectionHead } from "@/components/section-head";
import { SiteHeader } from "@/components/site-header";
import { SpecList } from "@/components/spec-list";
import { WorkArchive } from "@/components/work-archive";
import {
  approach,
  contact,
  footer,
  hero,
  manifesto,
  nav,
  site,
  stack,
  works,
} from "@/content/site";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* 01 — Hero */}
        <section className="hero" id="top">
          <div className="shell">
            <div className="hero__grid">
              <h1 className="hero__title">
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
                    sizes="(max-width: 820px) 100vw, 58vw"
                  />
                </div>
                <figcaption className="mono mono--sm hero__caption">
                  {hero.image.caption}
                </figcaption>
              </figure>

              <div className="hero__foot">
                <p className="hero__lead">{hero.lead}</p>
                <a className="text-link" href={hero.link.href}>
                  {hero.link.label} <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 02 — Manifesto */}
        <section className="section theme-dark" id="manifesto">
          <div className="shell">
            <SectionHead
              number={manifesto.number}
              title={manifesto.title}
              meta={manifesto.meta}
            />

            <h2 className="headline">{manifesto.headline}</h2>

            <div className="section__body">
              <div className="section__copy">
                {manifesto.copy.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <SpecList items={manifesto.items} />
          </div>
        </section>

        {/* 03 — Selected works */}
        <section className="works" id="work">
          <div className="shell">
            <SectionHead number={works.number} title={works.title} meta={works.meta} />
          </div>

          {works.projects.map((project) => (
            <ProjectCard key={project.index} project={project} />
          ))}

          <WorkArchive archive={works.archive} />
        </section>

        {/* 04 — Stack */}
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

            <SpecList items={stack.items} />

            <figure className="stack__figure">
              <div className="plate stack__plate">
                <Image
                  src={stack.image.src}
                  alt={stack.image.alt}
                  fill
                  sizes="(max-width: 820px) 100vw, 86vw"
                />
              </div>
              <figcaption className="mono mono--sm stack__caption">
                {stack.image.caption}
              </figcaption>
            </figure>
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

            <h2 className="headline headline--mixed">{approach.headline}</h2>

            <div className="section__body">
              <div className="section__copy">
                {approach.copy.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <SpecList items={approach.items} />

            <div className="quote">
              <p>{approach.quote}</p>
              <span className="mono mono--sm">{approach.quoteMeta}</span>
            </div>

            <div className="approach__actions">
              <a className="btn btn--outline" href={approach.link.href}>
                {approach.link.label} <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        {/* 06 — Contact */}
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

      <footer className="site-footer">
        <div className="shell">
          <div className="footer__top">
            <p className="footer__statement">
              {site.footerStatement.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </p>

            <div className="footer__col">
              <h3 className="mono mono--sm">Index</h3>
              <ul className="footer__list mono">
                {nav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>
                      {item.index} {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer__col footer__col--studio">
              <h3 className="mono mono--sm">{footer.studio.title}</h3>
              <p className="muted">{footer.studio.lines.join(" ")}</p>
            </div>
          </div>

          <div className="footer__credits mono mono--sm">
            <span>{footer.credits}</span>
            <a href="#top">Back to top ↑</a>
          </div>

          <div className="footer__wordmark" aria-hidden="true">
            {site.name}
          </div>
        </div>
      </footer>
    </>
  );
}
