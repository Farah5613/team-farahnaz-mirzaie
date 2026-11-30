import { NextResponse } from 'next/server';
import { getDatabase } from '../../../../lib/db.factory'; // مسیر نسبی

export async function GET() {
  try {
    const db = getDatabase();

    // استفاده از db برای رفع هشدار
    console.log('Database instance created:', db.constructor.name);

    return NextResponse.json({
      status: 'success',
      currentDatabase: process.env.DB_TYPE || 'couchdb',
      message: 'لایه انتزاعی با موفقیت کار می‌کند!',
    });
  } catch (error) {
    // اینجا تایپ رو ننوشتیم (پیش‌فرض unknown هست)
    // با این روش اون رو به Error تبدیل می‌کنیم که هم ESLint راضی باشه هم TS
    const err = error instanceof Error ? error : new Error(String(error));

    return NextResponse.json(
      {
        status: 'error',
        message: err.message,
      },
      { status: 500 },
    );
  }
}
