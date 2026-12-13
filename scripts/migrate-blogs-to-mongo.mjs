// Imports src/data/blogs.json into the MongoDB `blogs` collection.
//
//   node scripts/migrate-blogs-to-mongo.mjs            # insert missing posts only
//   node scripts/migrate-blogs-to-mongo.mjs --overwrite  # also update existing ones
//   node scripts/migrate-blogs-to-mongo.mjs --dry-run    # report, change nothing
//
// Safe to re-run: posts are matched on slug, and nothing is deleted.
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { MongoClient } from 'mongodb';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = new Set(process.argv.slice(2));
const overwrite = args.has('--overwrite');
const dryRun = args.has('--dry-run');

/** Loads MONGODB_URI from .env.local without pulling in a dotenv dependency. */
async function loadEnv() {
  if (process.env.MONGODB_URI) return;
  try {
    const text = await readFile(path.join(root, '.env.local'), 'utf8');
    for (const line of text.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const index = trimmed.indexOf('=');
      if (index === -1) continue;
      const key = trimmed.slice(0, index).trim();
      const value = trimmed.slice(index + 1).trim().replace(/^["']|["']$/g, '');
      if (!process.env[key]) process.env[key] = value;
    }
  } catch {
    // No .env.local: rely on the real environment.
  }
}

function slugify(input = '') {
  return String(input)
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96);
}

function estimateReadTime(content = '') {
  const words = String(content).trim().split(/\s+/).filter(Boolean).length;
  return String(Math.max(1, Math.round(words / 220)));
}

const str = (v) => (typeof v === 'string' ? v.trim() : '');

/** Mirrors normalizeBlog() in src/lib/blogSchema.js, minus the derived fields. */
function toDocument(post) {
  const content = str(post.content);
  const title = str(post.title);
  const createdAt = post.createdAt ? new Date(post.createdAt).toISOString() : new Date().toISOString();
  return {
    slug: slugify(post.slug || title),
    title,
    metaTitle: str(post.metaTitle) || title,
    metaDescription: str(post.metaDescription),
    excerpt: str(post.excerpt) || str(post.metaDescription),
    breadcrumbTitle: str(post.breadcrumbTitle) || title,
    category: str(post.category),
    tags: Array.isArray(post.tags) ? post.tags.map(str).filter(Boolean) : [],
    featured: Boolean(post.featured),
    imageUrl: str(post.imageUrl),
    altText: str(post.altText) || title,
    schemaCaption: str(post.schemaCaption),
    author: str(post.author),
    authorRole: str(post.authorRole),
    authorBio: str(post.authorBio),
    readTime: String(post.readTime || '').replace(/[^\d]/g, '') || estimateReadTime(content),
    chatGptLink: str(post.chatGptLink),
    status: post.status === 'draft' ? 'draft' : 'published',
    createdAt,
    updatedAt: post.updatedAt ? new Date(post.updatedAt).toISOString() : createdAt,
    content,
  };
}

async function main() {
  await loadEnv();

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('MONGODB_URI is not set. Add it to .env.local or the environment.');
    process.exit(1);
  }
  const dbName = process.env.MONGODB_DB || 'webmavien';

  const json = JSON.parse(await readFile(path.join(root, 'src/data/blogs.json'), 'utf8'));
  const documents = json.map(toDocument).filter((doc) => doc.slug && doc.title && doc.content);

  console.log(`Read ${json.length} posts from src/data/blogs.json (${documents.length} valid).`);
  if (documents.length !== json.length) {
    console.warn('Some posts were skipped for missing a slug, title or body.');
  }

  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 15000 });
  try {
    await client.connect();
    const collection = client.db(dbName).collection('blogs');
    await collection.createIndex({ slug: 1 }, { unique: true, name: 'slug_unique' });
    await collection.createIndex({ createdAt: -1 }, { name: 'createdAt_desc' });

    const existing = new Set(
      (await collection.find({}, { projection: { slug: 1, _id: 0 } }).toArray()).map((d) => d.slug)
    );

    const toInsert = documents.filter((doc) => !existing.has(doc.slug));
    const toUpdate = overwrite ? documents.filter((doc) => existing.has(doc.slug)) : [];
    const skipped = documents.length - toInsert.length - toUpdate.length;

    console.log(`\nDatabase "${dbName}" already holds ${existing.size} posts.`);
    console.log(`  insert: ${toInsert.length}`);
    console.log(`  update: ${toUpdate.length}${overwrite ? '' : ' (pass --overwrite to update)'}`);
    console.log(`  leave alone: ${skipped}`);

    if (dryRun) {
      console.log('\n--dry-run: nothing was written.');
      return;
    }

    if (toInsert.length) await collection.insertMany(toInsert, { ordered: false });
    for (const doc of toUpdate) {
      const { createdAt, ...rest } = doc;
      await collection.updateOne({ slug: doc.slug }, { $set: rest });
    }

    const total = await collection.countDocuments();
    console.log(`\nDone. The collection now holds ${total} posts.`);
    console.log('Open /admin to see them, and redeploy (or wait for revalidation) for the live blog.');
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error('\nMigration failed:', err.message);
  process.exit(1);
});
