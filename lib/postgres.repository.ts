import { Pool } from 'pg';
import { IDatabase } from './db.interface';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL_POSTGRES,
});

async function ensureSchema() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS cars (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      image_url TEXT NOT NULL,
      description TEXT NOT NULL,
      updated_at TIMESTAMP DEFAULT NOW()
    );
  `);

  await pool.query(`
    ALTER TABLE cars
    ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT NOW();
  `);
}

function mapCar(row: any) {
  if (!row) return null;
  return {
    id: String(row.id),
    title: row.title,
    image: row.image_url,
    image_url: row.image_url,
    description: row.description,
  };
}

export class PostgresRepository implements IDatabase {
  async createUser(data: Record<string, unknown>) {
    await ensureSchema();
    const title = (data.title as string) ?? '';
    const imageUrl = (data.image as string) || (data.image_url as string) || '';
    const description = (data.description as string) ?? '';

    const result = await pool.query(
      `INSERT INTO cars (title, image_url, description)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [title, imageUrl, description]
    );

    return mapCar(result.rows[0]);
  }

  async getAllUsers() {
    await ensureSchema();
    const result = await pool.query('SELECT * FROM cars ORDER BY id DESC');
    return result.rows.map(mapCar);
  }

  async getUserById(id: string) {
    await ensureSchema();
    const numericId = Number(id);
    if (!Number.isInteger(numericId)) return null;

    const result = await pool.query('SELECT * FROM cars WHERE id = $1', [numericId]);
    return mapCar(result.rows[0]);
  }

  async updateUser(id: string, data: Record<string, unknown>) {
    await ensureSchema();
    const numericId = Number(id);
    if (!Number.isInteger(numericId)) return null;

    const title = (data.title as string) ?? null;
    const imageUrl = (data.image as string) ?? (data.image_url as string) ?? null;
    const description = (data.description as string) ?? null;

    const result = await pool.query(
      `UPDATE cars
       SET title = COALESCE($1, title),
           image_url = COALESCE($2, image_url),
           description = COALESCE($3, description),
           updated_at = NOW()
       WHERE id = $4
       RETURNING *`,
      [title, imageUrl, description, numericId]
    );

    return mapCar(result.rows[0]);
  }

  async deleteUser(id: string) {
    await ensureSchema();
    const numericId = Number(id);
    if (!Number.isInteger(numericId)) return false;

    const result = await pool.query('DELETE FROM cars WHERE id = $1', [numericId]);
    return (result.rowCount ?? 0) > 0;
  }
}