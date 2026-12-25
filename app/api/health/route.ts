import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db.factory';

export const dynamic = 'force-dynamic';

export async function GET() {
  const startedAt = Date.now();
  const provider = process.env.DATABASE_PROVIDER || 'couchdb';

  try {
    const db = getDatabase();
    await db.getAllUsers();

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