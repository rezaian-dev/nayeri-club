import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import type { Server } from "node:http";

import { createApp } from "../src/app";
import { ObjectId } from "mongodb";
import { db, mongoClient } from "../../src/lib/db";

/** Removes a user's sessions and accounts. The adapter may store userId as a string or an ObjectId. */
async function removeUserData(userIds: unknown[]) {
  const ids = userIds.flatMap((id) => {
    const text = String(id);
    return ObjectId.isValid(text) ? [text, new ObjectId(text)] : [text];
  });
  await db.collection("nayeri_session").deleteMany({ userId: { $in: ids } });
  await db.collection("nayeri_account").deleteMany({ userId: { $in: ids } });
}

const ORIGIN = "http://localhost:3000";
const testEmail = `api-test-${Date.now()}@example.test`;
const password = "test-pass-2026";

let server: Server;
let base: string;

async function call(path: string, init: RequestInit = {}) {
  const response = await fetch(`${base}${path}`, {
    ...init,
    headers: { Origin: ORIGIN, ...(init.headers ?? {}) },
  });
  const text = await response.text();
  return { status: response.status, headers: response.headers, body: text ? JSON.parse(text) : null };
}

const json = (body: unknown): RequestInit => ({
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

before(async () => {
  server = createApp().listen(0, "127.0.0.1");
  await new Promise<void>((resolve) => server.once("listening", () => resolve()));
  const { port } = server.address() as AddressInfo;
  base = `http://127.0.0.1:${port}`;
});

after(async () => {
  // Remove only the test account created by this run. Count matches first.
  const users = await db.collection("nayeri_user").find({ email: testEmail }).toArray();
  if (users.length === 1) {
    await removeUserData([users[0]._id]);
    await db.collection("nayeri_user").deleteOne({ email: testEmail });
  }
  server.close();
  await mongoClient.close();
});

describe("health and routing", () => {
  it("reports health", async () => {
    const res = await call("/api/health");
    assert.equal(res.status, 200);
    assert.equal(res.body.ok, true);
  });

  it("returns 404 JSON for unknown API paths", async () => {
    const res = await call("/api/nothing-here");
    assert.equal(res.status, 404);
    assert.equal(res.body.ok, false);
  });

  it("answers CORS preflight only for allowed origins", async () => {
    const allowed = await call("/api/contact", {
      method: "OPTIONS",
      headers: { Origin: ORIGIN, "Access-Control-Request-Method": "POST" },
    });
    assert.equal(allowed.headers.get("access-control-allow-origin"), ORIGIN);

    const denied = await call("/api/health", { headers: { Origin: "https://evil.example" } });
    assert.equal(denied.headers.get("access-control-allow-origin"), null);
  });
});

describe("catalogue", () => {
  it("lists collection chips", async () => {
    const res = await call("/api/collections");
    assert.equal(res.status, 200);
    assert.ok(Array.isArray(res.body.collections));
    assert.ok(res.body.collections.length > 0);
  });

  it("lists all products", async () => {
    const res = await call("/api/products");
    assert.equal(res.status, 200);
    assert.equal(res.body.total, res.body.products.length);
    assert.ok(res.body.total > 0);
  });

  it("filters by collection and sorts by price", async () => {
    const res = await call("/api/products?collection=sport&sort=price-asc");
    const prices = res.body.products.map((p: { price: number }) => p.price);
    assert.ok(res.body.products.every((p: { category: string }) => p.category === "sport"));
    assert.deepEqual(prices, [...prices].sort((a, b) => a - b));
  });

  it("ignores unknown sort values instead of failing", async () => {
    const res = await call("/api/products?sort=__bogus__");
    assert.equal(res.status, 200);
  });

  it("returns 404 for an unknown product slug", async () => {
    const res = await call("/api/products/does-not-exist");
    assert.equal(res.status, 404);
  });

  it("serves journal posts by slug", async () => {
    const list = await call("/api/journal");
    const slug = list.body.posts[0].slug;
    const one = await call(`/api/journal/${slug}`);
    assert.equal(one.status, 200);
    assert.equal(one.body.post.slug, slug);
  });
});

describe("contact", () => {
  it("rejects an empty payload with Persian field errors", async () => {
    const res = await call("/api/contact", json({}));
    assert.equal(res.status, 422);
    assert.ok(res.body.errors.name);
  });

  it("rejects malformed JSON with 400", async () => {
    const res = await call("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{bad",
    });
    assert.equal(res.status, 400);
  });

  it("rejects non-JSON bodies with 415", async () => {
    const res = await call("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: "hello",
    });
    assert.equal(res.status, 415);
    assert.equal(res.body.ok, false);
  });

  it("rejects bodies over 32 kB with 413", async () => {
    const res = await call("/api/contact", json({ message: "x".repeat(40 * 1024) }));
    assert.equal(res.status, 413);
    assert.equal(res.body.ok, false);
  });

  it("throttles bursts with 429 after the contact budget is spent", async () => {
    // A fresh app has its own limiter, so this test cannot starve the others.
    const isolated = createApp().listen(0, "127.0.0.1");
    await new Promise<void>((resolve) => isolated.once("listening", () => resolve()));
    const { port } = isolated.address() as AddressInfo;
    try {
      let last = 0;
      for (let i = 0; i < 21; i++) {
        const response = await fetch(`http://127.0.0.1:${port}/api/contact`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Origin: ORIGIN },
          body: "{}",
        });
        last = response.status;
      }
      assert.equal(last, 429);
    } finally {
      isolated.close();
    }
  });

  it("acknowledges a valid message", async () => {
    const res = await call(
      "/api/contact",
      json({
        name: "علی رضایی",
        email: "ali@example.com",
        phone: "09121234567",
        topic: "advice",
        subject: "سوال درباره‌ی ساعت",
        message: "این یک پیام آزمایشی برای بررسی مسیر API است.",
        consent: true,
      }),
    );
    assert.equal(res.status, 200);
    assert.match(res.body.ticket, /^NY-\d{6}$/);
  });
});

