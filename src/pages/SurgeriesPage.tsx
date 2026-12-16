import { CLINIC_IMAGES, PageRoute } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { CinematicBackdrop } from '../components/CinematicBackdrop';
import { SeamlessImage } from '../components/SeamlessImage';

interface SurgeriesPageProps {
  onNavigate: (route: PageRoute, query?: string) => void;
}

const SURGERIES_COPY = {
  ar: {
    eyebrow: 'المسار الجراحي للعين',
    pageTitle: 'العمليات الجراحية للعين',
    pageIntro:
      'تخضع جميع الإجراءات الجراحية لفحوصات تحضيرية دقيقة لتحديد الأهلية الطبية واختيار الإجراء الأنسب لكل مريض.',
    s1Title: 'جراحة المياه البيضاء (الساد)',
    s1Desc:
      'تشمل تشخيص المياه البيضاء، إزالة العدسة المعتمة جراحياً، وزراعة العدسات داخل العين بناءً على قياسات العين.',
    s2Title: 'إجراءات تصحيح البصر',
    s2Desc:
      'تشمل تقنيات SMILE Pro وVISX وزراعة عدسات ICL بعد إجراء تقييم القرنية والعدسة.',
    s3Title: 'جراحة الشبكية والجسم الزجاجي',
    s3Desc:
      'تشمل تقييم أمراض الشبكية، متابعة اعتلال الشبكية السكري، جراحة الشبكية والجسم الزجاجي، واستئصال الجسم الزجاجي.',
    s4Title: 'جراحة الجفون والحول',
    s4Desc: 'تشمل تشخيص وعلاج أمراض الجفون، جراحة الجفون، وتقييم وعلاج الحول.',
    preopNotice:
      'ملاحظة طبية: لا يتم إجراء أي عملية جراحية إلا بعد استكمال الفحوصات التحضيرية ومناقشة الخيارات مع الطبيب المختص.',
  },
  en: {
    eyebrow: 'Surgical Ophthalmology Pathways',
    pageTitle: 'Eye Surgeries',
    pageIntro:
      'All surgical procedures follow comprehensive preoperative examinations to determine clinical suitability and select the appropriate approach for each patient.',
    s1Title: 'Cataract Surgery',
    s1Desc:
      'Includes cataract diagnosis, surgical cataract removal, and intraocular lens implantation based on ocular measurements.',
    s2Title: 'Vision Correction Procedures',
    s2Desc:
      'Includes SMILE Pro, VISX, and ICL lens implantation following corneal and lens evaluation.',
    s3Title: 'Retina and Vitreous Surgery',
    s3Desc:
      'Includes retinal disease assessment, diabetic retinopathy care, vitreoretinal surgery, and vitrectomy.',
    s4Title: 'Eyelid and Strabismus Surgery',
    s4Desc:
      'Includes eyelid condition management, eyelid surgery, and strabismus assessment and treatment.',
    preopNotice:
      'Clinical Note: No surgical procedure is scheduled without completing preoperative evaluations and specialist consultation.',
  },
} as const;

