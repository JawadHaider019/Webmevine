import Link from 'next/link';
import { AlertTriangle, FileText, PlusCircle, Star } from 'lucide-react';
import AdminPostsTable from '@/components/admin/AdminPostsTable';
import { listPostSummaries } from '@/lib/blogAdmin';
import { isMongoConfigured } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  let posts = [];
  let loadError = '';

  if (!isMongoConfigured()) {
    loadError = 'MONGODB_URI is not set, so no posts can be loaded. Add it to .env.local.';
  } else {
    try {
      posts = await listPostSummaries();
    } catch (err) {
      loadError = `Could not reach MongoDB: ${err.message}`;
    }
  }

  const published = posts.filter((p) => p.status !== 'draft').length;
  const drafts = posts.length - published;
  const featured = posts.filter((p) => p.featured).length;

  const stats = [
    { label: 'Published', value: published, icon: FileText },
    { label: 'Drafts', value: drafts, icon: FileText },
    { label: 'Featured', value: featured, icon: Star },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
            Articles
          </h1>
          <p className="mt-1.5 text-sm text-neutral-500">
            Write, edit and publish blog posts. Publishing refreshes the live blog right away.
          </p>
        </div>
        <Link
          href="/admin/blogs/new"
          className="flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-neutral-900 px-5 py-3 text-sm font-semibold text-white transition hover:opacity-95"
        >
          <PlusCircle className="h-4 w-4" />
          New article
        </Link>
      </div>

      {loadError ? (
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <p className="font-medium">The post list could not be loaded.</p>
            <p className="mt-1 text-amber-800">{loadError}</p>
          </div>
        </div>
      ) : null}

      <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="rounded-2xl border border-neutral-200 bg-white px-4 py-4 sm:px-5"
          >
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-neutral-500">
              <Icon className="h-3.5 w-3.5" />
              {label}
            </div>
            <div className="mt-2 text-2xl font-semibold text-neutral-900 sm:text-3xl">{value}</div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <AdminPostsTable initialPosts={posts} />
      </div>
    </div>
  );
}
