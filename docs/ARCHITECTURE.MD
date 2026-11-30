# Multi-Database Architecture & Tech Stack

This document outlines the architecture, tools, and design patterns used to implement multi-database support in this Next.js application.

---

## Tech Stack

The following technologies and drivers have been selected to build this system:

| Category                 | Technology / Tool      |
| :----------------------- | :--------------------- |
| **Frontend**             | Next.js                |
| **Language**             | TypeScript             |
| **SQL ORM**              | Drizzle ORM            |
| **MySQL Driver**         | `mysql2`               |
| **PostgreSQL Driver**    | `postgres`             |
| **MongoDB Driver**       | MongoDB Native Driver  |
| **CouchDB Driver**       | Nano                   |
| **Validation**           | Zod                    |
| **Database Abstraction** | Custom Adapter Pattern |

---

## Architecture Design

> We implemented the **Custom Adapter Pattern** to support multiple databases without changing the core application logic. All four databases are configured and ready, but **only one** will be active at runtime based on the environment variable.

### How it works

1. **The Interface:** We define a common contract (`IDatabase`) that dictates what methods every database must implement.
2. **The Repositories:** For each database, a specific class (Adapter) is created to implement this interface using its specific driver.
3. **The Factory:** A Factory function (`db.factory.ts`) reads the environment variable and instantiates **only** the requested database adapter.

---

## Configuration Example

To switch the active database, change the `DATABASE_PROVIDER` in the `.env` file:

```env
# Available options: mysql, postgres, mongodb, couchdb
DATABASE_PROVIDER=postgres
```

---

Completed Tasks

☑ Setup Docker Compose for all 4 databases
☑ Implement Database Interface (IDatabase)
☑ Create Repository Adapters for MySQL, Postgres, Mongo, and CouchDB
☑ Implement Database Factory for dynamic switching
☑ Add architecture documentation

---

---

<div dir="rtl">

معماری چند-دیتابیسی و ابزارهای پروژه

این سند، معماری، ابزارها و الگوهای طراحی استفاده شده برای پیاده‌سازی پشتیبانی از چندین دیتابیس در این اپلیکیشن Next.js را شرح می‌دهد.

---

ابزارهای استفاده شده

تکنولوژی‌ها و درایورهای زیر برای ساخت این سیستم انتخاب شده‌اند:

دسته بندی تکنولوژی / ابزار
فرانت‌اند Next.js
زبان برنامه‌نویسی TypeScript
اورم برای SQL Drizzle ORM
درایور مای‌اس‌کیوال mysql2
درایور پستگرس postgres
درایور مونگو دی‌بی MongoDB Native Driver
درایور کاوچ دی‌بی Nano
اعتبارسنجی Zod
لایه انتزاعی دیتابیس Custom Adapter Pattern

---

طراحی معماری

ما از الگوی آداپتر سفارشی (Custom Adapter Pattern) استفاده کردیم تا بدون تغییر در منطق اصلی برنامه، از چندین دیتابیس پشتیبانی کنیم. هر چهار دیتابیس پیکربندی شده و آماده هستند، اما در زمان اجرا بر اساس متغیر محیطی، فقط یکی از آن‌ها فعال خواهد بود.

نحوه کارکرد

1. اینترفیس: ما یک قرارداد مشترک (IDatabase) تعریف می‌کنیم که مشخص می‌کند هر دیتابیس باید چه متدهایی داشته باشد.
2. ریپازیتوری‌ها: برای هر دیتابیس، یک کلاس خاص (آداپتر) ساخته می‌شود تا این اینترفیس را با استفاده از درایور مخصوص خود پیاده‌سازی کند.
3. کارخانه (Factory): یک تابع کارخانه (db.factory.ts) متغیر محیطی را می‌خواند و فقط آداپتور دیتابیس درخواست شده را ایجاد می‌کند.

---

نمونه تنظیمات

برای تغییر دیتابیس فعال، مقدار DATABASE_PROVIDER را در فایل .env تغییر دهید:

```env
# گزینه‌های موجود: mysql, postgres, mongodb, couchdb
DATABASE_PROVIDER=postgres
```

---

تسک‌های انجام شده

☑ راه‌اندازی Docker Compose برای هر ۴ دیتابیس
☑ پیاده‌سازی اینترفیس دیتابیس (IDatabase)
☑ ساخت آداپتورهای ریپازیتوری برای مای‌اس‌کیوال، پستگرس، مونگو و کاوچ دی‌بی
☑ پیاده‌سازی کارخانه دیتابیس (Factory) برای سوییچ داینامیک
☑ اضافه کردن مستندات معماری

</div
