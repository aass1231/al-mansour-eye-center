import { useRef, useState } from 'react';
import { CLINIC_IMAGES, PageRoute, ServiceItem, SERVICES_DATA } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { CinematicBackdrop } from '../components/CinematicBackdrop';
import { EyeHeroCanvas } from '../components/EyeHeroCanvas';
import { ServiceStageModal } from '../components/ServiceStageModal';
import { SeamlessImage } from '../components/SeamlessImage';

interface HomePageProps {
  onNavigate: (route: PageRoute, query?: string) => void;
}

const HOME_SECTION_COPY = {
  ar: {
    galleryEyebrow: 'المعرض الطبي التفاعلي · 6 تخصصات',
    galleryTitle: 'اختر التخصص لاستكشاف النموذج التشريحي ثلاثي الأبعاد',
    gallerySubtitle: 'كل قسم يفتح منصة عرض ثلاثية الأبعاد مخصصة مع جولة كاميرا تفاعلية ونقاط تشريحية معتمدة.',
    enterStage: 'دخول المنصة ثلاثية الأبعاد',
    techEyebrow: 'التقنيات الطبية المعتمدة',
    techTitle: 'تقنيات تصحيح البصر والتقييم التشخيصي',
    techNote: 'يتم تحديد التقنية الأنسب لكل مريض حصراً بعد إجراء فحوصات القرنية والعدسة والتقييم السريري الشامل.',
    techCta: 'تفاصيل التقنيات الطبية',
    techSmileDesc: 'تقنية حديثة لتصحيح البصر بالليزر تُقيَّم ملاءمتها عبر فحص القرنية الدقيق.',
    techVisxDesc: 'منظومة ليزر لتصحيح عيوب الإبصار الانكسارية بناءً على قياسات العين الفردية.',
    techIclDesc: 'عدسات تُزرع داخل العين لتصحيح البصر في الحالات التي يحددها الفحص الطبي.',
    doctorsEyebrow: 'الكادر الطبي',
    doctorsTitle: 'الأطباء الاختصاصيون — قيد التحديث الموثق',
    doctorsDesc:
      'حرصاً على الدقة الطبية، يتم حالياً مراجعة وتوثيق السير الذاتية والمؤهلات الرسمية للأطباء قبل نشرها. يمكنكم الاتصال بالمركز مباشرة للاستفسار عن مواعيد الأطباء المتاحين.',
    doctorsCta: 'عرض هيكل صفحة الأطباء',
    guideEyebrow: 'إرشادات الزيارة',
    guideTitle: 'دليل المريض والأسئلة الشائعة',
    guideDesc: 'تعرف على خطوات الفحص الشامل للعين، التحضير للاستشارة الجراحية، وآلية تأكيد المواعيد عبر فريق التنسيق.',
  },
  en: {
    galleryEyebrow: 'Interactive Medical Gallery · 6 Specialties',
    galleryTitle: 'Select a Specialty to Enter Its Dedicated 3D Stage',
    gallerySubtitle:
      'Each specialty opens an interactive 3D clinical stage with guided camera motion and verified anatomical hotspots.',
    enterStage: 'Enter 3D Stage',
    techEyebrow: 'Confirmed Medical Technologies',
    techTitle: 'Vision Correction & Diagnostic Assessment',
    techNote:
      'Procedure suitability is determined strictly after corneal, lens, and comprehensive clinical evaluation.',
    techCta: 'Explore Medical Technology',
    techSmileDesc: 'Modern laser vision correction evaluated through detailed corneal assessment.',
    techVisxDesc: 'Laser vision correction platform guided by individual ocular measurements.',
    techIclDesc: 'Implantable Collamer Lenses evaluated for eligible refractive cases.',
    doctorsEyebrow: 'Medical Team',
    doctorsTitle: 'Our Specialists — Profiles Pending Verification',
    doctorsDesc:
      'To maintain clinical accuracy, verified doctor biographies and qualifications are being finalized. Please call the center directly for current specialist schedules.',
    doctorsCta: 'View Doctors Directory Structure',
    guideEyebrow: 'Patient Preparation',
    guideTitle: 'Patient Guide & Frequently Asked Questions',
    guideDesc:
      'Learn how to prepare for a comprehensive eye exam, surgical evaluation, and how staff confirm appointment requests.',
  },
} as const;