export function SurgeriesPage({ onNavigate }: SurgeriesPageProps) {
  const { lang, common } = useLanguage();
  const copy = SURGERIES_COPY[lang];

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
            <article className="md:col-span-2 lg:col-span-12 seamless-panel group relative overflow-hidden rounded-[22px_44px_20px_40px/38px_20px_44px_22px] sm:rounded-[28px_64px_24px_56px/52px_24px_60px_28px] md:rounded-[38px_92px_32px_72px/68px_32px_80px_36px] min-h-[260px] sm:min-h-[300px] lg:min-h-[340px] flex flex-col justify-end p-5 sm:p-gutter-xl md:p-12">
              <SeamlessImage
                src={CLINIC_IMAGES.cataract}
                priority
                className="seamless-media absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-purple/95 via-midnight-purple/70 to-midnight-purple/25" />
              <div className="relative z-10 flex flex-col gap-gutter-sm max-w-2xl">
                <span className="font-label text-label-sm text-lavender-soft tracking-widest">
                  01 · CATARACT
                </span>
                <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-on-surface transition-transform duration-500 group-hover:-translate-y-1">
                  {copy.s1Title}
                </h2>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  {copy.s1Desc}
                </p>
              </div>
            </article>

            <article className="md:col-span-1 lg:col-span-5 seamless-panel group relative overflow-hidden rounded-[40px_20px_36px_22px/22px_38px_20px_36px] sm:rounded-[56px_24px_48px_28px/28px_52px_24px_48px] md:rounded-[84px_32px_68px_36px/36px_76px_32px_68px] min-h-[280px] sm:min-h-[320px] lg:min-h-[380px] flex flex-col justify-end p-5 sm:p-gutter-xl md:p-10">
              <SeamlessImage
                src={CLINIC_IMAGES.visionCorrection}
                className="seamless-media absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-purple/95 via-midnight-purple/65 to-midnight-purple/20" />
              <div className="relative z-10 flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-lavender-soft tracking-widest">
                  02 · REFRACTIVE
                </span>
                <h2 className="font-display text-headline-lg-mobile md:text-headline-md text-dark-on-surface transition-transform duration-500 group-hover:-translate-y-1">
                  {copy.s2Title}
                </h2>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  {copy.s2Desc}
                </p>
              </div>
            </article>

            <article className="md:col-span-1 lg:col-span-7 seamless-panel group relative overflow-hidden rounded-[20px_38px_44px_22px/38px_22px_24px_40px] sm:rounded-[24px_52px_60px_28px/52px_28px_32px_56px] md:rounded-[32px_72px_88px_36px/76px_36px_40px_84px] min-h-[280px] sm:min-h-[320px] lg:min-h-[380px] flex flex-col justify-end p-5 sm:p-gutter-xl md:p-10">
              <SeamlessImage
                src={CLINIC_IMAGES.retina}
                className="seamless-media absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-purple/95 via-midnight-purple/65 to-midnight-purple/20" />
              <div className="relative z-10 flex flex-col gap-gutter-sm max-w-xl">
                <span className="font-label text-label-sm text-lavender-soft tracking-widest">
                  03 · VITREORETINAL
                </span>
                <h2 className="font-display text-headline-lg-mobile md:text-headline-md text-dark-on-surface transition-transform duration-500 group-hover:-translate-y-1">
                  {copy.s3Title}
                </h2>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  {copy.s3Desc}
                </p>
              </div>
            </article>

            <article className="md:col-span-2 lg:col-span-12 seamless-panel group relative overflow-hidden rounded-[40px_22px_20px_44px/22px_38px_40px_20px] sm:rounded-[56px_28px_24px_64px/28px_52px_56px_24px] md:rounded-[84px_36px_32px_92px/36px_72px_80px_32px] min-h-[250px] sm:min-h-[280px] lg:min-h-[300px] flex flex-col justify-end p-5 sm:p-gutter-xl md:p-12">
              <SeamlessImage
                src={CLINIC_IMAGES.eyelidCare}
                className="seamless-media absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-purple/95 via-midnight-purple/70 to-midnight-purple/25" />
              <div className="relative z-10 flex flex-col gap-gutter-sm max-w-2xl">
                <span className="font-label text-label-sm text-lavender-soft tracking-widest">
                  04 · OCULOPLASTIC &amp; STRABISMUS
                </span>
                <h2 className="font-display text-headline-lg-mobile md:text-headline-md text-dark-on-surface transition-transform duration-500 group-hover:-translate-y-1">
                  {copy.s4Title}
                </h2>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  {copy.s4Desc}
                </p>
              </div>
            </article>
          </div>

          <div className="seamless-panel rounded-[20px_44px_20px_36px/34px_20px_38px_20px] sm:rounded-[24px_56px_24px_48px/44px_24px_48px_24px] p-5 sm:p-gutter-xl md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md">
            <p className="font-body text-body-md text-dark-on-surface max-w-2xl">
              {copy.preopNotice}
            </p>
            <a
              href="#/appointments"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/appointments');
              }}
              className="inline-flex items-center justify-center min-h-[44px] px-gutter-xl rounded-full bg-gradient-to-r from-violet-royal via-violet-electric to-violet-electric text-white font-label text-label-lg hover:from-violet-electric hover:to-lavender-soft hover:text-midnight-purple transition-all duration-300 shrink-0"
            >
              {common.ctaAppointment}
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
