import { notFound } from 'next/navigation';
import ArticleClientView from '@/components/ArticleClientView';
import { getAllBlogs, getBlogBySlug, getRelatedBlogs } from '@/lib/blogs';
import { parseArticleMarkdown } from '@/utils/articleParser';

export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getAllBlogs('de')).map((post) => ({ slug: post.slug }));
}

export default async function GermanBlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug, 'de');
  if (!post) notFound();

  return (
    <ArticleClientView
      slug={slug}
      lang="de"
      initialPost={post}
      initialParsed={parseArticleMarkdown(post.content || '', { extractLead: true })}
      initialRelated={await getRelatedBlogs(post, 3)}
    />
  );
}
