import { Link } from 'react-router-dom';
import { SeoHead } from '@/src/components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="الصفحة غير موجودة"
        description="الصفحة المطلوبة غير متوفرة حالياً."
      />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <p className="text-sm font-semibold text-[#9A7440] dark:text-[#C49B63] tabular-nums mb-2">
          404
        </p>
        <h1 className="font-editorial text-4xl font-bold text-[#0E1F36] dark:text-white mb-4">
          الصفحة المطلوبة غير موجودة
        </h1>
        <p className="text-slate-600 dark:text-slate-300 mb-8">
          يمكنك العودة إلى الصفحة الرئيسية أو حجز استشارة قانونية مباشرة.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="px-6 py-3 rounded-md bg-[#0E1F36] text-white dark:bg-[#C49B63] dark:text-[#0A111C] text-sm font-medium"
          >
            العودة للرئيسية
          </Link>
          <Link
            to="/book"
            className="px-6 py-3 rounded-md border border-slate-300 dark:border-slate-700 text-[#0E1F36] dark:text-white text-sm font-medium"
          >
            حجز استشارة
          </Link>
        </div>
      </section>
    </>
  );
}
