import { products as catalog, journal as journalPosts } from "@/lib/data/content";

/**
 * Static, deterministic admin fixtures.
 *
 * Everything here is plain data with fixed dates (never `Date.now()`), so the
 * server and the client always render exactly the same markup — no hydration
 * mismatch, no flashing numbers, no layout shift on the first paint.
 */

export type OrderStatus = "pending" | "paid" | "shipped" | "delivered" | "canceled";
export type ProductStatus = "active" | "draft" | "archived";

export type AdminOrder = {
  id: string;
  customer: string;
  city: string;
  items: number;
  total: number;
  status: OrderStatus;
  date: string;
  channel: "وب‌سایت" | "اینستاگرام" | "واتس‌اپ" | "تلگرام" | "روبیکا";
};

export type AdminMessage = {
  id: string;
  name: string;
  handle: string;
  channel: "اینستاگرام" | "واتس‌اپ" | "تلگرام" | "روبیکا" | "فرم سایت";
  subject: string;
  excerpt: string;
  date: string;
  unread: boolean;
};

export type AdminProductRow = {
  slug: string;
  name: string;
  ref: string;
  collection: string;
  price: number;
  stock: number;
  sold: number;
  status: ProductStatus;
  rating: number;
  dialStyle: string;
  bracelet: string;
  accent: string;
  dial: string;
  dialect: string;
};

export const statusLabels: Record<OrderStatus, string> = {
  pending: "در انتظار پرداخت",
  paid: "پرداخت‌شده",
  shipped: "ارسال‌شده",
  delivered: "تحویل‌شده",
  canceled: "لغو‌شده",
};

export const productStatusLabels: Record<ProductStatus, string> = {
  active: "فعال",
  draft: "پیش‌نویس",
  archived: "بایگانی",
};

export const monthLabels = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
];

/** فروش ماهانه (میلیون تومان) */
export const revenueSeries = [
  412, 468, 441, 529, 588, 552, 631, 704, 668, 742, 811, 894,
];

/** بازدید ماهانه (هزار) */
export const trafficSeries = [
  61, 68, 64, 79, 88, 84, 96, 112, 108, 121, 134, 149,
];

export const kpis = [
  {
    key: "revenue",
    label: "فروش این ماه",
    value: 894,
    unit: "میلیون تومان",
    delta: 10.2,
    hint: "در مقایسه با آبان",
    spark: revenueSeries.slice(-8),
  },
  {
    key: "orders",
    label: "سفارش‌ها",
    value: 128,
    unit: "سفارش",
    delta: 6.4,
    hint: "۹ سفارش امروز",
    spark: [14, 18, 16, 22, 19, 27, 24, 31],
  },
  {
    key: "aov",
    label: "میانگین سبد",
    value: 69.8,
    unit: "میلیون تومان",
    delta: 2.1,
    hint: "هدف: ۷۵ میلیون",
    spark: [61, 63, 62, 66, 65, 68, 67, 70],
  },
  {
    key: "conversion",
    label: "نرخ تبدیل",
    value: 3.4,
    unit: "درصد",
    delta: -0.6,
    hint: "بازدید: ۱۴۹ هزار",
    spark: [3.9, 3.8, 3.7, 3.6, 3.6, 3.5, 3.5, 3.4],
  },
];

export const categoryMix = [
  { label: "کلاسیک", value: 38, color: "var(--iris)" },
  { label: "اسکلتون", value: 26, color: "var(--aqua)" },
  { label: "اسپرت", value: 22, color: "var(--orchid)" },
  { label: "میراث", value: 14, color: "var(--muted-foreground)" },
];

