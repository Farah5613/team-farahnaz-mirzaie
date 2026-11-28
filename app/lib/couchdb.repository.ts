import { IDatabase } from './db.interface';

export class CouchDBRepository implements IDatabase {
  private baseUrl = 'http://admin:secret123@localhost:5984/kanban_test';

  async getUser(id: string) {
    const res = await fetch(`${this.baseUrl}/${id}`);
    if (!res.ok) return null;
    return await res.json();
  }

  async createUser(data: unknown) {
    const res = await fetch(this.baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return await res.json();
  }
}
