// Serverless-safe MongoDB client.
// On Vercel every route handler runs in a short-lived function that may be
// reused ("warm"). Caching the client on globalThis means a warm invocation
// reuses the existing connection pool instead of opening a new one, which is
// what exhausts an Atlas connection limit.
import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || 'webmavien';

const options = {
  maxPoolSize: 10,
  minPoolSize: 0,
  serverSelectionTimeoutMS: 8000,
};

let cached = globalThis.__webmavienMongo;
if (!cached) {
  cached = globalThis.__webmavienMongo = { client: null, promise: null };
}

export function isMongoConfigured() {
  return Boolean(uri);
}

/** Connected MongoClient, shared across warm invocations. */
export async function getMongoClient() {
  if (!uri) {
    throw new Error('MONGODB_URI is not set. Add it to .env.local and to your Vercel project.');
  }
  if (cached.client) return cached.client;
  if (!cached.promise) {
    cached.promise = new MongoClient(uri, options).connect().catch((err) => {
      // Let the next call retry instead of caching a rejected promise forever.
      cached.promise = null;
      throw err;
    });
  }
  cached.client = await cached.promise;
  return cached.client;
}

export async function getDb() {
  const client = await getMongoClient();
  return client.db(dbName);
}

/** The blog posts collection, with indexes ensured once per cold start. */
export async function getBlogsCollection() {
  const db = await getDb();
  const collection = db.collection('blogs');
  if (!globalThis.__webmavienBlogIndexes) {
    globalThis.__webmavienBlogIndexes = collection
      .createIndexes([
        { key: { slug: 1 }, name: 'slug_unique', unique: true },
        { key: { createdAt: -1 }, name: 'createdAt_desc' },
        { key: { status: 1, createdAt: -1 }, name: 'status_createdAt' },
      ])
      .catch(() => {
        // An index failure must not take the blog down; it is only a speed-up.
        globalThis.__webmavienBlogIndexes = null;
      });
  }
  return collection;
}
