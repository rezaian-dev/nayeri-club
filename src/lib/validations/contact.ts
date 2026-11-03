import { z } from "zod";

export const contactTopics = [
  { value: "visit", label: "رزرو بازدید گالری" },
  { value: "advice", label: "مشاوره‌ی خرید" },
  { value: "service", label: "سرویس و تعمیر" },
  { value: "warranty", label: "گارانتی و اصالت" },
  { value: "other", label: "موضوع دیگر" },
] as const;

/** converts Persian/Arabic digits to latin so validation never lies */
export function normalizeDigits(value: string) {
  return value
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

export const contactSchema = z.object({
  name: z
    .string({ error: "نام را وارد کنید." })
    .trim()
    .min(3, { error: "نام باید حداقل ۳ حرف باشد." })
    .max(60, { error: "نام نمی‌تواند بیشتر از ۶۰ حرف باشد." }),
  email: z
    .string({ error: "ایمیل را وارد کنید." })
    .trim()
    .min(1, { error: "ایمیل الزامی است." })
    .pipe(z.email({ error: "یک ایمیل معتبر وارد کنید." })),
  phone: z
    .string({ error: "شماره‌ی تماس را وارد کنید." })
    .trim()
    .min(1, { error: "شماره‌ی تماس الزامی است." })
    .refine((value) => /^(\+?98|0)?9\d{9}$/.test(normalizeDigits(value).replace(/[\s-]/g, "")), {
      error: "شماره‌ی موبایل معتبر نیست (مثال: ۰۹۱۲۳۴۵۶۷۸۹).",
    }),
  topic: z.enum(["visit", "advice", "service", "warranty", "other"], {
    error: "یک موضوع را انتخاب کنید.",
  }),
  preferredDate: z.string().trim().max(40).optional(),
  message: z
    .string({ error: "پیام را وارد کنید." })
    .trim()
    .min(10, { error: "پیام باید حداقل ۱۰ حرف باشد." })
    .max(1200, { error: "پیام نمی‌تواند بیشتر از ۱۲۰۰ حرف باشد." }),
  consent: z.boolean({ error: "برای ارسال، تأیید قوانین لازم است." }).refine((value) => value === true, {
    error: "برای ارسال، تأیید قوانین لازم است.",
  }),
});

export type ContactValues = z.infer<typeof contactSchema>;
