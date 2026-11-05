/**
 * داده‌های نمایشی پنل کاربری (مشتری).
 * مانند admin-data همه‌ی تاریخ‌ها قطعی و فارسی‌اند تا پررندر استاتیک پایدار بماند.
 */

export type AccountUser = {
  name: string;
  initials: string;
  email: string;
  phone: string;
  city: string;
  memberSince: string;
  tier: "نقره" | "پلاتین" | "ابسیدین";
  tierProgress: number;
  points: number;
  nextTierPoints: number;
};

export const accountUser: AccountUser = {
  name: "آرمان رضوی",
  initials: "آ.ر",
  email: "arman.razavi@example.com",
  phone: "۰۹۱۲ ۳۴۵ ۶۷۸۹",
  city: "تهران",
  memberSince: "اسفند ۱۴۰۲",
  tier: "پلاتین",
  tierProgress: 68,
  points: 2450,
  nextTierPoints: 3600,
};

export type OrderItem = {
  slug: string;
  name: string;
  qty: number;
  price: number;
};

export type OrderStep = {
  label: string;
  date: string;
  done: boolean;
};

export type AccountOrder = {
  id: string;
  date: string;
  status: "delivered" | "processing" | "service";
  statusLabel: string;
  items: OrderItem[];
  total: number;
  payment: string;
  tracking: string;
  steps: OrderStep[];
};

export const accountOrders: AccountOrder[] = [
  {
    id: "NY-10442",
    date: "۱۲ مهر ۱۴۰۵",
    status: "processing",
    statusLabel: "در حال تنظیم",
    items: [{ slug: "nayeri-solstice-lune", name: "سالستیس لون", qty: 1, price: 268_000_000 }],
    total: 268_000_000,
    payment: "انتقال پایا — بانک ملت",
    tracking: "در کارگاه: تنظیم شش‌حالته توسط مهدی کاشانی",
    steps: [
      { label: "ثبت سفارش", date: "۱۲ مهر", done: true },
      { label: "تأیید پرداخت", date: "۱۲ مهر", done: true },
      { label: "تنظیم و کنترل کیفیت", date: "۲۰ مهر", done: true },
      { label: "حکاکی و صدور شناسنامه", date: "—", done: false },
      { label: "تحویل در گالری", date: "—", done: false },
    ],
  },
  {
    id: "NY-10391",
    date: "۳ مرداد ۱۴۰۵",
    status: "delivered",
    statusLabel: "تحویل شده",
    items: [
      { slug: "nayeri-mirage-01", name: "میراژ ۰۱", qty: 1, price: 184_000_000 },
      { slug: "nayeri-tide-diver", name: "تاید دایور", qty: 1, price: 149_000_000 },
    ],
    total: 333_000_000,
    payment: " کارت اعتباری نیر‌ی کلاب",
    tracking: "تحویل شده در گالری فرشته — با وقت قبلی",
    steps: [
      { label: "ثبت سفارش", date: "۳ مرداد", done: true },
      { label: "تأیید پرداخت", date: "۳ مرداد", done: true },
      { label: "تنظیم و کنترل کیفیت", date: "۹ مرداد", done: true },
      { label: "حکاکی و صدور شناسنامه", date: "۱۱ مرداد", done: true },
      { label: "تحویل در گالری", date: "۱۶ مرداد", done: true },
    ],
  },
  {
    id: "NY-10288",
    date: "۲۸ فروردین ۱۴۰۵",
    status: "service",
    statusLabel: "در سرویس دوره‌ای",
    items: [{ slug: "nayeri-heritage-1974", name: "هریتیج ۱۹۷۴", qty: 1, price: 0 }],
    total: 0,
    payment: "پوشش گارانتی — بدون هزینه",
    tracking: "سرویس ۵ ساله‌ی حرکت NY-19H در جریان است",
    steps: [
      { label: "درخواست سرویس", date: "۲۸ فروردین", done: true },
      { label: "دریافت در گالری", date: "۳۰ فروردین", done: true },
      { label: "بازدید حرکت و شست‌وشوی قطعات", date: "۸ اردیبهشت", done: true },
      { label: "تنظیم مجدد و تست قدرت", date: "—", done: false },
      { label: "بازگشت به مشتری", date: "—", done: false },
    ],
  },
];

export type WarrantyCard = {
  serial: string;
  slug: string;
  name: string;
  purchased: string;
  expires: string;
  monthsLeft: number;
  monthsTotal: number;
  coverage: string[];
  history: { date: string; title: string; note: string }[];
};

