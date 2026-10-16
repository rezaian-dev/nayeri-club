"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "motion/react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { KeyRound, MapPin, Save, Star, Trash2, UserRound } from "lucide-react";

import { accountAddresses, type AccountAddress } from "@/lib/data/account";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { Panel } from "@/components/account/boards";
import { useAccountShell } from "@/components/account/account-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const profileSchema = z.object({
  name: z.string().min(3, "نام و نام خانوادگی را کامل وارد کنید"),
  email: z.string().email("ایمیل معتبر نیست"),
  phone: z.string().min(10, "شماره‌ی همراه معتبر نیست"),
  city: z.string().min(2, "شهر را وارد کنید"),
});
type ProfileValues = z.infer<typeof profileSchema>;

const passwordSchema = z
  .object({
    current: z.string().min(4, "رمز فعلی را وارد کنید"),
    next: z.string().min(8, "دست‌کم ۸ نویسه"),
    confirm: z.string(),
  })
  .refine((v) => v.next === v.confirm, { path: ["confirm"], message: "تکرار رمز یکسان نیست" });
type PasswordValues = z.infer<typeof passwordSchema>;

export function ProfileForm() {
  const router = useRouter();
  const { user } = useAccountShell();
  const profileForm = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user.name,
      email: user.email,
      phone: user.phone ?? "",
      city: user.city ?? "",
    },
  });

  const passwordForm = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { current: "", next: "", confirm: "" },
  });

  const [addresses, setAddresses] = React.useState<AccountAddress[]>(accountAddresses);
  const [draftLabel, setDraftLabel] = React.useState("");
  const [draftDetail, setDraftDetail] = React.useState("");

  return (
    <div className="space-y-6">
      <Panel>
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-xl border border-border bg-background/50 text-iris">
            <UserRound className="size-4" />
          </span>
          <div>
            <h2 className="text-[14px] font-semibold">اطلاعات حساب</h2>
            <p className="mt-0.5 text-[11.5px] text-muted-foreground">
              این اطلاعات روی فاکتورها و شناسنامه‌ی قطعات درج می‌شود
            </p>
          </div>
        </div>

        <Form {...profileForm}>
          <form
            className="mt-5 grid gap-4 sm:grid-cols-2"
            onSubmit={profileForm.handleSubmit(async (values) => {
              const { error } = await authClient.updateUser({
                name: values.name,
                phone: values.phone,
                city: values.city,
              });
              if (error) {
                toast.error("ذخیره‌سازی انجام نشد", { description: error.message });
                return;
              }
              toast.success("اطلاعات حساب ذخیره شد");
              router.refresh();
            })}
            noValidate
          >
            <FormField
              control={profileForm.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[11.5px]">نام و نام خانوادگی</FormLabel>
                  <FormControl>
                    <Input className="rounded-xl" {...field} />
                  </FormControl>
                  <FormMessage className="text-[11.5px]" />
                </FormItem>
              )}
            />
            <FormField
              control={profileForm.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[11.5px]">ایمیل</FormLabel>
                  <FormControl>
                    <Input dir="ltr" type="email" disabled className="rounded-xl text-left" {...field} />
                  </FormControl>
                  <FormMessage className="text-[11.5px]" />
                </FormItem>
              )}
            />
            <FormField
              control={profileForm.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[11.5px]">شماره‌ی همراه</FormLabel>
                  <FormControl>
                    <Input className="rounded-xl tnum" {...field} />
                  </FormControl>
                  <FormMessage className="text-[11.5px]" />
                </FormItem>
              )}
            />
            <FormField
              control={profileForm.control}
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[11.5px]">شهر</FormLabel>
                  <FormControl>
                    <Input className="rounded-xl" {...field} />
                  </FormControl>
                  <FormMessage className="text-[11.5px]" />
                </FormItem>
              )}
            />
            <div className="sm:col-span-2">
              <Button type="submit" variant="solid" className="gap-2">
                <Save className="size-4" />
                ذخیره‌ی تغییرات
              </Button>
            </div>
          </form>
        </Form>
      </Panel>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel>
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl border border-border bg-background/50 text-iris">
              <KeyRound className="size-4" />
            </span>
            <div>
              <h2 className="text-[14px] font-semibold">رمز عبور</h2>
              <p className="mt-0.5 text-[11.5px] text-muted-foreground">هر ۹۰ روز یک‌بار تغییرش دهید</p>
            </div>
          </div>
          <Form {...passwordForm}>
            <form
              className="mt-5 space-y-4"
              onSubmit={passwordForm.handleSubmit(async (values) => {
                const { error } = await authClient.changePassword({
                  currentPassword: values.current,
                  newPassword: values.next,
                  revokeOtherSessions: true,
                });
                if (error) {
                  toast.error("تغییر رمز انجام نشد", { description: error.message });
                  return;
                }
                toast.success("رمز عبور تغییر کرد");
                passwordForm.reset();
              })}
              noValidate
            >
              {(["current", "next", "confirm"] as const).map((key) => (
                <FormField
                  key={key}
                  control={passwordForm.control}
                  name={key}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[11.5px]">
                        {key === "current" ? "رمز فعلی" : key === "next" ? "رمز جدید" : "تکرار رمز جدید"}
                      </FormLabel>
                      <FormControl>
                        <Input type="password" className="rounded-xl" {...field} />
                      </FormControl>
                      <FormMessage className="text-[11.5px]" />
                    </FormItem>
                  )}
                />
              ))}
              <Button type="submit" variant="glass" className="gap-2">
                <KeyRound className="size-4" />
                به‌روزرسانی رمز
              </Button>
            </form>
          </Form>
        </Panel>

        <Panel>
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl border border-border bg-background/50 text-iris">
              <MapPin className="size-4" />
            </span>
            <div>
              <h2 className="text-[14px] font-semibold">نشانی‌ها</h2>
              <p className="mt-0.5 text-[11.5px] text-muted-foreground">برای ارسال لوازم و هماهنگی سرویس</p>
            </div>
          </div>

          <ul className="mt-5 space-y-3">
            {addresses.map((a) => (
              <li
                key={a.id}
                className={cn(
                  "rounded-2xl border p-4 transition-colors",
                  a.default ? "border-iris/35 bg-iris/[0.06]" : "border-border/70 bg-background/40",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-[12px] font-medium">
                    {a.label}
                    {a.default && (
                      <Badge variant="glass" className="gap-1">
                        <Star className="size-2.5 text-iris" />
                        پیش‌فرض
                      </Badge>
                    )}
                  </span>
                  <span className="flex items-center gap-1">
                    {!a.default && (
                      <button
                        type="button"
                        onClick={() =>
                          setAddresses((prev) =>
                            prev.map((x) => ({ ...x, default: x.id === a.id })),
                          )
                        }
                        className="rounded-lg px-2 py-1 text-[11px] text-muted-foreground transition-colors hover:text-foreground"
                      >
                        پیش‌فرض کن
                      </button>
                    )}
                    <button
                      type="button"
                      aria-label={`حذف نشانی ${a.label}`}
                      onClick={() => setAddresses((prev) => prev.filter((x) => x.id !== a.id))}
                      className="grid size-7 place-items-center rounded-full text-muted-foreground transition-colors hover:text-destructive"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </span>
                </div>
                <p className="mt-2 text-[11px] leading-6 text-muted-foreground">{a.detail}</p>
                <p className="mt-1 text-[11px] text-muted-foreground tnum">کد پستی: {a.postal}</p>
              </li>
            ))}
          </ul>

          <motion.div className="mt-4 space-y-2.5 rounded-2xl border border-dashed border-border p-4">
            <Input
              placeholder="برچسب (مثلاً خانه‌ی پدری)"
              value={draftLabel}
              onChange={(e) => setDraftLabel(e.target.value)}
              className="rounded-xl text-[11.5px]"
            />
            <Input
              placeholder="نشانی کامل"
              value={draftDetail}
              onChange={(e) => setDraftDetail(e.target.value)}
              className="rounded-xl text-[11.5px]"
            />
            <Button
              variant="glass"
              size="sm"
              className="gap-2"
              onClick={() => {
                if (draftLabel.trim().length < 2 || draftDetail.trim().length < 8) {
                  toast.error("برچسب و نشانی کامل را وارد کنید");
                  return;
                }
                setAddresses((prev) => [
                  ...prev,
                  {
                    id: `a${prev.length + 1}-${Date.now()}`,
                    label: draftLabel.trim(),
                    detail: draftDetail.trim(),
                    postal: "—",
                  },
                ]);
                setDraftLabel("");
                setDraftDetail("");
                toast.success("نشانی افزوده شد");
              }}
            >
              <MapPin className="size-3.5" />
              افزودن نشانی
            </Button>
          </motion.div>
        </Panel>
      </div>
    </div>
  );
}
