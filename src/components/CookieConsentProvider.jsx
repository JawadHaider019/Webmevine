'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'wm_cookie_consent';
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365; // 1 year

const DEFAULT_PREFERENCES = {
  essential: true,
  analytics: false,
  marketing: false,
  external: false,
};

const CookieConsentContext = createContext({
  consent: null,
  hydrated: false,
  lang: 'en',
  setLang: () => {},
  settingsOpen: false,
  openSettings: () => {},
  closeSettings: () => {},
  acceptAll: () => {},
  rejectAll: () => {},
  savePreferences: () => {},
  enableExternal: () => {},
});

function readStoredConsent() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return null;
    return {
      essential: true,
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
      external: Boolean(parsed.external),
      updatedAt: parsed.updatedAt || null,
    };
  } catch {
    return null;
  }
}

function persistConsent(prefs) {
  if (typeof window === 'undefined') return;
  const payload = {
    essential: true,
    analytics: Boolean(prefs.analytics),
    marketing: Boolean(prefs.marketing),
    external: Boolean(prefs.external),
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    const secureFlag = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${STORAGE_KEY}=${encodeURIComponent(
      JSON.stringify(payload)
    )}; Path=/; Max-Age=${COOKIE_MAX_AGE_SECONDS}; SameSite=Lax${secureFlag}`;
  } catch {
    // Ignore storage errors in restricted environments
  }
  return payload;
}

export function CookieConsentProvider({ children }) {
  const [consent, setConsent] = useState(null);
  const [hydrated, setHydrated] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [lang, setLang] = useState('en');

  useEffect(() => {
    setConsent(readStoredConsent());
    if (typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('de')) {
      setLang('de');
    }
    setHydrated(true);
  }, []);

  const acceptAll = useCallback(() => {
    const saved = persistConsent({
      essential: true,
      analytics: true,
      marketing: true,
      external: true,
    });
    setConsent(saved);
    setSettingsOpen(false);
  }, []);

  const rejectAll = useCallback(() => {
    const saved = persistConsent({ ...DEFAULT_PREFERENCES });
    setConsent(saved);
    setSettingsOpen(false);
  }, []);

  const savePreferences = useCallback((prefs) => {
    const saved = persistConsent({ ...DEFAULT_PREFERENCES, ...prefs });
    setConsent(saved);
    setSettingsOpen(false);
  }, []);

  const enableExternal = useCallback(() => {
    const base = consent || DEFAULT_PREFERENCES;
    const saved = persistConsent({ ...base, external: true });
    setConsent(saved);
  }, [consent]);

  const openSettings = useCallback(() => setSettingsOpen(true), []);
  const closeSettings = useCallback(() => setSettingsOpen(false), []);

  return (
    <CookieConsentContext.Provider
      value={{
        consent,
        hydrated,
        lang,
        setLang,
        settingsOpen,
        openSettings,
        closeSettings,
        acceptAll,
        rejectAll,
        savePreferences,
        enableExternal,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent() {
  return useContext(CookieConsentContext);
}
