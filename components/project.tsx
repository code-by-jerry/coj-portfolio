import Image from "next/image";
import type { Project } from "@/content/site";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project">
      <div className="shell">
        <div className="project__inner">
          <div className="project__info">
            <div className="mono mono--sm project__meta">
              <span className="muted">{project.index}</span>
              <span>{project.domain}</span>
            </div>

            <h3 className="project__title">{project.title}</h3>
            <p className="project__summary">{project.summary}</p>

            <dl className="project__facts">
              {project.facts.map((fact) => (
                <div className="fact" key={fact.label}>
                  <dt className="mono mono--sm">{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="project__actions">
              <a
                className="btn btn--outline"
                href={project.href}
                target="_blank"
                rel="noreferrer"
              >
                Visit live site <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <figure className="project__media">
            <a
              className="project__plate-link"
              href={project.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`Visit ${project.title} live site`}
            >
              <div className="plate project__plate">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 48vw"
                />
              </div>
            </a>
            <figcaption className="mono mono--sm muted plate__caption">
              {project.image.caption}
            </figcaption>
          </figure>
        </div>
      </div>
    </article>
  );
}
