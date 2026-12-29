import { ReactNode, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SiteHeader } from '@/src/components/SiteHeader';
import { SiteFooter } from '@/src/components/SiteFooter';
import { WhatsAppWidget } from '@/src/components/WhatsAppWidget';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FB] text-[#0F172A] dark:bg-[#0A111C] dark:text-[#E5E9F0]">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <WhatsAppWidget />
    </div>
  );
}
