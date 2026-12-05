import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db.factory';
import { Car } from '@/lib/types';
import { redis } from '@/lib/redis';

// 🔴 این خط برای غیرفعال کردن کش Next.js اضافه شده است
export const dynamic = 'force-dynamic';

// 1. دریافت لیست (GET)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '10', 10);
    const skip = (page - 1) * limit;

    const cacheKey = `cars:page:${page}:limit:${limit}`;

    try {
      const cachedData = await redis.get(cacheKey);
      if (cachedData) {
        console.log(`✅ [CACHE HIT] Data fetched from Redis for page ${page}`);
        return NextResponse.json(JSON.parse(cachedData));
      }
    } catch {}

    const db = getDatabase();
    console.log(`❌ [CACHE MISS] Reading from ${process.env.DATABASE_PROVIDER || 'couchdb'} for page ${page}...`);

    const allCars = (await db.getAllUsers()) as Car[];
    const totalCars = allCars.length;
    const paginatedCars = allCars.slice(skip, skip + limit);

    const responseData = {
      cars: paginatedCars,
      totalPages: Math.ceil(totalCars / limit),
      currentPage: page,
      totalCars,
    };

    try {
      await redis.set(cacheKey, JSON.stringify(responseData), 'EX', 300);
      console.log(`💾 Data saved to Redis Cache for page ${page}`);
    } catch {}

    return NextResponse.json(responseData);
  } catch (error) {
    console.error('GET /api/cars error:', error);
    return NextResponse.json({ error: 'Failed to load cars data' }, { status: 500 });
  }
}

// 2. ثبت ماشین جدید (POST)
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const db = getDatabase();
    
    // 🔴 لاگ برای دیدن دیتای ورودی
    console.log("📥 DATA TO DB:", body); 

    const response = await db.createUser(body);
    
    // 🔴 لاگ برای دیدن پاسخ دیتابیس
    console.log("📤 DB RESPONSE:", response);

    try {
      const keys = await redis.keys('cars:page:*');
      if (keys.length > 0) await redis.del(...keys);
    } catch {}

    return NextResponse.json({ success: true, response });
  } catch (error) {
    console.error('POST /api/cars error:', error);
    return NextResponse.json({ error: 'Failed to create car' }, { status: 500 });
  }
}

// 3. ویرایش ماشین (PUT)
export async function PUT(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const id = (body._id || body.id) as string;

    if (!id) {
      return NextResponse.json({ error: 'id is required' }, { status: 400 });
    }

    const db = getDatabase();
    const response = await db.updateUser(id, body);

    try {
      const keys = await redis.keys('cars:page:*');
      if (keys.length > 0) await redis.del(...keys);
    } catch {}

    return NextResponse.json({ success: true, response });
  } catch (error) {
    console.error('PUT /api/cars error:', error);
    return NextResponse.json({ error: 'Failed to update car' }, { status: 500 });
  }
}

// 4. حذف ماشین (DELETE)
export async function DELETE(
  request: Request,
  context: { params: Promise<{ id?: string }> }
) {
  try {
    const { searchParams } = new URL(request.url);
    const params = await context.params;
    const id = params?.id || searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    const db = getDatabase();
    const response = await db.deleteUser(id);

    try {
      const keys = await redis.keys('cars:page:*');
      if (keys.length > 0) await redis.del(...keys);
    } catch {}

    return NextResponse.json({ success: true, response });
  } catch (error) {
    console.error('DELETE /api/cars error:', error);
    return NextResponse.json({ error: 'Failed to delete car' }, { status: 500 });
  }
}