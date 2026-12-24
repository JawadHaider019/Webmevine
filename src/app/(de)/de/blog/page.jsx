import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { getBlogSummaries } from '@/lib/blogs';
import { getGermanRobots, getHreflangAlternates, SITE_URL } from '@/lib/i18nRoutes';

export const metadata = {
  title: 'Ratgeber & Leitfäden zu Web, SaaS & KI | WebMavien',
  description:
    'Praxisnahe Leitfäden zu SaaS- und MVP-Entwicklung, individuellen CRM-Systemen, KI-Automatisierung und Next.js für Unternehmen im DACH-Raum.',
  alternates: {
    canonical: `${SITE_URL}/de/blog`,
    languages: getHreflangAlternates('/blog'),
  },
  robots: getGermanRobots(),
};

export default async function GermanBlogListingPage() {
  const posts = await getBlogSummaries('de');

  return (
    <main className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-black via-red-700 to-black text-white pt-32 pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-['Manrope'] text-xs font-semibold uppercase tracking-[0.2em] text-white/75 mb-4">
            WebMavien Ratgeber
          </p>
          <h1 className="font-['Marcellus'] text-4xl sm:text-6xl mb-5">
            Leitfäden für Web, SaaS &amp; KI
          </h1>
          <p className="mx-auto max-w-2xl font-['Manrope'] text-base sm:text-lg text-white/85">
            Praxiswissen zu Software-Architektur, MVP-Umsetzung, individuellen CRMs und technischem SEO.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        {posts.length === 0 ? (
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-10 text-center">
            <h2 className="font-['Marcellus'] text-2xl text-neutral-900">
              Noch keine deutschen Artikel veröffentlicht
            </h2>
            <p className="mt-2 font-['Manrope'] text-sm text-neutral-600">
              Sobald ein Artikel im Admin-Bereich auf „German“ veröffentlicht wird, erscheint er automatisch hier.
            </p>
            <Link
              href="/de/kontakt"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 font-['Manrope'] text-sm font-semibold text-white hover:bg-red-700"
            >
              Erstgespräch vereinbaren <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => {
              const dateText = post.createdAt
                ? new Date(post.createdAt).toLocaleDateString('de-DE', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                    timeZone: 'UTC',
                  })
                : '';
              return (
                <Link
                  key={post.slug}
                  href={`/de/blog/${post.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative h-48 w-full bg-neutral-100">
                    <Image
                      src={post.imageUrl}
                      alt={post.altText || post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      {post.category && (
                        <span className="inline-block rounded-full bg-red-50 px-2.5 py-0.5 font-['Manrope'] text-[11px] font-semibold text-red-700">
                          {post.category}
                        </span>
                      )}
                      <h2 className="mt-3 font-['Marcellus'] text-xl text-neutral-900 group-hover:text-red-600 transition-colors">
                        {post.title}
                      </h2>
                      <p className="mt-2 font-['Manrope'] text-sm text-neutral-600 line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4 font-['Manrope'] text-xs text-neutral-500">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" /> {dateText}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" /> {post.readTime} Min.
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
