import {
  CLINIC_PHONES,
  CLINIC_PRIMARY_PHONE,
  buildWhatsAppUrl,
} from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';

interface DirectContactActionsProps {
  compact?: boolean;
}

const CONTACT_ACTIONS_COPY = {
  ar: {
    heading: 'تواصل مباشر وفوري',
    whatsappBtn: 'التواصل المباشر عبر واتساب',
    callBtn: 'الاتصال المباشر',
    allPhonesLabel: 'أرقام الهاتف المعتمدة للمركز',
    whatsappUnavailable: 'رقم الواتساب الرسمي غير متوفر في الإعدادات حالياً.',
  },
  en: {
    heading: 'Direct Contact',
    whatsappBtn: 'Contact Us on WhatsApp',
    callBtn: 'Call Us',
    allPhonesLabel: 'Official Clinic Phone Numbers',
    whatsappUnavailable: 'Official WhatsApp contact number is currently not configured.',
  },
} as const;

export function WhatsAppIcon({ className = 'w-5 h-5 shrink-0' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.375-5.156-4.578-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375h.578c.188 0 .438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.516-.156.172-.328.391-.469.531-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.5.125.688-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
    </svg>
  );
}

export function DirectContactActions({ compact = false }: DirectContactActionsProps) {
  const { lang } = useLanguage();
  const copy = CONTACT_ACTIONS_COPY[lang];
  const directWhatsappUrl = buildWhatsAppUrl();

  return (
    <div
      className={`seamless-panel rounded-[22px_42px_20px_38px/34px_20px_40px_22px] sm:rounded-[30px_56px_26px_48px/38px_24px_48px_32px] p-5 sm:p-gutter-xl flex flex-col gap-4 ${
        compact ? '' : 'md:p-8'
      }`}
    >
      <span className="font-label text-label-sm text-lavender-soft">
        {copy.heading}
      </span>

      <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
        {directWhatsappUrl ? (
          <a
            id="direct-whatsapp-btn"
            href={directWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2.5 min-h-[48px] px-4 sm:px-5 py-2.5 rounded-full bg-gradient-to-r from-[#1f7a4c] to-[#25a366] text-white font-label text-label-lg hover:from-[#25a366] hover:to-[#32bf7a] transition-all duration-300 shadow-lg shadow-emerald-950/35 text-center"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span>{copy.whatsappBtn}</span>
          </a>
        ) : (
          <p className="font-body text-body-md text-error">
            {copy.whatsappUnavailable}
          </p>
        )}

        <a
          id="direct-call-btn"
          href={`tel:${CLINIC_PRIMARY_PHONE}`}
          className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-4 sm:px-5 py-2.5 rounded-full bg-gradient-to-r from-violet-royal via-violet-electric to-violet-electric text-white font-label text-label-lg hover:from-violet-electric hover:to-lavender-soft hover:text-midnight-purple transition-all duration-300 shadow-lg shadow-violet-royal/25 text-center"
        >
          <span className="material-symbols-outlined text-lg shrink-0" aria-hidden="true">
            call
          </span>
          <span>{copy.callBtn}</span>
        </a>
      </div>

      <div className="pt-3 border-t border-violet-royal/25 flex flex-col gap-2">
        <span className="font-label text-label-sm text-dark-on-surface-variant">
          {copy.allPhonesLabel}
        </span>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {CLINIC_PHONES.map((phone) => (
            <a
              key={phone}
              href={`tel:${phone}`}
              dir="ltr"
              className="inline-flex items-center gap-1.5 font-title text-title-lg text-dark-on-surface hover:text-lavender-pale tabular-nums min-h-[40px]"
            >
              <span className="material-symbols-outlined text-lavender-soft text-base" aria-hidden="true">
                phone_in_talk
              </span>
              <span>{phone}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
