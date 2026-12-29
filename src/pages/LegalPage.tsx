import { Link } from 'react-router-dom';
import { SeoHead } from '@/src/components/SeoHead';
import { siteConfig } from '@/src/config/siteConfig';

export type LegalPageType = 'privacy' | 'terms' | 'disclaimer';

interface LegalContent {
  title: string;
  description: string;
  path: string;
  sections: { heading: string; body: string }[];
}

const CONTENT: Record<LegalPageType, LegalContent> = {
  privacy: {
    title: 'سياسة الخصوصية والسرية',
    description: `سياسة حماية البيانات والسرية المهنية لدى ${siteConfig.brand.fullName}.`,
    path: '/privacy',
    sections: [
      {
        heading: '1. الالتزام بالسرية المهنية',
        body: 'يتعامل المكتب مع جميع الاستفسارات والبيانات الشخصية والمستندات الواردة من المراجعين والعملاء بأعلى درجات السرية المهنية وفق الأنظمة المرعية في المملكة العربية السعودية وأخلاقيات مهنة المحاماة.',
      },
      {
        heading: '2. جمع البيانات واستخدامها',
        body: 'تُجمع البيانات التي يختار المستخدم إدخالها في نماذج الحجز أو التواصل (مثل الاسم، رقم الجوال، والملخص المختصر) حصرياً لغرض تنظيم الموعد والرد على الاستفسار القانوني.',
      },
      {
        heading: '3. التواصل عبر واتساب',
        body: 'عند اختيار إرسال ملخص الحجز عبر واتساب، تتم معالجة الإرسال عبر تطبيق واتساب مباشرة ولا يخزن الموقع نفسه محتوى الرسائل أو المرفقات الحساسة في قواعد بيانات عامة.',
      },
      {
        heading: '4. عدم مشاركة البيانات',
        body: 'لا يتم بيع أو مشاركة بيانات العملاء مع أي أطراف خارجية لأغراض تسويقية أو تجارية، ولا يُفصح عن أي معلومة إلا بموافقة صريحة من صاحب الشأن أو بموجب أمر نظامي مختص.',
      },
    ],
  },
  terms: {
    title: 'شروط الاستخدام',
    description: `الشروط والأحكام المنظمة لاستخدام الموقع الإلكتروني لـ ${siteConfig.brand.fullName}.`,
    path: '/terms',
    sections: [
      {
        heading: '1. قبول الشروط',
        body: 'يُعد تصفحك لهذا الموقع أو استخدام نماذج الحجز والتواصل فيه موافقةً على شروط الاستخدام الموضحة في هذه الصفحة.',
      },
      {
        heading: '2. طبيعة طلبات الحجز',
        body: 'تُعد طلبات الحجز المرسلة عبر الموقع طلبات مبدئية لتنسيق موعد، ولا يُعد الموعد مؤكداً إلا بعد رد المكتب وتأكيده عبر واتساب أو الاتصال المباشر.',
      },
      {
        heading: '3. استخدام المحتوى',
        body: 'كافة النصوص والهوية البصرية والتصميمات المعروضة في الموقع محفوظة لـ مكتب المحامي زايد سعد ولا يجوز إعادة نسخها لأغراض تجارية دون إذن خطي.',
      },
      {
        heading: '4. التحديثات',
        body: 'يحتفظ المكتب بحق تحديث محتوى هذه الصفحة أو تفاصيل الخدمات وأوقات العمل عند الحاجة دون إشعار مسبق.',
      },
    ],
  },
  disclaimer: {
    title: 'إخلاء المسؤولية القانونية',
    description: `بيان إخلاء المسؤولية القانونية الخاص بمحتوى موقع ${siteConfig.brand.fullName}.`,
    path: '/disclaimer',
    sections: [
      {
        heading: '1. المحتوى للتوعية العامة فقط',
        body: 'جميع المعلومات والمقالات والتنبيهات المنشورة في هذا الموقع مخصصة للأغراض التوعوية والتعريفية العامة فقط، ولا تُعد استشارة قانونية ملزمة أو بديلاً عن دراسة الحالة والمستندات من قِبل محامٍ مرخص.',
      },
      {
        heading: '2. عدم نشوء علاقة محاماة تلقائياً',
        body: 'لا يُنشئ تصفح الموقع أو إرسال استفسار أو نموذج حجز عبر الإنترنت أو واتساب علاقة موكل ومحامٍ، ولا تبدأ العلاقة المهنية إلا بعد التحقق من عدم تعارض المصالح وإبرام اتفاقية أتعاب وتوكيل رسمية.',
      },
      {
        heading: '3. عدم ضمان النتائج القضائية',
        body: 'تعتمد مخرجات القضايا والقرارات القضائية على الوقائع والأدلة والنصوص النظامية وتقدير المحكمة المختصة، لذا لا يضمن الموقع أو أي محتوى فيه نتيجة محددة لأي نزاع.',
      },
      {
        heading: '4. دقة البيانات المؤقتة',
        body: 'تخضع بعض تفاصيل القالب مثل قائمة التخصصات النهائية والباقات وأرقام التراخيص للمراجعة والاعتماد الرسمي من إدارة المكتب قبل الإطلاق النهائي.',
      },
    ],
  },
};

export function LegalPage({ type }: { type: LegalPageType }) {
  const page = CONTENT[type];

  return (
    <>
      <SeoHead title={page.title} description={page.description} path={page.path} />

      <section className="bg-white dark:bg-[#0D1624] border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <p className="text-sm font-medium text-[#9A7440] dark:text-[#C49B63] mb-2">
            وثائق الموقع
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#0E1F36] dark:text-white">
            {page.title}
          </h1>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="space-y-8">
          {page.sections.map((section) => (
            <div key={section.heading} className="pb-6 border-b border-slate-200 dark:border-slate-800 last:border-b-0">
              <h2 className="font-sans text-lg font-semibold text-[#0E1F36] dark:text-white mb-2.5">
                {section.heading}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-4 text-sm">
          <Link to="/privacy" className="text-[#0E1F36] dark:text-[#D8B888] hover:underline">
            سياسة الخصوصية
          </Link>
          <span className="text-slate-400" aria-hidden="true">·</span>
          <Link to="/terms" className="text-[#0E1F36] dark:text-[#D8B888] hover:underline">
            شروط الاستخدام
          </Link>
          <span className="text-slate-400" aria-hidden="true">·</span>
          <Link to="/disclaimer" className="text-[#0E1F36] dark:text-[#D8B888] hover:underline">
            إخلاء المسؤولية
          </Link>
        </div>
      </section>
    </>
  );
}
