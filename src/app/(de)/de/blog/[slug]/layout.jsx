import { getBlogBySlug } from '@/lib/blogs';
import { getGermanRobots, SITE_URL } from '@/lib/i18nRoutes';
import { parseArticleMarkdown, stripMarkdown } from '@/utils/articleParser';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug, 'de');

  if (!post) {
    return {
      title: 'Artikel nicht gefunden | WebMavien Ratgeber',
      robots: getGermanRobots(),
    };
  }

  const metaTitle = post.metaTitle || `${post.title} | WebMavien`;
  const metaDescription =
    stripMarkdown(post.metaDescription || post.excerpt) ||
    'Praxisnahe Leitfäden von WebMavien zu Web-, SaaS- und KI-Entwicklung.';
  const canonicalUrl = `${SITE_URL}/de/blog/${post.slug}`;
  const linkedEn = post.alternateSlug
    ? await getBlogBySlug(post.alternateSlug, 'en')
    : null;
  const languages = linkedEn
    ? {
        de: canonicalUrl,
        en: `${SITE_URL}/blog/${linkedEn.slug}`,
        'x-default': `${SITE_URL}/blog/${linkedEn.slug}`,
      }
    : undefined;

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: Array.isArray(post.tags) && post.tags.length > 0 ? post.tags : undefined,
    authors: [{ name: post.author || 'WebMavien Engineering Team' }],
    category: post.category || 'Engineering & AI',
    alternates: {
      canonical: canonicalUrl,
      ...(languages ? { languages } : {}),
    },
    robots: getGermanRobots(),
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: canonicalUrl,
      siteName: 'WebMavien',
      locale: 'de_DE',
      type: 'article',
      publishedTime: post.createdAt,
      modifiedTime: post.updatedAt || post.createdAt,
      images: post.imageUrl ? [{ url: post.imageUrl, alt: post.altText || post.title }] : undefined,
    },
  };
}

export default async function GermanBlogArticleLayout({ children, params }) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug, 'de');

  if (!post) return <>{children}</>;

  const canonicalUrl = `${SITE_URL}/de/blog/${post.slug}`;
  const parsed = parseArticleMarkdown(post.content || '', { extractLead: true });

  const graph = [
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Startseite', item: `${SITE_URL}/de` },
        { '@type': 'ListItem', position: 2, name: 'Ratgeber', item: `${SITE_URL}/de/blog` },
        { '@type': 'ListItem', position: 3, name: post.breadcrumbTitle || post.title, item: canonicalUrl },
      ],
    },
    {
      '@type': 'BlogPosting',
      '@id': `${canonicalUrl}#article`,
      mainEntityOfPage: canonicalUrl,
      headline: post.title,
      description: stripMarkdown(post.metaDescription || post.excerpt),
      inLanguage: 'de-DE',
      datePublished: post.createdAt,
      dateModified: post.updatedAt || post.createdAt,
      author: { '@type': 'Person', name: post.author || 'Muhammad Ahmad' },
      publisher: { '@id': `${SITE_URL}/#organization` },
      image: post.imageUrl || undefined,
    },
  ];

  if (parsed.faqItems?.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: parsed.faqItems.map((item) => ({
        '@type': 'Question',
        name: stripMarkdown(item.q),
        acceptedAnswer: { '@type': 'Answer', text: stripMarkdown(item.a) },
      })),
    });
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }}
      />
      {children}
    </>
  );
}
