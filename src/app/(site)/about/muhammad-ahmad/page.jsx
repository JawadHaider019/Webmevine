import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2, Code2, ExternalLink, Layers, ShieldCheck } from 'lucide-react';
import { getBlogSummaries } from '@/lib/blogs';
import { caseStudies } from '@/data/caseStudies';
import { services } from '@/data/services';

const SITE_URL = 'https://webmavien.com';
const LINKEDIN_URL = 'https://www.linkedin.com/company/web-mavien';

export const metadata = {
  title: { absolute: 'Muhammad Ahmad — Founder & Lead Engineer | WebMavien' },
  description:
    'Muhammad Ahmad is the Founder & Lead Engineer at WebMavien (since 2020), specializing in React, Next.js, Node.js, Bubble.io, AI systems, and 21-day SaaS MVPs.',
  alternates: {
    canonical: `${SITE_URL}/about/muhammad-ahmad`,
  },
  openGraph: {
    title: 'Muhammad Ahmad — Founder & Lead Engineer | WebMavien',
    description:
      'Full-stack engineer since 2020 with 100+ delivered websites, SaaS MVPs, custom CRMs, and AI platforms.',
    url: `${SITE_URL}/about/muhammad-ahmad`,
    siteName: 'WebMavien',
    type: 'profile',
    images: [{ url: `${SITE_URL}/founder-webmavien.png`, alt: 'Muhammad Ahmad — Founder & CEO at WebMavien' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muhammad Ahmad — Founder & Lead Engineer | WebMavien',
    description:
      'Founder & Lead Engineer at WebMavien. Building React, Next.js, Bubble.io & AI SaaS platforms in 21–28 days.',
    images: [`${SITE_URL}/founder-webmavien.png`],
  },
};

const TECH_STACK = [
  'React & Next.js (App Router)',
  'Node.js & TypeScript',
  'PostgreSQL & pgvector',
  'MongoDB',
  'Bubble.io',
  'OpenAI & Claude APIs',
  'Cloud & VPS Deployment (Vercel, Render, Hostinger, IONOS, Strato)',
  'Stripe & Stripe Connect',
  'Technical SEO & Core Web Vitals',
];

export default async function MuhammadAhmadPage() {
  const articles = (await getBlogSummaries()).slice(0, 6);
  const featuredStudies = caseStudies.slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE_URL}/about/muhammad-ahmad#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}/about` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Muhammad Ahmad',
            item: `${SITE_URL}/about/muhammad-ahmad`,
          },
        ],
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/about#muhammad-ahmad`,
        name: 'Muhammad Ahmad',
        jobTitle: 'Founder & Lead Engineer (since 2020)',
        url: `${SITE_URL}/about/muhammad-ahmad`,
        image: `${SITE_URL}/founder-webmavien.png`,
        description:
          'Founder and Lead Engineer at WebMavien, building React, Next.js, Bubble.io, custom CRM, and AI-powered SaaS platforms since 2020 for startups and SMEs in the US, UK, Germany, EU, and UAE.',
        sameAs: [LINKEDIN_URL],
        worksFor: { '@id': `${SITE_URL}/#organization` },
        knowsAbout: TECH_STACK,
      },
    ],
  };

  return (
    <main className="min-h-screen bg-zinc-50 pt-28 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs font-['Manrope'] text-zinc-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-red-600">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/about" className="hover:text-red-600">About</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-zinc-900 font-semibold">Muhammad Ahmad</li>
          </ol>
        </nav>

        {/* Profile Hero Card */}
        <section className="bg-white rounded-3xl border border-zinc-200 shadow-sm p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-200 shadow-md">
              <Image
                src="/founder-webmavien.png"
                alt="Muhammad Ahmad — Founder & Lead Engineer at WebMavien"
                fill
                sizes="288px"
                className="object-contain"
                priority
              />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" /> Founder &amp; Lead Engineer · Since 2020
              </span>
              <span className="px-3 py-1 rounded-full bg-zinc-100 text-zinc-700 text-xs font-semibold">
                100+ Projects Delivered
              </span>
            </div>

            <h1 className="font-['Marcellus'] text-3xl sm:text-5xl font-bold text-zinc-950">
              Muhammad Ahmad
            </h1>

            <p className="font-['Manrope'] text-zinc-700 text-base sm:text-lg leading-relaxed">
              Muhammad Ahmad is the Founder and Lead Engineer at{' '}
              <Link href="/" className="text-red-600 font-semibold hover:underline">WebMavien</Link>,
              leading senior full-stack squads that ship custom websites, AI-powered SaaS MVPs,
              custom CRMs, and high-converting e-commerce stores in 21–28 days for founders across
              the US, UK, Germany, EU, and UAE.
            </p>

            <p className="font-['Manrope'] text-zinc-600 text-sm sm:text-base leading-relaxed">
              Since 2020, hands-on engineering across React, Next.js, Node.js, PostgreSQL,
              Bubble.io, and production OpenAI/Claude workflows—overseeing product scoping,
              system architecture, technical SEO, cloud &amp; VPS deployment (Vercel, Render,
              Hostinger, IONOS, Strato), and code ownership handover on every build.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-['Manrope'] font-bold text-sm transition-colors"
              >
                Book a Free Strategy Call <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-zinc-300 bg-white hover:border-red-600 hover:text-red-600 text-zinc-800 font-['Manrope'] font-semibold text-sm transition-colors"
              >
                LinkedIn Profile <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Core Tech Stack & Capabilities */}
        <section className="bg-white rounded-3xl border border-zinc-200 p-6 sm:p-10">
          <div className="flex items-center gap-2.5 mb-5">
            <Code2 className="w-5 h-5 text-red-600" />
            <h2 className="font-['Marcellus'] text-2xl font-bold text-zinc-950">
              Engineering Focus &amp; Core Tech Stack
            </h2>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {TECH_STACK.map((tech) => (
              <li
                key={tech}
                className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-200/80 font-['Manrope'] text-sm font-medium text-zinc-800"
              >
                <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0" />
                <span>{tech}</span>
              </li>
            ))}
          </ul>

          <h3 className="font-['Manrope'] text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3">
            Services Led by Muhammad Ahmad
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="px-4 py-2 rounded-full border border-zinc-200 bg-zinc-50 hover:border-red-600 hover:text-red-600 font-['Manrope'] text-sm font-medium text-zinc-800 transition-colors"
              >
                {s.name}
              </Link>
            ))}
          </div>
        </section>

        {/* Selected Case Studies */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
              <Layers className="w-5 h-5 text-red-600" />
              <h2 className="font-['Marcellus'] text-2xl sm:text-3xl font-bold text-zinc-950">
                Selected Production Launches
              </h2>
            </div>
            <Link href="/casestudies" className="text-sm font-semibold text-red-600 hover:underline inline-flex items-center gap-1">
              All Case Studies <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {featuredStudies.map((study) => (
              <Link
                key={study.slug}
                href={`/casestudies/${study.slug}`}
                className="bg-white rounded-2xl border border-zinc-200 p-6 hover:border-red-500/50 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-red-600">
                    {study.category}
                  </span>
                  <h3 className="font-['Marcellus'] text-xl font-bold text-zinc-950 mt-2 mb-2">
                    {study.title}
                  </h3>
                  <p className="font-['Manrope'] text-sm text-zinc-600 leading-relaxed mb-4">
                    {study.shortDescription}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-red-600">
                  View Case Study <ArrowUpRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Articles by Muhammad Ahmad */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-['Marcellus'] text-2xl sm:text-3xl font-bold text-zinc-950">
              Engineering &amp; Founder Guides by Muhammad Ahmad
            </h2>
            <Link href="/blog" className="text-sm font-semibold text-red-600 hover:underline inline-flex items-center gap-1">
              All Articles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {articles.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="bg-white rounded-2xl border border-zinc-200 p-6 hover:border-red-500/50 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-red-600">
                    {post.category}
                  </span>
                  <h3 className="font-['Marcellus'] text-lg font-bold text-zinc-950 mt-2 mb-2 leading-snug">
                    {post.title}
                  </h3>
                  <p className="font-['Manrope'] text-xs text-zinc-600 line-clamp-2 mb-4">
                    {post.metaDescription || post.excerpt}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-red-600">
                  Read Guide <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
