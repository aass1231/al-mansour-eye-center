import React, { useEffect, useState } from 'react';
import { buildWhatsAppUrl } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { DirectContactActions, WhatsAppIcon } from '../components/DirectContactActions';
import { IraqLocationMap } from '../components/IraqLocationMap';

interface AppointmentPageProps {
  initialService?: string;
}

const APPOINTMENT_COPY = {
  ar: {
    eyebrow: 'طلب موعد · تأكيد عبر فريق المركز',
    pageTitle: 'تقديم طلب موعد',
    pageNotice:
      'هذا النموذج هو طلب موعد مبدئي وليس حجزاً مؤكداً تلقائياً. عند الإرسال سيتم فتح محادثة واتساب مع رسالة جاهزة تحتوي بياناتكم، وسيتواصل معكم فريق المركز لتأكيد الموعد النهائي.',
    lblName: 'الاسم الكامل للمريض *',
    namePlaceholder: 'أدخل الاسم الكامل',
    lblPhone: 'رقم الهاتف *',
    lblService: 'الخدمة الطبية المطلوبة *',
    lblDate: 'التاريخ المفضل *',
    lblMessage: 'تفاصيل إضافية (اختياري)',
    messagePlaceholder: 'يمكنكم كتابة أي ملاحظات طبية أو استفسارات إضافية',
    btnSubmit: 'إرسال طلب الموعد عبر واتساب',
    errSummary: 'يرجى التحقق من الحقول المطلوبة المحددة أدناه قبل المتابعة.',
    errName: 'يرجى إدخال الاسم الكامل للمريض (حرفان على الأقل).',
    errPhone: 'يرجى إدخال رقم هاتف عراقي صحيح (مثال: 07840244043).',
    errDate: 'يرجى اختيار التاريخ المفضل للموعد.',
    errWhatsappConfig: 'عذراً، رقم الواتساب الرسمي للمركز غير مهيأ حالياً في الإعدادات.',
    waPreparedNotice:
      'تم تجهيز رسالة طلب الموعد لفتحها في تطبيق واتساب. يرجى الضغط على إرسال داخل واتساب؛ هذا طلب موعد مبدئي وليس حجزاً مؤكداً، وسيتواصل معكم فريق المركز لتأكيد الموعد.',
    waManualOpenBtn: 'فتح محادثة واتساب بالرسالة الجاهزة',
  },
  en: {
    eyebrow: 'Appointment Request · Clinic Team Confirmation',
    pageTitle: 'Request an Appointment',
    pageNotice:
      'This form creates a preliminary appointment request rather than an automatically confirmed booking. Submitting opens WhatsApp with your pre-filled details, and center staff will contact you to confirm availability.',
    lblName: 'Patient Full Name *',
    namePlaceholder: 'Enter patient full name',
    lblPhone: 'Phone Number *',
    lblService: 'Requested Medical Service *',
    lblDate: 'Preferred Date *',
    lblMessage: 'Additional Details (Optional)',
    messagePlaceholder: 'Optional notes or additional questions for our team',
    btnSubmit: 'Send Appointment Request via WhatsApp',
    errSummary: 'Please review the highlighted required fields below before continuing.',
    errName: 'Please enter the patient full name (at least 2 characters).',
    errPhone: 'Please enter a valid Iraqi mobile phone number (e.g. 07840244043).',
    errDate: 'Please select a preferred appointment date.',
    errWhatsappConfig: 'Sorry, the official WhatsApp number is not configured in settings.',
    waPreparedNotice:
      'Your appointment request message has been prepared for WhatsApp. Please press Send inside WhatsApp. This is an appointment request rather than a confirmed booking; the clinic will contact you to confirm.',
    waManualOpenBtn: 'Open Pre-filled WhatsApp Message',
  },
} as const;

const SERVICE_OPTIONS = [
  {
    value: 'comprehensive-exams',
    ar: 'فحوصات العين الشاملة',
    en: 'Comprehensive Eye Examinations',
  },
  {
    value: 'cataract-surgery',
    ar: 'جراحة المياه البيضاء (الساد)',
    en: 'Cataract Surgery',
  },
  {
    value: 'vision-correction',
    ar: 'تصحيح البصر (SMILE Pro / VISX / ICL)',
    en: 'Vision Correction (SMILE Pro / VISX / ICL)',
  },
  {
    value: 'retina-vitreous',
    ar: 'جراحة الشبكية والجسم الزجاجي',
    en: 'Retina and Vitreous Surgery',
  },
  {
    value: 'eyelid-strabismus',
    ar: 'جراحة الجفون والحول',
    en: 'Eyelid and Strabismus Surgery',
  },
  {
    value: 'dry-eye',
    ar: 'علاج جفاف العين',
    en: 'Dry Eye Treatment',
  },
] as const;

