// 🛍️ Shop: search, collection filters, sorting and the product list.
import { useEffect, useState } from "react";

import { ErrorCard, LoadingList } from "../components/states";
import { api, formatPrice, type Product } from "../lib/api";
import { useAsync } from "../lib/use-async";

const sorts = [
  { value: "featured", label: "پیشنهاد گالری" },
  { value: "price-asc", label: "قیمت: کم به زیاد" },
  { value: "price-desc", label: "قیمت: زیاد به کم" },
] as const;

type Props = { onOpen: (slug: string) => void };

export function ShopScreen({ onOpen }: Props) {
  const [collection, setCollection] = useState("all");
  const [sort, setSort] = useState<string>("featured");
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");

  // Debounce the search so each keystroke does not hit the API.
  useEffect(() => {
    const timer = window.setTimeout(() => setQuery(input.trim()), 280);
    return () => window.clearTimeout(timer);
  }, [input]);

  const chips = useAsync(() => api.collections(), []);
  const list = useAsync(() => api.products({ collection, q: query, sort }), [collection, query, sort]);

  return (
    <section className="screen" aria-labelledby="shop-title">
      <header className="stack">
        <p className="eyebrow">مجموعه‌ی ۱۴۰۵</p>
        <h1 id="shop-title">ساعت‌هایی که روایت می‌کنند</h1>
        <p className="muted">هر قطعه در تیراژ محدود و با شناسنامه‌ی اختصاصی ساخته می‌شود.</p>
      </header>

      <div className="glass stack">
        <label className="field">
          <span className="muted">جستجوی مدل یا کد</span>
          <input
            className="input"
            type="search"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="مثلاً Aurora یا NY-4010"
          />
        </label>
        <label className="field">
          <span className="muted">مرتب‌سازی</span>
          <select className="select" value={sort} onChange={(event) => setSort(event.target.value)}>
            {sorts.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {chips.error ? (
        <ErrorCard message={chips.error} onRetry={chips.reload} />
      ) : (
        <div className="chips" role="group" aria-label="فیلتر مجموعه">
          {(chips.data?.collections ?? []).map((chip) => (
            <button
              key={chip.value}
              type="button"
              className="chip"
              aria-pressed={collection === chip.value}
              onClick={() => setCollection(chip.value)}
            >
              {chip.label}
            </button>
          ))}
        </div>
      )}

      {list.loading && <LoadingList />}
      {list.error && <ErrorCard message={list.error} onRetry={list.reload} />}

      {list.data && (
        <>
          <p className="muted" aria-live="polite">
            {formatPrice(list.data.total)} قطعه یافت شد
          </p>
          <ul className="stack" style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {list.data.products.map((product) => (
              <li key={product.slug}>
                <ProductRow product={product} onOpen={onOpen} />
              </li>
            ))}
          </ul>
          {list.data.total === 0 && <p className="muted">موردی با این مشخصات پیدا نشد.</p>}
        </>
      )}
    </section>
  );
}

function ProductRow({ product, onOpen }: { product: Product; onOpen: (slug: string) => void }) {
  return (
    <button type="button" className="glass product-card" onClick={() => onOpen(product.slug)}>
      <img src={`images/products/${product.slug}.jpg`} alt="" loading="lazy" />
      <span className="product-card__meta">
        <span className="product-card__name">{product.name}</span>
        <span className="muted">{product.tagline}</span>
        <span className="row" style={{ justifyContent: "flex-start", gap: 10 }}>
          <span className="price">{formatPrice(product.price)} تومان</span>
          {product.limited && <span className="pill">تیراژ محدود</span>}
        </span>
      </span>
    </button>
  );
}

