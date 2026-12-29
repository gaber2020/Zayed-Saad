import { useEffect, useRef, useState } from 'react';
import { MessageCircle, X, ArrowUpLeft } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '@/src/config/siteConfig';

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 flex flex-col items-start gap-3"
    >
      {open && (
        <div
          role="dialog"
          aria-label="تواصل سريع عبر واتساب"
          className="w-[min(calc(100vw-2rem),320px)] rounded-lg bg-white dark:bg-[#121C2B] border border-slate-200 dark:border-slate-700/80 shadow-xl overflow-hidden"
        >
          <div className="bg-[#0E1F36] text-white px-4 py-3.5 flex items-center justify-between gap-3">
            <div>
              <p className="font-sans text-sm font-semibold">تواصل مباشر عبر واتساب</p>
              <p className="text-xs text-slate-300 mt-0.5">{siteConfig.contact.hoursShort}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="إغلاق نافذة واتساب"
              className="w-8 h-8 rounded-md inline-flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-3.5 space-y-1.5">
            <p className="text-xs text-slate-500 dark:text-slate-400 px-1 mb-2">
              اختر رسالة جاهزة لبدء المحادثة فوراً:
            </p>
            {siteConfig.quickWhatsAppPresets.map((preset) => (
              <a
                key={preset.id}
                href={buildWhatsAppUrl(preset.message)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-md text-sm text-[#0E1F36] dark:text-slate-100 bg-slate-50 dark:bg-[#182436] hover:bg-[#0E1F36]/5 dark:hover:bg-[#C49B63]/15 border border-slate-200/80 dark:border-slate-700/60 transition-colors"
              >
                <span className="truncate">{preset.label}</span>
                <ArrowUpLeft className="w-4 h-4 text-[#9A7440] dark:text-[#C49B63] shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>

          <div className="px-4 py-2.5 bg-slate-50 dark:bg-[#0E1726] border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>اتصال مباشر</span>
            <a
              href={`tel:${siteConfig.contact.phoneE164}`}
              dir="ltr"
              className="font-medium text-[#0E1F36] dark:text-[#D8B888] tabular-nums hover:underline"
            >
              {siteConfig.contact.phoneDisplay}
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'إغلاق خيارات واتساب' : 'فتح محادثة واتساب السريعة'}
        className="h-12 px-4 rounded-full bg-[#15803D] hover:bg-[#166534] text-white shadow-lg inline-flex items-center gap-2 text-sm font-medium transition-transform active:scale-[0.98] cursor-pointer whitespace-nowrap"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">واتساب المكتب</span>
      </button>
    </div>
  );
}
