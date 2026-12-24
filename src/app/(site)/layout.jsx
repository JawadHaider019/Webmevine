import RootShell from '@/components/RootShell';

export const metadata = {
  metadataBase: new URL('https://webmavien.com'),
  title: {
    default: 'Web & SaaS Development Agency | 21-Day Launch | WebMavien',
    template: '%s | WebMavien',
  },
  description:
    'Web and SaaS development agency building custom websites, AI MVPs and Bubble.io apps in 21 days, or your money back. Book a free strategy call.',
  keywords: [
    'Web Development',
    'AI Solutions',
    'SaaS Development',
    'MVP Builder',
    'WebMavien',
    'Bubble.io',
    'React JS',
  ],
  authors: [{ name: 'WebMavien Team' }],
  creator: 'WebMavien LLC',
  publisher: 'WebMavien LLC',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [{ url: '/fav.png', type: 'image/png' }],
    shortcut: '/fav.png',
    apple: '/fav.png',
  },
  openGraph: {
    title: 'Web & SaaS Development Agency | 21-Day Launch | WebMavien',
    description:
      'Launch your AI-powered MVP or SaaS in just 21 days with WebMavien\'s expert development team.',
    url: 'https://webmavien.com',
    siteName: 'WebMavien',
    images: [{ url: '/fav.png', alt: 'WebMavien Logo' }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web & SaaS Development Agency | 21-Day Launch | WebMavien',
    description:
      'Launch your AI-powered MVP or SaaS in just 21 days with WebMavien\'s expert development team.',
    images: ['/fav.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function SiteLayout({ children }) {
  return <RootShell lang="en">{children}</RootShell>;
}
