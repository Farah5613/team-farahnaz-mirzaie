import { IDatabase } from './db.interface';

const DB_NAME = 'cars';
let dbReady = false;

function getBaseUrl(): string {
  const rawUrl = process.env.COUCHDB_URL || 'http://admin:secret123@localhost:5984';
  return rawUrl.replace(/\/+$/, '');
}

function getAuthHeader(): string {
  const baseUrl = getBaseUrl();
  const parsed = new URL(baseUrl);
  if (parsed.username || parsed.password) {
    const token = Buffer.from(
      `${decodeURIComponent(parsed.username)}:${decodeURIComponent(parsed.password)}`
    ).toString('base64');
    return `Basic ${token}`;
  }
  return '';
}

function getCleanUrl(): string {
  const parsed = new URL(getBaseUrl());
  parsed.username = '';
  parsed.password = '';
  return parsed.toString().replace(/\/+$/, '');
}

async function couchRequest(path: string, init: RequestInit = {}) {
  const url = `${getCleanUrl()}${path}`;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(init.headers as Record<string, string> | undefined),
  };

  const auth = getAuthHeader();
  if (auth && !headers.Authorization) {
    headers.Authorization = auth;
  }

  return fetch(url, {
    ...init,
    headers,
    cache: 'no-store',
  });
}

async function ensureDatabase() {
  if (dbReady) return;
  const res = await couchRequest(`/${DB_NAME}`, { method: 'PUT' });
  // 201 = created, 412 = already exists
  if (res.status === 201 || res.status === 412) {
    dbReady = true;
    return;
  }
  const text = await res.text();
  throw new Error(`Failed to ensure CouchDB database: ${res.status} ${text}`);
}

function mapCar(doc: any) {
  if (!doc || !doc._id) return null;
  const imageUrl = doc.image || doc.image_url || '';
  return {
    id: String(doc._id),
    _id: String(doc._id),
    _rev: doc._rev,
    title: doc.title ?? '',
    image: imageUrl,
    image_url: imageUrl,
    description: doc.description ?? '',
  };
}

export class CouchDBRepository implements IDatabase {
  async createUser(data: Record<string, unknown>) {
    await ensureDatabase();

    const title = (data.title as string) ?? '';
    const imageUrl = (data.image as string) || (data.image_url as string) || '';
    const description = (data.description as string) ?? '';

    const res = await couchRequest(`/${DB_NAME}`, {
      method: 'POST',
      body: JSON.stringify({
        title,
        image: imageUrl,
        image_url: imageUrl,
        description,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`CouchDB create error: ${res.status} ${errText}`);
    }

    const created = await res.json();
    return this.getUserById(created.id);
  }

  async getAllUsers() {
    await ensureDatabase();

    const res = await couchRequest(`/${DB_NAME}/_all_docs?include_docs=true`);
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`CouchDB getAll error: ${res.status} ${errText}`);
    }

    const data = await res.json();
    const docs = (data.rows || [])
      .map((row: any) => row.doc)
      .filter((doc: any) => doc && !String(doc._id).startsWith('_design/'));

    return docs.map(mapCar);
  }

  async getUserById(id: string) {
    await ensureDatabase();

    const res = await couchRequest(`/${DB_NAME}/${encodeURIComponent(id)}`);
    if (res.status === 404) return null;
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`CouchDB getById error: ${res.status} ${errText}`);
    }

    const doc = await res.json();
    return mapCar(doc);
  }

  async updateUser(id: string, data: Record<string, unknown>) {
    await ensureDatabase();

    const existingRes = await couchRequest(`/${DB_NAME}/${encodeURIComponent(id)}`);
    if (existingRes.status === 404) return null;
    if (!existingRes.ok) {
      const errText = await existingRes.text();
      throw new Error(`CouchDB fetch before update error: ${existingRes.status}`);
    }

    const existing = await existingRes.json();
    const nextTitle = (data.title as string) ?? existing.title ?? '';
    const nextImage =
      (data.image as string) ?? (data.image_url as string) ?? existing.image ?? existing.image_url ?? '';
    const nextDescription = (data.description as string) ?? existing.description ?? '';

    const updateRes = await couchRequest(`/${DB_NAME}/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify({
        ...existing,
        _id: existing._id,
        _rev: existing._rev,
        title: nextTitle,
        image: nextImage,
        image_url: nextImage,
        description: nextDescription,
      }),
    });

    if (!updateRes.ok) {
      const errText = await updateRes.text();
      throw new Error(`CouchDB update error: ${updateRes.status} ${errText}`);
    }

    return this.getUserById(id);
  }

  async deleteUser(id: string) {
    await ensureDatabase();

    const existingRes = await couchRequest(`/${DB_NAME}/${encodeURIComponent(id)}`);
    if (existingRes.status === 404) return false;
    if (!existingRes.ok) {
      return false;
    }

    const existing = await existingRes.json();
    const delRes = await couchRequest(
      `/${DB_NAME}/${encodeURIComponent(id)}?rev=${encodeURIComponent(existing._rev)}`,
      { method: 'DELETE' }
    );

    return delRes.ok;
  }
}