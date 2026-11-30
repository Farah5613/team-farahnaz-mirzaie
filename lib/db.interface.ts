export interface IDatabase {
  getUser(id: string): Promise<unknown>;
  createUser(data: unknown): Promise<unknown>;
}
