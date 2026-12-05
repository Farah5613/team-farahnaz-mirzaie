export interface IDatabase {
  createUser(data: Record<string, unknown>): Promise<unknown>;
  getAllUsers(): Promise<unknown[]>;
  getUserById(id: string): Promise<unknown>;
  updateUser(id: string, data: Record<string, unknown>): Promise<unknown>;
  deleteUser(id: string): Promise<boolean>;
}