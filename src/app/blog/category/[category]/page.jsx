import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Clock } from 'lucide-react';
import { getAllBlogs } from '@/lib/blogs';

const SITE_URL = 'https://webmavien.com';

// Pre-rendered per category, but re-renderable on demand after a blog
// publish revalidates the cache. Unknown categories still return 404 below.
export const dynamicParams = true;

export function slugifyCategory(cat = '') {
  return String(cat)
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const CATEGORY_INTROS = {
  'hiring-an-agency':
    'Practical buyer guides for founders and SMEs evaluating web, SaaS MVP, custom CRM, and e-commerce agencies across the UK, USA, UAE, and globally.',
  'saas-mvp':
    'Architecture blueprints, tech stack comparisons, and 21-day launch playbooks for building scalable SaaS MVPs.',
  'ai-agents':
    'Engineering guides for production AI agents, RAG pipelines, deterministic workflows, and business process automation.',
  'ai-and-saas':
    'Deep dives into defensible AI SaaS architecture, token economics, and multi-tenant product engineering.',
  'custom-crm':
    'Guides on replacing spreadsheets and per-seat SaaS CRMs with tailored internal tools and client portals.',
  'e-commerce':
    'Headless Next.js e-commerce, checkout conversion optimization, and Core Web Vitals engineering.',
};

async function getCategoryMap() {
  const posts = await getAllBlogs();
  const map = new Map();
  for (const post of posts) {
    if (!post.category) continue;
    const slug = slugifyCategory(post.category);
    if (!map.has(slug)) {
      map.set(slug, { name: post.category, slug, posts: [] });
    }
    map.get(slug).posts.push(post);
  }
  return map;
}

export async function generateStaticParams() {
  return Array.from((await getCategoryMap()).keys()).map((category) => ({ category }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  const entry = (await getCategoryMap()).get(category);
  if (!entry) return {};
  const url = `${SITE_URL}/blog/category/${entry.slug}`;
  const description =
    CATEGORY_INTROS[entry.slug] ||
    `Read WebMavien engineering guides and founder playbooks on ${entry.name}.`;

  return {
    title: { absolute: `${entry.name} Guides & Insights | WebMavien Blog` },
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${entry.name} Guides & Insights | WebMavien Blog`,
      description,
      url,
      siteName: 'WebMavien',
      type: 'website',
    },
  };
}

export default async function BlogCategoryPage({ params }) {
  const { category } = await params;
  const map = await getCategoryMap();
  const entry = map.get(category);
  if (!entry) notFound();

  const url = `${SITE_URL}/blog/category/${entry.slug}`;
  const intro =
    CATEGORY_INTROS[entry.slug] ||
    `Practical architecture guides, stack comparisons, and founder playbooks in ${entry.name} from WebMavien senior engineers.`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: entry.name, item: url },
        ],
      },
      {
        '@type': 'CollectionPage',
        '@id': `${url}#collection`,
        url,
        name: `${entry.name} — WebMavien Blog`,
        description: intro,
        isPartOf: { '@id': `${SITE_URL}/blog#blog` },
      },
    ],
  };

  const allCategories = Array.from(map.values());

  return (
    <main className="min-h-screen bg-zinc-50 pt-28 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <nav aria-label="Breadcrumb" className="text-xs font-['Manrope'] text-zinc-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-red-600">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/blog" className="hover:text-red-600">Blog</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-zinc-900 font-semibold">{entry.name}</li>
          </ol>
        </nav>

        <header className="bg-white rounded-3xl border border-zinc-200 p-8 sm:p-10">
          <span className="font-['Manrope'] text-xs font-bold uppercase tracking-widest text-red-600">
            Blog Category
          </span>
          <h1 className="font-['Marcellus'] text-3xl sm:text-5xl font-bold text-zinc-950 mt-2 mb-4">
            {entry.name}
          </h1>
          <p className="font-['Manrope'] text-zinc-600 text-base sm:text-lg max-w-3xl leading-relaxed mb-6">
            {intro}
          </p>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/blog"
              className="px-3.5 py-1.5 rounded-full border border-zinc-200 text-xs font-['Manrope'] font-semibold text-zinc-700 hover:border-red-600 hover:text-red-600 transition-colors"
            >
              All Topics
            </Link>
            {allCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/blog/category/${cat.slug}`}
                className={`px-3.5 py-1.5 rounded-full text-xs font-['Manrope'] font-semibold transition-colors ${
                  cat.slug === entry.slug
                    ? 'bg-red-600 text-white'
                    : 'border border-zinc-200 text-zinc-700 hover:border-red-600 hover:text-red-600'
                }`}
              >
                {cat.name} ({cat.posts.length})
              </Link>
            ))}
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {entry.posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group bg-white rounded-2xl overflow-hidden border border-zinc-200 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-48 bg-zinc-100 overflow-hidden">
                <img
                  src={post.imageUrl}
                  alt={post.altText || post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] text-zinc-400 font-medium flex items-center gap-1.5 mb-2">
                    <Clock className="w-3 h-3" /> {post.read_time}
                  </span>
                  <h2 className="font-['Marcellus'] font-bold text-xl text-zinc-950 group-hover:text-red-600 transition-colors leading-snug mb-2">
                    {post.title}
                  </h2>
                  <p className="font-['Manrope'] text-sm text-zinc-600 line-clamp-3 leading-relaxed">
                    {post.metaDescription || post.excerpt}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 mt-4 group-hover:gap-2.5 transition-all">
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}
