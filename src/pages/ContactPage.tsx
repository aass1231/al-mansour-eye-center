import { CLINIC_PHONES, CLINIC_SOCIALS, PageRoute } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { CinematicBackdrop } from '../components/CinematicBackdrop';

interface ContactPageProps {
  onNavigate: (route: PageRoute, query?: string) => void;
}

const CONTACT_COPY = {
  ar: {
    eyebrow: 'بيانات التواصل المعتمدة',
    pageTitle: 'اتصل بمركز المنصور التخصصي',
    phonesLabel: 'أرقام الهاتف',
    addressLabel: 'الموقع',
    hoursPending: 'ساعات الدوام وإحداثيات الخريطة الدقيقة: قيد التأكيد من إدارة المركز.',
    socialLabel: 'الحسابات الرسمية',
  },
  en: {
    eyebrow: 'Verified Contact Information',
    pageTitle: 'Contact Al Mansour Specialized Eye Center',
    phonesLabel: 'Phone Numbers',
    addressLabel: 'Location',
    hoursPending: 'Working hours and exact GPS map pin: pending confirmation from center management.',
    socialLabel: 'Official Social Media',
  },
} as const;

export function ContactPage({ onNavigate }: ContactPageProps) {
  const { lang, common } = useLanguage();
  const copy = CONTACT_COPY[lang];

  return (
    <>
      <CinematicBackdrop opacity={1} />
      <main className="relative z-10 min-h-screen py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-12">
          <header className="seamless-panel max-w-3xl flex flex-col gap-gutter-md rounded-[28px_64px_24px_52px/48px_24px_56px_28px] p-gutter-xl md:-mx-gutter-lg">
            <span className="font-label text-label-sm text-lavender-pale">
              {copy.eyebrow}
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
              {copy.pageTitle}
            </h1>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <article className="seamless-panel rounded-[24px_56px_22px_48px/44px_22px_52px_24px] p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm text-lavender-soft">
                {copy.phonesLabel}
              </span>
              {CLINIC_PHONES.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone}`}
                  dir="ltr"
                  className="font-title text-title-lg text-dark-on-surface hover:text-lavender-pale tabular-nums self-start"
                >
                  {phone}
                </a>
              ))}
            </article>

            <article className="seamless-panel rounded-[52px_22px_44px_24px/24px_48px_22px_44px] p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm text-lavender-soft">
                {copy.addressLabel}
              </span>
              <p className="font-title text-title-lg text-dark-on-surface">
                {common.verifiedLocation}
              </p>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                {copy.hoursPending}
              </p>
            </article>

            <article className="seamless-panel rounded-[22px_48px_56px_24px/48px_24px_26px_52px] p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm text-lavender-pale">
                {copy.socialLabel}
              </span>
              <a
                href={CLINIC_SOCIALS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-lg text-lavender-soft hover:text-lavender-pale hover:underline"
              >
                Instagram · @al_mansoureyes
              </a>
              <a
                href={CLINIC_SOCIALS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-lg text-lavender-soft hover:text-lavender-pale hover:underline"
              >
                Facebook Official Page
              </a>
              <a
                href="#/appointments"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/appointments');
                }}
                className="mt-auto inline-flex items-center justify-center min-h-[44px] px-gutter-lg rounded-full bg-gradient-to-r from-violet-royal via-violet-electric to-violet-electric text-white font-label text-label-lg hover:from-violet-electric hover:to-lavender-soft hover:text-midnight-purple transition-all duration-300"
              >
                {common.ctaAppointment}
              </a>
            </article>
          </div>
        </div>
      </main>
    </>
  );
}
