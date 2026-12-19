type SectionHeadProps = {
  number?: string;
  title: string;
  meta?: string;
};

export function SectionHead({ title, meta }: SectionHeadProps) {
  return (
    <div className="section-head">
      <h2 className="section-head__title">{title}</h2>
      {meta ? <span className="mono mono--sm section-head__meta">{meta}</span> : null}
    </div>
  );
}
