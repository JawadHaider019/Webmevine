// Client-side GA4 event helper & first-touch landing page / referrer attribution.

const STORAGE_KEY = 'wm_attribution_v1';

export function captureAttribution() {
  if (typeof window === 'undefined') return null;
  try {
    const existing = window.sessionStorage.getItem(STORAGE_KEY);
    if (existing) return JSON.parse(existing);

    const params = new URLSearchParams(window.location.search);
    const data = {
      landing_page: window.location.pathname + window.location.search,
      referrer: document.referrer || '(direct)',
      utm_source: params.get('utm_source') || '',
      utm_medium: params.get('utm_medium') || '',
      utm_campaign: params.get('utm_campaign') || '',
    };
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return data;
  } catch {
    return null;
  }
}

export function getAttribution() {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
    return captureAttribution() || {};
  } catch {
    return {};
  }
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  try {
    const attribution = getAttribution();
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, {
        ...attribution,
        ...params,
      });
    }
  } catch {
    // Analytics should never interrupt navigation or UI
  }
}
