import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getGermanRobots, getHreflangAlternates, SITE_URL } from '@/lib/i18nRoutes';

export const metadata = {
  title: 'Unser 21-Tage-Entwicklungsprozess | WebMavien',
  description:
    'Von der Idee zum produktiven Launch in 21–28 Tagen: strukturierte Wochen-Sprints, direkte Kommunikation, volles Code-Eigentum und Geld-zurück-Garantie.',
  alternates: {
    canonical: `${SITE_URL}/de/prozess`,
    languages: getHreflangAlternates('/process'),
  },
  robots: getGermanRobots(),
};

const STEPS = [
  {
    week: 'Woche 1',
    title: 'Strategie, Scope & Architektur',
    desc: 'Wir definieren die wichtigsten Nutzer-Workflows, Datenmodelle, Schnittstellen und SEO-Anforderungen verbindlich vor dem ersten Code.',
  },
  {
    week: 'Woche 2',
    title: 'UX/UI-Design & Klick-Prototyp',
    desc: 'Sie erhalten ein klares, conversion-orientiertes Design zur Freigabe, bevor wir in die volle Umsetzung gehen.',
  },
  {
    week: 'Woche 3',
    title: 'Full-Stack-Entwicklung',
    desc: 'Umsetzung von Frontend, Backend, Datenbank, CMS, Zahlungen und Integrationen mit laufenden Zwischenständen.',
  },
  {
    week: 'Woche 4',
    title: 'QA, Performance-Check & Launch',
    desc: 'Ausführliches Testing, DSGVO-/Consent-Prüfung, Deployment auf Ihrer Infrastruktur und vollständige Übergabe.',
  },
];

export default function GermanProcessPage() {
  return (
    <main className="bg-white">
      <section className="bg-gradient-to-br from-black via-red-700 to-black text-white pt-32 pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-['Manrope'] text-xs font-semibold uppercase tracking-[0.2em] text-white/75 mb-4">
            Ablauf &amp; Methodik
          </p>
          <h1 className="font-['Marcellus'] text-4xl sm:text-6xl mb-5">
            In 21 Tagen vom Konzept zum Launch
          </h1>
          <p className="mx-auto max-w-2xl font-['Manrope'] text-base sm:text-lg text-white/85">
            Klare Meilensteine, transparente Kommunikation und 100 % Eigentum an Code, Design und Hosting-Accounts.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {STEPS.map((step) => (
            <div key={step.week} className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
              <span className="inline-block rounded-full bg-red-100 px-3 py-1 font-['Manrope'] text-xs font-bold uppercase tracking-wider text-red-700">
                {step.week}
              </span>
              <h2 className="mt-4 font-['Marcellus'] text-2xl text-neutral-900">{step.title}</h2>
              <p className="mt-2 font-['Manrope'] text-sm text-neutral-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-neutral-900 p-8 text-center text-white">
          <h2 className="font-['Marcellus'] text-2xl sm:text-3xl">
            Bereit für Ihren Projektstart?
          </h2>
          <p className="mt-2 font-['Manrope'] text-sm text-neutral-300">
            Im kostenlosen Erstgespräch klären wir Umfang, Tech-Stack und den konkreten Zeitplan.
          </p>
          <Link
            href="/de/kontakt"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 font-['Manrope'] text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Kostenloses Erstgespräch buchen <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
