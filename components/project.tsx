import Image from "next/image";
import type { Project } from "@/content/site";

export function ProjectCard({ project }: { project: Project }) {
  const typeValue = project.facts.find((fact) => fact.label === "Type")?.value;
  const yearValue = project.facts.find((fact) => fact.label === "Year")?.value;
  const metaParts = [typeValue, yearValue].filter(Boolean);

  return (
    <article className="project">
      <div className="project__media">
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
              sizes="(max-width: 820px) 100vw, 46vw"
            />
          </div>
        </a>
      </div>

      <div className="project__info">
        <div className="mono mono--sm project__meta">
          <span className="muted">{project.index}</span>
          <span>{project.domain}</span>
        </div>

        <h3 className="project__title">{project.title}</h3>
        <p className="project__summary">{project.summary}</p>

        <div className="project__footer">
          <span className="mono mono--sm muted">
            {metaParts.join(" · ")}
          </span>
          <a
            className="text-link project__link"
            href={project.href}
            target="_blank"
            rel="noreferrer"
          >
            Visit live site <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </article>
  );
}
