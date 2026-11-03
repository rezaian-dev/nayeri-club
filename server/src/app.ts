// 🧩 Express application factory: security, CORS, rate limits and routes.
import cors from "cors";
import express, { type NextFunction, type Request, type Response } from "express";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { toNodeHandler } from "better-auth/node";

import { auth } from "./auth";
import { config } from "./config";
import { accountRouter } from "./routes/account";
import { catalogRouter } from "./routes/catalog";
import { contactRouter } from "./routes/contact";

export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  // 🌐 Trust only the proxy hops configured by the operator.
  app.set("trust proxy", config.trustProxy);

  // 🛡️ Security headers. The resource policy is relaxed so the website and the
  // mobile WebView can read JSON from this API across origins.
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: "cross-origin" },
    }),
  );

  // 🔗 Only the listed browser origins may call the API with credentials.
  app.use(
    cors({
      origin: config.corsOrigins,
      credentials: true,
      allowedHeaders: ["Content-Type", "Authorization"],
      // The mobile app reads its bearer token from this response header.
      exposedHeaders: ["set-auth-token"],
    }),
  );

  // 🚦 General budget for all API traffic.
  app.use(
    "/api",
    rateLimit({
      windowMs: 15 * 60 * 1000,
      limit: 300,
      standardHeaders: "draft-8",
      legacyHeaders: false,
    }),
  );

  // 📬 Tighter budget for the public contact form.
  app.use(
    "/api/contact",
    rateLimit({
      windowMs: 10 * 60 * 1000,
      limit: 20,
      standardHeaders: "draft-8",
      legacyHeaders: false,
    }),
  );

  // 🔐 Better Auth reads its own request body, so it is mounted before express.json().
  app.all("/api/auth/*splat", toNodeHandler(auth));

  // 📦 Small JSON bodies only.
  app.use(express.json({ limit: "32kb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, service: "nayeri-api", time: new Date().toISOString() });
  });

  app.use("/api", catalogRouter);
  app.use("/api", contactRouter);
  app.use("/api", accountRouter);

  // 🚫 Unknown API paths get a JSON 404.
  app.use("/api", (_req, res) => {
    res.status(404).json({ ok: false, message: "مسیر یافت نشد." });
  });

  // 🧯 Central error handler. Never leaks stack traces to clients.
  // Express identifies error handlers by their four-argument signature, so `next` stays.
  app.use((error: Error, _req: Request, res: Response, next: NextFunction) => {
    // 📤 Headers already sent: hand the error back to Express to close the connection.
    if (res.headersSent) {
      next(error);
      return;
    }
    // Body-parser errors (malformed JSON, oversized body) carry their own 4xx status.
    const status = (error as { status?: number }).status;
    if (status === 413) {
      res.status(413).json({ ok: false, message: "حجم درخواست بیش از حد است." });
      return;
    }
    if (status && status >= 400 && status < 500) {
      res.status(status).json({ ok: false, message: "بدنه‌ی درخواست معتبر نیست." });
      return;
    }
    console.error("[api] unhandled error", error);
    res.status(500).json({ ok: false, message: "خطای داخلی سرور." });
  });

  return app;
}
