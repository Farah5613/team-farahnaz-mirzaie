import { IDatabase } from './db.interface';

export class MongoDBRepository implements IDatabase {
  // در آینده با نصب درایور mongodb، اینجا به دیتابیس وصل می‌شویم
  // private client: any;

  constructor() {
    // this.client = new MongoClient(process.env.DATABASE_URL_MONGODB || '');
  }

  async getUser(id: string) {
    return { id, status: 'Connected to MongoDB via Native Driver' };
  }

  async createUser(data: Record<string, unknown>) {
    return { ...data, id: 'mongo_id' };
  }
}
