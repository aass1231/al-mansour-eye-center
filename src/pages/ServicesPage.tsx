import { useEffect } from 'react';
import { PageRoute, SERVICES_DATA } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { SeamlessImage } from '../components/SeamlessImage';

interface ServicesPageProps {
  onNavigate: (route: PageRoute, query?: string) => void;
  initialCategory?: string;
}

const SERVICES_COPY = {
  ar: {
    eyebrow: 'التصنيف الطبي المعتمد · 6 أقسام',
    pageTitle: 'الخدمات الطبية في طب وجراحة العيون',
    pageIntro:
      'استعرض جميع التخصصات والخدمات التشخيصية والعلاجية والجراحية المعتمدة في مركز المنصور التخصصي.',
    bookService: 'طلب موعد لهذا التخصص',
  },
  en: {
    eyebrow: 'Verified Clinical Taxonomy · 6 Categories',
    pageTitle: 'Medical Services in Ophthalmology & Eye Surgery',
    pageIntro:
      'Explore all verified diagnostic, therapeutic, and surgical ophthalmology services at Al Mansour Specialized Eye Center.',
    bookService: 'Request Appointment for This Service',
  },
} as const;

export function ServicesPage({ onNavigate, initialCategory }: ServicesPageProps) {
  const { lang } = useLanguage();
  const copy = SERVICES_COPY[lang];

  useEffect(() => {
    if (!initialCategory) return;
    const el = document.getElementById(initialCategory);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [initialCategory]);

  return (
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

          <div className="flex flex-col gap-6 sm:gap-10">
            {SERVICES_DATA.map((c, idx) => {
              const reverse = idx % 2 === 1;
              const isFeatured = idx === 0 || idx === 3;
              return (
                <article
                  key={c.slug}
                  id={c.slug}
                  className={`${c.catalogCurve} seamless-panel group relative overflow-hidden grid grid-cols-1 md:grid-cols-12 ${
                    isFeatured ? 'min-h-[300px] lg:min-h-[380px]' : 'min-h-[280px] lg:min-h-[320px]'
                  } p-2.5 sm:p-3 md:p-4 gap-2`}
                >
                  <div
                    className={`${c.catalogImgCurve} relative overflow-hidden md:col-span-5 ${
                      reverse ? 'md:order-2' : ''
                    } min-h-[200px] sm:min-h-[240px]`}
                  >
                    <SeamlessImage
                      src={c.img}
                      priority={idx === 0}
                      className="seamless-media absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t from-midnight-purple/90 via-midnight-purple/30 to-transparent ${
                        reverse ? 'md:bg-gradient-to-r' : 'md:bg-gradient-to-l'
                      } md:from-midnight-purple/95 md:via-midnight-purple/40 md:to-transparent`}
                    />
                    <span className="relative z-10 inline-block p-4 sm:p-gutter-lg font-display text-headline-lg-mobile sm:text-headline-lg text-lavender-soft/80 tabular-nums">
                      {c.code}
                    </span>
                  </div>

                  <div
                    className={`relative z-10 md:col-span-7 ${
                      reverse ? 'md:order-1' : ''
                    } p-4 sm:p-gutter-lg md:p-8 lg:p-10 flex flex-col justify-between gap-gutter-lg`}
                  >
                    <div className="flex flex-col gap-gutter-md">
                      <span className="font-label text-label-sm text-lavender-pale tracking-widest tabular-nums">
                        {`CATEGORY ${c.code}`}
                      </span>
                      <h2 className="font-display text-headline-lg-mobile md:text-headline-md text-dark-on-surface transition-transform duration-500 group-hover:-translate-y-0.5">
                        {lang === 'ar' ? c.arTitle : c.enTitle}
                      </h2>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-lg gap-y-2 border-t border-violet-royal/25 pt-gutter-md">
                        {c.items.map((it) => (
                          <li
                            key={it[1]}
                            className="flex items-start gap-2 font-body text-body-md text-dark-on-surface-variant"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-lavender-soft shrink-0 mt-2.5" />
                            <span>{lang === 'ar' ? it[0] : it[1]}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={`#/appointments?service=${c.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/appointments', `service=${c.slug}`);
                      }}
                      className="self-start inline-flex items-center gap-gutter-sm min-h-[44px] px-gutter-lg rounded-full border border-lavender-soft/35 text-lavender-pale bg-deep-aubergine/50 font-label text-label-lg hover:bg-violet-royal/70 hover:border-lavender-soft/70 transition-all duration-300"
                    >
                      <span>{copy.bookService}</span>
                      <span
                        className={`material-symbols-outlined text-base transition-transform duration-300 ${
                          lang === 'ar' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                        }`}
                        aria-hidden="true"
                      >
                        {lang === 'ar' ? 'arrow_back' : 'arrow_forward'}
                      </span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </main>
  );
}
