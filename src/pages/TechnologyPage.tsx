import { CLINIC_IMAGES } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { CinematicBackdrop } from '../components/CinematicBackdrop';
import { SeamlessImage } from '../components/SeamlessImage';

const TECH_COPY = {
  ar: {
    eyebrow: 'التقنيات الطبية المعتمدة',
    pageTitle: 'التقنيات الطبية وتصحيح البصر',
    pageIntro:
      'يعرض هذا القسم التقنيات المعتمدة في المركز فقط، مع التأكيد على أن ملاءمة أي تقنية تُحدد حصراً بعد الفحص الطبي.',
    t1Desc: 'تقنية لتصحيح البصر بالليزر تُقيَّم ملاءمتها عبر فحص سماكة وشكل القرنية.',
    t2Desc: 'نظام ليزر لتصحيح عيوب الإبصار الانكسارية بناءً على الفحوصات البصرية الدقيقة.',
    t3Desc: 'عدسات تُزرع داخل العين لتصحيح البصر في الحالات التي يحددها تقييم الطبيب المختص.',
    t4Title: 'فحوصات التقييم التشخيصي',
    t4Desc: 'تقييم شامل للقرنية والعدسة والشبكية وسطح العين لتحديد الخطة العلاجية المناسبة لكل مريض.',
    photoPending: 'صورة الجهاز الرسمية: قيد التزويد من المركز',
  },
  en: {
    eyebrow: 'Confirmed Medical Technologies',
    pageTitle: 'Medical Technology & Vision Correction',
    pageIntro:
      'Presenting only verified technologies available at the center; suitability for any procedure is determined strictly after clinical evaluation.',
    t1Desc: 'Laser vision correction evaluated through detailed corneal thickness and topography screening.',
    t2Desc: 'Laser system for refractive vision correction guided by individual ocular measurements.',
    t3Desc: 'Implantable Collamer Lenses evaluated for eligible refractive cases by the specialist.',
    t4Title: 'Diagnostic & Preoperative Evaluation',
    t4Desc:
      'Comprehensive corneal, lens, retinal, and ocular surface assessment to plan appropriate care.',
    photoPending: 'Official Equipment Photo: Pending Center Asset',
  },
} as const;

