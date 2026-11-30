import { IDatabase } from './db.interface';

export class PostgresRepository implements IDatabase {
  // در آینده با نصب درایور postgres، اینجا به دیتابیس وصل می‌شویم
  // private pool: any;

  constructor() {
    // this.pool = new Pool({ connectionString: process.env.DATABASE_URL_POSTGRES });
  }

  async getUser(id: string) {
    return { id, status: 'Connected to PostgreSQL via Custom Adapter' };
  }

  async createUser(data: Record<string, unknown>) {
    return { ...data, id: 'postgres_id' };
  }
}
