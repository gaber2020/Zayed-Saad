import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '@/src/components/SeoHead';
import { siteConfig } from '@/src/config/siteConfig';

export function PracticeAreasPage() {
  return (
    <>
      <SeoHead
        title="التخصصات القانونية"
        description="تعرّف على مجالات الممارسة القانونية لدى مكتب المحامي زايد سعد في مكة المكرمة: القضايا التجارية، العمالية، الأحوال الشخصية، العقارية، والجنائية."
        path="/practice-areas"
      />

      <section className="bg-white dark:bg-[#0D1624] border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <p className="text-sm font-medium text-[#9A7440] dark:text-[#C49B63] mb-2">
            مجالات الممارسة
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#0E1F36] dark:text-white mb-4">
            التخصصات القانونية
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            يغطي المكتب مجموعة من المسارات النظامية للأفراد والمنشآت في مكة المكرمة. اختر التخصص للاطلاع على نطاق الخدمة والمستندات المطلوبة مبدئياً قبل حجز الاستشارة.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
          {siteConfig.practiceAreas.map((area) => (
            <article
              key={area.slug}
              className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-[#9A7440] dark:text-[#C49B63] tabular-nums mb-2">
                  {area.index}. تخصص قانوني
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0E1F36] dark:text-white mb-2">
                  <Link
                    to={`/practice-areas/${area.slug}`}
                    className="hover:text-[#9A7440] dark:hover:text-[#D8B888] transition-colors"
                  >
                    {area.title}
                  </Link>
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {area.shortDescription}
                </p>
              </div>

              <div className="lg:col-span-4">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                  أبرز الأعمال المشمولة
                </p>
                <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                  {area.scope.slice(0, 3).map((item) => (
                    <li key={item} className="leading-relaxed">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-3 flex flex-wrap lg:flex-col lg:items-end justify-start gap-3">
                <Link
                  to={`/practice-areas/${area.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#0E1F36] text-white hover:bg-[#162B47] dark:bg-[#C49B63] dark:text-[#0A111C] dark:hover:bg-[#D8B888] text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <span>عرض التفاصيل</span>
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to={`/book?area=${area.slug}`}
                  className="text-sm font-medium text-[#0E1F36] dark:text-[#D8B888] hover:underline whitespace-nowrap"
                >
                  حجز استشارة في هذا التخصص
                </Link>
              </div>
            </article>
          ))}
        </div>

        {siteConfig.features.showApprovalNoteOnDraftSections && (
          <div className="mt-8 p-4 rounded-md bg-slate-100/80 dark:bg-[#121C2B] border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            ملاحظة لإدارة المكتب: قائمة التخصصات الخمسة ونطاقها الأولي معروضة بصيغة قالب جاهز، ويمكن تحديثها أو إخفاء أي تخصص مباشرة من ملف الإعدادات المركزي (<span dir="ltr">siteConfig.ts</span>) بعد الاعتماد النهائي.
          </div>
        )}
      </section>
    </>
  );
}
