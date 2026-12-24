import Link from 'next/link';
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { getGermanRobots, SITE_URL } from '@/lib/i18nRoutes';

export const metadata = {
  title: {
    absolute: 'Individuelle Softwareentwicklung zum Festpreis | WebMavien',
  },
  description:
    'Individualsoftware entwickeln lassen: passend zu Ihren Abläufen, mit Festpreis, Meilensteinen und vollem Quellcode. Beispiele, Ablauf und Kosten.',
  alternates: {
    canonical: `${SITE_URL}/de/individuelle-softwareentwicklung`,
  },
  robots: getGermanRobots(),
};

const WORTH_IT_POINTS = [
  'Wichtige Daten liegen in mehreren Excel-Dateien, und niemand weiß, welche aktuell ist.',
  'Ihr Team überträgt dieselben Angaben von Hand in mehrere Programme.',
  'Ihre Standardsoftware kann einen zentralen Ablauf nicht abbilden.',
  'Kunden fragen ständig nach dem Stand, weil sie ihn nicht selbst sehen können.',
  'Sie zahlen für viele Funktionen, die niemand nutzt.',
];

const COMPARISON_ROWS = [
  ['Start', 'Sofort nutzbar', 'Nach der Entwicklung'],
  ['Kosten', 'Laufende Lizenzgebühren', 'Einmaliger Festpreis, dazu Hosting und Pflege'],
  ['Abläufe', 'Sie passen sich dem Programm an', 'Das Programm passt sich Ihnen an'],
  ['Erweiterung', 'Nur, was der Anbieter vorsieht', 'Jederzeit möglich'],
  ['Quellcode', 'Beim Anbieter', 'Bei Ihnen'],
];

const SOFTWARE_EXAMPLES = [
  'Interne Anwendungen für Aufträge, Lager, Planung oder Freigaben',
  'CRM-Systeme nach Ihrem Vertriebsablauf',
  'Kundenportale für Unterlagen, Anfragen und Statusanzeigen',
  'Preis- und Tarifrechner mit eigener Verwaltung',
  'Marktplätze mit Inseraten, Suche und Firmenprofilen',
  'Schnittstellen, die vorhandene Programme verbinden',
];

const STEPS = [
  {
    title: 'Ablauf verstehen',
    desc: 'Sie zeigen uns, wie Sie heute arbeiten. Eine Excel-Datei oder ein paar Screenshots reichen für den Anfang.',
  },
  {
    title: 'Umfang festlegen',
    desc: 'Wir trennen, was zum Start nötig ist, von dem, was später kommen kann.',
  },
  {
    title: 'Festpreis erhalten',
    desc: 'Sie bekommen ein Angebot mit Funktionen, Meilensteinen und Zeitplan.',
  },
  {
    title: 'Entwickeln und testen',
    desc: 'Sie prüfen jeden Meilenstein auf einer Testseite, bevor es weitergeht.',
  },
  {
    title: 'Einführen',
    desc: 'Wir übernehmen vorhandene Daten, veröffentlichen die Anwendung und beheben Fehler 30 Tage lang kostenlos.',
  },
];

const COST_FACTORS = [
  'die Zahl der Funktionen und Ansichten',
  'die Zahl der Benutzerrollen',
  'Schnittstellen zu anderen Programmen',
  'die Übernahme vorhandener Daten',
  'Anforderungen an Datenschutz und Hosting',
];

const FAQS = [
  {
    q: 'Wie lange dauert die Entwicklung?',
    a: 'Das hängt vom Umfang ab. Wir empfehlen, mit einer kleinen ersten Version zu starten und sie danach auszubauen. Der Zeitplan steht im Angebot.',
  },
  {
    q: 'Wem gehört der Quellcode?',
    a: 'Ihnen. Nach Abschluss und Bezahlung übergeben wir Ihnen den vollständigen Code.',
  },
  {
    q: 'Können Sie unsere Excel-Daten übernehmen?',
    a: 'Ja. Wir prüfen die Dateien, bereinigen doppelte Einträge und übernehmen die Daten in die neue Anwendung.',
  },
  {
    q: 'Was passiert, wenn wir später mehr Funktionen brauchen?',
    a: 'Sie beschreiben den Wunsch, und wir senden Ihnen dafür einen eigenen Festpreis.',
  },
  {
    q: 'Wer kümmert sich nach dem Start um die Software?',
    a: 'Fehler beheben wir 30 Tage lang kostenlos. Danach können Sie uns mit der laufenden Pflege beauftragen oder sie selbst übernehmen.',
  },
  {
    q: 'Arbeiten Sie auf Deutsch?',
    a: 'Ja, schriftlich per E-Mail oder Chat. Gespräche führen wir auf Englisch.',
  },
];

