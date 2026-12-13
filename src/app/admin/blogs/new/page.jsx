import BlogEditor from '@/components/admin/BlogEditor';

export const metadata = {
  title: { absolute: 'New article | WebMavien Admin' },
  robots: { index: false, follow: false },
};

export default function NewBlogPage() {
  return <BlogEditor />;
}
