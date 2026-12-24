'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Cookie, Settings2, X } from 'lucide-react';
import { useCookieConsent } from '@/components/CookieConsentProvider';

const COPY = {
  en: {
    bannerTitle: 'Your privacy & cookie settings',
    bannerBody:
      'We use essential cookies to keep this site running. Optional analytics (Google Analytics / Tag Manager, Microsoft Clarity), marketing (Meta Pixel), and external booking tools (Calendly) only load if you give your consent.',
    acceptAll: 'Accept all',
    rejectAll: 'Reject all',
    settings: 'Settings',
    modalTitle: 'Cookie & Privacy Settings',
    modalSubtitle:
      'Choose which optional services you allow. You can change or withdraw your consent at any time via "Cookie settings" in the footer.',
    saveSelection: 'Save selection',
    alwaysActive: 'Always active',
    categories: [
      {
        key: 'essential',
        title: 'Essential',
        desc: 'Required for core site navigation, security, and saving your privacy preferences.',
        locked: true,
      },
      {
        key: 'analytics',
        title: 'Analytics (Google Analytics / Tag Manager & Microsoft Clarity)',
        desc: 'Helps us understand page performance and improve user experience. Blocked until accepted.',
        locked: false,
      },
      {
        key: 'marketing',
        title: 'Marketing (Meta Pixel)',
        desc: 'Measures campaign effectiveness across Meta platforms. Blocked until accepted.',
        locked: false,
      },
      {
        key: 'external',
        title: 'External Booking Widget (Calendly)',
        desc: 'Loads the interactive strategy-call calendar on the contact page.',
        locked: false,
      },
    ],
  },
  de: {
    bannerTitle: 'Ihre Entscheidung zu Cookies',
    bannerBody:
      'Mit Ihrer Einwilligung nutzen wir Google-, Meta- und Microsoft-Dienste, um die Nutzung unserer Website auszuwerten und Werbung zu messen. Dabei können Daten in die USA übertragen werden. Sie können Ihre Auswahl jederzeit ändern.',
    acceptAll: 'Alle akzeptieren',
    rejectAll: 'Alle ablehnen',
    settings: 'Einstellungen',
    modalTitle: 'Cookie- & Datenschutzeinstellungen',
    modalSubtitle:
      'Wählen Sie aus, welche optionalen Dienste Sie zulassen möchten. Sie können Ihre Auswahl jederzeit über „Cookie settings“ im Footer ändern.',
    saveSelection: 'Auswahl speichern',
    alwaysActive: 'Immer aktiv',
    categories: [
      {
        key: 'essential',
        title: 'Essenziell',
        desc: 'Notwendig für grundlegende Seitenfunktionen, Sicherheit und die Speicherung Ihrer Einwilligung.',
        locked: true,
      },
      {
        key: 'analytics',
        title: 'Analyse (Google Analytics / Tag Manager & Microsoft Clarity)',
        desc: 'Hilft uns, die Website-Performance zu verstehen und zu verbessern. Erst nach Zustimmung aktiv.',
        locked: false,
      },
      {
        key: 'marketing',
        title: 'Marketing (Meta Pixel)',
        desc: 'Misst die Wirksamkeit von Kampagnen auf Meta-Plattformen. Erst nach Zustimmung aktiv.',
        locked: false,
      },
      {
        key: 'external',
        title: 'Externer Buchungskalender (Calendly)',
        desc: 'Lädt den interaktiven Terminkalender auf der Kontaktseite.',
        locked: false,
      },
    ],
  },
};

