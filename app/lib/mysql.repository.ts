import { IDatabase } from './db.interface';

export class MySQLRepository implements IDatabase {
  async getUser(id: string) {
    console.log('Fetching user from MySQL:', id);
    return { id, name: 'User from MySQL' };
  }

  async createUser(data: Record<string, unknown>) {
    console.log('Creating user in MySQL:', data);
    return { ...data, id: 'mysql_id_123' };
  }
}