export const warrantyCards: WarrantyCard[] = [
  {
    serial: "NY-1405-00871",
    slug: "nayeri-mirage-01",
    name: "میراژ ۰۱",
    purchased: "مرداد ۱۴۰۵",
    expires: "مرداد ۱۴۱۰",
    monthsLeft: 58,
    monthsTotal: 60,
    coverage: ["حرکت و کالیبر", "آب‌بندی و تست فشار", "تعویض واشرها", "تنظیم شش‌حالته"],
    history: [
      { date: "۱۶ مرداد ۱۴۰۵", title: "تحویل و فعال‌سازی گارانتی", note: "صدور شناسنامه‌ی دیجیتال و ثبت سریال در آرشیو" },
      { date: "۲ مهر ۱۴۰۵", title: "بازدید رایگان دقت", note: "کنترل نرخ کارکرد: ۲+ ثانیه در روز — در محدوده‌ی کرونومتر" },
    ],
  },
  {
    serial: "NY-1404-00342",
    slug: "nayeri-heritage-1974",
    name: "هریتیج ۱۹۷۴",
    purchased: "آبان ۱۴۰۴",
    expires: "آبان ۱۴۰۹",
    monthsLeft: 37,
    monthsTotal: 60,
    coverage: ["Movement", "آب‌بندی و تست فشار", "تعویض واشرها", "پرداخت مجدد قاب"],
    history: [
      { date: "۵ آبان ۱۴۰۴", title: "تحویل و فعال‌سازی گارانتی", note: "هم‌زمان با عضویت در نیر‌ی کلاب" },
      { date: "۲۸ فروردین ۱۴۰۵", title: "پذیرش سرویس دوره‌ای", note: "سرویس کامل حرکت NY-19H — پوشش گارانتی" },
    ],
  },
];

export type AccountNotification = {
  id: string;
  kind: "order" | "service" | "club" | "journal";
  title: string;
  text: string;
  time: string;
  read: boolean;
};

export const accountNotifications: AccountNotification[] = [
  {
    id: "n1",
    kind: "order",
    title: "سالستیس لون وارد مرحله‌ی حکاکی شد",
    text: "شناسنامه‌ی دیجیتال قطعه تا ۴۸ ساعت آینده در پنل شما ثبت می‌شود.",
    time: "۲ ساعت پیش",
    read: false,
  },
  {
    id: "n2",
    kind: "service",
    title: "سرویس هریتیج ۱۹۷۴ در مرحله‌ی تنظیم نهایی",
    text: "تست ذخیره‌ی انرژی ۴۸ ساعته آغاز شد؛ بازگشت قطعه حدوداً پنج روز کاری دیگر.",
    time: "دیروز",
    read: false,
  },
  {
    id: "n3",
    kind: "club",
    title: "۲۵۰ امتیاز فصل به حساب شما افزود شد",
    text: "با رسیدن به ۳٬۶۰ امتیاز، نشان ابسیدین و دسترسی به پیش‌فروش قطعات محدود فعال می‌شود.",
    time: "۳ روز پیش",
    read: false,
  },
  {
    id: "n4",
    kind: "journal",
    title: "یادداشت تازه: آناتومی یک صفحه",
    text: "هفت لایه‌ی پنهان صفحه‌های نیر‌ی، از پایه‌ی برنجی تا لاکِ بیست‌لایه.",
    time: "هفته‌ی پیش",
    read: true,
  },
  {
    id: "n5",
    kind: "order",
    title: "فاکتور سفارش NY-10391 صادر شد",
    text: "نسخه‌ی رسمی فاکتور با مهر گالری در بخش سفارش‌ها در دسترس است.",
    time: "۲ ماه پیش",
    read: true,
  },
];

export type AccountAddress = {
  id: string;
  label: string;
  detail: string;
  postal: string;
  default?: boolean;
};

export const accountAddresses: AccountAddress[] = [
  {
    id: "a1",
    label: "خانه",
    detail: "تهران، خیابان الهیه، کوچه‌ی گلستان، پلاک ۱۲، واحد ۵",
    postal: "۱۹۸۷۶۵۴۳۲۱",
    default: true,
  },
  {
    id: "a2",
    label: "دفتر کار",
    detail: "تهران، خیابان ولی‌عصر، برج نگین، طبقه‌ی ۹",
    postal: "۱۴۱۵۸۳۷۶۱۱",
  },
];

export const clubPerks = [
  "سرویس دوره‌ای رایگان هر ۲۴ ماه",
  "دعوت به پیش‌گشایی مجموعه‌های محدود",
  "مشاوره‌ی خصوصی تنظیم بند و سایز",
  "اولویت در صف تعمیرات کارگاه",
];
