import { Marcellus, Manrope } from 'next/font/google';
import '@/app/globals.css';
import SiteChrome from '@/components/SiteChrome';
import DeferredAnalytics from '@/components/DeferredAnalytics';
import { CookieConsentProvider } from '@/components/CookieConsentProvider';
import CookieBanner from '@/components/CookieBanner';
import GermanLanguageNotice from '@/components/GermanLanguageNotice';

const marcellus = Marcellus({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-marcellus',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

function getOrganizationSchema(lang = 'en') {
  const isDe = lang === 'de';
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://webmavien.com/#website',
        name: 'WebMavien',
        url: isDe ? 'https://webmavien.com/de' : 'https://webmavien.com',
        description: isDe
          ? 'WebMavien LLC ist eine Agentur für Webentwicklung, individuelle Web-Apps, Kundenportale und Online-Rechner zum Festpreis.'
          : 'WebMavien is a premier web development agency specializing in AI-powered MVPs, SaaS platforms, and conversion-optimized websites delivered in 21 days.',
      },
      {
        '@type': 'Organization',
        '@id': 'https://webmavien.com/#organization',
        name: 'WebMavien',
        legalName: 'WebMavien LLC',
        url: 'https://webmavien.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://webmavien.com/logo.png',
          width: 2000,
          height: 671,
        },
        image: 'https://webmavien.com/logo.png',
        founder: { '@id': 'https://webmavien.com/about#muhammad-ahmad' },
        email: 'team@webmavien.com',
        telephone: '+1 (520) 367-2261',
        sameAs: [
          'https://www.linkedin.com/company/web-mavien',
          'https://www.instagram.com/webmavien',
          'https://www.tiktok.com/@webmavien',
        ],
        areaServed: [
          { '@type': 'Country', name: 'United Kingdom' },
          { '@type': 'Country', name: 'United States' },
          { '@type': 'Country', name: 'United Arab Emirates' },
          { '@type': 'Country', name: 'Germany' },
          'Worldwide',
        ],
        knowsAbout: [
          'React JS Development',
          'Next.js App Router',
          'Bubble.io No-Code Development',
          'AI SaaS MVP Development',
          'Custom E-Commerce Engineering',
          'Technical SEO',
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+1 (520) 367-2261',
          contactType: 'sales',
          email: 'team@webmavien.com',
          availableLanguage: ['English', 'German'],
        },
      },
    ],
  };
}

export default function RootShell({ lang = 'en', children }) {
  const organizationSchema = getOrganizationSchema(lang);
  return (
    <html lang={lang} className={`${marcellus.variable} ${manrope.variable}`}>
      <head>
        <meta
          name="google-site-verification"
          content="6f__qaPJK4fGfUrDK255aelCxzz7nIitsVXRAa6OycM"
        />
        <meta name="msvalidate.01" content="844AB22DD6CB09668938E15DF3BE488D" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="antialiased">
        <CookieConsentProvider>
          <SiteChrome position="header" />
          <GermanLanguageNotice />
          {children}
          <SiteChrome position="footer" />
          <CookieBanner />
          <DeferredAnalytics />
        </CookieConsentProvider>
      </body>
    </html>
  );
}
