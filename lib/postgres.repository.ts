import { IDatabase } from './db.interface';
import { Pool } from 'pg';

// اتصال به دیتابیس پستگرس داکر
const pool = new Pool({
  connectionString: process.env.DATABASE_URL_POSTGRES,
});

export class PostgresRepository implements IDatabase {
  
  async createUser(data: any) {
    const { title, image_url, description } = data;
    // درج دیتا در جدول cars
    const result = await pool.query(
      'INSERT INTO cars (title, image_url, description) VALUES ($1, $2, $3) RETURNING *',
      [title, image_url, description]
    );
    return result.rows[0];
  }

  async getAllUsers() {
    // دریافت تمام ماشین‌ها از دیتابیس
    const result = await pool.query('SELECT * FROM cars ORDER BY id DESC');
    return result.rows;
  }

  async getUserById(id: string) {
    const result = await pool.query('SELECT * FROM cars WHERE id = $1', [id]);
    return result.rows[0];
  }

  async updateUser(id: string, data: any) {
    const { title, image_url, description } = data;
    const result = await pool.query(
      'UPDATE cars SET title = COALESCE($1, title), image_url = COALESCE($2, image_url), description = COALESCE($3, description) WHERE id = $4 RETURNING *',
      [title, image_url, description, id]
    );
    return result.rows[0];
  }

  async deleteUser(id: string) {
    await pool.query('DELETE FROM cars WHERE id = $1', [id]);
    return true;
  }
}