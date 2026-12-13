import { notFound } from 'next/navigation';
import ArticleClientView from '@/components/ArticleClientView';
import { getAllBlogs, getBlogBySlug, getRelatedBlogs } from '@/lib/blogs';
import { parseArticleMarkdown } from '@/utils/articleParser';

// Posts that exist at build time are pre-rendered. Posts published from
// /admin afterwards are rendered on first request and then cached, so a new
// article is live without a redeploy.
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getAllBlogs()).map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) notFound();

  return (
    <ArticleClientView
      slug={slug}
      initialPost={post}
      initialParsed={parseArticleMarkdown(post.content || '', { extractLead: true })}
      initialRelated={await getRelatedBlogs(post, 3)}
    />
  );
}
