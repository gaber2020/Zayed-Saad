import { Link } from 'react-router-dom';
import { Award, Scale } from 'lucide-react';
import { SeoHead } from '@/src/components/SeoHead';
import { siteConfig } from '@/src/config/siteConfig';

export function TeamPage() {
  const visibleMembers = siteConfig.features.showAdditionalTeamSlots
    ? siteConfig.team
    : siteConfig.team.filter((m) => !m.isTemplateSlot);

  return (
    <>
      <SeoHead
        title="المحامي والفريق"
        description="تعرّف على المحامي زايد سعد والفريق القانوني، المؤهلات العلمية، والتراخيص المهنية المعتمدة في مكة المكرمة."
        path="/team"
      />

      <section className="bg-white dark:bg-[#0D1624] border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <p className="text-sm font-medium text-[#9A7440] dark:text-[#C49B63] mb-2">
            القيادة المهنية
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#0E1F36] dark:text-white mb-4">
            المحامي والفريق القانوني
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            ملفات تعريفية قابلة للتحديث المباشر من ملف الإعدادات المركزي لتوثيق السيرة المهنية، المؤهلات العلمية، سنوات الخبرة، وأرقام التراخيص الرسمية فور اعتمادها.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="space-y-8">
          {visibleMembers.map((member, index) => (
            <article
              key={member.id}
              className={`rounded-lg border p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 ${
                index === 0
                  ? 'bg-white dark:bg-[#121C2B] border-slate-200 dark:border-slate-800'
                  : 'bg-slate-50/70 dark:bg-[#0F1826] border-dashed border-slate-300 dark:border-slate-700'
              }`}
            >
              <div className="lg:col-span-4 flex flex-col justify-between">
                <div>
                  <div className="w-16 h-16 rounded-lg bg-[#0E1F36] dark:bg-[#1A2940] flex items-center justify-center mb-5">
                    {index === 0 ? (
                      <Scale className="w-7 h-7 text-[#C49B63]" aria-hidden="true" />
                    ) : (
                      <Award className="w-7 h-7 text-[#C49B63]/80" aria-hidden="true" />
                    )}
                  </div>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0E1F36] dark:text-white mb-1">
                    {member.name}
                  </h2>
                  <p className="text-sm font-medium text-[#9A7440] dark:text-[#C49B63] mb-4">
                    {member.role}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs text-slate-600 dark:text-slate-400">
                  <p>
                    <span className="font-semibold text-[#0E1F36] dark:text-slate-200">رقم الترخيص: </span>
                    <span className="tabular-nums">{member.licenseNumber}</span>
                  </p>
                  <p>
                    <span className="font-semibold text-[#0E1F36] dark:text-slate-200">سنوات الخبرة: </span>
                    <span className="tabular-nums">{member.experienceYears}</span>
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8 flex flex-col justify-between gap-6">
                <div>
                  <h3 className="font-sans text-sm font-semibold text-[#0E1F36] dark:text-white mb-2">
                    نبذة مهنية
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mb-6">
                    {member.bio}
                  </p>

                  <h3 className="font-sans text-sm font-semibold text-[#0E1F36] dark:text-white mb-2">
                    المؤهلات والاعتمادات
                  </h3>
                  <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 mb-6">
                    {member.qualifications.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    مجالات التركيز:{' '}
                    <span className="text-[#0E1F36] dark:text-slate-200 font-medium">
                      {member.specialties.join(' · ')}
                    </span>
                  </p>
                </div>

                {index === 0 && (
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-4">
                    <Link
                      to="/book"
                      className="px-5 py-2.5 rounded-md bg-[#0E1F36] text-white hover:bg-[#162B47] dark:bg-[#C49B63] dark:text-[#0A111C] dark:hover:bg-[#D8B888] text-sm font-medium transition-colors"
                    >
                      طلب استشارة مع المكتب
                    </Link>
                    <Link
                      to="/contact"
                      className="text-sm font-medium text-[#0E1F36] dark:text-[#D8B888] hover:underline"
                    >
                      عرض موقع المكتب وأوقات الاستقبال
                    </Link>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-xs text-slate-500 dark:text-slate-400">
          تنبيه: يمكن إخفاء الخانات الإضافية أو استكمال بيانات التراخيص والمؤهلات عبر القسم الثامن في ملف <span dir="ltr">siteConfig.ts</span>.
        </p>
      </section>
    </>
  );
}
