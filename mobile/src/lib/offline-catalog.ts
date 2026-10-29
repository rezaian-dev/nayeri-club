// 📦 Bundled catalogue: lets the app browse when the API cannot be reached.
import { collectionsChips, journal, products as bundledProducts } from "../../../src/lib/data/content";

/** 🔎 Same filtering and sorting rules as the API's `/api/products` route. */
export function filterBundledProducts(params: { collection: string; q: string; sort: string }) {
  const query = params.q.trim().toLowerCase();
  let items = bundledProducts.filter(
    (product) => params.collection === "all" || product.category === params.collection,
  );
  if (query) {
    items = items.filter((product) =>
      `${product.name} ${product.ref} ${product.collection} ${product.tagline}`.toLowerCase().includes(query),
    );
  }
  if (params.sort === "price-asc") items = [...items].sort((a, b) => a.price - b.price);
  if (params.sort === "price-desc") items = [...items].sort((a, b) => b.price - a.price);
  return { total: items.length, products: items };
}

// 🧩 Copied into mutable arrays so the types match the API responses.
export const bundledCollections: { collections: { value: string; label: string }[] } = {
  collections: [...collectionsChips],
};
export const bundledJournal = { posts: journal };

export function bundledProduct(slug: string) {
  return bundledProducts.find((product) => product.slug === slug);
}

export function bundledPost(slug: string) {
  return journal.find((post) => post.slug === slug);
}
