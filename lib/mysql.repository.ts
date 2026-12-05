import { IDatabase } from './db.interface';

export class MySQLRepository implements IDatabase {
  async createUser(data: Record<string, unknown>) {
    return { ...data, id: 'mysql_1', status: 'Created in MySQL' };
  }
  async getAllUsers() {
    return [{ id: '1', name: 'MySQL User 1' }, { id: '2', name: 'MySQL User 2' }];
  }
  async getUserById(id: string) {
    return { id, name: 'MySQL User', status: 'Read from MySQL' };
  }
  async updateUser(id: string, data: Record<string, unknown>) {
    return { id, ...data, status: 'Updated in MySQL' };
  }
  async deleteUser(id: string) {
    return true; // Mock: Successfully deleted
  }
}