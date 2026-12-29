import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, Copy, Share2 } from 'lucide-react';
import { SeoHead } from '@/src/components/SeoHead';
import { SafeImage } from '@/src/components/SafeImage';
import { legalArticles } from '@/src/data/insights';
import { buildWhatsAppUrl } from '@/src/config/siteConfig';

export function InsightDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [copied, setCopied] = useState(false);

  const article = legalArticles.find((item) => item.slug === slug);

  if (!article) {
    return (
      <>
        <SeoHead
          title="المقال غير موجود"
          description="تعذّر العثور على المقال القانوني المطلوب."
        />
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="font-editorial text-3xl font-bold text-[#0E1F36] dark:text-white mb-4">
            لم يتم العثور على المقال
          </h1>
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#0E1F36] text-white dark:bg-[#C49B63] dark:text-[#0A111C] text-sm font-medium"
          >
            العودة للمدونة القانونية
          </Link>
        </section>
      </>
    );
  }

  const pageUrl = typeof window !== 'undefined' ? window.location.href : '';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const waShareUrl = buildWhatsAppUrl(`اطّلعت على مقال "${article.title}" وأرغب في الاستفسار حول موضوع مشابه.`);

  return (
    <>
      <SeoHead
        title={article.title}
        description={article.excerpt}
        path={`/insights/${article.slug}`}
        type="article"
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <Link
          to="/insights"
          className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-[#0E1F36] dark:hover:text-white mb-6 transition-colors"
        >
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
          <span>العودة إلى المدونة</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-3">
          <span className="text-[#9A7440] dark:text-[#C49B63] font-medium">{article.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{article.publishedDate}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
        </div>

        <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#0E1F36] dark:text-white leading-tight mb-6">
          {article.title}
        </h1>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
          {article.excerpt}
        </p>

        {article.image && (
          <div className="aspect-[16/9] rounded-lg overflow-hidden mb-10 bg-[#0E1F36]">
            <SafeImage
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
              fallbackTitle={article.category}
            />
          </div>
        )}

        <div className="space-y-5 text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-[1.9] max-w-[70ch]">
          {article.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Key Takeaways */}
        <div className="mt-10 p-6 rounded-lg bg-white dark:bg-[#121C2B] border border-slate-200 dark:border-slate-800">
          <h2 className="font-sans text-base font-semibold text-[#0E1F36] dark:text-white mb-3">
            أبرز النقاط العملية
          </h2>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            {article.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#9A7440] dark:text-[#C49B63] shrink-0 mt-1" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Share & Actions */}
        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-slate-300 dark:border-slate-700 text-sm text-[#0E1F36] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                  <span>تم نسخ الرابط</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>نسخ رابط المقال</span>
                </>
              )}
            </button>
            <a
              href={waShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-slate-300 dark:border-slate-700 text-sm text-[#0E1F36] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <Share2 className="w-4 h-4" aria-hidden="true" />
              <span>استفسر حول هذا الموضوع</span>
            </a>
          </div>

          <Link
            to="/book"
            className="px-5 py-2.5 rounded-md bg-[#0E1F36] text-white hover:bg-[#162B47] dark:bg-[#C49B63] dark:text-[#0A111C] dark:hover:bg-[#D8B888] text-sm font-medium transition-colors"
          >
            احجز استشارة قانونية
          </Link>
        </div>

        <p className="mt-8 text-xs text-slate-500 dark:text-slate-400">
          إخلاء مسؤولية: المعلومات الواردة في هذا المقال توعوية عامة ولا تُعد استشارة قانونية ملزمة أو بديلاً عن دراسة المستندات والوقائع الخاصة بكل حالة.
        </p>
      </article>
    </>
  );
}
