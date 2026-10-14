"use client";

import * as React from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import { ArrowUpLeft, Check, Loader2, Send, ShieldCheck } from "lucide-react";

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { contactSchema, contactTopics, type ContactValues } from "@/lib/validations/contact";
import { toFa } from "@/lib/utils";

/** 📨 Shape of the JSON replies from `/api/contact`. */
type ContactResponse = {
  ok: boolean;
  message?: string;
  ticket?: string;
  errors?: Partial<Record<keyof ContactValues, string[]>>;
};

export function ContactForm() {
  const [pending, setPending] = React.useState(false);
  const [ticket, setTicket] = React.useState<string | null>(null);

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      topic: "visit",
      preferredDate: "",
      message: "",
      consent: false,
    },
  });

  const messageValue = useWatch({ control: form.control, name: "message" });
  const messageLength = messageValue?.length ?? 0;

  async function onSubmit(values: ContactValues) {
    setPending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      // 🧾 Non-JSON replies (for example a proxy error page) must not crash the form.
      const data = (await response.json().catch(() => null)) as ContactResponse | null;

      if (response.status === 429) {
        const wait = Number(response.headers.get("Retry-After") ?? "0");
        const minutes = Math.max(1, Math.ceil(wait / 60));
        toast.error("درخواست‌های زیادی ارسال شده", {
          description: `لطفاً حدود ${minutes} دقیقه دیگر دوباره تلاش کنید.`,
        });
        return;
      }

      if (!response.ok || !data?.ok) {
        // 🎯 Show field-level messages from the server's 422 response.
        if (data?.errors) {
          for (const [field, messages] of Object.entries(data.errors)) {
            if (messages?.[0] && field in values) {
              form.setError(field as keyof ContactValues, { type: "server", message: messages[0] });
            }
          }
        }
        toast.error(data?.message ?? "ارسال درخواست ناموفق بود. دوباره تلاش کنید.");
        return;
      }

      toast.success("درخواست شما ثبت شد", {
        description: data.message,
      });
      setTicket(data.ticket ?? "NY-000000");
      form.reset();
    } catch {
      toast.error("خطای شبکه", {
        description: "اتصال برقرار نشد. اتصال خود را بررسی کنید.",
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="relative overflow-hidden rounded-[30px] border border-border bg-card/50 p-6 backdrop-blur-xl sm:p-8">
      <div className="pointer-events-none absolute -left-20 -top-20 size-48 rounded-full bg-iris/20 blur-[70px]" />

      <AnimatePresence mode="wait">
        {ticket ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center py-10 text-center"
          >
            <motion.span
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="grid size-16 place-items-center rounded-full bg-[linear-gradient(140deg,var(--iris),var(--aqua))] text-white shadow-[0_20px_50px_-20px_var(--iris)]"
            >
              <Check className="size-7" />
            </motion.span>
            <h3 className="mt-5 text-lg font-semibold">درخواست شما ثبت شد</h3>
            <p className="mt-2 max-w-sm text-[12.5px] leading-7 text-muted-foreground">
              شماره‌ی پیگیری شما{" "}
              <span className="font-latin text-foreground" dir="ltr">
                {ticket}
              </span>{" "}
              است. کارشناسِ گالری در ساعات کاری، حداکثر تا یک ساعت دیگر با شما تماس
              می‌گیرد.
            </p>
            <Button
              variant="glass"
              className="mt-6"
              onClick={() => setTicket(null)}
            >
              ارسال درخواستِ دیگر
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="mb-6">
              <h2 className="text-[17px] font-semibold tracking-tight">
                فرمِ رزرو و مشاوره
              </h2>
              <p className="mt-1.5 text-[11.5px] text-muted-foreground">
                فیلدهای ستاره‌دار الزامی‌اند. اطلاعات شما فقط برای همین درخواست استفاده
                می‌شود.
              </p>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>نام و نام خانوادگی *</FormLabel>
                        <FormControl>
                          <Input placeholder="مثلاً سارا احمدی" autoComplete="name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>شماره‌ی موبایل *</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                            inputMode="tel"
                            dir="ltr"
                            className="text-left"
                            autoComplete="tel"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>ایمیل *</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="you@example.com"
                            dir="ltr"
                            className="text-left"
                            autoComplete="email"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="topic"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>موضوع درخواست *</FormLabel>
                        <Select value={field.value} onValueChange={field.onChange}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="انتخاب کنید" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {contactTopics.map((topic) => (
                              <SelectItem key={topic.value} value={topic.value}>
                                {topic.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="preferredDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>تاریخِ ترجیحی برای بازدید</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="مثلاً ۱۴۰۵/۰۶/۱۲ — یا خالی بگذارید"
                          className="tnum"
                          inputMode="numeric"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        اگر تاریخ مشخصی ندارید، خالی بگذارید؛ با هم هماهنگ می‌کنیم.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>پیام شما *</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="کدام قطعه را دوست دارید؟ چه سؤالی دارید؟"
                          maxLength={1200}
                          {...field}
                        />
                      </FormControl>
                      <div className="flex items-center justify-between">
                        <FormMessage />
                        <span className="mr-auto text-[11.5px] text-muted-foreground tnum">
                          {toFa(messageLength)} / {toFa(1200)}
                        </span>
                      </div>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="consent"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex items-start gap-3 rounded-2xl border border-border/80 bg-background/40 p-3.5">
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            aria-label="تأیید قوانین"
                          />
                        </FormControl>
                        <div className="-mt-0.5">
                          <p className="text-[11.5px] leading-6 text-foreground/85">
                            با ذخیره و پردازش اطلاعاتم برای پیگیری این درخواست موافقم.
                          </p>
                          <FormMessage />
                        </div>
                      </div>
                    </FormItem>
                  )}
                />

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Button
                    type="submit"
                    variant="solid"
                    size="lg"
                    disabled={pending}
                    className="group flex-1 sm:flex-none"
                  >
                    {pending ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        در حال ارسال…
                      </>
                    ) : (
                      <>
                        ارسال درخواست
                        <Send className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
                      </>
                    )}
                  </Button>
                  <span className="inline-flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
                    <ShieldCheck className="size-3.5 text-emerald-400" />
                    پاسخ‌گویی در کمتر از یک ساعت کاری
                  </span>
                </div>
              </form>
            </Form>
          </motion.div>
        )}
      </AnimatePresence>

      {ticket && (
        <button
          onClick={() => setTicket(null)}
          className="mt-4 inline-flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground"
        >
          بازگشت به فرم
          <ArrowUpLeft className="size-3" />
        </button>
      )}
    </div>
  );
}
