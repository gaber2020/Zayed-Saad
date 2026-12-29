import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '@/src/config/siteConfig';

const NAV_ITEMS = [
  { to: '/practice-areas', label: 'التخصصات' },
  { to: '/team', label: 'الفريق' },
  { to: '/consultations', label: 'الاستشارات' },
  { to: '/insights', label: 'المدونة' },
  { to: '/contact', label: 'تواصل معنا' },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 bg-[#F8F9FB]/95 dark:bg-[#0A111C]/95 backdrop-blur-sm border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single concise wordmark */}
        <Link
          to="/"
          className="font-editorial text-xl sm:text-2xl font-bold text-[#0E1F36] dark:text-white tracking-tight whitespace-nowrap shrink-0 hover:text-[#9A7440] dark:hover:text-[#C49B63] transition-colors"
        >
          {siteConfig.brand.shortWordmark}
        </Link>

        {/* Zone 2: Clean single-line nav links */}
        <nav aria-label="التنقل الرئيسي" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b transition-colors ${
                  isActive
                    ? 'text-[#0E1F36] dark:text-white border-[#9A7440] dark:border-[#C49B63]'
                    : 'text-slate-600 dark:text-slate-300 border-transparent hover:text-[#0E1F36] dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-600'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + mobile toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            to="/book"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-md bg-[#0E1F36] text-white hover:bg-[#162B47] dark:bg-[#C49B63] dark:text-[#0A111C] dark:hover:bg-[#D8B888] transition-colors whitespace-nowrap shrink-0"
          >
            احجز استشارة
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-md text-[#0E1F36] dark:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1726]"
        >
          <nav aria-label="قائمة الجوال" className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `px-3 py-3 rounded-md text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-slate-100 dark:bg-slate-800/80 text-[#0E1F36] dark:text-white'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-2 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
              <Link
                to="/book"
                className="w-full py-3 px-4 text-center rounded-md bg-[#0E1F36] text-white dark:bg-[#C49B63] dark:text-[#0A111C] font-medium text-sm"
              >
                احجز استشارة الآن
              </Link>
              <a
                href={`tel:${siteConfig.contact.phoneE164}`}
                dir="ltr"
                className="w-full py-3 px-4 text-center rounded-md border border-slate-300 dark:border-slate-700 text-[#0E1F36] dark:text-white font-medium text-sm tabular-nums"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
