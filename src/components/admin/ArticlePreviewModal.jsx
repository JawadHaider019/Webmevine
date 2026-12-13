'use client';

import { useEffect, useMemo } from 'react';
import { Monitor, Smartphone, X } from 'lucide-react';
import { useState } from 'react';
import ArticleClientView from '@/components/ArticleClientView';
import { parseArticleMarkdown } from '@/utils/articleParser';

/**
 * Full-screen preview of the draft, rendered through the same
 * ArticleClientView the live blog uses, so what the editor sees is what
 * readers get. Related posts are left empty: the draft is not in the
 * database yet, so there is nothing truthful to relate it to.
 */
export default function ArticlePreviewModal({ post, onClose }) {
  const [viewport, setViewport] = useState('desktop');

  const parsed = useMemo(
    () => parseArticleMarkdown(post?.content || '', { extractLead: true }),
    [post?.content]
  );

  // Escape closes, and the page behind must not scroll while this is open.
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-neutral-950/80">
      <div className="flex items-center gap-3 border-b border-white/10 bg-neutral-950 px-4 py-3">
        <span className="text-sm font-medium text-white">Preview</span>
        <span className="hidden truncate text-xs text-neutral-400 sm:block">
          Not saved — this is the draft as it would render.
        </span>

        <div className="ml-auto flex items-center gap-1 rounded-lg bg-white/10 p-1">
          <button
            type="button"
            onClick={() => setViewport('desktop')}
            aria-label="Desktop width"
            className={`rounded-md p-1.5 transition ${
              viewport === 'desktop' ? 'bg-white text-neutral-900' : 'text-neutral-300'
            }`}
          >
            <Monitor className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewport('mobile')}
            aria-label="Mobile width"
            className={`rounded-md p-1.5 transition ${
              viewport === 'mobile' ? 'bg-white text-neutral-900' : 'text-neutral-300'
            }`}
          >
            <Smartphone className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/10"
        >
          <X className="h-3.5 w-3.5" />
          Close
        </button>
      </div>

      <div className="flex-1 overflow-y-auto bg-white">
        <div
          className={`mx-auto bg-white ${
            viewport === 'mobile' ? 'w-[420px] max-w-full border-x border-neutral-200' : 'w-full'
          }`}
        >
          <ArticleClientView
            slug={post?.slug || 'preview'}
            initialPost={post}
            initialParsed={parsed}
            initialRelated={[]}
          />
        </div>
      </div>
    </div>
  );
}
