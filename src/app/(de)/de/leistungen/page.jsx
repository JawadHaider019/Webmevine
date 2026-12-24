import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getGermanRobots, getHreflangAlternates, SITE_URL } from '@/lib/i18nRoutes';

export const metadata = {
  title: 'Leistungen: Web-, SaaS-, KI- & Cloud-Entwicklung | WebMavien',
  description:
    'React & Next.js Entwicklung, SaaS-MVPs in 21 Tagen, individuelle CRMs, Marktplätze, Bubble.io und Cloud- & VPS-Deployment (Vercel, Render, Hostinger, IONOS, Strato).',
  alternates: {
    canonical: `${SITE_URL}/de/leistungen`,
    languages: getHreflangAlternates('/services'),
  },
  robots: getGermanRobots(),
};

const GERMAN_SERVICES = [
  {
    title: 'React & Next.js Entwicklung',
    desc: 'Hochperformante, serverseitig gerenderte Web-Applikationen und SEO-optimierte Unternehmensplattformen mit sauberem Code-Eigentum.',
    enHref: '/services/react-nextjs-development',
  },
  {
    title: 'MVP-Entwicklung in 21 Tagen',
    desc: 'Fokussierte Produktentwicklung von der Strategie bis zum produktiven Launch mit Stripe, Authentifizierung und Analytics.',
    enHref: '/services/mvp-development',
  },
  {
    title: 'KI-SaaS & Automatisierung',
    desc: 'Produktive KI-Assistenten, Dokumenten-Workflows und Prozessautomatisierung auf Basis von OpenAI, Claude und eigenen APIs.',
    enHref: '/services/ai-saas-development',
  },
  {
    title: 'Individuelle CRM-Systeme',
    desc: 'Maßgeschneiderte Vertriebs-, Kunden- und Auftragsportale — exakt auf Ihre Abläufe zugeschnitten und ohne laufende Lizenzkosten pro Nutzer.',
    enHref: '/services/custom-crm-development',
  },
  {
    title: 'Marktplätze & E-Commerce',
    desc: 'Zweiseitige Plattformen, Branchenverzeichnisse und schnelle Next.js-Shops inklusive Suche, Filtern und Zahlungsabwicklung.',
    enHref: '/services/marketplace-development',
  },
  {
    title: 'Cloud- & VPS-Deployment',
    desc: 'Produktivbetrieb auf Managed Clouds (Vercel, Render) sowie deutschen/EU-VPS-Servern (Hostinger, Strato, IONOS, Hetzner) inkl. SSL & CI/CD.',
    enHref: '/services/cloud-vps-deployment',
  },
];

export default function GermanServicesPage() {
  return (
    <main className="bg-white">
      <section className="bg-gradient-to-br from-black via-red-700 to-black text-white pt-32 pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-['Manrope'] text-xs font-semibold uppercase tracking-[0.2em] text-white/75 mb-4">
            Leistungen
          </p>
          <h1 className="font-['Marcellus'] text-4xl sm:text-6xl mb-5">
            Maßgeschneiderte Web- &amp; SaaS-Entwicklung
          </h1>
          <p className="mx-auto max-w-2xl font-['Manrope'] text-base sm:text-lg text-white/85">
            Von der schnellen MVP-Validierung bis zur skalierbaren Next.js-Plattform — entwickelt von Senior-Engineers mit vollem Code-Eigentum.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {GERMAN_SERVICES.map((service) => (
            <div
              key={service.title}
              className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs"
            >
              <div>
                <h2 className="font-['Marcellus'] text-2xl text-neutral-900">{service.title}</h2>
                <p className="mt-3 font-['Manrope'] text-sm text-neutral-600 leading-relaxed">
                  {service.desc}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-neutral-100">
                <Link
                  href="/de/kontakt"
                  className="inline-flex items-center gap-1.5 font-['Manrope'] text-sm font-semibold text-red-600 hover:text-red-700"
                >
                  Projekt anfragen <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
