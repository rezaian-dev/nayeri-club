import { ErrorCard, LoadingList } from "../components/states";
import { api, formatPrice } from "../lib/api";
import { useAsync } from "../lib/use-async";

const specLabels: Record<string, string> = {
  movement: "موومنت",
  caliber: "کالیبر",
  caseSize: "قطر قاب",
  material: "جنس قاب",
  glass: "شیشه",
  water: "مقاومت در برابر آب",
  power: "ذخیره‌ی انرژی",
  strap: "بند",
};

type Props = { slug: string; onBack: () => void };

export function ProductScreen({ slug, onBack }: Props) {
  const product = useAsync(() => api.product(slug), [slug]);

  return (
    <section className="screen" aria-live="polite">
      <button type="button" className="back" onClick={onBack}>
        بازگشت به مجموعه
      </button>

      {product.loading && <LoadingList rows={2} />}
      {product.error && <ErrorCard message={product.error} onRetry={product.reload} />}

      {product.data && (
        <>
          <article className="glass stack">
            <img className="hero-image" src={`images/products/${slug}.jpg`} alt={product.data.product.name} />
            <div className="stack" style={{ gap: 6 }}>
              <p className="eyebrow">{product.data.product.ref}</p>
              <h1>{product.data.product.name}</h1>
              <p className="muted">{product.data.product.tagline}</p>
            </div>
            <div className="row">
              <span className="price" style={{ fontSize: 20 }}>
                {formatPrice(product.data.product.price)} تومان
              </span>
              {product.data.product.limited && <span className="pill">تیراژ محدود</span>}
            </div>
            <p className="muted">{product.data.product.description}</p>
          </article>

          <section className="glass stack" aria-labelledby="highlights">
            <h2 id="highlights">ویژگی‌ها</h2>
            <ul className="stack" style={{ margin: 0, paddingInlineStart: 18, gap: 8 }}>
              {product.data.product.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="glass" aria-labelledby="specs">
            <h2 id="specs" style={{ marginBottom: 6 }}>
              مشخصات فنی
            </h2>
            <ul className="spec-list">
              {Object.entries(product.data.product.specs).map(([key, value]) => (
                <li key={key}>
                  <span>{specLabels[key] ?? key}</span>
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </section>
  );
}
