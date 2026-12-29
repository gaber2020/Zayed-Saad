import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, FileText, MessageCircle } from 'lucide-react';
import { SeoHead } from '@/src/components/SeoHead';
import { buildWhatsAppUrl, siteConfig } from '@/src/config/siteConfig';

export function PracticeAreaDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const area = siteConfig.practiceAreas.find((item) => item.slug === slug);

  if (!area) {
    return (
      <>
        <SeoHead
          title="التخصص غير موجود"
          description="تعذّر العثور على صفحة التخصص المطلوب لدى مكتب المحامي زايد سعد."
        />
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="font-editorial text-3xl font-bold text-[#0E1F36] dark:text-white mb-4">
            لم يتم العثور على هذا التخصص
          </h1>
          <p className="text-slate-600 dark:text-slate-300 mb-8">
            يمكنك الرجوع إلى قائمة التخصصات المتاحة أو حجز استشارة عامة وسيتم توجيهك للقسم المناسب.
          </p>
          <Link
            to="/practice-areas"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#0E1F36] text-white dark:bg-[#C49B63] dark:text-[#0A111C] text-sm font-medium"
          >
            العودة للتخصصات القانونية
          </Link>
        </section>
      </>
    );
  }

  const otherAreas = siteConfig.practiceAreas.filter((item) => item.slug !== area.slug);
  const waHref = buildWhatsAppUrl(
    `السلام عليكم مكتب المحامي زايد سعد، أرغب في حجز استشارة قانونية ضمن تخصص: ${area.title}.`
  );

  return (
    <>
      <SeoHead
        title={area.title}
        description={area.shortDescription}
        path={`/practice-areas/${area.slug}`}
      />

      <section className="bg-white dark:bg-[#0D1624] border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Link
            to="/practice-areas"
            className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-[#0E1F36] dark:hover:text-white mb-6 transition-colors"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
            <span>جميع التخصصات القانونية</span>
          </Link>

          <p className="text-sm font-medium text-[#9A7440] dark:text-[#C49B63] tabular-nums mb-2">
            {area.index}. تخصص قانوني
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#0E1F36] dark:text-white mb-5">
            {area.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {area.overview}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Main Details */}
          <div className="lg:col-span-8 space-y-12">
            <div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0E1F36] dark:text-white mb-5">
                نطاق الخدمة القانونية
              </h2>
              <ul className="space-y-4">
                {area.scope.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 pb-4 border-b border-slate-200 dark:border-slate-800"
                  >
                    <Check
                      className="w-5 h-5 text-[#9A7440] dark:text-[#C49B63] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0E1F36] dark:text-white mb-3">
                المستندات المطلوبة مبدئياً
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-5">
                تجهيز المستندات المتاحة لديك من القائمة التالية يساعد على تسريع التقييم الأولي خلال جلسة الاستشارة:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {area.initialDocuments.map((doc) => (
                  <div
                    key={doc}
                    className="p-4 rounded-lg bg-white dark:bg-[#121C2B] border border-slate-200 dark:border-slate-800 flex items-start gap-3"
                  >
                    <FileText
                      className="w-4 h-4 text-[#9A7440] dark:text-[#C49B63] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {doc}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <h2 className="font-sans text-base font-semibold text-[#0E1F36] dark:text-white mb-2">
                الفئات المستفيدة
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {area.targetAudience}
              </p>
            </div>
          </div>

          {/* Booking Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="p-6 rounded-lg bg-white dark:bg-[#121C2B] border border-slate-200 dark:border-slate-800">
              <h2 className="font-editorial text-2xl font-bold text-[#0E1F36] dark:text-white mb-2">
                احجز استشارة متخصصة
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                اختر موعداً مناسباً حضورياً بمقر المكتب في حي النسيم أو عن بُعد، وسيتم تمرير تخصص <strong className="font-medium text-[#0E1F36] dark:text-white">{area.title}</strong> تلقائياً في نموذج الحجز.
              </p>
              <div className="space-y-3">
                <Link
                  to={`/book?area=${area.slug}`}
                  className="w-full py-3 px-4 rounded-md bg-[#0E1F36] text-white hover:bg-[#162B47] dark:bg-[#C49B63] dark:text-[#0A111C] dark:hover:bg-[#D8B888] text-sm font-medium text-center block transition-colors"
                >
                  حجز موعد في هذا التخصص
                </Link>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-md border border-slate-300 dark:border-slate-700 text-[#0E1F36] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/70 text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>استفسار سريع عبر واتساب</span>
                </a>
              </div>
              <p className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                أوقات العمل: {siteConfig.contact.hoursShort}
              </p>
            </div>
          </aside>
        </div>

        {/* Related Practice Areas */}
        <div className="mt-16 pt-10 border-t border-slate-200 dark:border-slate-800">
          <h2 className="font-sans text-base font-semibold text-[#0E1F36] dark:text-white mb-5">
            تخصصات أخرى قد تهمك
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherAreas.map((other) => (
              <Link
                key={other.slug}
                to={`/practice-areas/${other.slug}`}
                className="p-4 rounded-lg bg-white dark:bg-[#121C2B] border border-slate-200 dark:border-slate-800 hover:border-[#9A7440]/60 dark:hover:border-[#C49B63]/60 transition-colors"
              >
                <span className="text-xs text-[#9A7440] dark:text-[#C49B63] tabular-nums block mb-1">
                  {other.index}
                </span>
                <p className="text-sm font-semibold text-[#0E1F36] dark:text-white">
                  {other.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