export const orders: AdminOrder[] = [
  { id: "NY-1042", customer: "سارا مؤتمنی", city: "تهران", items: 1, total: 214_000_000, status: "paid", date: "۱۴۰۵/۰۸/۱۲", channel: "وب‌سایت" },
  { id: "NY-1041", customer: "کامران راد", city: "اصفهان", items: 2, total: 388_000_000, status: "shipped", date: "۱۴۰۵/۰۸/۱۲", channel: "اینستاگرام" },
  { id: "NY-1040", customer: "نگار سلطانی", city: "شیراز", items: 1, total: 96_500_000, status: "pending", date: "۱۴۰۵/۰۸/۱۱", channel: "واتس‌اپ" },
  { id: "NY-1039", customer: "آرش نیک‌پور", city: "تبریز", items: 1, total: 184_000_000, status: "delivered", date: "۱۴۰۵/۰۸/۱۱", channel: "وب‌سایت" },
  { id: "NY-1038", customer: "مریم کیانی", city: "مشهد", items: 3, total: 452_000_000, status: "paid", date: "۱۴۰۵/۰۸/۱۰", channel: "تلگرام" },
  { id: "NY-1037", customer: "سعید امیری", city: "کرج", items: 1, total: 112_000_000, status: "canceled", date: "۱۴۰۵/۰۸/۱۰", channel: "روبیکا" },
  { id: "NY-1036", customer: "الهه شریفی", city: "تهران", items: 1, total: 268_000_000, status: "delivered", date: "۱۴۰۵/۰۸/۰۹", channel: "وب‌سایت" },
  { id: "NY-1035", customer: "بابک حیدری", city: "رشت", items: 2, total: 305_000_000, status: "shipped", date: "۱۴۰۵/۰۸/۰۹", channel: "اینستاگرام" },
  { id: "NY-1034", customer: "شیما فراهانی", city: "قم", items: 1, total: 88_000_000, status: "paid", date: "۱۴۰۵/۰۸/۰۸", channel: "وب‌سایت" },
  { id: "NY-1033", customer: "پویا سرمدی", city: "اهواز", items: 1, total: 142_000_000, status: "delivered", date: "۱۴۰۵/۰۸/۰۸", channel: "واتس‌اپ" },
  { id: "NY-1032", customer: "لیلا بهرامی", city: "یزد", items: 2, total: 219_000_000, status: "pending", date: "۱۴۰۵/۰۸/۰۷", channel: "وب‌سایت" },
  { id: "NY-1031", customer: "فرزاد جوادی", city: "کرمان", items: 1, total: 174_000_000, status: "shipped", date: "۱۴۰۵/۰۸/۰۷", channel: "تلگرام" },
];

export const messages: AdminMessage[] = [
  {
    id: "MSG-318",
    name: "سارا مؤتمنی",
    handle: "@sara.m",
    channel: "اینستاگرام",
    subject: "درباره‌ی میراژ ۰۱",
    excerpt: "سلام، بند فولادی میراژ ۰۱ جدا فروخته می‌شود؟ روی مچ ۱۵ سانتی خوب می‌نشیند؟",
    date: "۱۴۰۵/۰۸/۱۲ — ۱۴:۲۲",
    unread: true,
  },
  {
    id: "MSG-317",
    name: "کامران راد",
    handle: "+98 912 000 0000",
    channel: "واتس‌اپ",
    subject: "پیگیری ارسال",
    excerpt: "سفارش NY-1041 را برای فردا صبح هماهنگ می‌کنید؟ آدرس را در واتس‌اپ فرستادم.",
    date: "۱۴۰۵/۰۸/۱۲ — ۱۱:۰۵",
    unread: true,
  },
  {
    id: "MSG-316",
    name: "مریم کیانی",
    handle: "@maryam.k",
    channel: "تلگرام",
    subject: "درخواست حکاکی",
    excerpt: "امکان حکاکی تاریخ روی پشت قاب هست؟ می‌خواهم «۱۳۵۲—۱۴۰۵» نوشته شود.",
    date: "۱۴۰۵/۰۸/۱۱ — ۱۹:۴۰",
    unread: false,
  },
  {
    id: "MSG-315",
    name: "آرش نیک‌پور",
    handle: "@arash.np",
    channel: "روبیکا",
    subject: "استعلام گارانتی",
    excerpt: "کارت گارانتی پنج‌ساله با نام من صادر شده یا باید حضوری مراجعه کنم؟",
    date: "۱۴۰۵/۰۸/۱۱ — ۱۰:۱۲",
    unread: false,
  },
  {
    id: "MSG-314",
    name: "نگار سلطانی",
    handle: "فرم سایت",
    channel: "فرم سایت",
    subject: "نوبت دیدار حضوری",
    excerpt: "برای شنبه ساعت ۱۷ وقت دیدار در گالری تجریش دارید؟ برای دو نفر.",
    date: "۱۴۰۵/۰۸/۱۰ — ۲۱:۳۰",
    unread: true,
  },
  {
    id: "MSG-313",
    name: "بابک حیدری",
    handle: "@babak.hd",
    channel: "اینستاگرام",
    subject: "مقایسه‌ی دو کالیبر",
    excerpt: "تفاوت کالیبر NY-21 و NY-24 در ذخیره‌ی انرژی و دقت روزانه چقدر است؟",
    date: "۱۴۰۵/۰۸/۱۰ — ۰۹:۱۵",
    unread: false,
  },
  {
    id: "MSG-312",
    name: "شیما فراهانی",
    handle: "+98 901 000 0000",
    channel: "واتس‌اپ",
    subject: "تعویض بند",
    excerpt: "بند چرمی ساعت قدیمی‌ام پوسیده؛ بند اصلی موجود دارید؟",
    date: "۱۴۰۵/۰۸/۰۹ — ۱۶:۴۸",
    unread: false,
  },
  {
    id: "MSG-311",
    name: "پویا سرمدی",
    handle: "@pooya.s",
    channel: "تلگرام",
    subject: "همکاری با گالری",
    excerpt: "برای نمایشگاه ساعت در اهواز دنبال اسپانسر هستیم؛ شرایط همکاری چیست؟",
    date: "۱۴۰۵/۰۸/۰۹ — ۱۲:۰۲",
    unread: false,
  },
];

