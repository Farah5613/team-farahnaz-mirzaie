import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db.factory';

export async function GET() {
  try {
    const db = getDatabase();
    
    // تست کردن یکی از متدها برای نمایش کارکرد
    const users = await db.getAllUsers();
    
    return NextResponse.json({
      status: 'success',
      currentDatabase: process.env.DATABASE_PROVIDER || 'couchdb',
      message: 'CRUD Operations are fully implemented!',
      sampleData: users
    });
  } catch (error) {
    const err = error as Error;
    return NextResponse.json({ status: 'error', message: err.message }, { status: 500 });
  }
}