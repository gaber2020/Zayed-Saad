import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronDown, MessageCircle, Phone, Star } from 'lucide-react';
import { SeoHead } from '@/src/components/SeoHead';
import { SafeImage } from '@/src/components/SafeImage';
import { siteConfig } from '@/src/config/siteConfig';

export function HomePage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      <SeoHead
        title={`${siteConfig.brand.fullName} | ${siteConfig.brand.city}`}
        description="مكتب المحامي زايد سعد للمحاماة والاستشارات القانونية في حي النسيم بمكة المكرمة. تقييم 4.9/5 من 27 تقييماً على خرائط Google. احجز استشارة عبر واتساب أو الهاتف."
        path="/"
      />

      {/* Hero Section */}
      <section className="bg-white dark:bg-[#0D1624] border-b border-slate-200 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#9A7440] dark:text-[#C49B63] mb-4">
                {siteConfig.brand.city} · {siteConfig.brand.district}
              </p>
              <h1 className="font-editorial text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.2] font-bold text-[#0E1F36] dark:text-white mb-5">
                {siteConfig.brand.fullName}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mb-7">
                استشارات قانونية مدروسة، مراجعة وصياغة للعقود، وتمثيل قضائي وفق الأنظمة السعودية، بسرية تامة وتواصل واضح مع كل موكل.
              </p>

              {/* Verified Google Maps Rating Adjacent to Proposition */}
              <a
                href={siteConfig.contact.googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-200 hover:text-[#9A7440] dark:hover:text-[#C49B63] transition-colors mb-8 w-fit"
              >
                <span className="inline-flex items-center gap-1 text-[#9A7440] dark:text-[#C49B63]" aria-hidden="true">
                  <Star className="w-4 h-4 fill-current" />
                </span>
                <span className="font-semibold tabular-nums">
                  {siteConfig.rating.score}/{siteConfig.rating.outOf}
                </span>
                <span className="text-slate-400" aria-hidden="true">·</span>
                <span className="tabular-nums">
                  بناءً على {siteConfig.rating.reviewCount} تقييماً في {siteConfig.rating.sourceLabel}
                </span>
              </a>

              {/* Primary + Direct Contact Actions */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={siteConfig.contact.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#0E1F36] text-white hover:bg-[#162B47] dark:bg-[#C49B63] dark:text-[#0A111C] dark:hover:bg-[#D8B888] text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>احجز عبر واتساب</span>
                </a>
                <a
                  href={`tel:${siteConfig.contact.phoneE164}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md border border-slate-300 dark:border-slate-700 text-[#0E1F36] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/70 text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span dir="ltr" className="tabular-nums">{siteConfig.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Hero Architectural Visual */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[440px] rounded-lg overflow-hidden bg-[#0E1F36]">
                <SafeImage
                  src={siteConfig.images.heroMakkah}
                  alt="عمارة حديثة في مكة المكرمة عند الغسق"
                  className="w-full h-full object-cover"
                  fallbackTitle={siteConfig.brand.fullName}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0A111C]/75 via-[#0A111C]/15 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                  <p className="text-xs text-[#D8B888] mb-1">مقر المكتب</p>
                  <p className="text-sm sm:text-base font-medium leading-snug">
                    {siteConfig.contact.addressLine}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-column Facts Strip */}
          <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">أوقات العمل</p>
              <p className="text-sm font-medium text-[#0E1F36] dark:text-slate-100">
                يومياً · 8:00 ص – 12:00 ص
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">التقييم العام</p>
              <p className="text-sm font-medium text-[#0E1F36] dark:text-slate-100 tabular-nums">
                {siteConfig.rating.score} من {siteConfig.rating.outOf} ({siteConfig.rating.reviewCount} تقييماً)
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">الموقع</p>
              <p className="text-sm font-medium text-[#0E1F36] dark:text-slate-100">
                {siteConfig.contact.addressShort}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">الهاتف المباشر</p>
              <a
                href={`tel:${siteConfig.contact.phoneE164}`}
                dir="ltr"
                className="text-sm font-medium text-[#0E1F36] dark:text-[#D8B888] hover:underline tabular-nums inline-block"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-[#9A7440] dark:text-[#C49B63] mb-2">
              مجالات العمل القانوني
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0E1F36] dark:text-white">
              التخصصات القانونية الأساسية
            </h2>
          </div>
          <Link
            to="/practice-areas"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0E1F36] dark:text-[#D8B888] hover:text-[#9A7440] dark:hover:text-white transition-colors whitespace-nowrap"
          >
            <span>استعرض كافة التخصصات</span>
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.practiceAreas.map((area, idx) => (
            <Link
              key={area.slug}
              to={`/practice-areas/${area.slug}`}
              className={`group flex flex-col justify-between p-6 sm:p-7 rounded-lg bg-white dark:bg-[#121C2B] border border-slate-200 dark:border-slate-800 hover:border-[#9A7440]/70 dark:hover:border-[#C49B63]/60 transition-colors ${
                idx === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                <p className="text-xs font-medium text-[#9A7440] dark:text-[#C49B63] tabular-nums mb-3">
                  {area.index}. تخصص قانوني
                </p>
                <h3 className="font-editorial text-2xl font-bold text-[#0E1F36] dark:text-white mb-3 group-hover:text-[#9A7440] dark:group-hover:text-[#D8B888] transition-colors">
                  {area.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                  {area.shortDescription}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-sm font-medium text-[#0E1F36] dark:text-slate-200">
                <span>تفاصيل النطاق والمستندات</span>
                <ArrowLeft className="w-4 h-4 text-[#9A7440] dark:text-[#C49B63] transition-transform group-hover:-translate-x-1" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>

        {siteConfig.features.showApprovalNoteOnDraftSections && (
          <p className="mt-5 text-xs text-slate-500 dark:text-slate-400">
            تنويه تنظيمي: قائمة التخصصات المعروضة حالياً هيكلية مبدئية وقابلة للتعديل وفق القائمة النهائية المعتمدة من إدارة المكتب.
          </p>
        )}
      </section>

      {/* Consultation & Approach Split */}
      <section className="bg-white dark:bg-[#0D1624] border-y border-slate-200 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[280px] rounded-lg overflow-hidden bg-[#0E1F36]">
                <SafeImage
                  src={siteConfig.images.consultationSuite}
                  alt="غرفة اجتماعات قانونية هادئة ومهيأة للاستشارات السرية"
                  className="w-full h-full object-cover"
                  fallbackTitle="استشارات حضورية وعن بُعد"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#9A7440] dark:text-[#C49B63] mb-2">
                آلية العمل
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0E1F36] dark:text-white mb-4">
                منهج واضح يبدأ بدراسة الملف وينتهي بمسار موثق
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mb-8">
                نعتمد خطوات منظمة تقلل من الغموض وتمنحك رؤية صريحة حول وضعك النظامي قبل اتخاذ أي إجراء رسمي.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
                {siteConfig.workflowSteps.map((step) => (
                  <div key={step.number} className="pt-4 border-t border-slate-200 dark:border-slate-800">
                    <span className="text-xs font-semibold text-[#9A7440] dark:text-[#C49B63] tabular-nums block mb-2">
                      {step.number}
                    </span>
                    <h3 className="font-sans text-base font-semibold text-[#0E1F36] dark:text-white mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="mb-10">
          <p className="text-sm font-medium text-[#9A7440] dark:text-[#C49B63] mb-2">
            إجابات مختصرة
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0E1F36] dark:text-white">
            الأسئلة الشائعة
          </h2>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
          {siteConfig.faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between gap-4 text-right cursor-pointer"
                >
                  <span className="text-base font-medium text-[#0E1F36] dark:text-white">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#9A7440] dark:text-[#C49B63] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-lg bg-[#0E1F36] text-white px-6 py-12 sm:px-12 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold mb-3">
              هل تحتاج إلى تقييم قانوني أولي لملفك؟
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              احجز موعدك حضورياً في حي النسيم أو عن بُعد عبر معالج الحجز المباشر، وستُجهّز بيانات طلبك تلقائياً لإرسالها عبر واتساب المكتب.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/book"
              className="px-6 py-3 rounded-md bg-[#C49B63] hover:bg-[#D8B888] text-[#0A111C] text-sm font-semibold transition-colors whitespace-nowrap"
            >
              ابدأ حجز الاستشارة
            </Link>
            <Link
              to="/consultations"
              className="px-6 py-3 rounded-md border border-white/25 hover:bg-white/10 text-white text-sm font-medium transition-colors whitespace-nowrap"
            >
              مقارنة أنواع الاستشارات
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
