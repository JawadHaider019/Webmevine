'use client';

import { usePathname } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

/**
 * The public site's header, footer and WhatsApp button. The admin area is a
 * separate workspace with its own shell, so none of them render there.
 */
export default function SiteChrome({ position = 'header' }) {
  const pathname = usePathname() || '';
  if (pathname === '/admin' || pathname.startsWith('/admin/')) return null;

  if (position === 'header') return <Navbar />;
  return (
    <>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
