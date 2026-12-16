import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const FAQ_COPY = {
  ar: {
    eyebrow: 'الأسئلة الشائعة',
    pageTitle: 'إجابات واضحة لاستفسارات المرضى',
  },
  en: {
    eyebrow: 'Frequently Asked Questions',
    pageTitle: 'Clear Answers for Patients',
  },
} as const;

const FAQS = [
  {
    arQ: 'هل إرسال طلب الموعد عبر الموقع يعني تأكيد الحجز تلقائياً؟',
    enQ: 'Does submitting the online form automatically confirm my appointment?',
    arA: 'لا. إرسال النموذج يمثل طلب موعد، ويتواصل معكم فريق التنسيق في المركز عبر الهاتف لتأكيد الموعد النهائي.',
    enA: 'No. Submitting the form sends an appointment request; our coordination staff will call you to confirm availability.',
  },
  {
    arQ: 'كيف يتم اختيار تقنية تصحيح البصر المناسبة (SMILE Pro أم VISX أم ICL)؟',
    enQ: 'How is the right vision correction option (SMILE Pro, VISX, or ICL) chosen?',
    arA: 'يتم تحديد الخيار الأنسب حصراً بعد إجراء فحص القرنية والعدسة والتقييم الطبي الشامل داخل المركز.',
    enA: 'Suitability is determined strictly after corneal, lens, and comprehensive clinical evaluation at the center.',
  },
  {
    arQ: 'أين يقع مركز المنصور التخصصي لطب وجراحة العيون؟',
    enQ: 'Where is Al Mansour Specialized Eye Center located?',
    arA: 'يقع المركز في المنصور، حي المتنبي، بغداد، العراق.',
    enA: 'The center is located in Al Mansour, Al-Mutanabbi District, Baghdad, Iraq.',
  },
  {
    arQ: 'ما هي أرقام الهاتف المعتمدة للتواصل المباشر؟',
    enQ: 'What are the verified phone numbers for direct inquiries?',
    arA: 'يمكنكم الاتصال عبر الأرقام: 07840244043، 07840244042، أو 07744178818.',
    enA: 'You can call 07840244043, 07840244042, or 07744178818.',
  },
] as const;

const FAQ_CURVES = [
  'rounded-[20px_38px_18px_32px/30px_18px_34px_20px] sm:rounded-[24px_48px_20px_40px/36px_20px_44px_24px]',
  'rounded-[36px_18px_30px_20px/20px_32px_18px_30px] sm:rounded-[44px_20px_36px_24px/24px_40px_20px_36px]',
  'rounded-[18px_34px_38px_20px/32px_20px_22px_36px] sm:rounded-[20px_40px_48px_24px/40px_24px_28px_44px]',
  'rounded-[34px_20px_18px_38px/20px_36px_32px_18px] sm:rounded-[40px_24px_20px_48px/24px_44px_40px_20px]',
] as const;

export function FaqPage() {
  const { lang } = useLanguage();
  const copy = FAQ_COPY[lang];
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main className="min-h-screen py-section bg-dark-surface">
      <div className="max-w-4xl 2xl:max-w-5xl mx-auto px-4 sm:px-gutter-md md:px-gutter-lg flex flex-col gap-8 sm:gap-12">
        <header className="flex flex-col gap-gutter-md">
          <span className="font-label text-label-sm text-lavender-soft">
            {copy.eyebrow}
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
            {copy.pageTitle}
          </h1>
        </header>

        <div className="flex flex-col gap-3 sm:gap-gutter-md">
          {FAQS.map((f, i) => {
            const isOpen = openIndex === i;
            return (
              <article
                key={f.enQ}
                className={`${FAQ_CURVES[i % FAQ_CURVES.length]} seamless-panel overflow-hidden`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full min-h-[56px] text-start px-5 sm:px-gutter-xl py-4 sm:py-gutter-lg flex items-center justify-between gap-gutter-md font-title text-[17px] sm:text-title-lg text-dark-on-surface hover:text-lavender-pale transition-colors"
                >
                  <span>{lang === 'ar' ? f.arQ : f.enQ}</span>
                  <span
                    className={`material-symbols-outlined text-lavender-soft shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${i}`}
                    className="px-5 sm:px-gutter-xl pb-5 sm:pb-gutter-lg font-body text-body-md text-dark-on-surface-variant border-t border-violet-royal/25 pt-3 sm:pt-gutter-md max-w-prose"
                  >
                    {lang === 'ar' ? f.arA : f.enA}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
