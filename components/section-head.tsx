type SectionHeadProps = {
  number: string;
  title: string;
  meta?: string;
};

export function SectionHead({ number, title, meta }: SectionHeadProps) {
  return (
    <div className="section-head">
      <span className="mono section-head__num">{number}</span>
      <h2 className="section-head__title">{title}</h2>
      {meta ? <span className="mono mono--sm section-head__meta">{meta}</span> : null}
    </div>
  );
}
