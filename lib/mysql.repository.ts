import { IDatabase } from './db.interface';

export class MySQLRepository implements IDatabase {
  private pool: unknown;

  constructor() {
    // ...
  }

  async getUser(id: string) {
    return { id, status: 'Connected to MySQL' };
  }

  async createUser(data: Record<string, unknown>) {
    return { ...data, id: 'mysql_id' };
  }
}
