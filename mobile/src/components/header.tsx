type Props = { title: string; subtitle: string };

export function BrandHeader({ title, subtitle }: Props) {
  return (
    <header className="glass brand">
      <div className="row" style={{ justifyContent: "flex-start", gap: 12 }}>
        <span className="brand__mark" aria-hidden="true">
          N
        </span>
        <div>
          <p className="brand__title">{title}</p>
          <p className="brand__sub">{subtitle}</p>
        </div>
      </div>
    </header>
  );
}
