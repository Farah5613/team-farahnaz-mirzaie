import { IDatabase } from './db.interface';
import { CouchDBRepository } from './couchdb.repository';
import { MySQLRepository } from './mysql.repository';

export function getDatabase(): IDatabase {
  const dbType = process.env.DB_TYPE || 'couchdb';

  switch (dbType) {
    case 'couchdb':
      return new CouchDBRepository();
    case 'mysql':
      return new MySQLRepository();
    default:
      throw new Error('Database type not supported');
  }
}
