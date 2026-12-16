import { CLINIC_IMAGES } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { CinematicBackdrop } from '../components/CinematicBackdrop';
import { SeamlessImage } from '../components/SeamlessImage';

const DOCTORS_COPY = {
  ar: {
    eyebrow: 'الكادر الطبي · قيد التوثيق',
    pageTitle: 'الأطباء الاختصاصيون',
    pageIntro:
      'التزاماً بالدقة الطبية، لا تُنشر أسماء أو مؤهلات الأطباء إلا بعد اعتمادها رسمياً من إدارة المركز. يمكنكم الاتصال للاستفسار عن مواعيد الأطباء المتاحين.',
    pendingNote: 'السيرة الذاتية والصورة الرسمية قيد التزويد',
    callLabel: 'استفسار عن المواعيد: 07840244043',
  },
  en: {
    eyebrow: 'Medical Team · Pending Verification',
    pageTitle: 'Our Specialists',
    pageIntro:
      'To preserve clinical integrity, doctor names, qualifications, and portraits are published only once officially verified by center management.',
    pendingNote: 'Verified biography & portrait pending',
    callLabel: 'Schedule inquiry: 07840244043',
  },
} as const;

const PLACEHOLDERS = [
  {
    id: '01',
    img: CLINIC_IMAGES.clinicArchitecture,
    span: 'md:col-span-2 lg:col-span-5 lg:row-span-2 min-h-[280px] sm:min-h-[340px] lg:min-h-[420px] rounded-[22px_42px_20px_38px/38px_20px_42px_22px] sm:rounded-[28px_64px_24px_56px/56px_24px_60px_28px] md:rounded-[38px_92px_32px_72px/76px_32px_84px_36px]',
    arName: 'طبيب اختصاصي — قيد التحديث',
    enName: 'Ophthalmology Specialist — Pending Verification',
    arSpec: 'طب وجراحة العيون',
    enSpec: 'Ophthalmology & Eye Surgery',
  },
  {
    id: '02',
    img: CLINIC_IMAGES.retina,
    span: 'md:col-span-1 lg:col-span-7 min-h-[220px] rounded-[40px_20px_36px_22px/22px_38px_20px_36px] sm:rounded-[56px_24px_48px_28px/28px_52px_24px_48px] md:rounded-[84px_32px_68px_36px/36px_76px_32px_68px]',
    arName: 'استشاري جراحة الشبكية — قيد التحديث',
    enName: 'Vitreoretinal Specialist — Pending Verification',
    arSpec: 'جراحة الشبكية والجسم الزجاجي',
    enSpec: 'Retina & Vitreous Surgery',
  },
  {
    id: '03',
    img: CLINIC_IMAGES.visionCorrection,
    span: 'md:col-span-1 lg:col-span-7 min-h-[220px] rounded-[20px_38px_42px_22px/38px_22px_24px_40px] sm:rounded-[24px_52px_60px_28px/52px_28px_32px_56px] md:rounded-[32px_72px_88px_36px/76px_36px_40px_84px]',
    arName: 'اختصاصي تصحيح البصر — قيد التحديث',
    enName: 'Refractive Specialist — Pending Verification',
    arSpec: 'تصحيح البصر والقرنية',
    enSpec: 'Vision Correction & Cornea',
  },
] as const;

export function DoctorsPage() {
  const { lang } = useLanguage();
  const copy = DOCTORS_COPY[lang];

  return (
    <>
      <CinematicBackdrop opacity={1} />
      <main className="relative z-10 min-h-screen py-section">
        <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-gutter-md md:px-gutter-lg flex flex-col gap-8 sm:gap-12">
          <header className="seamless-panel max-w-3xl flex flex-col gap-gutter-md rounded-[22px_48px_20px_40px/36px_20px_44px_22px] sm:rounded-[28px_64px_24px_52px/48px_24px_56px_28px] p-5 sm:p-gutter-xl md:p-10 xl:-mx-gutter-lg">
            <span className="font-label text-label-sm text-lavender-pale">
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
            {PLACEHOLDERS.map((d, idx) => (
              <article
                key={d.id}
                className={`${d.span} seamless-panel group relative overflow-hidden p-5 sm:p-gutter-xl md:p-8 lg:p-10 flex flex-col justify-between gap-gutter-md`}
              >
                <SeamlessImage
                  src={d.img}
                  priority={idx === 0}
                  className="seamless-media absolute inset-0 w-full h-full object-cover object-center opacity-65 sm:opacity-45 transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-purple/95 via-midnight-purple/70 to-midnight-purple/25 sm:to-midnight-purple/45" />
                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-label text-label-sm text-lavender-soft tracking-widest tabular-nums">
                    {`PROFILE SLOT · ${d.id}`}
                  </span>
                  <span
                    className="material-symbols-outlined text-lavender-soft/80 text-2xl"
                    aria-hidden="true"
                  >
                    person
                  </span>
                </div>
                <div className="relative z-10 flex flex-col gap-gutter-sm mt-auto">
                  <h2 className="font-display text-headline-lg-mobile md:text-headline-md text-dark-on-surface transition-transform duration-500 group-hover:-translate-y-0.5">
                    {lang === 'ar' ? d.arName : d.enName}
                  </h2>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    {lang === 'ar' ? d.arSpec : d.enSpec}
                  </p>
                  <p className="font-label text-label-sm text-lavender-soft/75">
                    {copy.pendingNote}
                  </p>
                  <a
                    href="tel:07840244043"
                    className="mt-2 self-start inline-flex items-center gap-gutter-sm min-h-[44px] px-4 sm:px-gutter-lg rounded-full border border-lavender-soft/35 text-lavender-pale bg-deep-aubergine/50 font-label text-label-sm hover:bg-violet-royal/70 hover:border-lavender-soft/70 transition-colors tabular-nums"
                  >
                    {copy.callLabel}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