export default function GermanCustomSoftwarePage() {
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
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-['Marcellus'] text-3xl sm:text-5xl lg:text-6xl leading-tight mb-6 break-words hyphens-auto">
            Individuelle Softwareentwicklung zum Festpreis
          </h1>
          <p className="mx-auto max-w-2xl font-['Manrope'] text-base sm:text-lg text-white/90 leading-relaxed mb-8">
            Individuelle Software bildet genau die Abläufe ab, mit denen Ihr Unternehmen arbeitet. Wir entwickeln sie als Web-App: ohne Installation, nutzbar am Computer und auf dem Handy.
          </p>
          <Link
            href="/de/kontakt"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-7 font-['Manrope'] text-sm font-bold text-neutral-900 shadow-lg transition hover:bg-red-50"
          >
            Festpreis anfragen <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Definition */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-['Marcellus'] text-3xl sm:text-4xl text-neutral-900 break-words hyphens-auto">
          Was ist Individualsoftware?
        </h2>
        <p className="mt-4 font-['Manrope'] text-base text-neutral-700 leading-relaxed">
          Individualsoftware ist eine Anwendung, die für ein bestimmtes Unternehmen entwickelt wird. Sie enthält nur die Funktionen, die Sie brauchen, und lässt sich später erweitern. Standardsoftware ist dagegen für viele Unternehmen gemacht: Sie ist schneller verfügbar, aber Sie passen Ihre Abläufe an das Programm an.
        </p>
      </section>

      {/* Wann lohnt es sich */}
      <section className="bg-neutral-50 border-y border-neutral-200 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-['Marcellus'] text-3xl sm:text-4xl text-neutral-900 mb-6 break-words hyphens-auto">
            Wann lohnt sich individuelle Software?
          </h2>
          <ul className="space-y-3">
            {WORTH_IT_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 font-['Manrope'] text-base text-neutral-700"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 rounded-2xl border border-neutral-200 bg-white p-5 font-['Manrope'] text-sm text-neutral-700 leading-relaxed">
            <strong className="text-neutral-900">Wann Standardsoftware besser ist:</strong> Für Buchhaltung, E-Mail oder Lohnabrechnung gibt es gute fertige Programme. Dort raten wir von einer Eigenentwicklung ab.
          </p>
        </div>
      </section>

      {/* Vergleich */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-['Marcellus'] text-3xl sm:text-4xl text-neutral-900 mb-8 break-words hyphens-auto">
          Standardsoftware oder Individualsoftware?
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-neutral-200">
          <table className="w-full min-w-[540px] border-collapse text-left font-['Manrope'] text-sm">
            <thead>
              <tr className="bg-neutral-900 text-white">
                <th className="px-5 py-4 font-semibold" aria-label="Kriterium" />
                <th className="px-5 py-4 font-semibold">Standardsoftware</th>
                <th className="px-5 py-4 font-semibold">Individualsoftware</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 bg-white">
              {COMPARISON_ROWS.map(([label, std, ind]) => (
                <tr key={label}>
                  <td className="px-5 py-4 font-semibold text-neutral-900">{label}</td>
                  <td className="px-5 py-4 text-neutral-600">{std}</td>
                  <td className="px-5 py-4 text-neutral-900 font-medium">{ind}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Beispiele */}
      <section className="bg-neutral-50 border-y border-neutral-200 py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-['Marcellus'] text-3xl sm:text-4xl text-neutral-900 mb-8 break-words hyphens-auto">
            Welche Software wir entwickeln
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {SOFTWARE_EXAMPLES.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-neutral-200 bg-white p-5 font-['Manrope'] text-sm text-neutral-800"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projektbeispiel */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-['Marcellus'] text-3xl sm:text-4xl text-neutral-900 mb-6 break-words hyphens-auto">
          Beispiel: Tarifrechner für den Caravan-Vermieter-Bund
        </h2>
        <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8 space-y-4 font-['Manrope'] text-sm sm:text-base text-neutral-700 leading-relaxed">
          <p>
            <strong className="text-neutral-900">Aufgabe:</strong> Vermieter von Wohnmobilen sollten ihre Versicherung selbst berechnen können. Die Tarife ändern sich jährlich, und der Verband wollte sie ohne Entwickler aktualisieren.
          </p>
          <p>
            <strong className="text-neutral-900">Lösung:</strong> Wir haben einen Rechner entwickelt, der drei Tarife gleichzeitig berechnet und nebeneinander zeigt. Preise, Altersgrenzen und Selbstbeteiligungen stehen nicht im Code, sondern lassen sich in der Verwaltung ändern.
          </p>
          <p>
            <strong className="text-neutral-900">Ergebnis:</strong> Vermieter sehen ihren Jahresbeitrag direkt auf der Website. Anfragen landen gesammelt in der Verwaltung und lassen sich exportieren.
          </p>
          <p>
            <strong className="text-neutral-900">Technik:</strong> Next.js, React, Node.js, PostgreSQL
          </p>
          <div className="pt-2">
            <Link
              href="/casestudies/cvb-insurance"
              className="inline-flex items-center gap-1.5 font-semibold text-red-600 hover:underline"
            >
              Zum Projekt <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Ablauf */}
      <section className="bg-neutral-50 border-y border-neutral-200 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-['Marcellus'] text-3xl sm:text-4xl text-neutral-900 mb-10 break-words hyphens-auto">
            Software entwickeln lassen in fünf Schritten
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {STEPS.map((step, i) => (
              <div
                key={step.title}
                className="rounded-2xl border border-neutral-200 bg-white p-5"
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
        </div>
      </section>

      {/* Kosten */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-['Marcellus'] text-3xl sm:text-4xl text-neutral-900 mb-4 break-words hyphens-auto">
          Was kostet individuelle Softwareentwicklung?
        </h2>
        <p className="font-['Manrope'] text-base text-neutral-700 leading-relaxed mb-4">
          Kleine Projekte beginnen bei 1.000 €, zum Beispiel ein einfacher Rechner oder die Erweiterung einer bestehenden Anwendung. Umfangreichere Software kostet mehr. Den Preis bestimmen vor allem:
        </p>
        <ul className="space-y-2 mb-6">
          {COST_FACTORS.map((factor) => (
            <li
              key={factor}
              className="flex items-start gap-2.5 font-['Manrope'] text-sm sm:text-base text-neutral-700"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-red-600 mt-1" />
              <span>{factor}</span>
            </li>
          ))}
        </ul>
        <p className="font-['Manrope'] text-base font-medium text-neutral-900 mb-6">
          Sie erhalten den Festpreis, bevor Sie sich entscheiden.
        </p>
        <Link
          href="/de/kontakt"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-red-600 px-7 font-['Manrope'] text-sm font-semibold text-white transition hover:bg-red-700"
        >
          Festpreis anfragen <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {/* Technik */}
      <section className="bg-neutral-50 border-y border-neutral-200 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-['Marcellus'] text-3xl sm:text-4xl text-neutral-900 mb-4 break-words hyphens-auto">
            Technik und Datenschutz
          </h2>
          <p className="font-['Manrope'] text-base text-neutral-700 leading-relaxed">
            Wir entwickeln mit React, Next.js, Node.js und PostgreSQL. Diese Technik ist weit verbreitet, sodass auch andere Entwickler Ihre Software weiterführen können. Auf Wunsch betreiben wir sie auf Servern in Deutschland, mit Benutzerrechten, Zwei-Faktor-Anmeldung und regelmäßigen Backups.
          </p>
        </div>
      </section>

      {/* FAQ (all answers rendered directly in HTML) */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-['Marcellus'] text-3xl sm:text-4xl text-neutral-900 mb-8 break-words hyphens-auto">
          Häufige Fragen
        </h2>
        <div className="space-y-3.5">
          {FAQS.map((item) => (
            <details
              key={item.q}
              open
              className="group rounded-2xl border border-neutral-200 bg-neutral-50 px-6 py-4 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-['Marcellus'] text-lg text-neutral-900 select-none">
                <span>{item.q}</span>
                <ChevronDown className="h-4 w-4 shrink-0 text-neutral-500 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 border-t border-neutral-200/70 pt-3 font-['Manrope'] text-sm text-neutral-600 leading-relaxed">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Closing Section */}
      <section className="bg-neutral-950 text-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-['Marcellus'] text-3xl sm:text-4xl break-words hyphens-auto">
            Welchen Ablauf möchten Sie vereinfachen?
          </h2>
          <p className="mt-4 font-['Manrope'] text-base text-neutral-300 leading-relaxed">
            Beschreiben Sie ihn in ein paar Sätzen. Wir sagen Ihnen ehrlich, ob sich individuelle Software dafür lohnt.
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