describe("auth and account (Better Auth)", () => {
  let cookie = "";
  let bearer = "";

  it("signs up a throwaway customer", async () => {
    const res = await call(
      "/api/auth/sign-up/email",
      json({ name: "تست API", email: testEmail, password }),
    );
    assert.equal(res.status, 200);
    assert.equal(res.body.user.email, testEmail);
  });

  it("signs in with a session cookie", async () => {
    const res = await call("/api/auth/sign-in/email", json({ email: testEmail, password }));
    assert.equal(res.status, 200);
    cookie = (res.headers.get("set-cookie") ?? "").split(";")[0];
    assert.ok(cookie.includes("session_token"), "session cookie is set");
  });

  it("signs in with a bearer token for the mobile app", async () => {
    const res = await call("/api/auth/sign-in/email", json({ email: testEmail, password }));
    bearer = res.headers.get("set-auth-token") ?? "";
    assert.ok(bearer.length > 10, "bearer token header is set");
  });

  it("rejects a wrong password", async () => {
    const res = await call("/api/auth/sign-in/email", json({ email: testEmail, password: "wrong-pass-123" }));
    assert.equal(res.status, 401);
  });

  it("protects account routes without a session", async () => {
    assert.equal((await call("/api/me")).status, 401);
    assert.equal((await call("/api/orders")).status, 401);
  });

  it("serves account data to a cookie session", async () => {
    const res = await call("/api/me", { headers: { Cookie: cookie } });
    assert.equal(res.status, 200);
    assert.equal(res.body.user.role, "customer");
  });

  it("serves account data to a bearer token", async () => {
    const res = await call("/api/orders", { headers: { Authorization: `Bearer ${bearer}` } });
    assert.equal(res.status, 200);
    assert.ok(Array.isArray(res.body.orders));
  });

  it("does not let a client set its own role at sign-up", async () => {
    const email = `api-role-${Date.now()}@example.test`;
    await call("/api/auth/sign-up/email", json({ name: "x", email, password, role: "admin" }));
    const users = await db.collection("nayeri_user").find({ email }).toArray();
    assert.equal(users.length, 1);
    assert.notEqual(users[0].role, "admin");
    await removeUserData([users[0]._id]);
    const removed = await db.collection("nayeri_user").deleteMany({ email });
    assert.equal(removed.deletedCount, 1);
  });
});
