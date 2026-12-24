import AdminShell from '@/components/admin/AdminShell';
import { getAdminSession } from '@/lib/apiAuth';

export const metadata = {
  title: { absolute: 'WebMavien Admin' },
  // The admin area must never reach a search index or an AI crawler.
  robots: { index: false, follow: false, nocache: true },
};

export default async function AdminLayout({ children }) {
  const session = await getAdminSession();
  return <AdminShell email={session?.sub || ''}>{children}</AdminShell>;
}
