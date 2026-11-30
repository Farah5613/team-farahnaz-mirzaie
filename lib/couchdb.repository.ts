import { IDatabase } from './db.interface';

export class CouchDBRepository implements IDatabase {
  private db: unknown; // به جای any

  constructor() {
    // ...
  }

  async getUser(id: string) {
    return { id, status: 'Connected to CouchDB' };
  }

  // به جای any از Record استفاده می‌کنیم
  async createUser(data: Record<string, unknown>) {
    return { ...data, id: 'couch_id' };
  }
}
