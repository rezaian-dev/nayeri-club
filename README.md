# نیری کلاب

![بنر نیری کلاب](docs/banner.png)

> فروشگاه ساعت لوکس با رابط شیشه‌ای، داشبورد ادمین راست‌به‌چپ، API با Express 5 و اپلیکیشن اندروید با Capacitor.

[![Next.js](https://img.shields.io/badge/Next.js-16.5-black?logo=nextdotjs)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Express](https://img.shields.io/badge/Express-5.3-000000?logo=express)](https://expressjs.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-7.x-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com)
[![Better Auth](https://img.shields.io/badge/Better%20Auth-1.7-7C3AED)](https://www.better-auth.com)
[![Capacitor](https://img.shields.io/badge/Capacitor-9-119EFF?logo=capacitor&logoColor=white)](https://capacitorjs.com)

---

## معرفی

نیری کلاب یک اپلیکیشن کامل برای فروشگاه آنلاین ساعت‌های لوکس است و از چهار بخش تشکیل شده است:

- **وب‌سایت فروشگاه (Next.js App Router):** کالکشن‌ها، صفحه‌ی جزئیات محصول، ژورنال، فرم تماس و ناحیه‌ی حساب کاربری.
- **داشبورد ادمین:** رابط Ant Design با جهت راست‌به‌چپ و زبان `fa_IR`. دسترسی آن در سمت سرور و بر اساس نقش کاربر بررسی می‌شود.
- **API با Express 5:** سرویس مستقل برای کاتالوگ، پیام‌های تماس و داده‌ی حساب کاربری. اپلیکیشن موبایل از همین API استفاده می‌کند.
- **اپلیکیشن اندروید (Capacitor 9 + Vite + React):** همان کاتالوگ و جریان‌های حساب کاربری، به‌همراه اسپلش بومی، لرزش لمسی و کاتالوگ آفلاین.

## قابلیت‌ها

| بخش | ویژگی‌ها |
| --- | --- |
| طراحی | تم Iris Liquid Glass، حالت روشن و تیره، پشتیبانی از کاهش حرکت، واکنش‌گرا از ۳۲۰ پیکسل تا دسکتاپ |
| فروشگاه | فیلتر کالکشن، جستجو، مرتب‌سازی قیمت، جزئیات محصول، مقالات ژورنال، breadcrumb، متادیتای SEO، sitemap و robots |
| احراز هویت | Better Auth با آداپتور MongoDB، ورود با ایمیل و رمز، کوکی نشست در وب و توکن bearer در موبایل |
| ادمین | داشبورد، محصولات، سفارش‌ها، پیام‌ها، ژورنال و تنظیمات؛ همه پشت بررسی نقش در سرور |
| API | مسیرهای JSON با نسخه‌ی مشخص، اعتبارسنجی با zod، پیام‌های خطای فارسی، هدرهای helmet، فهرست مجاز CORS و محدودیت نرخ |
| موبایل | پوسته‌ی Capacitor، نوار تب پایین، صفحات محصول و ژورنال، ورود، کاتالوگ آفلاین |

## معماری

```
                 ┌────────────────────────┐
  مرورگر ────────▶│  Next.js 16 (وب)       │──┐
                 │  RSC + route handlers  │  │
                 └────────────────────────┘  │   ┌──────────────┐
                                             ├──▶│   MongoDB    │
                 ┌────────────────────────┐  │   │   (Atlas)    │
  اپ اندروید ────▶│  Express 5 API         │──┘   └──────────────┘
  (Capacitor)    │  Better Auth (bearer)  │
                 └────────────────────────┘
```

- **Server Component پیش‌فرض است.** Client Component فقط برای بخش‌های تعاملی استفاده می‌شود، مثل دکمه‌ی تم، فرم‌ها، داک موبایل و لیست انتخاب.
- **یک لایه‌ی داده.** داده‌ی کاتالوگ در `src/lib/data` قرار دارد. API و اپ موبایل از همین ماژول استفاده می‌کنند، پس وب، API و اپ همیشه همگام می‌مانند.
- **یک مدل احراز هویت.** Better Auth مجموعه‌های `nayeri_*` را مدیریت می‌کند. وب از کوکی HTTP-only استفاده می‌کند و اپ اندروید توکن را از هدر `set-auth-token` می‌گیرد.

## ساختار پوشه‌ها

```
nayeri/
├── src/
│   ├── app/                 # مسیرها، layoutها، متادیتا و route handlers
│   │   ├── (store)/         # گروه مسیر فروشگاه (layout و اجزای مشترک)
│   │   ├── admin/           # داشبورد ادمین (با بررسی سمت سرور)
│   │   └── api/             # route handler های Better Auth و تماس
│   ├── components/          # ui · layout · sections · product · account · admin · decor · motion
│   ├── lib/                 # db، auth، data، validations، محدودیت نرخ و ابزارها
│   ├── hooks/               # هوک‌های مشترک سمت کلاینت
│   ├── styles/              # استایل حرکت (در globals.css وارد می‌شود)
│   └── proxy.ts             # دروازه‌ی لبه برای /admin (فقط حضور کوکی را بررسی می‌کند)
├── server/
│   ├── src/                 # کارخانه‌ی اپ Express 5، مسیرها، پل Better Auth و نقطه‌ی ورود
│   └── test/                # مجموعه‌ی تست API با node:test
├── mobile/                  # اپ Capacitor (Vite + React) و پروژه‌ی بومی اندروید
├── public/images/           # تصاویر ایستا
├── next.config.ts           # هدرهای امنیتی، مسیرهای typed و تنظیمات بیلد
└── package.json
```

## فناوری‌ها

| لایه | فناوری | توضیح |
| --- | --- | --- |
| فریم‌ورک وب | Next.js 16.5 (App Router) | بیلد با Turbopack، مسیرهای typed و `proxy.ts` |
| رابط کاربری | React 19.3، Tailwind CSS 4.3، Motion 15 | توکن‌های طراحی در `globals.css` |
| رابط ادمین | Ant Design 6.7 | راست‌به‌چپ، زبان `fa_IR` و ارقام فارسی |
| فرم و اعتبارسنجی | React Hook Form 7.94، zod 4.6 | یک اسکیما برای وب و API |
| احراز هویت | Better Auth 1.7 + `@better-auth/mongo-adapter` | ورود با ایمیل و رمز، افزونه‌ی bearer برای موبایل |
| پایگاه داده | MongoDB driver 7.x | پیشنهاد: MongoDB Atlas |
| API | Express 5.3، cors 2، helmet 9، express-rate-limit 8 | در توسعه با `tsx` اجرا می‌شود |
| موبایل | Capacitor 9، Vite 8، React 19 | هدف: Android SDK 37، حداقل SDK 26 |
| کیفیت | TypeScript 5.9 (strict)، ESLint 10، node:test | `tsc --noEmit` و `eslint` دروازه‌ی کیفیت هستند |

## راه‌اندازی

### پیش‌نیازها

- Node.js نسخه‌ی **۲۲.۱۸ یا بالاتر** (پروژه روی ۲۰.۲۰ هم اجرا می‌شود، ولی ESLint 10 هشدار `EBADENGINE` نشان می‌دهد).
- پایگاه داده‌ی MongoDB (MongoDB Atlas در تست‌ها استفاده شده است).
- برای اندروید: JDK 21، Android SDK با پلتفرم 37.0، و Node 24 برای CLI کپاسیتور.

### نصب و اجرا

```bash
npm ci                               # نصب وابستگی‌های وب و API
npm run dev                          # وب‌سایت روی http://localhost:3000
npm run api                          # API روی http://localhost:4000
cd mobile && npm ci && npm run dev   # پیش‌نمایش موبایل روی http://localhost:5173
```

متغیرهای محیطی را در فایل `.env.local` در ریشه‌ی پروژه بسازید. این فایل در Git نادیده گرفته می‌شود و هرگز نباید وارد مخزن شود. جدول متغیرها را در بخش «پیکربندی» ببینید.

### بیلد تولیدی

```bash
npm run build && npm run start       # وب‌سایت
npm run api                          # API (در تولید پشت HTTPS اجرا شود)
cd mobile && npm run build           # خروجی ایستا در mobile/dist
```

## پیکربندی

اسرار فقط در `.env.local` (که در Git نیست) یا در تنظیمات محیطی میزبان قرار می‌گیرند.

| متغیر | الزامی | کاربرد |
| --- | --- | --- |
| `MONGODB_URI` | بله | رشته‌ی اتصال MongoDB برای وب و API |
| `BETTER_AUTH_SECRET` | بله | کلید امضای نشست‌ها. برای وب و API **باید یکسان** باشد. با `openssl rand -base64 32` بسازید |
| `BETTER_AUTH_URL` | بله | آدرس عمومی سرویس (در تولید HTTPS) |
| `BETTER_AUTH_ALLOWED_HOSTS` | بله | الگوی هاست‌های مجاز با کاما، مثلاً `api.example.com` |
| `API_PORT` | خیر | پورت API. پیش‌فرض `4000` |
| `API_CORS_ORIGINS` | خیر | مبداهای مرورگر مجاز برای API. برای اپ اندروید `https://localhost` و `capacitor://localhost` را اضافه کنید |
| `API_TRUST_PROXY` | خیر | تعداد پروکسی معکوسی که IP کلاینت از آن خوانده شود. پیش‌فرض `0` |
| `VITE_API_URL` | موقع بیلد موبایل | آدرس API که داخل بسته‌ی اندروید قرار می‌گیرد. برای نسخه‌ی انتشار باید HTTPS باشد |

## مرجع API

مسیر پایه: `/api`. همه‌ی پاسخ‌ها JSON هستند.

| متد | مسیر | احراز هویت | توضیح |
| --- | --- | --- | --- |
| `GET` | `/health` | عمومی | بررسی سلامت سرویس به‌همراه نام و زمان سرور |
| `GET` | `/collections` | عمومی | فهرست کالکشن‌ها برای فیلتر |
| `GET` | `/products` | عمومی | پارامترها: `collection`، `q`، `sort` (`featured`، `price-asc`، `price-desc`) |
| `GET` | `/products/:slug` | عمومی | یک محصول. اگر slug وجود نداشته باشد `404` |
| `GET` | `/journal` | عمومی | مقالات ژورنال |
| `GET` | `/journal/:slug` | عمومی | یک مقاله. اگر slug وجود نداشته باشد `404` |
| `POST` | `/contact` | عمومی | ارسال درخواست تماس. خطای فیلدها `422`، JSON نامعتبر `400`، موفقیت `200` همراه شماره‌ی پیگیری |
| `GET` | `/me` | نشست | پروفایل کاربر جاری |
| `GET` | `/orders` | نشست | سفارش‌های کاربر جاری |
| `POST` | `/auth/sign-up/email` | عمومی | ساخت حساب کاربری |
| `POST` | `/auth/sign-in/email` | عمومی | ورود. برای وب کوکی و برای کلاینت bearer هدر `set-auth-token` |
| `POST` | `/auth/sign-out` | نشست | پایان نشست جاری |

ساختار پاسخ خطا یکسان است: `{ "ok": false, "message": "…" }`. خطاهای اعتبارسنجی فیلد `errors` را با نام فیلد هم برمی‌گردانند.

**محدودیت نرخ:** برای `/api` هر IP در ۱۵ دقیقه حداکثر ۳۰۰ درخواست، و برای `/api/contact` در ۱۰ دقیقه حداکثر ۲۰ درخواست.

## دروازه‌های کیفیت

قبل از هر ادغام این دستورها را اجرا کنید:

```bash
./node_modules/.bin/tsc --noEmit    # بررسی نوع: وب، کد مشترک و API
npm run lint                        # ESLint برای وب
npm run api:test                    # تست‌های API (node:test + fetch)
npm run build                       # بیلد تولیدی با بررسی کامل نوع
cd mobile && npm run build          # بررسی نوع و بیلد موبایل
```

مجموعه‌ی تست API این موارد را پوشش می‌دهد: سلامت، CORS، فیلتر و مرتب‌سازی کاتالوگ، خطای ۴۰۴، اعتبارسنجی فرم تماس، ثبت‌نام و ورود با Better Auth (کوکی و bearer)، مسیرهای محافظت‌شده و جلوگیری از تعیین نقش توسط کلاینت. تست‌ها فقط حساب‌های موقت می‌سازند و آن‌ها را با ایمیل دقیق حذف می‌کنند.

## امنیت

- **هدرهای HTTP:** Content-Security-Policy، `X-Content-Type-Options: nosniff`، `frame-ancestors 'none'` همراه `X-Frame-Options: DENY`، `Referrer-Policy`، `Permissions-Policy`، COOP و HSTS در وب؛ helmet در API.
- **احراز هویت:** Better Auth با رمزهای هش‌شده، کوکی‌های `__Secure-` و HTTP-only در تولید، و توکن bearer برای موبایل. فیلد `role` از سمت کلاینت قابل تنظیم نیست.
- **مجوزدهی:** ناحیه‌ی ادمین در سمت سرور بررسی می‌شود (`src/app/admin/layout.tsx`). پروکسی لبه فقط وجود کوکی را بررسی می‌کند.
- **ورودی‌ها:** اسکیمای zod روی همه‌ی مسیرهای نوشتن، محدودیت ۳۲ کیلوبایتی بدنه در API، و پاسخ ۴۱۳ و ۴۱۵ برای بدنه‌ی بزرگ یا غیر JSON در وب.
- **اسرار:** فایل‌های `.env*` در Git نادیده گرفته می‌شوند و مخزن هیچ الگوی محیطی‌ای ندارد.

## اپ موبایل

- اسپلش بومی تا زمان بارگذاری React نمایش داده می‌شود و سپس انیمیشن برند داخل اپ ادامه می‌یابد.
- لرزش لمسی هنگام تعویض تب (فقط روی پلتفرم بومی).
- صفحات کاتالوگ اگر API تا ۳ ثانیه پاسخ ندهد، از نسخه‌ی داخلی داده استفاده می‌کنند. صفحات ورود و تماس به API نیاز دارند.
- بسته‌ی انتشار: `VITE_API_URL=https://api.example.com npm run build` و سپس `npx cap sync android` با Node 24 و `./gradlew assembleDebug` داخل `mobile/android`.

## چک‌لیست استقرار

1. API را روی HTTPS میزبانی کنید. مقادیر `MONGODB_URI`، `BETTER_AUTH_SECRET`، `BETTER_AUTH_URL`، `BETTER_AUTH_ALLOWED_HOSTS`، `API_CORS_ORIGINS` و `API_TRUST_PROXY` را تنظیم کنید (با یک پروکسی مقدار ۱).
2. IP خروجی میزبان را در Network Access پروژه‌ی MongoDB Atlas اضافه کنید.
3. وب‌سایت را با همان `MONGODB_URI` و `BETTER_AUTH_SECRET` و با `BETTER_AUTH_URL` مخصوص خودش میزبانی کنید. در Vercel این سه متغیر را برای محیط Production در Settings → Environment Variables بگذارید و سپس Redeploy کنید؛ بدون آن‌ها صفحه‌ی `/account` خطا می‌دهد.
4. بسته‌ی اندروید را با `VITE_API_URL` تولیدی بسازید.
5. `GET /api/health`، ثبت‌نام و ورود از وب، و ورود از اپ را بررسی کنید.

## محدودیت‌های شناخته‌شده

- محدودیت نرخ در حافظه‌ی هر پروسه است. برای چند نمونه‌ی سرویس باید یک store مشترک مثل Redis استفاده شود.
- درخواست‌های تماس اعتبارسنجی و تأیید می‌شوند اما هنوز ذخیره نمی‌شوند.
- سفارش‌ها، سطح‌های باشگاه و برخی پنل‌های حساب کاربری داده‌ی نمایشی دارند.
- Content-Security-Policy هنوز برای اسکریپت و استایل `'unsafe-inline'` را مجاز می‌داند. سیاست مبتنی بر nonce گام بعدی سخت‌سازی است.
- فایل APK نسخه‌ی دیباگ است. امضای انتشار به keystore خصوصی نیاز دارد که جزو مخزن نیست.

## مشارکت

1. از `main` یک شاخه بسازید.
2. از Conventional Commits با یک scope کوتاه استفاده کنید، مثلاً `feat(admin): add order filters`.
3. قبل از باز کردن Pull Request دروازه‌های کیفیت را اجرا کنید.
4. توضیح کدها کوتاه و به انگلیسی باشد. اسرار، خروجی بیلد و فایل‌های محلی ابزارها را commit نکنید.

<!-- rezaian-dev:shared-conventions -->

## Repository conventions

Shared editor, structure, quality and commit guidelines are documented in [CONTRIBUTING.md](CONTRIBUTING.md). Domain-specific content, licenses and existing public link restrictions remain unchanged.
<!-- /rezaian-dev:shared-conventions -->
