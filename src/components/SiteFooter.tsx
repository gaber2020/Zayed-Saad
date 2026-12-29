import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { siteConfig } from '@/src/config/siteConfig';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0E1F36] text-slate-200 dark:bg-[#070C14] border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-2">
            <Link to="/" className="font-editorial text-2xl font-bold text-white inline-block mb-3">
              {siteConfig.brand.fullName}
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md mb-5">
              {siteConfig.brand.tagline}
            </p>
            <a
              href={siteConfig.contact.googleMapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#D8B888] hover:text-white transition-colors"
            >
              <Star className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
              <span className="tabular-nums font-medium">
                {siteConfig.rating.score}/{siteConfig.rating.outOf}
              </span>
              <span className="text-slate-400" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-300 tabular-nums">
                {siteConfig.rating.reviewCount} تقييماً في خرائط Google
              </span>
            </a>
          </div>

          {/* Site Links */}
          <div>
            <h2 className="font-sans text-sm font-semibold text-white mb-4">روابط الموقع</h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/practice-areas" className="hover:text-[#D8B888] transition-colors">
                  التخصصات القانونية
                </Link>
              </li>
              <li>
                <Link to="/team" className="hover:text-[#D8B888] transition-colors">
                  المحامي والفريق
                </Link>
              </li>
              <li>
                <Link to="/consultations" className="hover:text-[#D8B888] transition-colors">
                  الاستشارات والباقات
                </Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-[#D8B888] transition-colors">
                  حجز استشارة
                </Link>
              </li>
              <li>
                <Link to="/insights" className="hover:text-[#D8B888] transition-colors">
                  المدونة والتنبيهات
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#D8B888] transition-colors">
                  تواصل معنا والموقع
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="font-sans text-sm font-semibold text-white mb-4">بيانات التواصل</h2>
            <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
              <p>{siteConfig.contact.addressLine}</p>
              <p>{siteConfig.contact.hoursLabel}</p>
              <div className="pt-1 flex flex-col gap-2 items-start">
                <a
                  href={`tel:${siteConfig.contact.phoneE164}`}
                  dir="ltr"
                  className="text-white hover:text-[#D8B888] transition-colors font-medium tabular-nums"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
                <a
                  href={siteConfig.contact.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D8B888] hover:text-white transition-colors underline underline-offset-4"
                >
                  مراسلة عبر واتساب
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p className="tabular-nums">
            © {year} {siteConfig.brand.copyrightHolder}. جميع الحقوق محفوظة.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy" className="hover:text-white transition-colors">
              سياسة الخصوصية والسرية
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/terms" className="hover:text-white transition-colors">
              شروط الاستخدام
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/disclaimer" className="hover:text-white transition-colors">
              إخلاء المسؤولية
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
