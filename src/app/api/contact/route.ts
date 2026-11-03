// 📬 Contact form endpoint: rate-limited, size-capped, validated with zod.
import { NextResponse } from "next/server";
import { z } from "zod";

import { clientIp, rateLimit } from "@/lib/rate-limit";
import { contactSchema, contactTopics } from "@/lib/validations/contact";

const MAX_BODY_BYTES = 16 * 1024;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

export async function POST(request: Request) {
  // 🚦 Throttle abusive clients before doing any work.
  const limit = rateLimit(`contact:${clientIp(request)}`, MAX_REQUESTS, WINDOW_MS);
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, message: "تعداد درخواست‌ها زیاد است. کمی بعد دوباره تلاش کنید." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ ok: false, message: "نوع محتوا باید JSON باشد." }, { status: 415 });
  }

  // 📏 Read the body as text first so oversized payloads are rejected cheaply.
  const raw = await request.text();
  if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, message: "حجم درخواست بیش از حد است." }, { status: 413 });
  }

  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, message: "بدنه‌ی درخواست معتبر نیست." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "اطلاعات ارسال‌شده معتبر نیست.",
        errors: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 422 },
    );
  }

  // ✅ Acknowledged only. Messages are not persisted by this route.
  const { name, topic } = parsed.data;
  const topicLabel = contactTopics.find((item) => item.value === topic)?.label ?? topic;

  return NextResponse.json({
    ok: true,
    message: `${name} عزیز، درخواست شما با موضوع «${topicLabel}» ثبت شد.`,
    ticket: `NY-${Date.now().toString().slice(-6)}`,
  });
}