export function HomePage({ onNavigate }: HomePageProps) {
  const { lang, common } = useLanguage();
  const copy = HOME_SECTION_COPY[lang];
  const [backdropOpacity, setBackdropOpacity] = useState(0);
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const galleryRef = useRef<HTMLElement | null>(null);

  const scrollToGallery = () => {
    galleryRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <CinematicBackdrop opacity={backdropOpacity} />

      <EyeHeroCanvas
        onNavigate={onNavigate}
        onScrollToGallery={scrollToGallery}
        onBackdropOpacityChange={setBackdropOpacity}
      />

      <div id="post-eye-video-zone" className="relative z-10">
        {/* INTERACTIVE MEDICAL GALLERY (6 SPECIALTIES -> 3D STAGE) */}
        <section ref={galleryRef} id="medical-gallery" className="py-section bg-dark-surface/55">
          <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-gutter-md md:px-gutter-lg">
            <header className="max-w-2xl mb-8 sm:mb-12 flex flex-col gap-3 sm:gap-gutter-md">
              <span className="font-label text-label-sm text-lavender-soft">
                {copy.galleryEyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
                {copy.galleryTitle}
              </h2>
              <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
                {copy.gallerySubtitle}
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
              {SERVICES_DATA.map((svc, idx) => {
                const isWide = idx === 0 || idx === 5;
                return (
                  <button
                    key={svc.slug}
                    type="button"
                    onClick={() => setActiveService(svc)}
                    className={`${svc.homeSpan} seamless-panel ${svc.organicClass} group relative overflow-hidden text-start transition-all duration-700 ease-out flex flex-col justify-between p-5 sm:p-gutter-lg md:p-gutter-xl lg:p-12 focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender-soft`}
                  >
                    <SeamlessImage
                      src={svc.img}
                      className="seamless-media absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-midnight-purple/95 via-midnight-purple/60 to-midnight-purple/20 transition-opacity duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-r from-violet-electric/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative z-10 flex items-center justify-between w-full">
                      <span className="font-label text-label-sm text-lavender-soft tracking-widest tabular-nums">
                        {svc.code} · 3D STAGE
                      </span>
                      <span
                        className="material-symbols-outlined text-lavender-soft/80 group-hover:text-lavender-pale transition-colors"
                        aria-hidden="true"
                      >
                        view_in_ar
                      </span>
                    </div>

                    <div
                      className={`relative z-10 flex ${
                        isWide
                          ? 'flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-gutter-lg'
                          : 'flex-col gap-3 sm:gap-gutter-md'
                      } mt-auto pt-8 sm:pt-12`}
                    >
                      <div className="flex flex-col gap-2 sm:gap-gutter-sm max-w-2xl">
                        <h3
                          className={`font-display ${
                            isWide
                              ? 'text-headline-lg-mobile md:text-headline-lg'
                              : 'text-headline-lg-mobile md:text-headline-md'
                          } text-dark-on-surface transition-transform duration-500 group-hover:-translate-y-1`}
                        >
                          {lang === 'ar' ? svc.arTitle : svc.enTitle}
                        </h3>
                        <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                          {lang === 'ar' ? svc.arSub : svc.enSub}
                        </p>
                      </div>
                      <div className="inline-flex items-center gap-gutter-sm text-lavender-soft font-label text-label-lg shrink-0 pt-1">
                        <span>{copy.enterStage}</span>
                        <span
                          className={`material-symbols-outlined text-lavender-soft transition-transform duration-300 ${
                            lang === 'ar' ? 'group-hover:-translate-x-1.5' : 'group-hover:translate-x-1.5'
                          }`}
                          aria-hidden="true"
                        >
                          {lang === 'ar' ? 'arrow_back' : 'arrow_forward'}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* CONFIRMED TECHNOLOGIES OVERVIEW (CINEMATIC OPTICS PANEL) */}
        <section className="py-section bg-dark-surface-container-low/55">
          <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-gutter-md md:px-gutter-lg">
            <div className="seamless-panel organic-c group relative overflow-hidden">
              <SeamlessImage
                src={CLINIC_IMAGES.technologyOptics}
                className="seamless-media absolute inset-0 w-full h-full object-cover object-center opacity-55 sm:opacity-40 transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-midnight-purple/95 via-midnight-purple/80 to-midnight-purple/55 rtl:bg-gradient-to-l" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-0">
                <div className="lg:col-span-5 p-5 sm:p-gutter-lg md:p-10 lg:p-12 flex flex-col justify-between gap-gutter-lg border-b lg:border-b-0 lg:border-e border-violet-royal/25">
                  <div className="flex flex-col gap-gutter-md">
                    <span className="font-label text-label-sm text-lavender-soft tracking-widest">
                      {copy.techEyebrow}
                    </span>
                    <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
                      {copy.techTitle}
                    </h2>
                    <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                      {copy.techNote}
                    </p>
                  </div>
                  <a
                    href="#/technology"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/technology');
                    }}
                    className="group/btn self-start inline-flex items-center gap-gutter-sm min-h-[44px] px-gutter-lg rounded-full border border-lavender-soft/35 text-lavender-pale bg-deep-aubergine/50 font-label text-label-lg hover:bg-violet-royal/70 hover:border-lavender-soft/70 transition-all duration-300"
                  >
                    <span>{copy.techCta}</span>
                    <span
                      className="material-symbols-outlined text-base transition-transform duration-300 group-hover/btn:translate-x-1 rtl:rotate-180 rtl:group-hover/btn:-translate-x-1"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </a>
                </div>

                <div className="lg:col-span-7 flex flex-col divide-y divide-violet-royal/25">
                  {[
                    { code: '01 · REFRACTIVE', title: 'SMILE Pro', desc: copy.techSmileDesc },
                    { code: '02 · EXCIMER LASER', title: 'VISX', desc: copy.techVisxDesc },
                    { code: '03 · IMPLANTABLE LENS', title: 'ICL Lenses', desc: copy.techIclDesc },
                  ].map((item) => (
                    <a
                      key={item.title}
                      href="#/technology"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/technology');
                      }}
                      className="group/row p-5 sm:p-gutter-lg md:px-10 md:py-8 flex flex-row items-center justify-between gap-4 sm:gap-gutter-md hover:bg-deep-aubergine/40 transition-colors duration-300"
                    >
                      <div className="flex flex-col gap-1 max-w-lg">
                        <span className="font-label text-label-sm text-lavender-soft">
                          {item.code}
                        </span>
                        <h3 className="font-display text-headline-md text-dark-on-surface group-hover/row:text-lavender-pale transition-colors">
                          {item.title}
                        </h3>
                        <p className="font-body text-body-md text-dark-on-surface-variant">
                          {item.desc}
                        </p>
                      </div>
                      <span
                        className="material-symbols-outlined text-lavender-soft/75 group-hover/row:text-lavender-pale transition-transform duration-300 group-hover/row:translate-x-1 rtl:-scale-x-100 rtl:group-hover/row:-translate-x-1 shrink-0"
                        aria-hidden="true"
                      >
                        north_east
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MEDICAL TEAM & PATIENT GUIDANCE (ASYMMETRIC EDITORIAL PANELS) */}
        <section className="py-section bg-dark-surface/65">
          <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-gutter-md md:px-gutter-lg grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
            <article className="md:col-span-1 lg:col-span-7 seamless-panel organic-d group relative overflow-hidden min-h-[280px] sm:min-h-[320px] lg:min-h-[340px] flex flex-col justify-end p-5 sm:p-gutter-lg md:p-gutter-xl lg:p-12">
              <SeamlessImage
                src={CLINIC_IMAGES.clinicArchitecture}
                className="seamless-media absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-purple/95 via-midnight-purple/75 to-midnight-purple/30" />
              <div className="relative z-10 flex flex-col gap-gutter-md max-w-xl">
                <span className="font-label text-label-sm text-lavender-soft tracking-widest">
                  {copy.doctorsEyebrow}
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-dark-on-surface transition-transform duration-500 group-hover:-translate-y-1">
                  {copy.doctorsTitle}
                </h2>
                <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                  {copy.doctorsDesc}
                </p>
                <a
                  href="#/doctors"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/doctors');
                  }}
                  className="self-start inline-flex items-center gap-gutter-sm min-h-[44px] px-gutter-lg rounded-full border border-lavender-soft/35 text-lavender-pale bg-deep-aubergine/50 font-label text-label-lg hover:bg-violet-royal/70 hover:border-lavender-soft/70 transition-all duration-300 mt-1"
                >
                  <span>{copy.doctorsCta}</span>
                  <span
                    className="material-symbols-outlined text-base transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </a>
              </div>
            </article>

            <article className="md:col-span-1 lg:col-span-5 seamless-panel organic-e group relative overflow-hidden min-h-[280px] sm:min-h-[320px] lg:min-h-[340px] flex flex-col justify-between p-5 sm:p-gutter-lg md:p-gutter-xl lg:p-12">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-electric/15 via-transparent to-midnight-purple/80 opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 flex flex-col gap-gutter-md">
                <span className="font-label text-label-sm text-lavender-soft tracking-widest">
                  {copy.guideEyebrow}
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-dark-on-surface transition-transform duration-500 group-hover:-translate-y-1">
                  {copy.guideTitle}
                </h2>
                <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                  {copy.guideDesc}
                </p>
              </div>
              <div className="relative z-10 flex flex-wrap gap-3 sm:gap-gutter-md pt-gutter-lg border-t border-violet-royal/25">
                <a
                  href="#/patient-guide"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/patient-guide');
                  }}
                  className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg rounded-full border border-lavender-soft/35 text-lavender-pale bg-deep-aubergine/50 font-label text-label-lg hover:bg-violet-royal/70 hover:border-lavender-soft/70 transition-colors"
                >
                  {common.navGuide}
                </a>
                <a
                  href="#/faq"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/faq');
                  }}
                  className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg rounded-full border border-dark-outline-variant text-dark-on-surface font-label text-label-lg hover:border-lavender-soft/60 transition-colors"
                >
                  {common.navFaq}
                </a>
              </div>
            </article>
          </div>
        </section>
      </div>

      <ServiceStageModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onNavigate={onNavigate}
      />
    </>
  );
}
