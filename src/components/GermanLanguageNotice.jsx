'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import { GERMAN_LIVE, getAlternatePath, isGermanPath } from '@/lib/i18nRoutes';

const DISMISS_KEY = 'wm_de_notice_dismissed';

/**
 * Shown only on English pages when the visitor's browser language is German.
 * Never performs an automatic redirect.
 */
export default function GermanLanguageNotice() {
  const pathname = usePathname() || '/';
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!GERMAN_LIVE || isGermanPath(pathname) || pathname === '/admin' || pathname.startsWith('/admin/')) {
      setVisible(false);
      return;
    }
    try {
      if (window.sessionStorage.getItem(DISMISS_KEY) === '1') return;
      const isDeBrowser =
        typeof navigator !== 'undefined' &&
        (navigator.language?.toLowerCase().startsWith('de') ||
          navigator.languages?.some((l) => l.toLowerCase().startsWith('de')));
      if (isDeBrowser) setVisible(true);
    } catch {
      // Ignore storage errors
    }
  }, [pathname]);

  if (!visible) return null;

  const targetHref = getAlternatePath(pathname, 'de');

  const dismiss = () => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // Ignore
    }
  };

  return (
    <div className="fixed top-20 right-4 z-40 max-w-xs sm:max-w-sm rounded-xl border border-neutral-200 bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-md">
      <div className="flex items-center gap-3">
        <p className="font-['Manrope'] text-xs text-neutral-700">
          Diese Seite gibt es auch auf Deutsch.{' '}
          <Link
            href={targetHref}
            className="font-semibold text-red-600 underline underline-offset-2 hover:text-red-700"
          >
            Zur deutschen Version
          </Link>
        </p>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Hinweis schließen"
          className="shrink-0 rounded-md p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
