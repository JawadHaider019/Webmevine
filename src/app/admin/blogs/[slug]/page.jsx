import { notFound } from 'next/navigation';
import BlogEditor from '@/components/admin/BlogEditor';
import { getPostBySlug } from '@/lib/blogAdmin';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: { absolute: 'Edit article | WebMavien Admin' },
  robots: { index: false, follow: false },
};

export default async function EditBlogPage({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();
  return <BlogEditor post={post} />;
}
