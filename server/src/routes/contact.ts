// 📬 Public contact route: validates with zod and acknowledges the message.
import { Router } from "express";

import { contactSchema, contactTopics } from "../../../src/lib/validations/contact";

export const contactRouter = Router();

contactRouter.post("/contact", (req, res) => {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(422).json({
      ok: false,
      message: "اطلاعات ارسال‌شده معتبر نیست.",
      errors: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  // Same behaviour as the website route: the message is acknowledged, not stored.
  const { name, topic } = parsed.data;
  const topicLabel = contactTopics.find((item) => item.value === topic)?.label ?? topic;

  res.json({
    ok: true,
    message: `${name} عزیز، درخواست شما با موضوع «${topicLabel}» ثبت شد.`,
    ticket: `NY-${Date.now().toString().slice(-6)}`,
  });
});
