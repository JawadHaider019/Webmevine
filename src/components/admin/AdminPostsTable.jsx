'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ExternalLink,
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

export default function AdminPostsTable({ initialPosts = [] }) {
  const router = useRouter();
  const [posts, setPosts] = useState(initialPosts);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (statusFilter !== 'all' && (post.status || 'published') !== statusFilter) return false;
      if (!needle) return true;
      return [post.title, post.slug, post.category, ...(post.tags || [])]
        .filter(Boolean)
        .some((field) => String(field).toLowerCase().includes(needle));
    });
  }, [posts, query, statusFilter]);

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

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white">
      <div className="flex flex-wrap items-center gap-3 border-b border-neutral-100 px-4 py-3.5 sm:px-5">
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
        <span className="text-xs text-neutral-400">
          {filtered.length} of {posts.length}
        </span>
      </div>

      {error ? (
        <p className="border-b border-red-100 bg-red-50 px-5 py-3 text-sm text-red-700">{error}</p>
      ) : null}

      {filtered.length === 0 ? (
        <p className="px-5 py-12 text-center text-sm text-neutral-500">
          {posts.length === 0
            ? 'No articles yet. Create your first one, or run the migration script to import the existing posts.'
            : 'No articles match this filter.'}
        </p>
      ) : (
        <ul className="divide-y divide-neutral-100">
          {filtered.map((post) => (
            <li key={post.slug} className="flex flex-wrap items-center gap-3 px-4 py-4 sm:px-5">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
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
                  /blog/{post.slug}
                  {post.category ? ` · ${post.category}` : ''} · {formatDate(post.createdAt)} ·{' '}
                  {post.readTime} min
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                {post.status !== 'draft' ? (
                  <Link
                    href={`/blog/${post.slug}`}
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
