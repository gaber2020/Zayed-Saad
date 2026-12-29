import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { SeoHead } from '@/src/components/SeoHead';
import { SafeImage } from '@/src/components/SafeImage';
import { articleCategories, legalArticles } from '@/src/data/insights';

export function InsightsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('الكل');
  const [query, setQuery] = useState<string>('');

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return legalArticles.filter((article) => {
      const matchesCat = selectedCategory === 'الكل' || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <>
      <SeoHead
        title="المدونة والتنبيهات القانونية"
        description="مقالات وتنبيهات قانونية توعوية حول العقود التجارية، القضايا العمالية، العقارية، والأحوال الشخصية من مكتب المحامي زايد سعد."
        path="/insights"
      />

      <section className="bg-white dark:bg-[#0D1624] border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <p className="text-sm font-medium text-[#9A7440] dark:text-[#C49B63] mb-2">
            المعرفة النظامية
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#0E1F36] dark:text-white mb-4">
            المدونة والتنبيهات القانونية
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            مواد توعوية عامة منظمة ومجهزة للربط مستقبلاً بنظام إدارة محتوى أو ملفات محلية. لا تُعد المقالات بديلاً عن الاستشارة القانونية الخاصة بكل ملف.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Search & Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 dark:bg-[#121C2B] rounded-lg w-fit">
            {articleCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-white dark:bg-[#1F2D42] text-[#0E1F36] dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#0E1F36] dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث في المقالات..."
              aria-label="ابحث في المقالات القانونية"
              className="w-full pr-10 pl-4 py-2.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#121C2B] text-sm text-[#0E1F36] dark:text-white"
            />
          </div>
        </div>

        {/* Articles Grid */}
        {filteredArticles.length === 0 ? (
          <div className="py-16 text-center rounded-lg border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-[#121C2B]">
            <p className="text-base font-medium text-[#0E1F36] dark:text-white mb-2">
              لا توجد مقالات مطابقة للبحث الحالي
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('الكل');
                setQuery('');
              }}
              className="text-sm font-medium text-[#9A7440] dark:text-[#C49B63] hover:underline cursor-pointer"
            >
              إعادة عرض جميع المقالات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col bg-white dark:bg-[#121C2B] rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden hover:border-[#9A7440]/60 dark:hover:border-[#C49B63]/60 transition-colors"
              >
                {article.image && (
                  <Link to={`/insights/${article.slug}`} className="block aspect-[16/9] overflow-hidden bg-[#0E1F36]">
                    <SafeImage
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      fallbackTitle={article.category}
                    />
                  </Link>
                )}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-3">
                      <span className="text-[#9A7440] dark:text-[#C49B63] font-medium">
                        {article.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{article.publishedDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h2 className="font-editorial text-2xl font-bold text-[#0E1F36] dark:text-white mb-2.5 leading-snug">
                      <Link
                        to={`/insights/${article.slug}`}
                        className="hover:text-[#9A7440] dark:hover:text-[#D8B888] transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                      {article.excerpt}
                    </p>
                  </div>

                  <Link
                    to={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0E1F36] dark:text-[#D8B888] hover:text-[#9A7440] dark:hover:text-white transition-colors w-fit"
                  >
                    <span>قراءة المقال</span>
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
