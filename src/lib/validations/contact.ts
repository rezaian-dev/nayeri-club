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
    .string()
    .trim()
    .min(3, { message: "نام باید حداقل ۳ حرف باشد." })
    .max(60, { message: "نام نمی‌تواند بیشتر از ۶۰ حرف باشد." }),
  email: z
    .string()
    .trim()
    .min(1, { message: "ایمیل الزامی است." })
    .email({ message: "یک ایمیل معتبر وارد کنید." }),
  phone: z
    .string()
    .trim()
    .min(1, { message: "شماره‌ی تماس الزامی است." })
    .refine((value) => /^(\+?98|0)?9\d{9}$/.test(normalizeDigits(value).replace(/[\s-]/g, "")), {
      message: "شماره‌ی موبایل معتبر نیست (مثال: ۰۹۱۲۳۴۵۶۷۸۹).",
    }),
  topic: z.enum(["visit", "advice", "service", "warranty", "other"], {
    message: "یک موضوع را انتخاب کنید.",
  }),
  preferredDate: z.string().trim().max(40).optional(),
  message: z
    .string()
    .trim()
    .min(10, { message: "پیام باید حداقل ۱۰ حرف باشد." })
    .max(1200, { message: "پیام نمی‌تواند بیشتر از ۱۲۰۰ حرف باشد." }),
  consent: z.boolean().refine((value) => value === true, {
    message: "برای ارسال، تأیید قوانین لازم است.",
  }),
});

export type ContactValues = z.infer<typeof contactSchema>;
