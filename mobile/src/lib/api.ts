// 🌐 Typed API client: bearer-token auth, Persian error messages and small helpers.
import { Preferences } from "@capacitor/preferences";
import {
  bundledCollections,
  bundledJournal,
  bundledPost,
  bundledProduct,
  filterBundledProducts,
} from "./offline-catalog";

/** Base URL of the Express API. Set with VITE_API_URL at build time. */
export const API_BASE = (import.meta.env.VITE_API_URL ?? "http://10.0.2.2:4000").replace(/\/$/, "");

const TOKEN_KEY = "nayeri.session-token";

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly fields?: Record<string, string[] | undefined>,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export type Product = {
  slug: string;
  name: string;
  ref: string;
  collection: string;
  category: "classic" | "sport" | "skeleton" | "heritage";
  tagline: string;
  description: string;
  price: number;
  limited?: boolean;
  specs: Record<"movement" | "caliber" | "caseSize" | "material" | "glass" | "water" | "power" | "strap", string>;
  highlights: string[];
};

export type Collection = { value: string; label: string };

export type JournalPost = {
  slug: string;
  title: string;
  excerpt: string;
  reading: string;
  date: string;
  category: string;
  body: string[];
};

export type Profile = {
  user: { id: string; name: string; email: string; role: string };
  profile: {
    name: string;
    initials: string;
    email: string;
    phone: string;
    city: string;
    memberSince: string;
    tier: string;
    tierProgress: number;
    points: number;
    nextTierPoints: number;
  };
};

export type Order = {
  id: string;
  date: string;
  status: "delivered" | "processing" | "service";
  statusLabel: string;
  total: number;
};

export type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  topic: string;
  subject: string;
  message: string;
  consent: boolean;
};

async function readToken() {
  return (await Preferences.get({ key: TOKEN_KEY })).value;
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body !== undefined) headers.set("Content-Type", "application/json");
  const token = await readToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);

  let response: Response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers,
      signal: init.signal ?? AbortSignal.timeout(3000),
    });
  } catch {
    throw new ApiError("اتصال به سرور برقرار نشد. اینترنت خود را بررسی کنید.", 0);
  }

  const data = (await response.json().catch(() => null)) as
    | { message?: string; errors?: Record<string, string[]>; code?: string }
    | null;

  if (!response.ok) {
    throw new ApiError(data?.message ?? "درخواست انجام نشد.", response.status, data?.errors);
  }
  return data as T;
}

/** 📶 Try the server first; fall back to bundled data only when it is unreachable (status 0). */
async function withBundled<T>(remote: () => Promise<T>, bundled: () => T | undefined): Promise<T> {
  try {
    return await remote();
  } catch (error) {
    const local = error instanceof ApiError && error.status === 0 ? bundled() : undefined;
    if (local === undefined) throw error;
    return local;
  }
}

export const api = {
  collections: () =>
    withBundled(
      () => request<{ collections: Collection[] }>("/api/collections"),
      () => bundledCollections,
    ),

  products: (params: { collection: string; q: string; sort: string }) => {
    const query = new URLSearchParams({ collection: params.collection, q: params.q, sort: params.sort });
    return withBundled(
      () => request<{ total: number; products: Product[] }>(`/api/products?${query}`),
      () => filterBundledProducts(params),
    );
  },

  product: (slug: string) =>
    withBundled(
      () => request<{ product: Product }>(`/api/products/${encodeURIComponent(slug)}`),
      () => {
        const product = bundledProduct(slug);
        return product ? { product } : undefined;
      },
    ),

  journal: () =>
    withBundled(
      () => request<{ posts: JournalPost[] }>("/api/journal"),
      () => bundledJournal,
    ),

  journalPost: (slug: string) =>
    withBundled(
      () => request<{ post: JournalPost }>(`/api/journal/${encodeURIComponent(slug)}`),
      () => {
        const post = bundledPost(slug);
        return post ? { post } : undefined;
      },
    ),

  contact: (payload: ContactPayload) =>
    request<{ ok: true; message: string; ticket: string }>("/api/contact", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  me: () => request<Profile>("/api/me"),

  orders: () => request<{ orders: Order[] }>("/api/orders"),

  async signIn(email: string, password: string) {
    const response = await fetch(`${API_BASE}/api/auth/sign-in/email`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    }).catch(() => {
      throw new ApiError("اتصال به سرور برقرار نشد.", 0);
    });
    const data = await response.json().catch(() => null);
    if (!response.ok) throw new ApiError(data?.message ?? "ورود انجام نشد.", response.status);
    const token = response.headers.get("set-auth-token");
    if (!token) throw new ApiError("توکن ورود دریافت نشد.", response.status);
    await Preferences.set({ key: TOKEN_KEY, value: token });
  },

  async signUp(name: string, email: string, password: string) {
    await request("/api/auth/sign-up/email", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });
    await this.signIn(email, password);
  },

  async signOut() {
    await request("/api/auth/sign-out", { method: "POST", body: "{}" }).catch(() => undefined);
    await Preferences.remove({ key: TOKEN_KEY });
  },

  hasSession: async () => Boolean(await readToken()),
};

export const formatPrice = (value: number) => new Intl.NumberFormat("fa-IR").format(value);
