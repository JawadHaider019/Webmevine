import { NextResponse } from 'next/server';
import { caseStudies } from '@/data/caseStudies';
import { getAllBlogs } from '@/lib/blogs';
import { services } from '@/data/services';

const SITE_URL = 'https://webmavien.com';

// Built once at build time from src/data/blogs.json.
export const dynamic = 'force-static';

function slugifyCategory(cat = '') {
  return String(cat)
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export async function GET() {
  const blogPosts = await getAllBlogs();
  const categories = [...new Set(blogPosts.map((p) => p.category).filter(Boolean))];

  const lines = [
    '# WebMavien — Rapid Launch Web, AI & SaaS Engineering Agency',
    '',
    '> WebMavien (WebMavien LLC) builds custom React / Next.js web applications, AI-powered SaaS MVPs, custom CRMs, custom e-commerce stores, and Bubble.io marketplaces in 21–28 days—backed by a 100% money-back satisfaction guarantee and 100% code ownership.',
    '',
    '## Core Pages',
    `- [Home](${SITE_URL}/): 21-day website & SaaS MVP delivery with money-back guarantee.`,
    `- [About WebMavien](${SITE_URL}/about): Founder-first web & SaaS engineering agency with 100+ projects delivered.`,
    `- [Muhammad Ahmad — Founder & Lead Engineer](${SITE_URL}/about/muhammad-ahmad): 8+ years experience in React, Next.js, Node.js, Bubble.io & AI systems.`,
    `- [Services](${SITE_URL}/services): AI-Powered MVP Development, Full-Stack React/Next.js/Node.js, Custom CRMs, AI Integration & Automation, Stripe/Wallet Payments.`,
    `- [Process](${SITE_URL}/process): Structured 4-week engineering framework (Strategy -> UX -> Build -> Launch) with 100% code ownership.`,
    `- [Case Studies](${SITE_URL}/casestudies): Verified production launches with measurable ROI and founder testimonials.`,
    `- [Engineering Blog](${SITE_URL}/blog): Technical architecture guides, stack comparisons, and founder playbooks.`,
    `- [Contact / Book Free Strategy Call](${SITE_URL}/contact): Schedule a 30-minute architecture & roadmap call (team@webmavien.com | +1 (520) 367-2261).`,
    `- [Full Plain-Text Context (llms-full.txt)](${SITE_URL}/llms-full.txt): Complete plain-text overview of services, case studies, and founder bio.`,
    '',
    '## Services',
    ...services.map((s) => `- [${s.name}](${SITE_URL}/services/${s.slug}): ${s.metaDescription}`),
    '',
    '## Verified Case Studies',
    ...caseStudies.map((study) => {
      const statsStr = (study.stats || [])
        .map((s) => `${s.value} ${s.label}`)
        .join(', ');
      return `- [${study.title} — ${study.category}](${SITE_URL}/casestudies/${study.slug}): ${study.shortDescription} Tech: ${(study.technologies || []).join(', ')}. Metrics: ${statsStr}.`;
    }),
    '',
    '## Blog Categories',
    ...categories.map(
      (cat) => `- [${cat}](${SITE_URL}/blog/category/${slugifyCategory(cat)})`
    ),
    '',
    '## Engineering & Founder Guides (Blog)',
    ...blogPosts.map((post) => {
      const kw =
        Array.isArray(post.tags) && post.tags.length > 0
          ? ` [Keywords: ${post.tags.slice(0, 6).join(', ')}]`
          : '';
      return `- [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.metaDescription || post.excerpt || ''}${kw}`;
    }),
    '',
  ];

  return new NextResponse(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
