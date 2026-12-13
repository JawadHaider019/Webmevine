import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MongoClient } from 'mongodb';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function loadEnvLocal() {
  const envPath = path.join(rootDir, '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadEnvLocal();

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || 'webmavien';

if (!uri) {
  console.error('Missing MONGODB_URI in environment or .env.local');
  process.exit(1);
}

const blogsPath = path.join(rootDir, 'src', 'data', 'blogs.json');
const blogs = JSON.parse(fs.readFileSync(blogsPath, 'utf8'));

const client = new MongoClient(uri);

try {
  await client.connect();
  const col = client.db(dbName).collection('blogs');

  await col.createIndexes([
    { key: { slug: 1 }, name: 'slug_unique', unique: true },
    { key: { createdAt: -1 }, name: 'createdAt_desc' },
    { key: { status: 1, createdAt: -1 }, name: 'status_createdAt' },
  ]);

  let inserted = 0;
  let existing = 0;

  for (const post of blogs) {
    const slug = String(post.slug || '').trim();
    if (!slug) continue;

    const doc = {
      ...post,
      slug,
      status: post.status === 'draft' ? 'draft' : 'published',
      createdAt: post.createdAt || new Date().toISOString(),
      updatedAt: post.updatedAt || post.createdAt || new Date().toISOString(),
    };

    const res = await col.updateOne(
      { slug },
      { $setOnInsert: doc },
      { upsert: true }
    );

    if (res.upsertedCount > 0) inserted++;
    else existing++;
  }

  console.log(`Seed complete: ${inserted} inserted, ${existing} already existed (${blogs.length} total in blogs.json).`);
} finally {
  await client.close();
}
