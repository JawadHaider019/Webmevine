import fs from 'fs';
import path from 'path';
import { getAllBlogs } from '@/lib/blogs';
import { BILINGUAL_ROUTES, GERMAN_LIVE } from '@/lib/i18nRoutes';
import { caseStudies } from '@/data/caseStudies';
import { services } from '@/data/services';

const SITE_URL = 'https://webmavien.com';

function getFileLastMod(relativePath, fallback = '2026-11-29T00:00:00.000Z') {
  try {
    const stat = fs.statSync(path.join(process.cwd(), relativePath));
    return stat.mtime.toISOString();
  } catch {
    return fallback;
  }
}

function slugifyCategory(cat = '') {
  return String(cat)
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export default async function sitemap() {
  const blogs = await getAllBlogs('en');
  const germanBlogs = await getAllBlogs('de');
  const latestBlogDate = blogs[0]?.updatedAt || blogs[0]?.createdAt || getFileLastMod('src/data/blogs.json');

  const staticRoutes = [
    {
      url: SITE_URL,
      lastModified: getFileLastMod('src/app/page.jsx'),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: getFileLastMod('src/app/about/page.jsx'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/about/muhammad-ahmad`,
      lastModified: getFileLastMod('src/app/about/muhammad-ahmad/page.jsx'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: getFileLastMod('src/data/services.js'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/process`,
      lastModified: getFileLastMod('src/app/process/page.jsx'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/casestudies`,
      lastModified: getFileLastMod('src/data/caseStudies.js'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: latestBlogDate,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: getFileLastMod('src/app/contact/page.jsx'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  const caseStudyLastMod = getFileLastMod('src/data/caseStudies.js');
  const caseStudyRoutes = (caseStudies || []).map((study) => ({
    url: `${SITE_URL}/casestudies/${study.slug}`,
    lastModified: caseStudyLastMod,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const blogRoutes = blogs.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.updatedAt || post.createdAt,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const categoryMap = new Map();
  for (const post of blogs) {
    if (!post.category) continue;
    const slug = slugifyCategory(post.category);
    const postDate = post.updatedAt || post.createdAt;
    if (!categoryMap.has(slug) || new Date(postDate) > new Date(categoryMap.get(slug))) {
      categoryMap.set(slug, postDate);
    }
  }
  const categoryRoutes = Array.from(categoryMap.entries()).map(([slug, lastModified]) => ({
    url: `${SITE_URL}/blog/category/${slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  const serviceLastMod = getFileLastMod('src/data/services.js');
  const serviceRoutes = services.map((service) => ({
    url: `${SITE_URL}/services/${service.slug}`,
    lastModified: serviceLastMod,
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  const germanRoutes = GERMAN_LIVE
    ? BILINGUAL_ROUTES.map((r) => ({
        url: `${SITE_URL}${r.de}`,
        lastModified: new Date().toISOString(),
        changeFrequency: 'weekly',
        priority: r.de === '/de' ? 0.9 : 0.8,
      }))
    : [];

  const germanBlogRoutes = germanBlogs.map((post) => ({
    url: `${SITE_URL}/de/blog/${post.slug}`,
    lastModified: post.updatedAt || post.createdAt || new Date().toISOString(),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...germanRoutes,
    ...serviceRoutes,
    ...caseStudyRoutes,
    ...categoryRoutes,
    ...blogRoutes,
    ...germanBlogRoutes,
  ];
}
