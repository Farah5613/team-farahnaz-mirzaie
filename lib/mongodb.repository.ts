import { MongoClient, ObjectId, Db, Collection } from 'mongodb';
import { IDatabase } from './db.interface';

let client: MongoClient | null = null;
let dbInstance: Db | null = null;

async function getCollection(): Promise<Collection> {
  const uri = process.env.DATABASE_URL_MONGODB;
  if (!uri) {
    throw new Error('DATABASE_URL_MONGODB is missing in .env');
  }

  if (!client) {
    client = new MongoClient(uri);
    await client.connect();
  }

  if (!dbInstance) {
    // اگر نام دیتابیس در URI باشد از همان استفاده می‌کند، وگرنه mydb
    const dbName = new URL(uri).pathname.replace('/', '') || 'mydb';
    dbInstance = client.db(dbName);
  }

  return dbInstance.collection('cars');
}

function formatDoc(doc: any) {
  if (!doc) return null;
  const { _id, ...rest } = doc;
  return {
    id: _id.toString(),
    _id: _id.toString(),
    ...rest,
  };
}

export class MongoDBRepository implements IDatabase {
  async createUser(data: Record<string, unknown>) {
    const col = await getCollection();
    const docToInsert = {
      ...data,
      createdAt: new Date(),
    };
    const result = await col.insertOne(docToInsert);
    return {
      id: result.insertedId.toString(),
      _id: result.insertedId.toString(),
      ...docToInsert,
    };
  }

  async getAllUsers() {
    const col = await getCollection();
    const docs = await col.find({}).sort({ _id: -1 }).toArray();
    return docs.map(formatDoc);
  }

  async getUserById(id: string) {
    const col = await getCollection();
    const query = ObjectId.isValid(id) ? { _id: new ObjectId(id) } : { id };
    const doc = await col.findOne(query);
    return formatDoc(doc);
  }

  async updateUser(id: string, data: Record<string, unknown>) {
    const col = await getCollection();
    const query = ObjectId.isValid(id) ? { _id: new ObjectId(id) } : { id };
    const { _id, ...safeData } = data as any;

    const updated = await col.findOneAndUpdate(
      query,
      { $set: { ...safeData, updatedAt: new Date() } },
      { returnDocument: 'after' }
    );

    return formatDoc(updated);
  }

  async deleteUser(id: string) {
    const col = await getCollection();
    const query = ObjectId.isValid(id) ? { _id: new ObjectId(id) } : { id };
    const result = await col.deleteOne(query);
    return result.deletedCount > 0;
  }
}