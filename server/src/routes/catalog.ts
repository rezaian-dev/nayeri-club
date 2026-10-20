// 🗂️ Public catalogue routes: collections, products and journal.
import { Router } from "express";

import { collectionsChips, journal, products } from "../../../src/lib/data/content";

export const catalogRouter = Router();

const SORTS = ["featured", "price-asc", "price-desc"] as const;
type Sort = (typeof SORTS)[number];

function queryString(value: unknown, fallback: string) {
  return typeof value === "string" ? value.trim() : fallback;
}

catalogRouter.get("/collections", (_req, res) => {
  res.json({ collections: collectionsChips });
});

catalogRouter.get("/products", (req, res) => {
  const collection = queryString(req.query.collection, "all");
  const query = queryString(req.query.q, "").toLowerCase();
  const requestedSort = queryString(req.query.sort, "featured");
  const sort: Sort = (SORTS as readonly string[]).includes(requestedSort)
    ? (requestedSort as Sort)
    : "featured";

  let items = products.filter((product) => collection === "all" || product.category === collection);
  if (query) {
    items = items.filter((product) =>
      `${product.name} ${product.ref} ${product.collection} ${product.tagline}`
        .toLowerCase()
        .includes(query),
    );
  }
  if (sort === "price-asc") items = [...items].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") items = [...items].sort((a, b) => b.price - a.price);

  res.json({ total: items.length, products: items });
});

catalogRouter.get("/products/:slug", (req, res) => {
  const product = products.find((item) => item.slug === req.params.slug);
  if (!product) {
    res.status(404).json({ ok: false, message: "قطعه یافت نشد." });
    return;
  }
  res.json({ product });
});

catalogRouter.get("/journal", (_req, res) => {
  res.json({ posts: journal });
});

catalogRouter.get("/journal/:slug", (req, res) => {
  const post = journal.find((item) => item.slug === req.params.slug);
  if (!post) {
    res.status(404).json({ ok: false, message: "مقاله یافت نشد." });
    return;
  }
  res.json({ post });
});
