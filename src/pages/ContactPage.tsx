import { FormEvent, useState } from 'react';
import { Check, Clock, Copy, ExternalLink, Loader2, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SeoHead } from '@/src/components/SeoHead';
import { buildWhatsAppUrl, siteConfig } from '@/src/config/siteConfig';

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('استفسار عام');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [addressCopied, setAddressCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.addressLine);
      setAddressCopied(true);
      window.setTimeout(() => setAddressCopied(false), 2500);
    } catch {
      setAddressCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setErrorMsg('');

    if (name.trim().length < 3) {
      setErrorMsg('يرجى كتابة الاسم الكامل.');
      return;
    }
    const cleanPhone = phone.replace(/\s+/g, '');
    if (!/^(?:\+?966|0)?5\d{8}$/.test(cleanPhone)) {
      setErrorMsg('يرجى إدخال رقم جوال سعودي صحيح (مثال: 05XXXXXXXX).');
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg('يرجى كتابة تفاصيل رسالتك (10 أحرف على الأقل).');
      return;
    }

    setSubmitting(true);
    const waText = [
      'السلام عليكم مكتب المحامي زايد سعد،',
      `رسالة جديدة من صفحة تواصل معنا:`,
      `• الاسم: ${name.trim()}`,
      `• الجوال: ${phone.trim()}`,
      `• الموضوع: ${subject}`,
      `• الرسالة: ${message.trim()}`,
    ].join('\n');

    window.setTimeout(() => {
      setSubmitting(false);
      setSubmittedUrl(buildWhatsAppUrl(waText));
    }, 350);
  };

  return (
    <>
      <SeoHead
        title="تواصل معنا والموقع"
        description={`تواصل مع مكتب المحامي زايد سعد في ${siteConfig.contact.addressLine}. الهاتف: ${siteConfig.contact.phoneDisplay}. ساعات العمل: ${siteConfig.contact.hoursLabel}.`}
        path="/contact"
      />

      <section className="bg-white dark:bg-[#0D1624] border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <p className="text-sm font-medium text-[#9A7440] dark:text-[#C49B63] mb-2">
            الوصول والتواصل
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#0E1F36] dark:text-white mb-4">
            تواصل معنا وموقع المكتب
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            يسعد المكتب باستقبال استفساراتكم وحجوزاتكم يومياً في حي النسيم بمكة المكرمة أو عبر الهاتف وواتساب.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Details + Map */}
          <div className="lg:col-span-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-lg bg-white dark:bg-[#121C2B] border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 text-xs font-medium text-[#9A7440] dark:text-[#C49B63] mb-2">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>الاستقبال والحالات العاجلة</span>
                </div>
                <a
                  href={`tel:${siteConfig.contact.phoneE164}`}
                  dir="ltr"
                  className="text-lg font-semibold text-[#0E1F36] dark:text-white hover:text-[#9A7440] dark:hover:text-[#D8B888] tabular-nums inline-block"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>

              <div className="p-5 rounded-lg bg-white dark:bg-[#121C2B] border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 text-xs font-medium text-[#9A7440] dark:text-[#C49B63] mb-2">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                  <span>أوقات العمل</span>
                </div>
                <p className="text-sm font-medium text-[#0E1F36] dark:text-white leading-relaxed">
                  {siteConfig.contact.hoursLabel}
                </p>
              </div>
            </div>

            <div className="p-5 rounded-lg bg-white dark:bg-[#121C2B] border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs font-medium text-[#9A7440] dark:text-[#C49B63] mb-2">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>العنوان الوطني المختصر</span>
              </div>
              <p className="text-base font-medium text-[#0E1F36] dark:text-white mb-4">
                {siteConfig.contact.addressLine}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={siteConfig.contact.googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#0E1F36] text-white hover:bg-[#162B47] dark:bg-[#C49B63] dark:text-[#0A111C] dark:hover:bg-[#D8B888] text-xs sm:text-sm font-medium transition-colors"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>فتح الاتجاهات في خرائط Google</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-slate-300 dark:border-slate-700 text-[#0E1F36] dark:text-white text-xs sm:text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {addressCopied ? (
                    <>
                      <Check className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                      <span>تم نسخ العنوان</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>نسخ العنوان</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Interactive Map Embed */}
            <div className="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#121C2B]">
              <iframe
                title="موقع مكتب المحامي زايد سعد على خرائط Google"
                src={siteConfig.contact.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[320px] border-0"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-lg bg-white dark:bg-[#121C2B] border border-slate-200 dark:border-slate-800">
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0E1F36] dark:text-white mb-2">
                أرسل رسالة مباشرة
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
                بعد التحقق من البيانات يمكنك إرسال الرسالة مباشرة عبر واتساب المكتب دون فقدان التنسيق.
              </p>

              {submittedUrl ? (
                <div className="p-5 rounded-lg bg-slate-50 dark:bg-[#0E1726] border border-slate-200 dark:border-slate-700 space-y-4">
                  <p className="text-sm font-semibold text-[#15803D] dark:text-emerald-400">
                    تم تجهيز رسالتك بنجاح وجاهزة للإرسال
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    اضغط أدناه لفتح محادثة واتساب الرسمية مع المكتب ومتابعة رد الاستقبال.
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#15803D] hover:bg-[#166534] text-white text-sm font-medium transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>إرسال الرسالة عبر واتساب</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedUrl(null)}
                      className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:underline cursor-pointer"
                    >
                      إرسال رسالة أخرى
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#0E1F36] dark:text-slate-200 mb-1.5"
                    >
                      الاسم الكامل *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0E1726] text-[#0E1F36] dark:text-white text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-[#0E1F36] dark:text-slate-200 mb-1.5"
                    >
                      رقم الجوال *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      dir="ltr"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="05XXXXXXXX"
                      className="w-full px-4 py-2.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0E1726] text-[#0E1F36] dark:text-white text-sm tabular-nums text-right"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium text-[#0E1F36] dark:text-slate-200 mb-1.5"
                    >
                      موضوع الرسالة
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0E1726] text-[#0E1F36] dark:text-white text-sm"
                    >
                      <option value="استفسار عام">استفسار عام</option>
                      <option value="حجز استشارة حضورية">حجز استشارة حضورية</option>
                      <option value="استشارة عن بُعد">استشارة عن بُعد</option>
                      <option value="مراجعة عقد">مراجعة عقد</option>
                      <option value="متابعة ملف قائم">متابعة ملف قائم</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#0E1F36] dark:text-slate-200 mb-1.5"
                    >
                      تفاصيل الرسالة *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="اكتب استفسارك باختصار..."
                      className="w-full px-4 py-3 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0E1726] text-[#0E1F36] dark:text-white text-sm leading-relaxed"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="text-sm text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 px-4 py-3 rounded-md"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-md bg-[#0E1F36] text-white hover:bg-[#162B47] dark:bg-[#C49B63] dark:text-[#0A111C] dark:hover:bg-[#D8B888] text-sm font-semibold disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>جاري تجهيز الرسالة...</span>
                      </>
                    ) : (
                      <span>تجهيز وإرسال الرسالة</span>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
