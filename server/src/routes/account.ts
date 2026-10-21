// 👤 Account routes: protected by the session guard below.
import { Router, type NextFunction, type Request, type Response } from "express";
import { fromNodeHeaders } from "better-auth/node";

import { accountOrders, accountUser } from "../../../src/lib/data/account";
import { auth } from "../auth";

export const accountRouter = Router();

type SessionUser = { id: string; name: string; email: string; role?: string | null };

/** Resolves the signed-in user from the session cookie or the bearer token. */
export async function requireSession(req: Request, res: Response, next: NextFunction) {
  try {
    const session = await auth.api.getSession({ headers: fromNodeHeaders(req.headers) });
    if (!session) {
      res.status(401).json({ ok: false, message: "برای مشاهده‌ی این بخش وارد شوید." });
      return;
    }
    res.locals.user = session.user satisfies SessionUser;
    next();
  } catch (error) {
    next(error);
  }
}

/** Up to two initials from the first letters of the name's first two words. */
function initialsOf(name: string) {
  const letters = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0));
  return letters.join("").toUpperCase() || "N";
}

accountRouter.get("/me", requireSession, (_req, res) => {
  const user = res.locals.user as SessionUser;
  res.json({
    user: { id: user.id, name: user.name, email: user.email, role: user.role ?? "customer" },
    // Identity comes from the real account. Loyalty figures are still demo data until a
    // loyalty collection exists.
    profile: {
      ...accountUser,
      name: user.name,
      email: user.email,
      initials: initialsOf(user.name),
    },
  });
});

// Order history is demo data until an orders collection exists.
accountRouter.get("/orders", requireSession, (_req, res) => {
  res.json({ orders: accountOrders });
});