interface FieldErrors {
  patientName?: string;
  phoneNumber?: string;
  preferredDate?: string;
}

export function AppointmentPage({ initialService }: AppointmentPageProps) {
  const { lang } = useLanguage();
  const copy = APPOINTMENT_COPY[lang];

  const [patientName, setPatientName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [serviceCategory, setServiceCategory] = useState<string>('comprehensive-exams');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [statusError, setStatusError] = useState<string | null>(null);
  const [preparedWaUrl, setPreparedWaUrl] = useState<string | null>(null);

  useEffect(() => {
    if (
      initialService &&
      SERVICE_OPTIONS.some((opt) => opt.value === initialService)
    ) {
      setServiceCategory(initialService);
    }
  }, [initialService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim().length > 0) return;

    const trimmedName = patientName.trim();
    const cleanedPhone = phoneNumber.replace(/[\s()-]/g, '');
    const trimmedMessage = message.trim();

    const nextErrors: FieldErrors = {};
    if (trimmedName.length < 2) {
      nextErrors.patientName = copy.errName;
    }
    if (!/^((00|\+)?964|0)?7[0-9]{9}$/.test(cleanedPhone)) {
      nextErrors.phoneNumber = copy.errPhone;
    }
    if (!preferredDate) {
      nextErrors.preferredDate = copy.errDate;
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setStatusError(copy.errSummary);
      setPreparedWaUrl(null);
      return;
    }

    setFieldErrors({});
    setStatusError(null);

    const selectedService =
      SERVICE_OPTIONS.find((opt) => opt.value === serviceCategory) || SERVICE_OPTIONS[0];
    const serviceLabel = lang === 'ar' ? selectedService.ar : selectedService.en;

    const waMessage =
      lang === 'ar'
        ? [
            'طلب موعد جديد — مركز المنصور التخصصي لطب وجراحة العيون',
            '',
            `الاسم الكامل: ${trimmedName}`,
            `رقم الهاتف: ${cleanedPhone}`,
            `الخدمة المطلوبة: ${serviceLabel}`,
            `التاريخ المفضل: ${preferredDate}`,
            ...(trimmedMessage ? [`تفاصيل إضافية: ${trimmedMessage}`] : []),
            '',
            'يرجى التواصل معي لتأكيد الموعد. شكراً لكم.',
          ].join('\n')
        : [
            'New Appointment Request — Al Mansour Specialized Eye Center',
            '',
            `Full Name: ${trimmedName}`,
            `Phone Number: ${cleanedPhone}`,
            `Requested Service: ${serviceLabel}`,
            `Preferred Date: ${preferredDate}`,
            ...(trimmedMessage ? [`Additional Details: ${trimmedMessage}`] : []),
            '',
            'Please contact me to confirm the appointment. Thank you.',
          ].join('\n');

    const waUrl = buildWhatsAppUrl(waMessage);
    if (!waUrl) {
      setStatusError(copy.errWhatsappConfig);
      setPreparedWaUrl(null);
      return;
    }

    setPreparedWaUrl(waUrl);

    const launchLink = document.createElement('a');
    launchLink.href = waUrl;
    launchLink.target = '_blank';
    launchLink.rel = 'noopener noreferrer';
    document.body.appendChild(launchLink);
    launchLink.click();
    document.body.removeChild(launchLink);
  };

  return (
    <main className="relative z-10 min-h-screen py-section">
      <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-gutter-md md:px-gutter-lg flex flex-col gap-10 sm:gap-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg min-w-0">
            <header className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-lavender-soft">
                {copy.eyebrow}
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
                {copy.pageTitle}
              </h1>
              <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose">
                {copy.pageNotice}
              </p>
            </header>

            <form
              id="appointment-form"
              noValidate
              onSubmit={handleSubmit}
              className="seamless-panel rounded-[22px_44px_20px_38px/36px_20px_42px_22px] sm:rounded-[28px_64px_24px_52px/48px_24px_56px_28px] p-5 sm:p-gutter-xl md:p-10 flex flex-col gap-gutter-md"
            >
              <input
                type="text"
                name="_hp"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-dark-on-surface">
                  {copy.lblName}
                </span>
                <input
                  id="patientName"
                  name="patientName"
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  placeholder={copy.namePlaceholder}
                  aria-invalid={Boolean(fieldErrors.patientName)}
                  value={patientName}
                  onChange={(e) => {
                    setPatientName(e.target.value);
                    if (fieldErrors.patientName) {
                      setFieldErrors((prev) => ({ ...prev, patientName: undefined }));
                    }
                  }}
                  className={`w-full min-h-[48px] rounded-xl bg-dark-surface-container-lowest border px-gutter-md py-gutter-sm text-base text-dark-on-surface focus:border-violet-electric focus:ring-1 focus:ring-violet-electric outline-none ${
                    fieldErrors.patientName
                      ? 'border-error'
                      : 'border-dark-outline-variant'
                  }`}
                />
                {fieldErrors.patientName && (
                  <span className="font-body text-xs text-error">
                    {fieldErrors.patientName}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-dark-on-surface">
                  {copy.lblPhone}
                </span>
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  required
                  placeholder="07XXXXXXXXX"
                  inputMode="tel"
                  dir="ltr"
                  aria-invalid={Boolean(fieldErrors.phoneNumber)}
                  value={phoneNumber}
                  onChange={(e) => {
                    setPhoneNumber(e.target.value);
                    if (fieldErrors.phoneNumber) {
                      setFieldErrors((prev) => ({ ...prev, phoneNumber: undefined }));
                    }
                  }}
                  className={`w-full min-h-[48px] rounded-xl bg-dark-surface-container-lowest border px-gutter-md py-gutter-sm text-base text-dark-on-surface focus:border-violet-electric focus:ring-1 focus:ring-violet-electric outline-none ${
                    fieldErrors.phoneNumber
                      ? 'border-error'
                      : 'border-dark-outline-variant'
                  }`}
                />
                {fieldErrors.phoneNumber && (
                  <span className="font-body text-xs text-error">
                    {fieldErrors.phoneNumber}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-dark-on-surface">
                  {copy.lblService}
                </span>
                <select
                  id="serviceCategory"
                  name="serviceCategory"
                  required
                  value={serviceCategory}
                  onChange={(e) => setServiceCategory(e.target.value)}
                  className="w-full max-w-full min-h-[48px] rounded-xl bg-dark-surface-container-lowest border border-dark-outline-variant px-gutter-md py-gutter-sm text-base text-dark-on-surface focus:border-violet-electric focus:ring-1 focus:ring-violet-electric outline-none truncate"
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {lang === 'ar' ? opt.ar : opt.en}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs min-w-0">
                <span className="font-label text-label-lg text-dark-on-surface">
                  {copy.lblDate}
                </span>
                <input
                  id="preferredDate"
                  name="preferredDate"
                  type="date"
                  required
                  aria-invalid={Boolean(fieldErrors.preferredDate)}
                  value={preferredDate}
                  onChange={(e) => {
                    setPreferredDate(e.target.value);
                    if (fieldErrors.preferredDate) {
                      setFieldErrors((prev) => ({ ...prev, preferredDate: undefined }));
                    }
                  }}
                  className={`w-full min-w-0 min-h-[48px] rounded-xl bg-dark-surface-container-lowest border px-gutter-md py-gutter-sm text-base text-dark-on-surface focus:border-violet-electric focus:ring-1 focus:ring-violet-electric outline-none ${
                    fieldErrors.preferredDate
                      ? 'border-error'
                      : 'border-dark-outline-variant'
                  }`}
                />
                {fieldErrors.preferredDate && (
                  <span className="font-body text-xs text-error">
                    {fieldErrors.preferredDate}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-dark-on-surface">
                  {copy.lblMessage}
                </span>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  maxLength={500}
                  placeholder={copy.messagePlaceholder}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-2xl bg-dark-surface-container-lowest border border-dark-outline-variant px-gutter-md py-gutter-sm text-base text-dark-on-surface focus:border-violet-electric focus:ring-1 focus:ring-violet-electric outline-none"
                />
              </label>

              {statusError && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="rounded-xl p-gutter-md border border-error text-error bg-on-error/25 font-body text-body-md"
                >
                  {statusError}
                </div>
              )}

              {preparedWaUrl && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl p-gutter-md border border-lavender-soft/45 text-lavender-pale bg-violet-royal/25 font-body text-body-md flex flex-col gap-3"
                >
                  <p>{copy.waPreparedNotice}</p>
                  <a
                    id="whatsapp-prepared-link"
                    href={preparedWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-[#25a366] text-white font-label text-label-sm hover:bg-[#32bf7a] transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>{copy.waManualOpenBtn}</span>
                  </a>
                </div>
              )}

              <button
                id="submit-btn"
                type="submit"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-gutter-xl py-2.5 rounded-full bg-gradient-to-r from-[#1f7a4c] via-[#25a366] to-[#2cb573] text-white font-label text-label-lg hover:from-[#25a366] hover:to-[#39cb82] transition-all duration-300 shadow-lg shadow-emerald-950/35 text-center"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>{copy.btnSubmit}</span>
              </button>
            </form>
          </div>

          <aside className="lg:col-span-5 flex flex-col gap-gutter-lg min-w-0 lg:sticky lg:top-28">
            <DirectContactActions />
          </aside>
        </div>

        {/* Interactive Iraq & Baghdad Map Section */}
        <IraqLocationMap />
      </div>
    </main>
  );
}
