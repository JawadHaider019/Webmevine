// The single definition of a blog post's shape, shared by the public blog
// pages and the admin editor so both agree on defaults and validation.

export const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&auto=format&fit=crop&q=80';

export const DEFAULT_AUTHOR = {
  author: 'Muhammad Ahmad',
  authorRole: 'Founder & CEO, WebMavien',
  authorBio:
    'Muhammad Ahmad is the founder of WebMavien, a web and SaaS development agency. Building React, Next.js and Bubble.io products since 2020, he has delivered 100+ websites, MVPs and platforms for founders in the UK, USA, Germany and UAE.',
};

/** Categories offered in the editor. Free text is still allowed. */
export const BLOG_CATEGORIES = [
  'Hiring an Agency',
  'SaaS & MVP Development',
  'AI & Automation',
  'E-commerce',
  'Custom CRM',
  'Web Development',
  'Technical SEO',
  'Case Studies',
];

export function slugify(input = '') {
  return String(input)
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96);
}

/** Minutes to read, estimated from the body at ~220 words per minute. */
export function estimateReadTime(content = '') {
  const words = String(content).trim().split(/\s+/).filter(Boolean).length;
  return String(Math.max(1, Math.round(words / 220)));
}

const str = (v, fallback = '') => (typeof v === 'string' ? v.trim() : fallback);

/**
 * Fills in every derived/legacy field the blog components read.
 * Safe to run on a Mongo document or on a JSON fixture.
 */
export function normalizeBlog(post) {
  const content = str(post?.content);
  const readTime =
    String(post?.readTime || '').replace(/[^\d]/g, '') || estimateReadTime(content);
  const imageUrl = str(post?.imageUrl) || DEFAULT_IMAGE;
  const title = str(post?.title);
  const createdAt = toIso(post?.createdAt) || new Date().toISOString();

  return {
    slug: str(post?.slug),
    id: str(post?.slug),
    title,
    metaTitle: str(post?.metaTitle) || title,
    metaDescription: str(post?.metaDescription),
    excerpt: str(post?.excerpt) || str(post?.metaDescription),
    breadcrumbTitle: str(post?.breadcrumbTitle) || title,
    category: str(post?.category),
    tags: Array.isArray(post?.tags) ? post.tags.map((t) => str(t)).filter(Boolean) : [],
    featured: Boolean(post?.featured),
    imageUrl,
    image_url: imageUrl,
    altText: str(post?.altText) || title,
    schemaCaption: str(post?.schemaCaption),
    author: str(post?.author) || DEFAULT_AUTHOR.author,
    authorRole: str(post?.authorRole) || DEFAULT_AUTHOR.authorRole,
    authorBio: str(post?.authorBio) || DEFAULT_AUTHOR.authorBio,
    readTime,
    read_time: `${readTime} Min. Read`,
    chatGptLink: str(post?.chatGptLink),
    language: post?.language === 'de' ? 'de' : 'en',
    alternateSlug: str(post?.alternateSlug) ? slugify(str(post?.alternateSlug)) : '',
    status: post?.status === 'draft' ? 'draft' : 'published',
    createdAt,
    updatedAt: toIso(post?.updatedAt) || createdAt,
    content,
  };
}

function toIso(value) {
  if (!value) return '';
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? '' : d.toISOString();
}

/**
 * Validates and shapes an admin editor payload into a storable document.
 * Returns { ok: true, doc } or { ok: false, errors }.
 */
export function validateBlogInput(input = {}, { isUpdate = false } = {}) {
  const errors = [];
  const title = str(input.title);
  const content = str(input.content);
  const slug = slugify(str(input.slug) || title);

  if (!title) errors.push('Title is required.');
  if (!slug) errors.push('Slug is required (it could not be derived from the title).');
  if (!content) errors.push('Article content is required.');
  if (str(input.metaDescription).length > 320) {
    errors.push('Meta description must be 320 characters or fewer.');
  }
  for (const field of ['imageUrl', 'chatGptLink']) {
    const value = str(input[field]);
    // A leading "//" is protocol-relative: it points at another host, not at
    // this site, so it must not pass as a site-relative path.
    if (value && !/^(https?:\/\/|\/(?!\/))/i.test(value)) {
      errors.push(`${field} must be an absolute http(s) URL or a site-relative path.`);
    }
  }
  if (errors.length) return { ok: false, errors };

  const now = new Date().toISOString();
  const doc = normalizeBlog({
    ...input,
    slug,
    content,
    createdAt: input.createdAt || now,
    updatedAt: now,
  });
  // `id`, `image_url` and `read_time` are derived at read time, not stored.
  delete doc.id;
  delete doc.image_url;
  delete doc.read_time;
  if (isUpdate) delete doc.createdAt;

  return { ok: true, doc };
}
