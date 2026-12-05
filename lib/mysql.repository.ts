import mysql, { Pool, ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import { IDatabase } from './db.interface';

let pool: Pool | null = null;
let schemaReady = false;

function getPool(): Pool {
  const uri = process.env.DATABASE_URL_MYSQL;
  if (!uri) {
    throw new Error('DATABASE_URL_MYSQL is missing in .env');
  }

  if (!pool) {
    pool = mysql.createPool({
      uri,
      allowPublicKeyRetrieval: true,
    });
  }

  return pool;
}

async function ensureSchema() {
  if (schemaReady) return;
  const db = getPool();

  await db.query(`
    CREATE TABLE IF NOT EXISTS cars (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      image_url TEXT NOT NULL,
      description TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    );
  `);

  schemaReady = true;
}

function mapCar(row: RowDataPacket | undefined) {
  if (!row) return null;
  return {
    id: String(row.id),
    title: row.title,
    image: row.image_url,
    image_url: row.image_url,
    description: row.description,
  };
}

export class MySQLRepository implements IDatabase {
  async createUser(data: Record<string, unknown>) {
    await ensureSchema();
    const db = getPool();

    const title = (data.title as string) ?? '';
    const imageUrl = (data.image as string) || (data.image_url as string) || '';
    const description = (data.description as string) ?? '';

    const [result] = await db.query<ResultSetHeader>(
      'INSERT INTO cars (title, image_url, description) VALUES (?, ?, ?)',
      [title, imageUrl, description]
    );

    const [rows] = await db.query<RowDataPacket[]>(
      'SELECT * FROM cars WHERE id = ?',
      [result.insertId]
    );

    return mapCar(rows[0]);
  }

  async getAllUsers() {
    await ensureSchema();
    const db = getPool();

    const [rows] = await db.query<RowDataPacket[]>('SELECT * FROM cars ORDER BY id DESC');
    return rows.map(mapCar);
  }

  async getUserById(id: string) {
    await ensureSchema();
    const db = getPool();

    const numericId = Number(id);
    if (!Number.isInteger(numericId)) return null;

    const [rows] = await db.query<RowDataPacket[]>(
      'SELECT * FROM cars WHERE id = ?',
      [numericId]
    );

    return mapCar(rows[0]);
  }

  async updateUser(id: string, data: Record<string, unknown>) {
    await ensureSchema();
    const db = getPool();

    const numericId = Number(id);
    if (!Number.isInteger(numericId)) return null;

    const title = (data.title as string) ?? null;
    const imageUrl = (data.image as string) ?? (data.image_url as string) ?? null;
    const description = (data.description as string) ?? null;

    await db.query(
      `UPDATE cars
       SET title = COALESCE(?, title),
           image_url = COALESCE(?, image_url),
           description = COALESCE(?, description)
       WHERE id = ?`,
      [title, imageUrl, description, numericId]
    );

    const [rows] = await db.query<RowDataPacket[]>(
      'SELECT * FROM cars WHERE id = ?',
      [numericId]
    );

    return mapCar(rows[0]);
  }

  async deleteUser(id: string) {
    await ensureSchema();
    const db = getPool();

    const numericId = Number(id);
    if (!Number.isInteger(numericId)) return false;

    const [result] = await db.query<ResultSetHeader>(
      'DELETE FROM cars WHERE id = ?',
      [numericId]
    );

    return result.affectedRows > 0;
  }
}