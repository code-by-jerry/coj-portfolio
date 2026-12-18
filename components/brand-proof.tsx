import type { BrandLogo } from "@/content/site";

type BrandProofProps = {
  note: string;
  brands: BrandLogo[];
};

export function BrandProof({ note, brands }: BrandProofProps) {
  const count = String(brands.length).padStart(2, "0");

  return (
    <div className="shell">
      <div className="brand-proof">
        <div className="brand-proof__head mono mono--sm muted">
          <span>{note}</span>
          <span>{count} Brands</span>
        </div>

        <ul className="brand-proof__grid">
          {brands.map((brand) => (
            <li className="brand-proof__item" key={brand.name}>
              <a
                className="brand-proof__link"
                href={brand.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${brand.name} — visit website`}
                title={brand.name}
              >
                <img
                  className={`brand-proof__img${
                    brand.large ? " brand-proof__img--lg" : ""
                  }`}
                  src={brand.src}
                  alt={`${brand.name} logo`}
                  loading="lazy"
                  decoding="async"
                />
                <span className="brand-proof__arrow mono mono--sm" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
