import { CLINIC_IMAGES, PageRoute } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { CinematicBackdrop } from '../components/CinematicBackdrop';
import { SeamlessImage } from '../components/SeamlessImage';

interface AboutPageProps {
  onNavigate: (route: PageRoute, query?: string) => void;
}

const ABOUT_COPY = {
  ar: {
    eyebrow: 'عن المركز · المنصور، بغداد',
    pageTitle: 'مركز المنصور التخصصي لطب وجراحة العيون',
    pageIntro:
      'يقدم المركز خدمات متخصصة في تشخيص وعلاج أمراض العيون وجراحتها في حي المتنبي بمنطقة المنصور في بغداد، مع التركيز على وضوح التواصل الطبي وسلامة المريض.',
    assetNoticeBadge: 'صور المرافق الطبية — قيد الإضافة',
    assetNoticeTitle: 'توثيق المرافق والعيادات',
    assetNoticeDesc:
      'سيتم إضافة الصور الفوتوغرافية الرسمية للواجهة والعيادات وغرف الفحص فور اعتمادها من إدارة المركز.',
    pillar1Title: 'ستة تخصصات دقيقة',
    pillar1Desc:
      'تغطي فحوصات العين الشاملة، المياه البيضاء، تصحيح البصر، الشبكية والجسم الزجاجي، الجفون والحول، وعلاج جفاف العين.',
    pillar2Title: 'التقييم التشخيصي المسبق',
    pillar2Desc:
      'يخضع كل مريض لفحوصات شاملة للقرنية والعدسة والشبكية قبل تحديد أي خيار علاجي أو جراحي.',
    pillar3Title: 'وضوح وشفافية طبية',
    pillar3Desc:
      'نلتزم بنشر المعلومات الموثقة فقط دون وعود غير علمية، مع تنسيق مباشر للمواعيد عبر الهاتف.',
  },
  en: {
    eyebrow: 'About the Center · Al Mansour, Baghdad',
    pageTitle: 'Al Mansour Specialized Eye Center',
    pageIntro:
      'Providing specialized diagnostic and surgical ophthalmology care in Al-Mutanabbi District, Al Mansour, Baghdad, with a commitment to clinical clarity and patient safety.',
    assetNoticeBadge: 'Facility Photography — Pending Assets',
    assetNoticeTitle: 'Clinic & Facility Documentation',
    assetNoticeDesc:
      'Official exterior, reception, and examination suite photographs will be added once verified by center management.',
    pillar1Title: 'Six Core Specialties',
    pillar1Desc:
      'Covering comprehensive eye exams, cataract surgery, vision correction, retina & vitreous surgery, eyelid & strabismus care, and dry eye treatment.',
    pillar2Title: 'Diagnostic Evaluation First',
    pillar2Desc:
      'Every patient undergoes thorough corneal, lens, and retinal evaluation before any clinical or surgical option is recommended.',
    pillar3Title: 'Clinical Transparency',
    pillar3Desc:
      'We publish verified medical information without exaggerated claims, paired with direct phone coordination.',
  },
} as const;

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { lang, common } = useLanguage();
  const copy = ABOUT_COPY[lang];

  return (
    <>
      <CinematicBackdrop opacity={1} />
      <main className="relative z-10 min-h-screen py-section">
        <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-gutter-md md:px-gutter-lg flex flex-col gap-8 sm:gap-section">
          <header className="organic-a seamless-panel max-w-3xl flex flex-col gap-gutter-md p-5 sm:p-gutter-xl md:p-10 xl:-mx-gutter-lg">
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

          <section className="seamless-panel organic-b group relative overflow-hidden">
            <div className="relative min-h-[260px] sm:min-h-[300px] md:min-h-[340px] overflow-hidden flex items-end p-5 sm:p-gutter-xl md:p-12">
              <SeamlessImage
                src={CLINIC_IMAGES.clinicArchitecture}
                priority
                className="seamless-media absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-purple/95 via-midnight-purple/60 to-transparent" />
              <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-gutter-lg w-full">
                <div className="flex flex-col gap-gutter-xs max-w-xl">
                  <span className="font-label text-label-sm text-lavender-soft tracking-widest">
                    {copy.assetNoticeBadge}
                  </span>
                  <h2 className="font-display text-headline-lg-mobile md:text-headline-md text-dark-on-surface">
                    {copy.assetNoticeTitle}
                  </h2>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    {copy.assetNoticeDesc}
                  </p>
                </div>
                <a
                  href="#/appointments"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/appointments');
                  }}
                  className="inline-flex items-center justify-center min-h-[44px] px-gutter-xl rounded-full bg-gradient-to-r from-violet-royal via-violet-electric to-violet-electric text-white font-label text-label-lg hover:from-violet-electric hover:to-lavender-soft hover:text-midnight-purple transition-all duration-300 shrink-0 self-start md:self-auto"
                >
                  {common.ctaAppointment}
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x md:rtl:divide-x-reverse divide-violet-royal/25">
              <article className="group/item p-5 sm:p-gutter-xl md:p-8 lg:p-10 flex flex-col gap-gutter-sm hover:bg-deep-aubergine/35 transition-colors duration-300">
                <span className="font-label text-label-sm text-lavender-soft tracking-widest">
                  01 · CLINICAL SCOPE
                </span>
                <h2 className="font-display text-title-lg text-dark-on-surface group-hover/item:text-lavender-pale transition-colors">
                  {copy.pillar1Title}
                </h2>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  {copy.pillar1Desc}
                </p>
              </article>

              <article className="group/item p-5 sm:p-gutter-xl md:p-8 lg:p-10 flex flex-col gap-gutter-sm hover:bg-deep-aubergine/35 transition-colors duration-300">
                <span className="font-label text-label-sm text-lavender-soft tracking-widest">
                  02 · EVALUATION FIRST
                </span>
                <h2 className="font-display text-title-lg text-dark-on-surface group-hover/item:text-lavender-pale transition-colors">
                  {copy.pillar2Title}
                </h2>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  {copy.pillar2Desc}
                </p>
              </article>

              <article className="group/item p-5 sm:p-gutter-xl md:p-8 lg:p-10 flex flex-col gap-gutter-sm hover:bg-deep-aubergine/35 transition-colors duration-300">
                <span className="font-label text-label-sm text-lavender-soft tracking-widest">
                  03 · TRANSPARENCY
                </span>
                <h2 className="font-display text-title-lg text-dark-on-surface group-hover/item:text-lavender-pale transition-colors">
                  {copy.pillar3Title}
                </h2>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  {copy.pillar3Desc}
                </p>
              </article>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