export default function CookieBanner() {
  const pathname = usePathname() || '';
  const {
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
  } = useCookieConsent();

  const [draft, setDraft] = useState({
    analytics: false,
    marketing: false,
    external: false,
  });

  useEffect(() => {
    if (consent) {
      setDraft({
        analytics: Boolean(consent.analytics),
        marketing: Boolean(consent.marketing),
        external: Boolean(consent.external),
      });
    } else {
      setDraft({ analytics: false, marketing: false, external: false });
    }
  }, [consent, settingsOpen]);

  // Do not render on /admin routes or before client hydration
  if (!hydrated || pathname === '/admin' || pathname.startsWith('/admin/')) {
    return null;
  }

  const t = COPY[lang] || COPY.en;
  const showBanner = consent === null && !settingsOpen;

  const LangSwitcher = () => (
    <div
      className="inline-flex rounded-lg border border-neutral-200 bg-neutral-100 p-0.5 text-xs font-semibold"
      role="group"
      aria-label="Language"
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`rounded-md px-2 py-1 transition ${
          lang === 'en' ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:text-neutral-900'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('de')}
        className={`rounded-md px-2 py-1 transition ${
          lang === 'de' ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:text-neutral-900'
        }`}
      >
        DE
      </button>
    </div>
  );

  return (
    <>
      {showBanner && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label={t.bannerTitle}
          className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-5 pointer-events-none"
        >
          <div className="pointer-events-auto mx-auto max-w-4xl rounded-2xl border border-neutral-200 bg-white/95 p-5 shadow-2xl backdrop-blur-md">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <Cookie className="h-5 w-5" />
                </div>
                <h2 className="font-['Marcellus'] text-lg font-bold text-neutral-900">
                  {t.bannerTitle}
                </h2>
              </div>
              <LangSwitcher />
            </div>

            <p className="mt-3 font-['Manrope'] text-sm leading-relaxed text-neutral-600">
              {t.bannerBody}
            </p>

            {/* Equal-prominence Accept all & Reject all buttons + Settings */}
            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-end">
              <button
                type="button"
                onClick={openSettings}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-neutral-300 bg-white px-5 font-['Manrope'] text-sm font-semibold text-neutral-700 transition hover:bg-neutral-100 cursor-pointer"
              >
                <Settings2 className="h-4 w-4" />
                {t.settings}
              </button>

              <button
                type="button"
                onClick={rejectAll}
                className="inline-flex h-11 min-w-[156px] items-center justify-center rounded-xl bg-neutral-900 px-6 font-['Manrope'] text-sm font-semibold text-white transition hover:bg-neutral-800 cursor-pointer"
              >
                {t.rejectAll}
              </button>

              <button
                type="button"
                onClick={acceptAll}
                className="inline-flex h-11 min-w-[156px] items-center justify-center rounded-xl bg-red-600 px-6 font-['Manrope'] text-sm font-semibold text-white transition hover:bg-red-700 cursor-pointer"
              >
                {t.acceptAll}
              </button>
            </div>
          </div>
        </div>
      )}

      {settingsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.modalTitle}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-xl rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-['Marcellus'] text-xl font-bold text-neutral-900">
                  {t.modalTitle}
                </h2>
                <p className="mt-1 font-['Manrope'] text-xs leading-relaxed text-neutral-500">
                  {t.modalSubtitle}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <LangSwitcher />
                <button
                  type="button"
                  onClick={closeSettings}
                  aria-label="Close"
                  className="rounded-lg p-1.5 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {t.categories.map((cat) => {
                const checked = cat.locked ? true : Boolean(draft[cat.key]);
                return (
                  <div
                    key={cat.key}
                    className="flex items-start justify-between gap-4 rounded-xl border border-neutral-200 bg-neutral-50 p-3.5"
                  >
                    <div>
                      <p className="font-['Manrope'] text-sm font-semibold text-neutral-900">
                        {cat.title}
                      </p>
                      <p className="mt-0.5 font-['Manrope'] text-xs text-neutral-600">
                        {cat.desc}
                      </p>
                    </div>
                    {cat.locked ? (
                      <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-1 font-['Manrope'] text-xs font-semibold text-emerald-800">
                        {t.alwaysActive}
                      </span>
                    ) : (
                      <button
                        type="button"
                        role="switch"
                        aria-checked={checked}
                        aria-label={cat.title}
                        onClick={() =>
                          setDraft((prev) => ({ ...prev, [cat.key]: !prev[cat.key] }))
                        }
                        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                          checked ? 'bg-red-600' : 'bg-neutral-300'
                        }`}
                      >
                        <span
                          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                            checked ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => savePreferences(draft)}
                className="inline-flex h-11 items-center justify-center rounded-xl border border-neutral-300 bg-white px-5 font-['Manrope'] text-sm font-semibold text-neutral-800 transition hover:bg-neutral-100 cursor-pointer"
              >
                {t.saveSelection}
              </button>

              <div className="flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={rejectAll}
                  className="inline-flex h-11 min-w-[144px] items-center justify-center rounded-xl bg-neutral-900 px-5 font-['Manrope'] text-sm font-semibold text-white transition hover:bg-neutral-800 cursor-pointer"
                >
                  {t.rejectAll}
                </button>
                <button
                  type="button"
                  onClick={acceptAll}
                  className="inline-flex h-11 min-w-[144px] items-center justify-center rounded-xl bg-red-600 px-5 font-['Manrope'] text-sm font-semibold text-white transition hover:bg-red-700 cursor-pointer"
                >
                  {t.acceptAll}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