export function TechnologyPage() {
  const { lang } = useLanguage();
  const copy = TECH_COPY[lang];

  return (
    <>
      <CinematicBackdrop opacity={1} />
      <main className="relative z-10 min-h-screen py-section">
        <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-gutter-md md:px-gutter-lg flex flex-col gap-8 sm:gap-12">
          <header className="seamless-panel max-w-3xl flex flex-col gap-gutter-md rounded-[22px_48px_20px_40px/36px_20px_44px_22px] sm:rounded-[28px_64px_24px_52px/48px_24px_56px_28px] p-5 sm:p-gutter-xl md:p-10 xl:-mx-gutter-lg">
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
            <article className="md:col-span-2 lg:col-span-12 seamless-panel group relative overflow-hidden rounded-[20px_42px_22px_38px/40px_20px_44px_22px] sm:rounded-[24px_60px_28px_52px/56px_24px_64px_28px] md:rounded-[36px_92px_40px_76px/76px_32px_84px_36px] min-h-[260px] sm:min-h-[300px] lg:min-h-[340px] flex flex-col justify-end p-5 sm:p-gutter-xl md:p-12">
              <SeamlessImage
                src={CLINIC_IMAGES.technologyOptics}
                priority
                className="seamless-media absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-purple/95 via-midnight-purple/70 to-midnight-purple/25" />
              <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-gutter-lg">
                <div className="flex flex-col gap-gutter-sm max-w-2xl">
                  <span className="font-label text-label-sm text-lavender-soft tracking-widest">
                    01 · CONFIRMED TECHNOLOGY
                  </span>
                  <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-on-surface transition-transform duration-500 group-hover:-translate-y-1">
                    SMILE Pro
                  </h2>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    {copy.t1Desc}
                  </p>
                </div>
                <span className="font-label text-label-sm text-lavender-soft/80 shrink-0">
                  {copy.photoPending}
                </span>
              </div>
            </article>

            <article className="md:col-span-1 lg:col-span-7 seamless-panel group relative overflow-hidden rounded-[42px_20px_38px_22px/22px_38px_20px_40px] sm:rounded-[60px_24px_52px_28px/28px_52px_24px_56px] md:rounded-[88px_32px_72px_36px/36px_76px_32px_80px] min-h-[280px] sm:min-h-[320px] lg:min-h-[360px] flex flex-col justify-between p-5 sm:p-gutter-xl md:p-10">
              <SeamlessImage
                src={CLINIC_IMAGES.visionCorrection}
                className="seamless-media absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-purple/95 via-midnight-purple/65 to-midnight-purple/25" />
              <span className="relative z-10 font-label text-label-sm text-lavender-soft tracking-widest">
                02 · CONFIRMED TECHNOLOGY
              </span>
              <div className="relative z-10 flex flex-col gap-gutter-sm mt-auto pt-8 sm:pt-10">
                <h2 className="font-display text-headline-lg-mobile md:text-headline-md text-dark-on-surface transition-transform duration-500 group-hover:-translate-y-1">
                  VISX
                </h2>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  {copy.t2Desc}
                </p>
                <span className="font-label text-label-sm text-lavender-soft/75 pt-2">
                  {copy.photoPending}
                </span>
              </div>
            </article>

            <article className="md:col-span-1 lg:col-span-5 seamless-panel group relative overflow-hidden rounded-[22px_38px_42px_20px/38px_22px_20px_42px] sm:rounded-[28px_52px_60px_24px/52px_28px_24px_60px] md:rounded-[36px_72px_84px_32px/76px_36px_32px_88px] min-h-[280px] sm:min-h-[320px] lg:min-h-[360px] flex flex-col justify-between p-5 sm:p-gutter-xl md:p-10">
              <SeamlessImage
                src={CLINIC_IMAGES.cataract}
                className="seamless-media absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-purple/95 via-midnight-purple/65 to-midnight-purple/25" />
              <span className="relative z-10 font-label text-label-sm text-lavender-soft tracking-widest">
                03 · CONFIRMED TECHNOLOGY
              </span>
              <div className="relative z-10 flex flex-col gap-gutter-sm mt-auto pt-8 sm:pt-10">
                <h2 className="font-display text-headline-lg-mobile md:text-headline-md text-dark-on-surface transition-transform duration-500 group-hover:-translate-y-1">
                  ICL Lenses
                </h2>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  {copy.t3Desc}
                </p>
                <span className="font-label text-label-sm text-lavender-soft/75 pt-2">
                  {copy.photoPending}
                </span>
              </div>
            </article>

            <article className="md:col-span-2 lg:col-span-12 seamless-panel group relative overflow-hidden rounded-[38px_22px_20px_44px/20px_40px_38px_22px] sm:rounded-[52px_28px_24px_60px/24px_56px_52px_28px] md:rounded-[76px_36px_32px_92px/32px_80px_76px_36px] min-h-[240px] sm:min-h-[260px] lg:min-h-[280px] flex flex-col justify-end p-5 sm:p-gutter-xl md:p-12">
              <SeamlessImage
                src={CLINIC_IMAGES.eyeExam}
                className="seamless-media absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-purple/95 via-midnight-purple/75 to-midnight-purple/30" />
              <div className="relative z-10 flex flex-col gap-gutter-sm max-w-2xl">
                <span className="font-label text-label-sm text-lavender-soft tracking-widest">
                  04 · DIAGNOSTIC EVALUATION
                </span>
                <h2 className="font-display text-headline-lg-mobile md:text-headline-md text-dark-on-surface transition-transform duration-500 group-hover:-translate-y-1">
                  {copy.t4Title}
                </h2>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  {copy.t4Desc}
                </p>
              </div>
            </article>
          </div>
        </div>
      </main>
    </>
  );
}
