import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { caseStudies } from '@/data/caseStudies';
import { getGermanRobots, getHreflangAlternates, SITE_URL } from '@/lib/i18nRoutes';

export const metadata = {
  title: 'Projekte & Fallstudien | WebMavien',
  description:
    'Ausgewählte Kundenprojekte von WebMavien — darunter deutsche Plattformen wie Campuna, CVB-Office, CVB Versicherung und Dog-Camper sowie internationale KI-SaaS-Produkte.',
  alternates: {
    canonical: `${SITE_URL}/de/projekte`,
    languages: getHreflangAlternates('/casestudies'),
  },
  robots: getGermanRobots(),
};

export default function GermanCaseStudiesPage() {
  return (
    <main className="bg-white">
      <section className="bg-gradient-to-br from-black via-red-700 to-black text-white pt-32 pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-['Manrope'] text-xs font-semibold uppercase tracking-[0.2em] text-white/75 mb-4">
            Fallstudien &amp; Referenzen
          </p>
          <h1 className="font-['Marcellus'] text-4xl sm:text-6xl mb-5">
            Ausgewählte Kundenprojekte
          </h1>
          <p className="mx-auto max-w-2xl font-['Manrope'] text-base sm:text-lg text-white/85">
            Praxiserprobte Web-Plattformen, Marktplätze, Buchungssysteme und SaaS-Produkte — inklusive realer Projekte für den deutschen Markt.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <div
              key={study.slug}
              className="flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs"
            >
              <div className="relative aspect-square w-full bg-neutral-100">
                <Image
                  src={study.images.main}
                  alt={study.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between text-xs font-['Manrope'] text-neutral-500">
                    <span className="font-semibold text-red-600">{study.category}</span>
                    <span>{study.timeline}</span>
                  </div>
                  <h2 className="mt-2 font-['Marcellus'] text-2xl text-neutral-900">{study.title}</h2>
                  <p className="mt-2 font-['Manrope'] text-sm text-neutral-600 line-clamp-3">
                    {study.shortDescription}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-neutral-100 flex items-center justify-between">
                  <Link
                    href={`/casestudies/${study.slug}`}
                    className="inline-flex items-center gap-1.5 font-['Manrope'] text-sm font-semibold text-neutral-900 hover:text-red-600"
                  >
                    Details (EN) <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/de/kontakt"
                    className="font-['Manrope'] text-xs font-semibold text-red-600 hover:underline"
                  >
                    Ähnliches anfragen
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
