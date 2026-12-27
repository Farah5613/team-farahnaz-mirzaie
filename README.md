# Luxury & Sports Car Gallery (Car Management Web App)

A modern web application built with `Next.js` for managing a luxury and sports car gallery, featuring full **CRUD** operations, **multi-database architecture**, **Redis caching**, and **Healthchecks.io monitoring**.

---

## Features

- **Multi-Database Architecture (Factory Pattern)** — Switch between 4 database providers via `DATABASE_PROVIDER` using `lib/db.interface.ts` and `lib/db.factory.ts`:
  - `couchdb` (default)
  - `mysql`
  - `postgres`
  - `mongodb`
- **Redis Caching** — `GET` responses are cached with a 5-minute TTL (reducing latency from ~400ms to ~15ms). Any `POST`, `PUT`, or `DELETE` request invalidates the relevant cache automatically.
- **Health Monitoring (`Healthchecks.io`)** — The `GET /api/health` endpoint checks active database connectivity, sends a success ping on `200 OK`, and sends a `/fail` ping on `503 Service Unavailable`.

## Requirements and Installation

### Prerequisites

- `Node.js` (v18 or higher)
- `Docker` and `Docker Compose`

### Setup

1. Clone the repository: `git clone [https://github.com/Farah5613/team-farahnaz-mirzaie.git](https://github.com/Farah5613/team-farahnaz-mirzaie.git)`
2. Navigate to the project directory: `cd team-farahnaz-mirzaie`
3. Install dependencies: `npm install`
4. Start database and Redis containers: `docker compose up -d`
5. Run the development server: `npm run dev`

### Environment Variables

Create a `.env.local` file in the root directory (never commit this file to Git):

| Variable | Description |
|----------|-------------|
| `DATABASE_PROVIDER` | Active database: `couchdb`, `mysql`, `postgres`, or `mongodb` |
| `DATABASE_URL_POSTGRES` | Connection string when using `postgres` |
| `HEALTHCHECKS_PING_URL` | Your `Healthchecks.io` ping URL (`[https://hc-ping.com/YOUR-CHECK-UUID](https://hc-ping.com/YOUR-CHECK-UUID)`) |

## Usage

After starting the server, open `http://localhost:3000` in your browser. To test the health endpoint, run `curl -i http://localhost:3000/api/health`.

> **Note:** If `HEALTHCHECKS_PING_URL` is configured, healthy checks return `200 OK` and unreachable database checks return `503 Service Unavailable` with a `/fail` ping.

### Project Status

- [x] Full CRUD car management API (`app/api/cars`)
- [x] Multi-database support (`couchdb`, `mysql`, `postgres`, `mongodb`)
- [x] Redis caching layer (`lib/redis.ts`)
- [x] `Healthchecks.io` monitoring (`app/api/health/route.ts`)
- [ ] Optional personal portfolio / online resume page

## Contributing

Contributions are welcome. Please open a Pull Request from a dedicated feature branch.

## License

This project is intended for educational and portfolio purposes.

## Contact

- GitHub: [Farah5613/team-farahnaz-mirzaie](https://github.com/Farah5613/team-farahnaz-mirzaie)

---

<div dir="rtl">

# گالری خودروهای لوکس و اسپرت (وب‌اپلیکیشن مدیریت خودرو)

یک وب‌اپلیکیشن مدرن ساخته شده با `Next.js` برای مدیریت گالری خودروهای لوکس و اسپرت، دارای عملیات کامل **CRUD**، **معماری چند دیتابیسی**، **کشینگ با `Redis`** و **مانیتورینگ `Healthchecks.io`**.

## ویژگی‌ها

- **معماری چند دیتابیسی (الگوی Factory)** — پشتیبانی از ۴ دیتابیس مختلف از طریق `lib/db.interface.ts` و `lib/db.factory.ts` با تنظیم متغیر `DATABASE_PROVIDER`:
  - `couchdb` (پیش‌فرض)
  - `mysql`
  - `postgres`
  - `mongodb`
- **کشینگ با `Redis`** — پاسخ‌های `GET` به مدت ۵ دقیقه کش می‌شوند (کاهش زمان پاسخ از حدود ۴۰۰ میلی‌ثانیه به حدود ۱۵ میلی‌ثانیه) و با هر تغییر (`POST`، `PUT`، `DELETE`) کش مربوطه به‌صورت خودکار پاک‌سازی می‌شود.
- **مانیتورینگ سلامت (`Healthchecks.io`)** — مسیر `GET /api/health` اتصال دیتابیس فعال را بررسی می‌کند؛ در حالت سالم `200 OK` و پینگ موفقیت می‌فرستد و در صورت خطا `503 Service Unavailable` و پینگ `/fail` ارسال می‌کند.

## پیش‌نیازها و نصب

- `Node.js` (نسخه ۱۸ یا بالاتر)
- `Docker` و `Docker Compose`

مراحل اجرا:

1. کلون کردن مخزن: `git clone [https://github.com/Farah5613/team-farahnaz-mirzaie.git](https://github.com/Farah5613/team-farahnaz-mirzaie.git)`
2. ورود به پوشه‌ی پروژه: `cd team-farahnaz-mirzaie`
3. نصب وابستگی‌ها: `npm install`
4. اجرای کانتینرهای دیتابیس و ردیس: `docker compose up -d`
5. اجرای سرور توسعه: `npm run dev`

### متغیرهای محیطی

یک فایل `.env.local` در ریشه‌ی پروژه بسازید (این فایل را در Git کامیت نکنید):

| متغیر | توضیح |
|-------|-------|
| `DATABASE_PROVIDER` | نوع دیتابیس فعال: `couchdb`، `mysql`، `postgres` یا `mongodb` |
| `DATABASE_URL_POSTGRES` | آدرس اتصال هنگام استفاده از `postgres` |
| `HEALTHCHECKS_PING_URL` | لینک پینگ اختصاصی شما در `Healthchecks.io` |

## نحوه استفاده

پس از اجرای سرور، آدرس `http://localhost:3000` را در مرورگر باز کنید و برای تست مسیر سلامت دستور `curl -i http://localhost:3000/api/health` را بزنید.

> **نکته:** خطای احتمالی در ارسال پینگ به‌صورت غیرمسدودکننده مدیریت می‌شود تا عملکرد اصلی `/api/health` مختل نشود.

### وضعیت پروژه

- [x] APIهای مدیریت خودرو (`app/api/cars`)
- [x] پشتیبانی از ۴ دیتابیس (`couchdb`، `mysql`، `postgres`، `mongodb`)
- [x] لایه‌ی کشینگ `Redis` (`lib/redis.ts`)
- [x] مانیتورینگ `Healthchecks.io` (`app/api/health/route.ts`)
- [ ] صفحه‌ی اختیاری رزومه آنلاین

## مشارکت

برای مشارکت در پروژه، لطفاً تغییرات خود را روی یک شاخه‌ی جداگانه انجام دهید و Pull Request باز کنید.

## مجوز

این پروژه برای اهداف آموزشی و نمونه‌کار تهیه شده است.

## راه ارتباطی

- مخزن GitHub: [Farah5613/team-farahnaz-mirzaie](https://github.com/Farah5613/team-farahnaz-mirzaie)

</div>