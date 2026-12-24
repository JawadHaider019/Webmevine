'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowDownUp,
  ExternalLink,
  ImageOff,
  Loader2,
  Pencil,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';

function formatDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

const SORTS = {
  newest: {
    label: 'Newest first',
    compare: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  },
  oldest: {
    label: 'Oldest first',
    compare: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
  },
  updated: {
    label: 'Recently updated',
    compare: (a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt),
  },
  titleAsc: {
    label: 'Title A – Z',
    compare: (a, b) => (a.title || '').localeCompare(b.title || '', 'en'),
  },
  titleDesc: {
    label: 'Title Z – A',
    compare: (a, b) => (b.title || '').localeCompare(a.title || '', 'en'),
  },
  category: {
    label: 'Category',
    compare: (a, b) =>
      (a.category || '').localeCompare(b.category || '', 'en') ||
      new Date(b.createdAt) - new Date(a.createdAt),
  },
  readTime: {
    label: 'Longest read',
    compare: (a, b) => Number(b.readTime || 0) - Number(a.readTime || 0),
  },
};

/** Cover thumbnail. A plain <img> because an editor may paste any image host,
 *  which next/image would refuse without a remotePatterns entry. */
function Thumbnail({ src, alt }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-100">
        <ImageOff className="h-4 w-4 text-neutral-300" />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt || ''}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="h-14 w-20 shrink-0 rounded-lg border border-neutral-200 bg-neutral-100 object-cover"
    />
  );
}

export default function AdminPostsTable({ initialPosts = [] }) {
  const router = useRouter();
  const [posts, setPosts] = useState(initialPosts);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortKey, setSortKey] = useState('newest');
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  const categories = useMemo(
    () => [...new Set(posts.map((p) => p.category).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'en')),
    [posts]
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const matches = posts.filter((post) => {
      if (statusFilter !== 'all' && (post.status || 'published') !== statusFilter) return false;
      if (categoryFilter !== 'all' && (post.category || '') !== categoryFilter) return false;
      if (!needle) return true;
      return [post.title, post.slug, post.category, ...(post.tags || [])]
        .filter(Boolean)
        .some((field) => String(field).toLowerCase().includes(needle));
    });
    // Sorting a copy keeps the original order intact for the next change.
    return [...matches].sort(SORTS[sortKey]?.compare || SORTS.newest.compare);
  }, [posts, query, statusFilter, categoryFilter, sortKey]);

  const resetFilters = () => {
    setQuery('');
    setStatusFilter('all');
    setCategoryFilter('all');
    setSortKey('newest');
  };

  const filtersActive =
    query.trim() !== '' || statusFilter !== 'all' || categoryFilter !== 'all' || sortKey !== 'newest';

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    setDeleting(true);
    setError('');
    try {
      const response = await fetch(`/api/admin/posts/${encodeURIComponent(pendingDelete.slug)}`, {
        method: 'DELETE',
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.error || 'Could not delete the post.');
        return;
      }
      setPosts((current) => current.filter((p) => p.slug !== pendingDelete.slug));
      setPendingDelete(null);
      router.refresh();
    } catch {
      setError('Could not reach the server.');
    } finally {
      setDeleting(false);
    }
  };

  const selectClass =
    'rounded-xl border border-neutral-200 bg-neutral-50 py-2.5 pl-3 pr-8 text-sm text-neutral-700 outline-none transition focus:border-neutral-400 focus:bg-white';

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white">
      {/* Search, filters and sorting */}
      <div className="space-y-3 border-b border-neutral-100 px-4 py-3.5 sm:px-5">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, slug, category or tag"
              className="w-full rounded-xl border border-neutral-200 bg-neutral-50 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-neutral-400 focus:bg-white"
            />
          </div>
          <div className="flex items-center gap-1 rounded-xl bg-neutral-100 p-1">
            {[
              ['all', 'All'],
              ['published', 'Published'],
              ['draft', 'Drafts'],
            ].map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setStatusFilter(value)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  statusFilter === value
                    ? 'bg-white text-neutral-900 shadow-sm'
                    : 'text-neutral-500 hover:text-neutral-800'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2">
            <span className="text-xs font-medium text-neutral-500">Category</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className={selectClass}
            >
              <option value="all">All categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 text-xs font-medium text-neutral-500">
              <ArrowDownUp className="h-3.5 w-3.5" />
              Sort by
            </span>
            <select
              value={sortKey}
              onChange={(e) => setSortKey(e.target.value)}
              className={selectClass}
            >
              {Object.entries(SORTS).map(([value, { label }]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>

          {filtersActive ? (
            <button
              type="button"
              onClick={resetFilters}
              className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-800"
            >
              <X className="h-3.5 w-3.5" />
              Clear filters
            </button>
          ) : null}

          <span className="ml-auto text-xs text-neutral-400">
            {filtered.length} of {posts.length}
          </span>
        </div>
      </div>

      {error ? (
        <p className="border-b border-red-100 bg-red-50 px-5 py-3 text-sm text-red-700">{error}</p>
      ) : null}

      {filtered.length === 0 ? (
        <p className="px-5 py-12 text-center text-sm text-neutral-500">
          {posts.length === 0
            ? 'No articles yet. Create your first one, or run the migration script to import the existing posts.'
            : 'No articles match these filters.'}
        </p>
      ) : (
        <ul className="divide-y divide-neutral-100">
          {filtered.map((post) => (
            <li key={post.slug} className="flex flex-wrap items-center gap-3 px-4 py-4 sm:px-5">
              <Thumbnail src={post.imageUrl} alt={post.altText || post.title} />

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                      post.language === 'de'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-neutral-100 text-neutral-700'
                    }`}
                  >
                    {post.language === 'de' ? 'DE' : 'EN'}
                  </span>
                  {post.status === 'draft' ? (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-800">
                      Draft
                    </span>
                  ) : null}
                  {post.featured ? (
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" title="Featured" />
                  ) : null}
                  <h3 className="truncate text-sm font-semibold text-neutral-900">{post.title}</h3>
                </div>
                <p className="mt-1 truncate text-xs text-neutral-500">
                  {post.language === 'de' ? `/de/blog/${post.slug}` : `/blog/${post.slug}`}
                  {post.category ? ` · ${post.category}` : ''} · {formatDate(post.createdAt)} ·{' '}
                  {post.readTime} min
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                {post.status !== 'draft' ? (
                  <Link
                    href={post.language === 'de' ? `/de/blog/${post.slug}` : `/blog/${post.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    title="View live"
                    className="rounded-lg p-2 text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-700"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                ) : null}
                <Link
                  href={`/admin/blogs/${encodeURIComponent(post.slug)}`}
                  title="Edit"
                  className="flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-700 transition hover:border-neutral-400"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setPendingDelete(post);
                  }}
                  title="Delete"
                  className="rounded-lg p-2 text-neutral-400 transition hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {pendingDelete ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/60 px-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-lg font-semibold text-neutral-900">Delete this article?</h2>
              <button
                type="button"
                onClick={() => setPendingDelete(null)}
                className="rounded-lg p-1 text-neutral-400 hover:text-neutral-700"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-sm text-neutral-600">
              <strong className="text-neutral-900">{pendingDelete.title}</strong> will be removed
              from the database and from the live blog. This cannot be undone.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPendingDelete(null)}
                className="rounded-full border border-neutral-200 px-4 py-2.5 text-sm font-medium text-neutral-700 hover:border-neutral-400"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={deleting}
                className="flex items-center gap-2 rounded-full bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-60"
              >
                {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {deleting ? 'Deleting…' : 'Delete article'}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
