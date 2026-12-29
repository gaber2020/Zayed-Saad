import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { SeoHead } from '@/src/components/SeoHead';
import { siteConfig } from '@/src/config/siteConfig';

export function ConsultationsPage() {
  const showPrices = siteConfig.features.showPackagePrices;

  return (
    <>
      <SeoHead
        title="الاستشارات والباقات"
        description="مقارنة بين أنواع الاستشارات القانونية: حضورية بمقر المكتب في حي النسيم، عن بُعد، مراجعة العقود، والتمثيل القضائي."
        path="/consultations"
      />

      <section className="bg-white dark:bg-[#0D1624] border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <p className="text-sm font-medium text-[#9A7440] dark:text-[#C49B63] mb-2">
            خيارات الخدمة
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#0E1F36] dark:text-white mb-4">
            الاستشارات والباقات القانونية
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            اختر الصيغة الأنسب لطبيعة ملفك. {showPrices ? 'الأسعار المعروضة خاضعة لتأكيد المكتب عند الحجز.' : 'تُحدد الأتعاب بدقة حسب دراسة الملف ونطاق العمل المطلوب قبل البدء.'}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        {/* Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {siteConfig.consultations.map((option) => (
            <article
              key={option.id}
              className="flex flex-col justify-between p-6 sm:p-8 rounded-lg bg-white dark:bg-[#121C2B] border border-slate-200 dark:border-slate-800"
            >
              <div>
                <p className="text-xs font-medium text-[#9A7440] dark:text-[#C49B63] mb-2">
                  {option.formatLabel}
                </p>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0E1F36] dark:text-white">
                    {option.title}
                  </h2>
                  <span className="text-sm font-semibold text-[#0E1F36] dark:text-[#D8B888] tabular-nums">
                    {showPrices && option.priceSAR ? option.priceSAR : 'حسب دراسة الملف'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums mb-4">
                  المدة التقديرية: {option.duration}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {option.summary}
                </p>

                <ul className="space-y-2.5 mb-6">
                  {option.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                      <Check
                        className="w-4 h-4 text-[#9A7440] dark:text-[#C49B63] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs">
                  {option.recommendedFor}
                </p>
                <Link
                  to={`/book?type=${option.id}`}
                  className="px-5 py-2.5 rounded-md bg-[#0E1F36] text-white hover:bg-[#162B47] dark:bg-[#C49B63] dark:text-[#0A111C] dark:hover:bg-[#D8B888] text-sm font-medium text-center transition-colors whitespace-nowrap shrink-0"
                >
                  اختر هذه الصيغة
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="bg-white dark:bg-[#121C2B] rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800">
            <h2 className="font-editorial text-2xl font-bold text-[#0E1F36] dark:text-white">
              مقارنة سريعة بين الخدمات
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm">
              <thead>
                <tr className="bg-slate-50 dark:bg-[#0E1726] border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                  <th className="py-3.5 px-6 font-semibold whitespace-nowrap">نوع الخدمة</th>
                  <th className="py-3.5 px-6 font-semibold whitespace-nowrap">طريقة التقديم</th>
                  <th className="py-3.5 px-6 font-semibold whitespace-nowrap">المدة / الإطار</th>
                  <th className="py-3.5 px-6 font-semibold whitespace-nowrap">آلية الأتعاب</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {siteConfig.consultations.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                    <td className="py-4 px-6 font-semibold text-[#0E1F36] dark:text-white whitespace-nowrap">
                      {row.title}
                    </td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {row.formatLabel}
                    </td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-300 tabular-nums whitespace-nowrap">
                      {row.duration}
                    </td>
                    <td className="py-4 px-6 text-[#9A7440] dark:text-[#D8B888] font-medium tabular-nums whitespace-nowrap">
                      {showPrices && row.priceSAR ? row.priceSAR : 'حسب دراسة الملف'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
