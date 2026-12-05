import { IDatabase } from './db.interface';
import { CouchDBRepository } from './couchdb.repository';
import { MySQLRepository } from './mysql.repository';
import { PostgresRepository } from './postgres.repository'; // اضافه شد
import { MongoDBRepository } from './mongodb.repository'; // اضافه شد

export function getDatabase(): IDatabase {
  // خواندن از .env (طبق خواسته استاد)
  const dbType = process.env.DATABASE_PROVIDER || 'couchdb';
  console.log('ACTIVE DB PROVIDER:', dbType);

  switch (dbType) {
    case 'couchdb':
      return new CouchDBRepository();
    case 'mysql':
      return new MySQLRepository();
    case 'postgres':
      return new PostgresRepository(); // کیس جدید
    case 'mongodb':
      return new MongoDBRepository(); // کیس جدید
    default:
      throw new Error('Database type not supported');
  }
}
