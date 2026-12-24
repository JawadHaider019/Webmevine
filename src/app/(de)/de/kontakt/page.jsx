import GermanContactClient from '@/components/de/GermanContactClient';
import { getGermanRobots, getHreflangAlternates, SITE_URL } from '@/lib/i18nRoutes';

export const metadata = {
  title: 'Projekt anfragen | WebMavien',
  description:
    'Vereinbaren Sie ein kostenloses 30-Minuten-Strategiegespräch mit WebMavien oder senden Sie uns Ihre Projektanfrage direkt per Formular, E-Mail oder WhatsApp.',
  alternates: {
    canonical: `${SITE_URL}/de/kontakt`,
    languages: getHreflangAlternates('/contact'),
  },
  robots: getGermanRobots(),
};

export default function GermanContactPage() {
  return <GermanContactClient />;
}
