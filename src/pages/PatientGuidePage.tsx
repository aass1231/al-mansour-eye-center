import { CLINIC_IMAGES } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { SeamlessImage } from '../components/SeamlessImage';

const GUIDE_COPY = {
  ar: {
    eyebrow: 'إرشادات الزيارة',
    pageTitle: 'دليل المريض',
    pageIntro: 'معلومات عملية تساعدك على الاستعداد لزيارتك وفهم خطوات الفحص الطبي وتأكيد الموعد.',
    g1Title: 'ما يُنصح بإحضاره',
    g1Desc: 'النظارات الطبية الحالية، قائمة الأدوية أو قطرات العين المستخدمة، وأي تقارير أو فحوصات عيون سابقة.',
    g2Title: 'أثناء الفحص الشامل',
    g2Desc: 'يشمل تقييم حدة الإبصار، فحص القرنية والعدسة، وفحص الشبكية عند الحاجة قبل وضع الخطة العلاجية.',
    g3Title: 'التقييم قبل العمليات',
    g3Desc: 'يتم تحديد مدى ملاءمة المريض لتصحيح البصر أو جراحة المياه البيضاء أو الشبكية بعد استكمال الفحوصات التحضيرية.',
    g4Title: 'آلية تأكيد الموعد',
    g4Desc: 'بعد إرسال طلب الموعد عبر الموقع، يتواصل فريق التنسيق هاتفياً لتأكيد اليوم والساعة المتاحة.',
  },
  en: {
    eyebrow: 'Visit Preparation',
    pageTitle: 'Patient Guide',
    pageIntro:
      'Practical guidance to help you prepare for your visit, understand examination steps, and confirm your appointment.',
    g1Title: 'What to Bring',
    g1Desc: 'Current eyeglasses, a list of medications or eye drops, and any previous ophthalmology reports.',
    g2Title: 'During Your Exam',
    g2Desc: 'Includes visual acuity assessment, corneal and lens evaluation, and retinal examination when clinically indicated.',
    g3Title: 'Preoperative Evaluation',
    g3Desc: 'Suitability for vision correction, cataract, or retinal surgery is determined after completing preoperative tests.',
    g4Title: 'Appointment Confirmation',
    g4Desc: 'After submitting a request online, our coordination team contacts you by phone to confirm the final slot.',
  },
} as const;

export function PatientGuidePage() {
  const { lang } = useLanguage();
  const copy = GUIDE_COPY[lang];

  return (
    <main className="min-h-screen py-section bg-dark-surface">
      <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-gutter-md md:px-gutter-lg flex flex-col gap-8 sm:gap-12">
        <header className="max-w-3xl flex flex-col gap-gutter-md">
          <span className="font-label text-label-sm text-lavender-soft">
            {copy.eyebrow}
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
            {copy.pageTitle}
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty max-w-prose">
            {copy.pageIntro}
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
          <article className="md:col-span-1 lg:col-span-7 seamless-panel group relative overflow-hidden rounded-[22px_42px_20px_38px/38px_20px_42px_22px] sm:rounded-[28px_64px_24px_56px/52px_24px_60px_28px] md:rounded-[38px_92px_32px_72px/68px_32px_80px_36px] min-h-[240px] sm:min-h-[260px] lg:min-h-[280px] flex flex-col justify-end p-5 sm:p-gutter-xl md:p-8 lg:p-10">
            <SeamlessImage
              src={CLINIC_IMAGES.clinicArchitecture}
              priority
              className="seamless-media absolute inset-0 w-full h-full object-cover object-center opacity-65 sm:opacity-50 transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-purple/95 via-midnight-purple/65 to-midnight-purple/20 sm:to-midnight-purple/35" />
            <div className="relative z-10 flex flex-col gap-gutter-sm max-w-xl">
              <span className="font-label text-label-sm text-lavender-soft tracking-widest">
                01 · BEFORE YOUR VISIT
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-md text-dark-on-surface transition-transform duration-500 group-hover:-translate-y-0.5">
                {copy.g1Title}
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                {copy.g1Desc}
              </p>
            </div>
          </article>

          <article className="md:col-span-1 lg:col-span-5 seamless-panel group relative overflow-hidden rounded-[40px_20px_36px_22px/22px_38px_20px_36px] sm:rounded-[56px_24px_48px_28px/28px_52px_24px_48px] md:rounded-[84px_32px_68px_36px/36px_76px_32px_68px] min-h-[240px] sm:min-h-[260px] lg:min-h-[280px] flex flex-col justify-end p-5 sm:p-gutter-xl md:p-8 lg:p-10">
            <SeamlessImage
              src={CLINIC_IMAGES.eyeExam}
              className="seamless-media absolute inset-0 w-full h-full object-cover object-center opacity-65 sm:opacity-50 transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-purple/95 via-midnight-purple/65 to-midnight-purple/20 sm:to-midnight-purple/35" />
            <div className="relative z-10 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-lavender-soft tracking-widest">
                02 · DURING EXAMINATION
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-md text-dark-on-surface transition-transform duration-500 group-hover:-translate-y-0.5">
                {copy.g2Title}
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                {copy.g2Desc}
              </p>
            </div>
          </article>

          <article className="md:col-span-1 lg:col-span-5 seamless-panel group relative overflow-hidden rounded-[20px_38px_42px_22px/38px_22px_24px_40px] sm:rounded-[24px_52px_60px_28px/52px_28px_32px_56px] md:rounded-[32px_72px_88px_36px/76px_36px_40px_84px] min-h-[240px] sm:min-h-[260px] lg:min-h-[280px] flex flex-col justify-end p-5 sm:p-gutter-xl md:p-8 lg:p-10">
            <SeamlessImage
              src={CLINIC_IMAGES.technologyOptics}
              className="seamless-media absolute inset-0 w-full h-full object-cover object-center opacity-65 sm:opacity-50 transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-purple/95 via-midnight-purple/65 to-midnight-purple/20 sm:to-midnight-purple/35" />
            <div className="relative z-10 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-lavender-soft tracking-widest">
                03 · SURGICAL EVALUATION
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-md text-dark-on-surface transition-transform duration-500 group-hover:-translate-y-0.5">
                {copy.g3Title}
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                {copy.g3Desc}
              </p>
            </div>
          </article>

          <article className="md:col-span-1 lg:col-span-7 seamless-panel group relative overflow-hidden rounded-[40px_22px_20px_44px/22px_38px_40px_20px] sm:rounded-[56px_28px_24px_64px/28px_52px_56px_24px] md:rounded-[84px_36px_32px_92px/36px_72px_80px_32px] min-h-[240px] sm:min-h-[260px] lg:min-h-[280px] flex flex-col justify-end p-5 sm:p-gutter-xl md:p-8 lg:p-10">
            <SeamlessImage
              src={CLINIC_IMAGES.dryEye}
              className="seamless-media absolute inset-0 w-full h-full object-cover object-center opacity-65 sm:opacity-45 transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-purple/95 via-midnight-purple/65 to-midnight-purple/20 sm:to-midnight-purple/35" />
            <div className="relative z-10 flex flex-col gap-gutter-sm max-w-xl">
              <span className="font-label text-label-sm text-lavender-soft tracking-widest">
                04 · APPOINTMENT PROCESS
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-md text-dark-on-surface transition-transform duration-500 group-hover:-translate-y-0.5">
                {copy.g4Title}
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                {copy.g4Desc}
              </p>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
