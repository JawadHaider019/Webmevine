// Admin-side blog CRUD. Unlike src/lib/blogs.js this is never cached and it
// includes drafts, because the editor must always see the latest state.
// Only import this from route handlers behind the admin session check.
import { revalidatePath, revalidateTag } from 'next/cache';
import { getBlogsCollection } from '@/lib/mongodb';
import { normalizeBlog, slugify } from '@/lib/blogSchema';
import { BLOGS_CACHE_TAG } from '@/lib/blogs';

const NO_ID = { projection: { _id: 0 } };

/** Every post, drafts included, newest first. */
export async function listAllPosts() {
  const collection = await getBlogsCollection();
  const docs = await collection.find({}, NO_ID).sort({ createdAt: -1 }).toArray();
  return docs.map(normalizeBlog);
}

/** Post summaries for the admin table: no article bodies. */
export async function listPostSummaries() {
  const collection = await getBlogsCollection();
  const docs = await collection
    .find({}, { projection: { _id: 0, content: 0 } })
    .sort({ createdAt: -1 })
    .toArray();
  return docs.map((doc) => {
    const { content, ...summary } = normalizeBlog(doc);
    return summary;
  });
}

export async function getPostBySlug(slug) {
  const collection = await getBlogsCollection();
  const doc = await collection.findOne({ slug: slugify(slug) }, NO_ID);
  return doc ? normalizeBlog(doc) : null;
}

export async function slugExists(slug) {
  const collection = await getBlogsCollection();
  return Boolean(await collection.findOne({ slug: slugify(slug) }, { projection: { _id: 1 } }));
}

export async function createPost(doc) {
  const collection = await getBlogsCollection();
  try {
    await collection.insertOne({ ...doc });
  } catch (err) {
    if (err?.code === 11000) {
      const conflict = new Error(`A post with the slug "${doc.slug}" already exists.`);
      conflict.status = 409;
      throw conflict;
    }
    throw err;
  }
  await refreshBlogCaches(doc.slug);
  return normalizeBlog(doc);
}

export async function updatePost(originalSlug, doc) {
  const collection = await getBlogsCollection();
  const from = slugify(originalSlug);

  // Check the post exists first: "this post is gone" is more useful than
  // "that slug is taken" when both are true.
  if (!(await slugExists(from))) {
    const missing = new Error(`No post found with the slug "${from}".`);
    missing.status = 404;
    throw missing;
  }
  if (doc.slug !== from && (await slugExists(doc.slug))) {
    const conflict = new Error(`A post with the slug "${doc.slug}" already exists.`);
    conflict.status = 409;
    throw conflict;
  }
  const result = await collection.findOneAndUpdate(
    { slug: from },
    { $set: doc },
    { returnDocument: 'after', projection: { _id: 0 } }
  );
  if (!result) {
    const missing = new Error(`No post found with the slug "${from}".`);
    missing.status = 404;
    throw missing;
  }
  // When the slug changed, the old URL must be purged as well.
  await refreshBlogCaches(doc.slug, from);
  return normalizeBlog(result);
}

export async function deletePost(slug) {
  const collection = await getBlogsCollection();
  const target = slugify(slug);
  const result = await collection.deleteOne({ slug: target });
  if (!result.deletedCount) {
    const missing = new Error(`No post found with the slug "${target}".`);
    missing.status = 404;
    throw missing;
  }
  await refreshBlogCaches(target);
  return { slug: target };
}

/**
 * Drops the cached blog data and the pages built from it, so a publish is
 * visible immediately instead of after the next revalidation window.
 */
export async function refreshBlogCaches(...slugs) {
  // One tag covers every route that reads blog data: the listing, the
  // articles, the category pages, the home page, the sitemap and llms.txt.
  revalidateTag(BLOGS_CACHE_TAG);
  // The article's own URL is revalidated by path too, so a brand new slug is
  // rendered on the first request rather than on the second.
  for (const slug of new Set(slugs.filter(Boolean))) {
    revalidatePath(`/blog/${slug}`);
    revalidatePath(`/de/blog/${slug}`);
  }
  revalidatePath('/blog');
  revalidatePath('/de/blog');
}
