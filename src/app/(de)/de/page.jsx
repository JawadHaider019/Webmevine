import Link from 'next/link';
import { ArrowRight, CheckCircle2, ChevronDown, ShieldCheck } from 'lucide-react';
import { getGermanRobots, getHreflangAlternates, SITE_URL } from '@/lib/i18nRoutes';

export const metadata = {
  title: {
    absolute: 'Webentwicklung Agentur für Web-Apps zum Festpreis | WebMavien',
  },
  description:
    'Individuelle Web-Apps, Kundenportale und Rechner mit React und Next.js. Fester Preis, klare Meilensteine, Betreuung auf Deutsch. Jetzt Projekt anfragen.',
  alternates: {
    canonical: `${SITE_URL}/de`,
    languages: getHreflangAlternates('/'),
  },
  robots: getGermanRobots(),
};

const SERVICES = [
  {
    title: 'Individuelle Software',
    desc: 'Anwendungen für Abläufe, für die es keine passende Standardlösung gibt.',
    href: '/de/individuelle-softwareentwicklung',
  },
  {
    title: 'Web-Apps',
    desc: 'Schnelle Anwendungen mit React und Next.js, die im Browser laufen, am Computer und auf dem Handy.',
    href: null,
  },
  {
    title: 'Kundenportale',
    desc: 'Ein geschützter Bereich, in dem Ihre Kunden Unterlagen hochladen, Anfragen stellen und den aktuellen Stand sehen.',
    href: null,
  },
  {
    title: 'Rechner und Konfiguratoren',
    desc: 'Ihre Kunden berechnen Preise oder Tarife selbst und senden Ihnen direkt eine Anfrage.',
    href: null,
  },
  {
    title: 'Excel ablösen',
    desc: 'Aus unübersichtlichen Tabellen wird eine Anwendung mit Benutzerrechten und einer gemeinsamen Datenbasis.',
    href: null,
  },
];

const REFERENCES = [
  {
    title: 'Campuna',
    desc: 'Marktplatz rund ums Camping mit neun Kategorien, Umkreissuche und Firmenprofilen. Gestartet als MVP mit Bubble.io, danach mit Next.js neu entwickelt.',
  },
  {
    title: 'CVB Tarifrechner',
    desc: 'Drei Versicherungstarife für Wohnmobil-Vermieter, live berechnet und direkt vergleichbar. Alle Preise pflegt der Verband selbst.',
  },
  {
    title: 'CVB-Office',
    desc: 'Website mit eigener Verwaltung für Inhalte, Preise und Anfragen. Ohne Tracker und mit Hosting in Deutschland.',
  },
  {
    title: 'Dog-Camper',
    desc: 'Website für eine Wohnmobilvermietung mit Saisonpreisen, Verfügbarkeitskalender und eigenem Redaktionssystem.',
  },
];

const PROCESS_STEPS = [
  {
    title: 'Anfrage',
    desc: 'Sie beschreiben uns kurz, was Sie brauchen. Per Formular oder E-Mail, gern auf Deutsch.',
  },
  {
    title: 'Angebot',
    desc: 'Wir klären offene Fragen und senden Ihnen ein Angebot mit Festpreis, Umfang und Meilensteinen.',
  },
  {
    title: 'Entwurf',
    desc: 'Sie sehen das Design, bevor wir programmieren, und geben es frei.',
  },
  {
    title: 'Entwicklung',
    desc: 'Nach jedem Meilenstein testen Sie den aktuellen Stand auf einer geschützten Testseite.',
  },
  {
    title: 'Start',
    desc: 'Wir testen, veröffentlichen und beheben Fehler 30 Tage lang kostenlos.',
  },
];