export const productRows: AdminProductRow[] = catalog.map((product, index) => ({
  slug: product.slug,
  name: product.name,
  ref: product.ref,
  collection: product.collection,
  price: product.price,
  stock: [4, 0, 7, 2, 11, 3, 0, 5][index] ?? 6,
  sold: [42, 18, 31, 9, 57, 24, 12, 36][index] ?? 15,
  status: (["active", "active", "active", "draft", "active", "active", "archived", "active"] as ProductStatus[])[index] ?? "active",
  rating: [4.9, 4.7, 4.8, 4.6, 5, 4.8, 4.5, 4.9][index] ?? 4.8,
  dialStyle: product.dialStyle,
  bracelet: product.bracelet,
  accent: product.palette.accent,
  dial: product.palette.dial,
  dialect: product.palette.dialEdge,
}));

export type JournalStatus = "published" | "draft";

export const journalRows: {
  slug: string;
  title: string;
  category: string;
  reading: string;
  date: string;
  status: JournalStatus;
  views: number;
}[] = journalPosts.map((post, index) => ({
  slug: post.slug,
  title: post.title,
  category: post.category,
  reading: post.reading,
  date: post.date,
  status: index === journalPosts.length - 1 ? "draft" : "published",
  views: [1842, 1207, 640][index] ?? 420,
}));

export const activity = [
  { id: 1, icon: "order", title: "سفارش NY-1042 پرداخت شد", meta: "سارا مؤتمنی — ۲۱۴ میلیون تومان", time: "۹ دقیقه پیش" },
  { id: 2, icon: "message", title: "پیام تازه در اینستاگرام", meta: "@sara.m درباره‌ی میراژ ۰۱", time: "۲۴ دقیقه پیش" },
  { id: 3, icon: "stock", title: "موجودی «آبسیدین ۰۴» صفر شد", meta: "هشدار انبار — نیاز به تأمین", time: "۱ ساعت پیش" },
  { id: 4, icon: "product", title: "کالکشن میراث ۱۴۰۵ پیش‌نویس شد", meta: "۳ قطعه آماده‌ی بازبینی", time: "۳ ساعت پیش" },
  { id: 5, icon: "message", title: "پیام تازه در واتس‌اپ", meta: "کامران راد — پیگیری ارسال", time: "۴ ساعت پیش" },
];

export const inventoryAlerts = productRows
  .filter((row) => row.stock <= 3)
  .map((row) => ({ ...row, severity: row.stock === 0 ? "critical" : "low" }));
