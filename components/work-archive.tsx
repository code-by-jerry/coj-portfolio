import Image from "next/image";
import type { ArchiveWork } from "@/content/site";

type ArchiveProps = {
  title: string;
  meta: string;
  note: string;
  items: ArchiveWork[];
};

export function WorkArchive({
  archive,
  showHead = true,
}: {
  archive: ArchiveProps;
  showHead?: boolean;
}) {
  return (
    <div className="shell">
      <div className="work-archive">
        {showHead ? (
          <div className="work-archive__head">
            <div>
              <h3 className="work-archive__title">{archive.title}</h3>
              <p className="work-archive__note">{archive.note}</p>
            </div>
            <span className="mono mono--sm work-archive__count">{archive.meta}</span>
          </div>
        ) : null}

        <ul className="work-archive__grid">
          {archive.items.map((item) => {
            const body = (
              <>
                <div
                  className={`plate work-archive__plate${
                    item.image.fit === "contain" ? " work-archive__plate--contain" : ""
                  }${
                    item.image.plateTheme === "dark" ? " work-archive__plate--dark" : ""
                  }${!item.image.src ? " work-archive__plate--text" : ""}`}
                >
                  {item.image.src ? (
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(max-width: 560px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="work-archive__plate-label">
                      <span className="mono mono--sm muted">
                        {item.image.badge || item.category}
                      </span>
                      <span className="work-archive__plate-title">
                        {item.title}
                      </span>
                    </div>
                  )}
                </div>

                <div className="work-archive__top">
                  <span className="mono mono--sm muted">{item.number}</span>
                  <span className="mono mono--sm muted work-archive__action">
                    {item.href ? "Visit ↗" : "Internal"}
                  </span>
                </div>

                <h4 className="work-archive__name">{item.title}</h4>
                <p className="mono mono--sm work-archive__meta">
                  {item.category} · {item.year}
                </p>
              </>
            );

            return (
              <li key={item.number}>
                {item.href ? (
                  <a
                    className="work-archive__card"
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {body}
                  </a>
                ) : (
                  <div className="work-archive__card">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
