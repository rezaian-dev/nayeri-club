// 🧭 Floating glass tab bar with haptic-ready buttons.
import { BookIcon, MailIcon, UserIcon, WatchIcon } from "./icons";

export type Tab = "shop" | "journal" | "contact" | "account";

const tabs: { id: Tab; label: string; Icon: typeof WatchIcon }[] = [
  { id: "shop", label: "مجموعه", Icon: WatchIcon },
  { id: "journal", label: "ژورنال", Icon: BookIcon },
  { id: "contact", label: "تماس", Icon: MailIcon },
  { id: "account", label: "حساب", Icon: UserIcon },
];

type Props = { active: Tab; onChange: (tab: Tab) => void };

export function TabBar({ active, onChange }: Props) {
  return (
    <nav className="glass glass--strong tabbar" aria-label="بخش‌های اصلی">
      {tabs.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          aria-current={active === id ? "page" : undefined}
          onClick={() => onChange(id)}
        >
          <Icon />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}
