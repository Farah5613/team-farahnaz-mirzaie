import 'dotenv/config';
import { defineConfig, env } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma', // فعلاً این پیش‌فرضه
  datasource: {
    url: env('DATABASE_URL_MONGODB'), // چون داری برای مونگو generate می‌زنی
  },
});
