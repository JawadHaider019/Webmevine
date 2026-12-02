const SITE_URL = 'https://webmavien.com';

export default function robots() {
  const allowedPaths = [
    '/',
    '/about',
    '/about/',
    '/contact',
    '/casestudies/',
    '/blog/',
    '/services',
    '/services/',
    '/process',
    '/llms.txt',
    '/llms-full.txt',
  ];

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api/'],
      },
      {
        userAgent: [
          'Googlebot',
          'Google-Extended',
          'Bingbot',
          'Applebot',
          'Applebot-Extended',
          'OAI-SearchBot',
          'GPTBot',
          'ChatGPT-User',
          'PerplexityBot',
          'Perplexity-User',
          'ClaudeBot',
          'Claude-SearchBot',
          'Claude-User',
        ],
        allow: allowedPaths,
        disallow: ['/admin', '/api/'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
