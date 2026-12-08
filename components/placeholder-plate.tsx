type PlaceholderPlateProps = {
  label: string;
  hint: string;
  aspect?: "16/9" | "4/3";
};

export function PlaceholderPlate({
  label,
  hint,
  aspect = "16/9",
}: PlaceholderPlateProps) {
  return (
    <figure className="placeholder-plate-wrap">
      <div
        className={`placeholder-plate${aspect === "4/3" ? " placeholder-plate--4x3" : ""}`}
        role="img"
        aria-label={`${label}: ${hint}`}
      >
        <div className="placeholder-plate__inner">
          <span className="mono mono--sm placeholder-plate__badge">{label}</span>
          <p className="placeholder-plate__hint">{hint}</p>
        </div>
      </div>
    </figure>
  );
}
