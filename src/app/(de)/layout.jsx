import RootShell from '@/components/RootShell';
import { getGermanRobots } from '@/lib/i18nRoutes';

export const metadata = {
  metadataBase: new URL('https://webmavien.com'),
  title: {
    default: 'Webentwicklung Agentur für Web-Apps zum Festpreis | WebMavien',
    template: '%s | WebMavien',
  },
  description:
    'Individuelle Web-Apps, Kundenportale und Rechner mit React und Next.js. Fester Preis, klare Meilensteine, Betreuung auf Deutsch.',
  authors: [{ name: 'WebMavien Team' }],
  creator: 'WebMavien LLC',
  publisher: 'WebMavien LLC',
  icons: {
    icon: [{ url: '/fav.png', type: 'image/png' }],
    shortcut: '/fav.png',
    apple: '/fav.png',
  },
  openGraph: {
    locale: 'de_DE',
    siteName: 'WebMavien',
    type: 'website',
  },
  robots: getGermanRobots(),
};

export default function GermanLayout({ children }) {
  return <RootShell lang="de">{children}</RootShell>;
}
