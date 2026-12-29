import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, Copy, MessageCircle, Phone } from 'lucide-react';
import { SeoHead } from '@/src/components/SeoHead';
import { buildWhatsAppUrl, siteConfig } from '@/src/config/siteConfig';

const QUICK_TIMES = [
  'في أقرب وقت',
  'الفترة الصباحية (8 ص – 12 م)',
  'الفترة المسائية (4 م – 12 ص)',
];

function normalizeArabicDigits(value: string): string {
  return value.replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)));
}

export function BookPage() {
  const [searchParams] = useSearchParams();
  const initialArea = searchParams.get('area');
  const initialType = searchParams.get('type');

  const defaultArea = siteConfig.practiceAreas.some((a) => a.slug === initialArea)
    ? initialArea!
    : 'general';

  const defaultType = siteConfig.consultations.some((c) => c.id === initialType)
    ? initialType!
    : siteConfig.consultations[0].id;

  const [selectedType, setSelectedType] = useState<string>(defaultType);
  const [selectedArea, setSelectedArea] = useState<string>(defaultArea);
  const [preferredTime, setPreferredTime] = useState<string>(QUICK_TIMES[0]);
  const [clientName, setClientName] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [touchedSubmit, setTouchedSubmit] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const areaObj = useMemo(
    () => siteConfig.practiceAreas.find((a) => a.slug === selectedArea),
    [selectedArea]
  );

  const typeObj = useMemo(
    () => siteConfig.consultations.find((c) => c.id === selectedType),
    [selectedType]
  );

  const normalizedPhone = useMemo(
    () => normalizeArabicDigits(clientPhone).replace(/[\s\-()]/g, ''),
    [clientPhone]
  );

  const isNameValid = clientName.trim().length >= 2;
  const isPhoneValid = /^(?:\+?966|0)?5\d{8}$/.test(normalizedPhone);
  const isFormValid = isNameValid && isPhoneValid;

  const bookingMessage = useMemo(() => {
    const lines = [
      'السلام عليكم مكتب المحامي زايد سعد،',
      'أرغب في حجز استشارة قانونية:',
      `• الاسم: ${clientName.trim()}`,
      `• الجوال: ${normalizedPhone}`,
      `• نوع الاستشارة: ${typeObj?.title ?? 'استشارة قانونية'}`,
      `• التخصص: ${areaObj?.title ?? 'استشارة عامة'}`,
      `• الوقت المفضل: ${preferredTime}`,
    ];
    if (note.trim()) {
      lines.push(`• نبذة: ${note.trim()}`);
    }
    return lines.join('\n');
  }, [areaObj, typeObj, preferredTime, clientName, normalizedPhone, note]);

  const whatsappUrl = useMemo(() => buildWhatsAppUrl(bookingMessage), [bookingMessage]);

  const handleCopy = async () => {
    if (!isFormValid) {
      setTouchedSubmit(true);
      return;
    }
    try {
      await navigator.clipboard.writeText(bookingMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <SeoHead
        title="حجز استشارة قانونية"
        description="احجز استشارة قانونية بسرعة لدى مكتب المحامي زايد سعد في مكة المكرمة وأرسل طلبك مباشرة عبر واتساب."
        path="/book"
      />

      <section className="bg-[#0D1624] border-b border-slate-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <p className="text-sm font-medium text-[#C49B63] mb-2">حجز سريع</p>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-white mb-3">
            احجز استشارة قانونية
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            أدخل اسمك ورقم جوالك واختر نوع الاستشارة، ثم أرسل الطلب مباشرة عبر واتساب بنقرة واحدة.
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="bg-[#121C2B] rounded-lg border border-slate-800 p-6 sm:p-8 space-y-6">
          {/* Consultation Type Chips */}
          <div>
            <p className="text-sm font-medium text-slate-200 mb-2.5">نوع الاستشارة</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {siteConfig.consultations.map((option) => {
                const selected = selectedType === option.id;
                const shortTitle = option.title
                  .replace('استشارة ', '')
                  .replace(' بالمكتب', '')
                  .replace(' وصياغة', '')
                  .replace(' والترافع', '');
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedType(option.id)}
                    className={`px-3 py-2.5 rounded-md border text-sm font-medium transition-colors cursor-pointer whitespace-nowrap truncate ${
                      selected
                        ? 'bg-[#C49B63] text-[#0A111C] border-[#C49B63]'
                        : 'bg-[#0E1726] text-slate-200 border-slate-700 hover:border-slate-500'
                    }`}
                  >
                    {shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Name & Phone (Essential) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="quick-name" className="block text-sm font-medium text-slate-200 mb-1.5">
                الاسم *
              </label>
              <input
                id="quick-name"
                type="text"
                autoComplete="name"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="الاسم الكامل أو الثنائي"
                className="w-full px-4 py-3 rounded-md border border-slate-700 bg-[#0E1726] text-white placeholder:text-slate-500 text-sm"
              />
              {touchedSubmit && !isNameValid && (
                <p className="mt-1.5 text-xs text-red-400">يرجى إدخال اسمك (حرفان على الأقل).</p>
              )}
            </div>

            <div>
              <label htmlFor="quick-phone" className="block text-sm font-medium text-slate-200 mb-1.5">
                رقم الجوال *
              </label>
              <input
                id="quick-phone"
                type="tel"
                dir="ltr"
                autoComplete="tel"
                inputMode="tel"
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                placeholder="05XXXXXXXX"
                className="w-full px-4 py-3 rounded-md border border-slate-700 bg-[#0E1726] text-white placeholder:text-slate-500 text-sm tabular-nums text-right"
              />
              {touchedSubmit && !isPhoneValid && (
                <p className="mt-1.5 text-xs text-red-400">يرجى إدخال رقم جوال صحيح مثل 05XXXXXXXX.</p>
              )}
            </div>
          </div>

          {/* Practice Area Dropdown & Preferred Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="quick-area" className="block text-sm font-medium text-slate-200 mb-1.5">
                التخصص القانوني
              </label>
              <select
                id="quick-area"
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                className="w-full px-4 py-3 rounded-md border border-slate-700 bg-[#0E1726] text-white text-sm"
              >
                <option value="general">استشارة عامة / غير محدد</option>
                {siteConfig.practiceAreas.map((area) => (
                  <option key={area.slug} value={area.slug}>
                    {area.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="quick-time" className="block text-sm font-medium text-slate-200 mb-1.5">
                الوقت المفضل
              </label>
              <select
                id="quick-time"
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="w-full px-4 py-3 rounded-md border border-slate-700 bg-[#0E1726] text-white text-sm"
              >
                {QUICK_TIMES.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Optional Short Note */}
          <div>
            <label htmlFor="quick-note" className="block text-sm font-medium text-slate-200 mb-1.5">
              نبذة مختصرة <span className="text-slate-500 font-normal">(اختياري)</span>
            </label>
            <textarea
              id="quick-note"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="مثال: مراجعة عقد إيجار تجاري قبل التوقيع..."
              className="w-full px-4 py-3 rounded-md border border-slate-700 bg-[#0E1726] text-white placeholder:text-slate-500 text-sm leading-relaxed"
            />
          </div>

          {/* Primary Instant WhatsApp Action */}
          <div className="pt-2 space-y-3">
            <div className="flex flex-col sm:flex-row gap-3">
              {isFormValid ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#15803D] hover:bg-[#166534] text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>إرسال الطلب عبر واتساب</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setTouchedSubmit(true)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#C49B63] hover:bg-[#D8B888] text-[#0A111C] text-sm sm:text-base font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>إرسال الطلب عبر واتساب</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md border border-slate-700 text-slate-200 hover:bg-slate-800 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                    <span>تم النسخ</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>نسخ الطلب</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              تُعامل جميع البيانات بسرية تامة وفق{' '}
              <Link to="/privacy" className="text-[#D8B888] hover:underline">
                سياسة الخصوصية
              </Link>
              . لا يُعد إرسال الطلب وكالة قانونية إلا بعد موافقة المكتب.
            </p>
          </div>
        </div>

        {/* Direct Call Alternative */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-2 text-sm text-slate-400">
          <span>تفضّل الحجز هاتفياً؟ {siteConfig.contact.hoursShort}</span>
          <a
            href={`tel:${siteConfig.contact.phoneE164}`}
            className="inline-flex items-center gap-2 text-[#D8B888] hover:text-white font-medium transition-colors"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span dir="ltr" className="tabular-nums">{siteConfig.contact.phoneDisplay}</span>
          </a>
        </div>
      </section>
    </>
  );
}
