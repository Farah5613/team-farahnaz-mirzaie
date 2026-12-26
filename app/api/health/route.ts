import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db.factory';

export const dynamic = 'force-dynamic';

async function pingHealthchecks(suffix: '' | '/fail' = '') {
  const pingUrl = process.env.HEALTHCHECKS_PING_URL;
  if (!pingUrl) return;

  try {
    await fetch(`${pingUrl}${suffix}`, {
      method: 'GET',
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    // خطای پینگ نباید سلامت endpoint را خراب کند
  }
}

export async function GET() {
  const startedAt = Date.now();
  const provider = process.env.DATABASE_PROVIDER || 'couchdb';

  try {
    const db = getDatabase();
    await db.getAllUsers();

    await pingHealthchecks('');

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
    await pingHealthchecks('/fail');

    return NextResponse.json(
      {
        status: 'error',
        database: {
          provider,
          connected: false,
        },
        timestamp: new Date().toISOString(),
        message: error instanceof Error ? error.message : 'Database connection failed',
      },
      { status: 503 }
    );
  }
}