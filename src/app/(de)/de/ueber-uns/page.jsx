import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getGermanRobots, getHreflangAlternates, SITE_URL } from '@/lib/i18nRoutes';

export const metadata = {
  title: 'Über WebMavien | Web- & SaaS-Agentur',
  description:
    'Lernen Sie WebMavien LLC und Gründer Muhammad Ahmad kennen: seit 2020 über 100 Web-, SaaS-MVP- und KI-Projekte für Kunden in Deutschland, UK, den USA und den VAE.',
  alternates: {
    canonical: `${SITE_URL}/de/ueber-uns`,
    languages: getHreflangAlternates('/about'),
  },
  robots: getGermanRobots(),
};

export default function GermanAboutPage() {
  return (
    <main className="bg-white">
      <section className="bg-gradient-to-br from-black via-red-700 to-black text-white pt-32 pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-['Manrope'] text-xs font-semibold uppercase tracking-[0.2em] text-white/75 mb-4">
            Über uns
          </p>
          <h1 className="font-['Marcellus'] text-4xl sm:text-6xl mb-5">
            Senior-Engineering für wachsende Unternehmen
          </h1>
          <p className="mx-auto max-w-2xl font-['Manrope'] text-base sm:text-lg text-white/85">
            Geführt von Gründer &amp; Lead Engineer Muhammad Ahmad — seit 2020 spezialisiert auf schnelle, wartbare Web- und SaaS-Architekturen.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 space-y-6 font-['Manrope'] text-neutral-700 leading-relaxed">
        <h2 className="font-['Marcellus'] text-3xl text-neutral-900">
          Partnerschaft auf Augenhöhe
        </h2>
        <p>
          WebMavien LLC entwickelt digitale Produkte für Gründer, Mittelstand und E-Commerce-Marken in Deutschland, Europa, Großbritannien, den USA und den VAE. Statt anonymer Agenturketten arbeiten Sie direkt mit erfahrenen Full-Stack-Engineers zusammen.
        </p>
        <p>
          Ob individuelles React- &amp; Next.js-System mit PostgreSQL/MongoDB oder schneller Bubble.io-MVP — jedes Projekt wird sauber dokumentiert und mit vollem Code- sowie Account-Eigentum übergeben.
        </p>
        <div className="pt-4">
          <Link
            href="/de/kontakt"
            className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 font-['Manrope'] text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Gespräch vereinbaren <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
