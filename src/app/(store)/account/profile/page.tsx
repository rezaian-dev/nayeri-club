import type { Metadata } from "next";

import { ProfileForm } from "@/components/account/profile-form";

export const metadata: Metadata = { title: "پروفایل و تنظیمات — پنل کاربری" };

export default function AccountProfilePage() {
  return <ProfileForm />;
}
