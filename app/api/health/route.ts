import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db.factory';

export const dynamic = 'force-dynamic';

async function pingHealthchecks(suffix = '') {
  const baseUrl = process.env.HEALTHCHECKS_PING_URL?.trim();
  if (!baseUrl) return;

  const cleanUrl = baseUrl.replace(/\/+$/, '');
  const targetUrl = suffix ? `${cleanUrl}/${suffix}` : cleanUrl;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3000);

  try {
    await fetch(targetUrl, {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal,
    });
  } catch {
    // خطای شبکه در پینگ نباید باعث قطع شدن پاسخ اصلی health شود
  } finally {
    clearTimeout(timeout);
  }
}

export async function GET() {
  const startedAt = Date.now();
  const provider = process.env.DATABASE_PROVIDER || 'couchdb';

  try {
    const db = getDatabase();
    await db.getAllUsers();
    await pingHealthchecks();

    return NextResponse.json(
      {
        status: 'ok',
        database: {
          provider,
          connected: true,
        },
        timestamp: new Date().toISOString(),
        uptimeSeconds: Math.floor(process.uptime()),
        responseTimeMs: Date.now() - startedAt,
      },
      { status: 200 }
    );
  } catch (error) {
    await pingHealthchecks('fail');

    return NextResponse.json(
      {
        status: 'error',
        database: {
          provider,
          connected: false,
        },
        timestamp: new Date().toISOString(),
        message:
          error instanceof Error ? error.message : 'Database connection failed',
      },
      { status: 503 }
    );
  }
}
