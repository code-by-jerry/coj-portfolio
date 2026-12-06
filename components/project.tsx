import Image from "next/image";
import type { Project } from "@/content/site";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`project project--${project.theme} project--${project.layout}`}>
      <span className="project__mark" aria-hidden="true">
        {project.number}
      </span>

      <div className="shell">
        <div className="project__inner">
          <div className="mono mono--sm project__meta">
            <span className="muted">{project.index}</span>
            <span>{project.domain}</span>
          </div>

          <h3 className="project__title">{project.title}</h3>

          <div className="project__plates">
            <figure className="project__figure project__figure--main">
              <div className="plate">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  sizes="(max-width: 820px) 100vw, (max-width: 1024px) 80vw, 66vw"
                />
              </div>
              <figcaption className="mono mono--sm muted plate__caption">
                {project.image.caption}
              </figcaption>
            </figure>

            {project.secondary ? (
              <figure className="project__figure project__figure--sub">
                <div className="plate">
                  <Image
                    src={project.secondary.src}
                    alt={project.secondary.alt}
                    fill
                    sizes="(max-width: 820px) 60vw, 33vw"
                  />
                </div>
                <figcaption className="mono mono--sm muted plate__caption">
                  {project.secondary.caption}
                </figcaption>
              </figure>
            ) : null}
          </div>

          <div className="project__body">
            <div className="project__copy">
              <p className="project__summary">{project.summary}</p>
              <div className="project__actions">
                <a
                  className="btn btn--solid"
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit live site <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            <dl className="project__facts">
              {project.facts.map((fact) => (
                <div className="fact" key={fact.label}>
                  <dt className="mono mono--sm">{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </article>
  );
}
