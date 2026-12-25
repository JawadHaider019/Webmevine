export const SITE_URL = 'https://webmavien.com';

// Flip to `true` when the German section and legal pages are ready to go live.
export const GERMAN_LIVE = false;
export const LEGAL_LIVE = false;

export const BILINGUAL_ROUTES = [
  { en: '/', de: '/de' },
  { en: '/services', de: '/de/leistungen' },
  { en: '/casestudies', de: '/de/projekte' },
  { en: '/process', de: '/de/prozess' },
  { en: '/blog', de: '/de/blog' },
  { en: '/about', de: '/de/ueber-uns' },
  { en: '/contact', de: '/de/kontakt' },
];

export function normalizePath(pathname = '/') {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export function isGermanPath(pathname = '/') {
  const p = normalizePath(pathname);
  return p === '/de' || p.startsWith('/de/');
}

/**
 * Returns the matching page in `targetLang` ('en' | 'de'), or that language's
 * homepage ('/' or '/de') if no bilingual pair exists.
 */
export function getAlternatePath(pathname = '/', targetLang = 'de') {
  const p = normalizePath(pathname);
  const pair = BILINGUAL_ROUTES.find((r) => r.en === p || r.de === p);
  if (pair) return targetLang === 'de' ? pair.de : pair.en;
  return targetLang === 'de' ? '/de' : '/';
}

/**
 * Returns Next.js `alternates.languages` object (de, en, x-default -> en)
 * ONLY for pages that exist in both languages.
 */
export function getHreflangAlternates(enPath) {
  const p = normalizePath(enPath);
  const pair = BILINGUAL_ROUTES.find((r) => r.en === p);
  if (!pair) return undefined;
  return {
    de: `${SITE_URL}${pair.de}`,
    en: `${SITE_URL}${pair.en}`,
    'x-default': `${SITE_URL}${pair.en}`,
  };
}

export function getGermanRobots() {
  return GERMAN_LIVE
    ? { index: true, follow: true }
    : { index: false, follow: false };
}
