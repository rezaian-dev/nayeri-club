"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "motion/react";
import { LogIn, UserPlus } from "lucide-react";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const signInSchema = z.object({
  email: z.email("ایمیل معتبر نیست"),
  password: z.string().min(1, "رمز عبور را وارد کنید"),
});

const signUpSchema = z
  .object({
    name: z.string().min(3, "نام و نام خانوادگی را کامل وارد کنید"),
    email: z.email("ایمیل معتبر نیست"),
    password: z.string().min(8, "دست‌کم ۸ نویسه"),
    confirm: z.string(),
  })
  .refine((v) => v.password === v.confirm, { path: ["confirm"], message: "تکرار رمز یکسان نیست" });

type Mode = "sign-in" | "sign-up";

/** Persian messages for the Better Auth error codes we expect here. */
const errorMessages: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: "ایمیل یا رمز عبور درست نیست.",
  USER_ALREADY_EXISTS: "این ایمیل قبلاً ثبت شده است.",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "این ایمیل قبلاً ثبت شده است.",
  INVALID_PASSWORD: "رمز عبور فعلی درست نیست.",
  INVALID_ORIGIN: "نشانی سایت مجاز نیست. صفحه را تازه کنید.",
  TOO_MANY_REQUESTS: "تلاش‌ها زیاد شد. کمی بعد دوباره امتحان کنید.",
};

export function AuthPanel() {
  const router = useRouter();
  const [mode, setMode] = React.useState<Mode>("sign-in");
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);

  const signInForm = useForm({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });
  const signUpForm = useForm({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: "", email: "", password: "", confirm: "" },
  });

  const switchMode = (next: Mode) => {
    setMode(next);
    setServerError(null);
  };

  const finish = (error: { code?: string; message?: string } | null, fallback: string) => {
    if (error) {
      // Show only our Persian messages; raw server text stays out of the UI.
      setServerError(errorMessages[error.code ?? ""] ?? fallback);
      setBusy(false);
      return;
    }
    setBusy(false);
    toast.success("با موفقیت وارد شدید");
    router.refresh();
  };

  const networkError = (fallback: string) => {
    setServerError(fallback);
    setBusy(false);
  };

  return (
    <div className="mx-auto flex max-w-md flex-col px-5 pb-24 pt-32 sm:pt-36">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[28px] border border-border bg-card/60 p-7 backdrop-blur-md"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_0%,color-mix(in_oklab,var(--iris)_14%,transparent),transparent)]" />
        <div className="relative">
          <span className="inline-grid size-12 place-items-center rounded-2xl border border-border bg-background/60">
            <Logo className="size-6" />
          </span>
          <h1 className="mt-4 text-xl font-semibold tracking-tight">
            {mode === "sign-in" ? "ورود به نیر‌ی کلاب" : "ساخت حساب نیر‌ی کلاب"}
          </h1>
          <p className="mt-2 text-[12px] leading-6 text-muted-foreground">
            سفارش‌ها، گارانتی، علاقه‌مندی‌ها و امتیازهای شما در یک جا.
          </p>

          <div role="group" aria-label="نوع ورود" className="mt-5 grid grid-cols-2 gap-1 rounded-2xl border border-border bg-background/50 p-1">
            {(
              [
                { id: "sign-in", label: "ورود", Icon: LogIn },
                { id: "sign-up", label: "ثبت‌نام", Icon: UserPlus },
              ] as const
            ).map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={mode === id}
                onClick={() => switchMode(id)}
                className={cn(
                  "flex h-9 items-center justify-center gap-1.5 rounded-xl text-[12.5px] transition-colors",
                  mode === id ? "bg-card font-semibold text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className="size-3.5" aria-hidden />
                {label}
              </button>
            ))}
          </div>

          {mode === "sign-in" ? (
            <Form {...signInForm}>
              <form
                className="mt-6 space-y-4"
                noValidate
                onSubmit={signInForm.handleSubmit(async (values) => {
                  setBusy(true);
                  setServerError(null);
                  try {
                    const { error } = await authClient.signIn.email(values);
                    finish(error, "ورود انجام نشد. دوباره تلاش کنید.");
                  } catch {
                    networkError("خطای شبکه؛ ورود انجام نشد. دوباره تلاش کنید.");
                  }
                })}
              >
                <FormField
                  control={signInForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[11.5px]">ایمیل</FormLabel>
                      <FormControl>
                        <Input type="email" dir="ltr" autoComplete="email" className="rounded-2xl text-left" {...field} />
                      </FormControl>
                      <FormMessage className="text-[11.5px]" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={signInForm.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[11.5px]">رمز عبور</FormLabel>
                      <FormControl>
                        <Input type="password" autoComplete="current-password" className="rounded-2xl" {...field} />
                      </FormControl>
                      <FormMessage className="text-[11.5px]" />
                    </FormItem>
                  )}
                />
                <ServerError message={serverError} />
                <Button type="submit" variant="solid" className="w-full gap-2" size="lg" disabled={busy} aria-busy={busy} aria-label="ورود به حساب">
                  <LogIn className="size-4" />
                  {busy ? "در حال ورود…" : "ورود"}
                </Button>
              </form>
            </Form>
          ) : (
            <Form {...signUpForm}>
              <form
                className="mt-6 space-y-4"
                noValidate
                onSubmit={signUpForm.handleSubmit(async (values) => {
                  setBusy(true);
                  setServerError(null);
                  try {
                    const { error } = await authClient.signUp.email({
                      name: values.name,
                      email: values.email,
                      password: values.password,
                    });
                    finish(error, "ثبت‌نام انجام نشد. دوباره تلاش کنید.");
                  } catch {
                    networkError("خطای شبکه؛ ثبت‌نام انجام نشد. دوباره تلاش کنید.");
                  }
                })}
              >
                <FormField
                  control={signUpForm.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[11.5px]">نام و نام خانوادگی</FormLabel>
                      <FormControl>
                        <Input autoComplete="name" className="rounded-2xl" {...field} />
                      </FormControl>
                      <FormMessage className="text-[11.5px]" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={signUpForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[11.5px]">ایمیل</FormLabel>
                      <FormControl>
                        <Input type="email" dir="ltr" autoComplete="email" className="rounded-2xl text-left" {...field} />
                      </FormControl>
                      <FormMessage className="text-[11.5px]" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={signUpForm.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[11.5px]">رمز عبور (دست‌کم ۸ نویسه)</FormLabel>
                      <FormControl>
                        <Input type="password" autoComplete="new-password" className="rounded-2xl" {...field} />
                      </FormControl>
                      <FormMessage className="text-[11.5px]" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={signUpForm.control}
                  name="confirm"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[11.5px]">تکرار رمز عبور</FormLabel>
                      <FormControl>
                        <Input type="password" autoComplete="new-password" className="rounded-2xl" {...field} />
                      </FormControl>
                      <FormMessage className="text-[11.5px]" />
                    </FormItem>
                  )}
                />
                <ServerError message={serverError} />
                <Button type="submit" variant="solid" className="w-full gap-2" size="lg" disabled={busy} aria-busy={busy}>
                  <UserPlus className="size-4" />
                  {busy ? "در حال ساخت حساب…" : "ساخت حساب"}
                </Button>
              </form>
            </Form>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function ServerError({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-[12px] text-destructive">
      {message}
    </p>
  );
}
