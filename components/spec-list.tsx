type SpecItem = {
  number: string;
  title: string;
  body: string;
};

export function SpecList({ items }: { items: SpecItem[] }) {
  return (
    <ol className="spec-list">
      {items.map((item) => (
        <li className="spec-item" key={item.number}>
          <div className="spec-item__left">
            <span className="mono mono--sm spec-item__num">{item.number}</span>
            <h3 className="spec-item__title">{item.title}</h3>
          </div>
          <p className="spec-item__body">{item.body}</p>
        </li>
      ))}
    </ol>
  );
}