const TRUST_POINTS = [
  {
    title: 'Ein fester Preis',
    desc: 'Der vereinbarte Umfang kostet, was im Angebot steht. Zusätzliche Wünsche beginnen wir erst nach Ihrer Freigabe.',
  },
  {
    title: 'Der Code gehört Ihnen',
    desc: 'Nach Abschluss und Bezahlung erhalten Sie den vollständigen Quellcode.',
  },
  {
    title: 'Datenschutz von Anfang an',
    desc: 'Auf Wunsch entwickeln wir ohne Tracker und betreiben Ihre Anwendung auf Servern in Deutschland.',
  },
  {
    title: 'Alles schriftlich',
    desc: 'Absprachen halten wir auf Deutsch fest. So bleibt jede Entscheidung nachvollziehbar.',
  },
];

const FAQS = [
  {
    q: 'Sprechen Sie Deutsch?',
    a: 'Wir betreuen Ihr Projekt schriftlich auf Deutsch, per E-Mail oder Chat. Gespräche führen wir auf Englisch.',
  },
  {
    q: 'Wo sitzt WebMavien?',
    a: 'WebMavien LLC ist ein in den USA eingetragenes Unternehmen. Unser Team arbeitet in Islamabad, Pakistan. Wir haben bereits mehrere Projekte für Kunden in Deutschland umgesetzt.',
  },
  {
    q: 'Wie lange dauert ein Projekt?',
    a: 'Das hängt vom Umfang ab. Den Zeitplan mit allen Meilensteinen finden Sie in Ihrem Angebot.',
  },
  {
    q: 'Können wir Inhalte später selbst ändern?',
    a: 'Ja. Auf Wunsch erhalten Sie einen Verwaltungsbereich, in dem Sie Texte, Bilder und Preise ohne Programmierkenntnisse pflegen.',
  },
  {
    q: 'Wo werden unsere Daten gespeichert?',
    a: 'Das legen wir gemeinsam fest. Auf Wunsch läuft Ihre Anwendung auf Servern in Deutschland.',
  },
  {
    q: 'Übernehmen Sie bestehende Projekte?',
    a: 'Ja. Wir prüfen zuerst den vorhandenen Code und sagen Ihnen dann, ob sich eine Weiterentwicklung oder ein Neubau lohnt.',
  },
];

