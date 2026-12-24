import Link from 'next/link';
import { ArrowRight, Home, Layers, PhoneCall } from 'lucide-react';

export const metadata = {
  title: 'Seite nicht gefunden (404) | WebMavien',
  description:
    'Die gesuchte Seite wurde nicht gefunden. Entdecken Sie unsere Leistungen, Projekte oder vereinbaren Sie ein kostenloses Erstgespräch.',
  robots: { index: false, follow: false },
};

export default function GermanNotFound() {
  return (
    <main className="min-h-[80vh] bg-gradient-to-b from-zinc-50 to-white flex items-center justify-center px-4 py-24">
      <div className="max-w-2xl w-full bg-white rounded-3xl border border-gray-200 shadow-xl p-8 sm:p-12 text-center">
        <span className="inline-block px-3.5 py-1 rounded-full bg-red-50 border border-red-200 text-red-600 text-xs font-['Manrope'] font-bold uppercase tracking-widest mb-4">
          404 · Seite nicht gefunden
        </span>
        <h1 className="font-['Marcellus'] text-3xl sm:text-5xl font-bold text-gray-900 mb-4">
          Diese Seite existiert nicht oder wurde verschoben
        </h1>
        <p className="font-['Manrope'] text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
          Entdecken Sie unsere Leistungen für Web-, SaaS-MVP- und CRM-Entwicklung zum Festpreis oder buchen Sie ein kostenloses Strategiegespräch.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left mb-8">
          <Link
            href="/de/leistungen"
            className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-red-300 hover:bg-red-50/40 transition"
          >
            <div className="flex items-center gap-3">
              <Layers className="w-5 h-5 text-red-600 shrink-0" />
              <div>
                <p className="font-['Manrope'] font-bold text-sm text-gray-900">Leistungen</p>
                <p className="font-['Manrope'] text-xs text-gray-500">React, Next.js, KI &amp; Bubble</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-400" />
          </Link>

          <Link
            href="/de/kontakt"
            className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-red-300 hover:bg-red-50/40 transition"
          >
            <div className="flex items-center gap-3">
              <PhoneCall className="w-5 h-5 text-red-600 shrink-0" />
              <div>
                <p className="font-['Manrope'] font-bold text-sm text-gray-900">Erstgespräch buchen</p>
                <p className="font-['Manrope'] text-xs text-gray-500">Kostenlose 30-Min.-Beratung</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-400" />
          </Link>
        </div>

        <Link
          href="/de"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 text-white font-['Manrope'] font-semibold text-sm hover:bg-red-700 transition"
        >
          <Home className="w-4 h-4" />
          Zur deutschen Startseite
        </Link>
      </div>
    </main>
  );
}
