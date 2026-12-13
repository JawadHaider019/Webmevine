import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import { getAllBlogs } from '@/lib/blogs';

export default async function LatestGuides() {
  const posts = (await getAllBlogs()).slice(0, 3);
  if (!posts.length) return null;

  return (
    <section className="py-16 bg-zinc-50 border-t border-gray-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-['Manrope'] text-xs font-bold uppercase tracking-widest text-red-600 block mb-2">
              Founder &amp; Engineering Playbooks
            </span>
            <h2 className="font-['Marcellus'] text-3xl sm:text-4xl font-bold text-gray-900">
              Latest Architecture &amp; Growth Guides
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 font-['Manrope'] text-sm font-bold text-red-600 hover:gap-2.5 transition-all"
          >
            View All Engineering Guides <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group bg-white rounded-2xl border border-gray-200 p-6 hover:border-red-500/40 hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-red-50 text-red-600 text-[11px] font-['Manrope'] font-bold">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-['Manrope'] text-gray-500">
                    <Clock className="w-3 h-3" /> {post.read_time}
                  </span>
                </div>
                <h3 className="font-['Marcellus'] text-xl font-bold text-gray-900 group-hover:text-red-600 transition-colors leading-snug mb-2.5">
                  {post.title}
                </h3>
                <p className="font-['Manrope'] text-sm text-gray-600 line-clamp-3 leading-relaxed mb-4">
                  {post.metaDescription || post.excerpt}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-['Manrope'] text-xs font-bold text-red-600 group-hover:gap-2.5 transition-all">
                Read Guide <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
