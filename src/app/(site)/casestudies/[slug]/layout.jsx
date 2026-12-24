import { caseStudies } from '@/data/caseStudies';

const SITE_URL = 'https://webmavien.com';

// Pre-render every case study at build time; unknown slugs return 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  const study = caseStudies.find((s) => s.slug === slug);

  if (!study) {
    return {
      title: 'Case Study Not Found | WebMavien',
      description: 'The requested project case study could not be found.',
    };
  }

  const canonicalUrl = `${SITE_URL}/casestudies/${study.slug}`;
  const ogImage = study.images?.main
    ? `${SITE_URL}${encodeURI(study.images.main)}`
    : `${SITE_URL}/fav.png`;

  return {
    title:
      study.seoTitle ||
      `${study.title} Case Study (${study.category}) | WebMavien`,
    description: study.metaDescription || study.shortDescription || study.fullDescription,
    keywords: study.keywords || [
      study.title,
      study.category,
      ...(study.technologies || []),
      'WebMavien case study',
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title:
        study.seoTitle ||
        `${study.title} — ${study.category} Case Study | WebMavien`,
      description: study.metaDescription || study.shortDescription,
      url: canonicalUrl,
      siteName: 'WebMavien',
      type: 'article',
      images: [
        {
          url: ogImage,
          alt: `${study.title} — ${study.category} built by WebMavien`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title:
        study.seoTitle ||
        `${study.title} — ${study.category} Case Study | WebMavien`,
      description: study.metaDescription || study.shortDescription,
      images: [ogImage],
    },
  };
}

export default async function CaseStudyDetailLayout({ children, params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  const study = caseStudies.find((s) => s.slug === slug);

  if (!study) {
    return <>{children}</>;
  }

  const canonicalUrl = `${SITE_URL}/casestudies/${study.slug}`;
  const ogImage = study.images?.main
    ? `${SITE_URL}${encodeURI(study.images.main)}`
    : `${SITE_URL}/fav.png`;

  const graph = [
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: SITE_URL,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Case Studies',
          item: `${SITE_URL}/casestudies`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: study.title,
          item: canonicalUrl,
        },
      ],
    },
    {
      '@type': 'Article',
      '@id': `${canonicalUrl}#casestudy`,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
      headline: study.seoTitle || `${study.title} Case Study`,
      name: study.seoTitle || `${study.title} Case Study`,
      description: study.metaDescription || study.shortDescription || study.fullDescription,
      url: canonicalUrl,
      image: [ogImage],
      articleSection: study.category,
      keywords: (study.keywords || study.technologies || []).join(', '),
      datePublished: '2026-01-15T00:00:00.000Z',
      dateModified: '2026-11-15T00:00:00.000Z',
      author: {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'WebMavien',
        legalName: 'WebMavien LLC',
        url: SITE_URL,
      },
      publisher: {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'WebMavien',
        legalName: 'WebMavien LLC',
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/logo.png`,
        },
      },
      inLanguage: 'en-US',
    },
    ...(study.testimonial
      ? [
          {
            '@type': 'Review',
            '@id': `${canonicalUrl}#review`,
            name: `${study.title} Founder Review of WebMavien`,
            reviewBody: study.testimonial.content,
            datePublished: '2026-01-15',
            author: {
              '@type': 'Person',
              name: study.founder?.name || study.testimonial.name,
              jobTitle: study.founder?.title || study.testimonial.role,
            },
            itemReviewed: {
              '@type': 'Organization',
              '@id': `${SITE_URL}/#organization`,
              name: 'WebMavien',
              legalName: 'WebMavien LLC',
              url: SITE_URL,
              image: `${SITE_URL}/logo.png`,
            },
            reviewRating: {
              '@type': 'Rating',
              ratingValue: study.testimonial.rating || 5,
              bestRating: 5,
              worstRating: 1,
            },
          },
        ]
      : []),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': graph,
          }),
        }}
      />
      {children}
    </>
  );
}

