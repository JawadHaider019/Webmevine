// Blog data layer. Posts live in MongoDB and are written from the /admin
// editor; src/data/blogs.json is kept as a build-time fallback so the site
// still renders if the database is unreachable or not yet seeded.
//
// Every export is async. All callers are server components, route handlers or
// metadata functions, so they can await.
import { unstable_cache } from 'next/cache';
import blogsJson from '@/data/blogs.json';
import { getBlogsCollection, isMongoConfigured } from '@/lib/mongodb';
import { normalizeBlog } from '@/lib/blogSchema';

export const BLOGS_CACHE_TAG = 'blogs';

const PROJECTION = { _id: 0 };

function fromJsonFallback() {
  return blogsJson.map(normalizeBlog).sort(byNewest);
}

function byNewest(a, b) {
  return new Date(b.createdAt) - new Date(a.createdAt);
}

async function loadPublishedBlogs() {
  if (!isMongoConfigured()) return fromJsonFallback();
  try {
    const collection = await getBlogsCollection();
    const docs = await collection
      .find({ status: { $ne: 'draft' } }, { projection: PROJECTION })
      .sort({ createdAt: -1 })
      .toArray();
    // An empty collection means the migration has not run yet.
    if (!docs.length) return fromJsonFallback();
    return docs.map(normalizeBlog).filter((p) => p.slug && p.title).sort(byNewest);
  } catch (err) {
    console.error('[blogs] MongoDB read failed, serving bundled JSON instead:', err.message);
    return fromJsonFallback();
  }
}

// Cached across requests and invalidated by revalidateTag(BLOGS_CACHE_TAG)
// whenever the admin publishes, updates or deletes a post.
const getCachedBlogs = unstable_cache(loadPublishedBlogs, ['published-blogs'], {
  tags: [BLOGS_CACHE_TAG],
  revalidate: 3600,
});

/** All published posts, newest first. */
export async function getAllBlogs() {
  return getCachedBlogs();
}

/** Published posts without the article body: for listings. */
export async function getBlogSummaries() {
  const posts = await getAllBlogs();
  return posts.map(({ content, ...summary }) => summary);
}

/** A single published post by slug, or null. */
export async function getBlogBySlug(slug) {
  if (!slug) return null;
  const decoded = decodeURIComponent(String(slug)).trim();
  const posts = await getAllBlogs();
  return posts.find((p) => p.slug === decoded) || null;
}

/** Up to `limit` related posts: same category first, then newest. Bodies omitted. */
export async function getRelatedBlogs(post, limit = 3) {
  if (!post) return [];
  const category = (post.category || '').toLowerCase();
  const others = (await getBlogSummaries()).filter((p) => p.slug !== post.slug);
  const same = others.filter((p) => (p.category || '').toLowerCase() === category);
  const rest = others.filter((p) => (p.category || '').toLowerCase() !== category);
  return [...same, ...rest].slice(0, limit);
}
