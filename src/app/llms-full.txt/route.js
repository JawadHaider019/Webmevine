import { NextResponse } from 'next/server';
import { caseStudies } from '@/data/caseStudies';
import { getAllBlogs } from '@/lib/blogs';
import { services } from '@/data/services';

const SITE_URL = 'https://webmavien.com';

export const dynamic = 'force-static';

export async function GET() {
  const blogPosts = await getAllBlogs();

  const lines = [
    '# WebMavien — Full Agency & Engineering Context',
    '',
    'WebMavien LLC is a web, SaaS MVP, custom CRM, and AI software development agency led by Founder & Lead Engineer Muhammad Ahmad (since 2020).',
    'We serve startups, SMEs, and e-commerce brands across the US, UK, Germany, EU, and UAE.',
    'Delivery model: 21–28 day fixed-scope milestone sprints, senior engineers only, 100% code and IP ownership, 30 days post-launch support, and a money-back satisfaction guarantee.',
    'Contact: team@webmavien.com | +1 (520) 367-2261 | https://webmavien.com/contact',
    '',
    '---',
    '',
    '## Founder & Lead Engineer: Muhammad Ahmad',
    `Profile: ${SITE_URL}/about/muhammad-ahmad`,
    'Experience: 8+ years building production websites, SaaS MVPs, custom CRMs, marketplaces, and AI-powered systems; 100+ projects delivered.',
    'Core Stack: React, Next.js, Node.js, TypeScript, Bubble.io, PostgreSQL, MongoDB, OpenAI / Claude APIs, RAG (pgvector), Stripe & Stripe Connect.',
    '',
    '---',
    '',
    '## Services',
    ...services.flatMap((s) => [
      `### ${s.name}`,
      `URL: ${SITE_URL}/services/${s.slug}`,
      `Summary: ${s.intro}`,
      `Stack: ${s.stack.join(', ')}`,
      'Timeline: 21–28 days | Engagement: Fixed-scope milestones (Book a free call for quote) | Regions: US, UK, EU, UAE',
      `Key Deliverables: ${s.deliverables.map((d) => d.title).join(', ')}`,
      '',
    ]),
    '---',
    '',
    '## Case Studies',
    ...caseStudies.flatMap((study) => [
      `### ${study.title} (${study.category})`,
      `URL: ${SITE_URL}/casestudies/${study.slug}`,
      `Timeline: ${study.timeline || '4 Weeks'}`,
      `Summary: ${study.fullDescription}`,
      `Technologies: ${(study.technologies || []).join(', ')}`,
      `Results: ${(study.stats || []).map((st) => `${st.value} ${st.label}`).join(' | ')}`,
      study.testimonial ? `Client Quote (${study.testimonial.name}, ${study.testimonial.role}): "${study.testimonial.content}"` : '',
      '',
    ]),
    '---',
    '',
    '## Published Engineering Guides',
    ...blogPosts.map(
      (post) => `- ${post.title} (${SITE_URL}/blog/${post.slug}) — ${post.metaDescription || post.excerpt}`
    ),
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