export default function GermanHomePage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <main className="bg-white overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-black via-red-700 to-black text-white pt-32 pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-['Marcellus'] text-3xl sm:text-5xl lg:text-6xl leading-tight mb-6 break-words hyphens-auto">
            Ihre Agentur für Webentwicklung und individuelle Web-Apps
          </h1>
          <p className="mx-auto max-w-2xl font-['Manrope'] text-base sm:text-lg text-white/90 leading-relaxed mb-8">
            Wir entwickeln Web-Apps, Kundenportale und Online-Rechner, die zu Ihren Abläufen passen. Sie kennen den Festpreis, bevor wir anfangen, und sehen nach jedem Meilenstein ein Ergebnis.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/de/kontakt"
              className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-white px-7 font-['Manrope'] text-sm font-bold text-neutral-900 shadow-lg transition hover:bg-red-50"
            >
              Projekt unverbindlich anfragen
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
            <Link
              href="/casestudies"
              className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-xl border border-white/30 bg-white/10 px-7 font-['Manrope'] text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Referenzen ansehen
            </Link>
          </div>

          <p className="mt-8 font-['Manrope'] text-xs sm:text-sm text-white/80 tracking-wide">
            Festpreis mit Meilensteinen · Über 100 Anwendungen seit 2020 · Schriftliche Betreuung auf Deutsch
          </p>
        </div>
      </section>

      {/* Leistungen */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-['Marcellus'] text-3xl sm:text-4xl text-neutral-900 mb-10 break-words">
          Was wir für Sie entwickeln
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs"
            >
              <div>
                <h3 className="font-['Marcellus'] text-xl text-neutral-900 break-words">
                  {item.title}
                </h3>
                <p className="mt-2 font-['Manrope'] text-sm text-neutral-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
              {item.href && (
                <div className="mt-5 pt-4 border-t border-neutral-100">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 font-['Manrope'] text-sm font-semibold text-red-600 hover:text-red-700"
                  >
                    Mehr erfahren <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Referenzen */}
      <section className="bg-neutral-50 border-y border-neutral-200 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <h2 className="font-['Marcellus'] text-3xl sm:text-4xl text-neutral-900 break-words">
              Projekte für Kunden in Deutschland
            </h2>
            <Link
              href="/casestudies"
              className="inline-flex items-center gap-1.5 font-['Manrope'] text-sm font-semibold text-red-600 hover:underline"
            >
              Alle Referenzen ansehen <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {REFERENCES.map((ref) => (
              <div
                key={ref.title}
                className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs"
              >
                <h3 className="font-['Marcellus'] text-xl text-neutral-900">{ref.title}</h3>
                <p className="mt-2 font-['Manrope'] text-sm text-neutral-600 leading-relaxed">
                  {ref.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ablauf */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-['Marcellus'] text-3xl sm:text-4xl text-neutral-900 mb-10 break-words">
          So läuft Ihr Projekt ab
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((step, i) => (
            <div
              key={step.title}
              className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-red-600 font-['Manrope'] text-xs font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-3 font-['Marcellus'] text-lg text-neutral-900">{step.title}</h3>
              <p className="mt-1.5 font-['Manrope'] text-sm text-neutral-600 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Warum WebMavien */}
      <section className="bg-neutral-50 border-y border-neutral-200 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-['Marcellus'] text-3xl sm:text-4xl text-neutral-900 mb-10 break-words">
            Darauf können Sie sich verlassen
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {TRUST_POINTS.map((point) => (
              <div
                key={point.title}
                className="flex items-start gap-3.5 rounded-2xl border border-neutral-200 bg-white p-6"
              >
                <ShieldCheck className="h-6 w-6 shrink-0 text-red-600 mt-0.5" />
                <div>
                  <h3 className="font-['Marcellus'] text-xl text-neutral-900">{point.title}</h3>
                  <p className="mt-1.5 font-['Manrope'] text-sm text-neutral-600 leading-relaxed">
                    {point.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kosten */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="font-['Marcellus'] text-3xl sm:text-4xl text-neutral-900 break-words">
          Was kostet ein Projekt?
        </h2>
        <p className="mt-4 font-['Manrope'] text-base text-neutral-600 leading-relaxed">
          Kleine Projekte beginnen bei 1.000 €. Größere Web-Apps hängen vom Funktionsumfang, den Benutzerrollen und den Schnittstellen ab. Den genauen Festpreis nennen wir Ihnen vor dem Start.
        </p>
        <div className="mt-7">
          <Link
            href="/de/kontakt"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-red-600 px-7 font-['Manrope'] text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Festpreis anfragen <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* FAQ (all answers rendered directly in HTML) */}
      <section className="bg-neutral-50 border-t border-neutral-200 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-['Marcellus'] text-3xl sm:text-4xl text-neutral-900 mb-8 break-words">
            Häufige Fragen
          </h2>
          <div className="space-y-3.5">
            {FAQS.map((item) => (
              <details
                key={item.q}
                open
                className="group rounded-2xl border border-neutral-200 bg-white px-6 py-4 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-['Marcellus'] text-lg text-neutral-900 select-none">
                  <span>{item.q}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-neutral-500 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 border-t border-neutral-100 pt-3 font-['Manrope'] text-sm text-neutral-600 leading-relaxed">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="bg-neutral-950 text-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-['Marcellus'] text-3xl sm:text-4xl break-words">
            Erzählen Sie uns von Ihrem Projekt
          </h2>
          <p className="mt-4 font-['Manrope'] text-base text-neutral-300 leading-relaxed">
            Beschreiben Sie kurz, was Sie planen. Wir melden uns mit Rückfragen und einer ersten Einschätzung. Das ist kostenlos und unverbindlich.
          </p>
          <div className="mt-8">
            <Link
              href="/de/kontakt"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-red-600 px-7 font-['Manrope'] text-sm font-semibold text-white transition hover:bg-red-700"
            >
              Projekt unverbindlich anfragen <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
