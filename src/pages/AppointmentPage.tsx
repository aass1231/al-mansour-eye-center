import React, { useEffect, useState } from 'react';
import { CLINIC_PHONES } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';

interface AppointmentPageProps {
  initialService?: string;
}

const APPOINTMENT_COPY = {
  ar: {
    eyebrow: 'طلب موعد · تأكيد هاتفي',
    pageTitle: 'تقديم طلب موعد',
    pageNotice:
      'هذا النموذج هو طلب موعد وليس حجزاً مؤكداً تلقائياً. سيتواصل معكم موظفو المركز لتأكيد التوفر والموعد النهائي.',
    lblName: 'الاسم الكامل للمريض *',
    lblPhone: 'رقم الهاتف *',
    lblService: 'الخدمة الطبية المطلوبة *',
    lblDate: 'التاريخ المفضل *',
    lblTime: 'الوقت المفضل *',
    lblMessage: 'رسالة إضافية (اختياري)',
    btnSubmit: 'إرسال طلب الموعد',
    btnSubmitting: 'جاري الإرسال...',
    directCallLabel: 'تفضل الاتصال المباشر؟',
    errRequired: 'يرجى ملء جميع الحقول المطلوبة بشكل صحيح.',
    errServer:
      'تعذر الاتصال بخادم المواعيد حالياً. يرجى الاتصال مباشرة عبر الأرقام: 07840244043 أو 07840244042.',
    okMsg: 'تم استلام طلب الموعد بنجاح. سيتواصل معكم فريق المركز هاتفياً لتأكيد الموعد.',
  },
  en: {
    eyebrow: 'Appointment Request · Staff Confirmation',
    pageTitle: 'Request an Appointment',
    pageNotice:
      'This is an appointment request, not an automatically confirmed booking. Center staff will contact you to confirm availability.',
    lblName: 'Patient Full Name *',
    lblPhone: 'Phone Number *',
    lblService: 'Requested Medical Service *',
    lblDate: 'Preferred Date *',
    lblTime: 'Preferred Time *',
    lblMessage: 'Optional Message',
    btnSubmit: 'Submit Appointment Request',
    btnSubmitting: 'Submitting...',
    directCallLabel: 'Prefer to Call Directly?',
    errRequired: 'Please complete all required fields accurately.',
    errServer:
      'Unable to reach the appointment server right now. Please call directly: 07840244043 or 07840244042.',
    okMsg: 'Your appointment request has been received. Center staff will call you to confirm availability.',
  },
} as const;

const SERVICE_OPTIONS = [
  { value: 'comprehensive-exams', label: 'فحوصات العين الشاملة / Comprehensive Eye Examinations' },
  { value: 'cataract-surgery', label: 'جراحة المياه البيضاء / Cataract Surgery' },
  { value: 'vision-correction', label: 'تصحيح البصر (SMILE Pro / VISX / ICL) / Vision Correction' },
  { value: 'retina-vitreous', label: 'جراحة الشبكية والجسم الزجاجي / Retina & Vitreous Surgery' },
  { value: 'eyelid-strabismus', label: 'جراحة الجفون والحول / Eyelid & Strabismus Surgery' },
  { value: 'dry-eye', label: 'علاج جفاف العين / Dry Eye Treatment' },
] as const;

export function AppointmentPage({ initialService }: AppointmentPageProps) {
  const { lang } = useLanguage();
  const copy = APPOINTMENT_COPY[lang];

  const [patientName, setPatientName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [serviceCategory, setServiceCategory] = useState('comprehensive-exams');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('morning');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'ok' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (
      initialService &&
      SERVICE_OPTIONS.some((opt) => opt.value === initialService)
    ) {
      setServiceCategory(initialService);
    }
  }, [initialService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = patientName.trim();
    const cleanedPhone = phoneNumber.replace(/[\s-]/g, '');

    if (
      trimmedName.length < 2 ||
      !/^(\+?964|0)?7[0-9]{9}$/.test(cleanedPhone) ||
      !preferredDate
    ) {
      setStatus({ type: 'error', text: copy.errRequired });
      return;
    }

    setSubmitting(true);
    setStatus(null);
    const apiBase = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');
    try {
      const res = await fetch(`${apiBase}/api/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientName: trimmedName,
          phoneNumber: cleanedPhone,
          serviceCategory,
          preferredDate,
          preferredTime,
          message: message.trim(),
          _hp: honeypot,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus({ type: 'ok', text: copy.okMsg });
      setPatientName('');
      setPhoneNumber('');
      setPreferredDate('');
      setPreferredTime('morning');
      setMessage('');
    } catch {
      setStatus({ type: 'error', text: copy.errServer });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen py-section bg-dark-surface">
      <div className="max-w-5xl 2xl:max-w-6xl mx-auto px-4 sm:px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-xl">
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
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="w-full min-h-[48px] rounded-xl bg-dark-surface-container-lowest border border-dark-outline-variant px-gutter-md py-gutter-sm text-base text-dark-on-surface focus:border-violet-electric focus:ring-1 focus:ring-violet-electric outline-none"
              />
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
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full min-h-[48px] rounded-xl bg-dark-surface-container-lowest border border-dark-outline-variant px-gutter-md py-gutter-sm text-base text-dark-on-surface focus:border-violet-electric focus:ring-1 focus:ring-violet-electric outline-none"
              />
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
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs min-w-0">
                <span className="font-label text-label-lg text-dark-on-surface">
                  {copy.lblDate}
                </span>
                <input
                  id="preferredDate"
                  name="preferredDate"
                  type="date"
                  required
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full min-w-0 min-h-[48px] rounded-xl bg-dark-surface-container-lowest border border-dark-outline-variant px-gutter-md py-gutter-sm text-base text-dark-on-surface focus:border-violet-electric focus:ring-1 focus:ring-violet-electric outline-none"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs min-w-0">
                <span className="font-label text-label-lg text-dark-on-surface">
                  {copy.lblTime}
                </span>
                <select
                  id="preferredTime"
                  name="preferredTime"
                  required
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full min-w-0 min-h-[48px] rounded-xl bg-dark-surface-container-lowest border border-dark-outline-variant px-gutter-md py-gutter-sm text-base text-dark-on-surface focus:border-violet-electric focus:ring-1 focus:ring-violet-electric outline-none"
                >
                  <option value="morning">صباحاً / Morning</option>
                  <option value="afternoon">ظهراً / Afternoon</option>
                  <option value="evening">مساءً / Evening</option>
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-dark-on-surface">
                {copy.lblMessage}
              </span>
              <textarea
                id="message"
                name="message"
                rows={3}
                maxLength={500}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-2xl bg-dark-surface-container-lowest border border-dark-outline-variant px-gutter-md py-gutter-sm text-base text-dark-on-surface focus:border-violet-electric focus:ring-1 focus:ring-violet-electric outline-none"
              />
            </label>

            {status && (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-xl p-gutter-md border font-body text-body-md ${
                  status.type === 'ok'
                    ? 'border-violet-electric text-lavender-pale bg-violet-royal/20'
                    : 'border-error text-error bg-on-error/25'
                }`}
              >
                {status.text}
              </div>
            )}

            <button
              id="submit-btn"
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center min-h-[48px] px-gutter-xl rounded-full bg-gradient-to-r from-violet-royal via-violet-electric to-violet-electric text-white font-label text-label-lg hover:from-violet-electric hover:to-lavender-soft hover:text-midnight-purple transition-all duration-300 shadow-lg shadow-violet-royal/25 disabled:opacity-60"
            >
              {submitting ? copy.btnSubmitting : copy.btnSubmit}
            </button>
          </form>
        </div>

        <aside className="lg:col-span-5 flex flex-col gap-gutter-lg min-w-0">
          <div className="seamless-panel rounded-[38px_20px_34px_22px/20px_36px_20px_34px] sm:rounded-[52px_24px_44px_24px/24px_48px_24px_44px] p-5 sm:p-gutter-xl md:p-10 flex flex-col gap-3 sm:gap-gutter-md">
            <span className="font-label text-label-sm text-lavender-soft">
              {copy.directCallLabel}
            </span>
            {CLINIC_PHONES.map((phone) => (
              <a
                key={phone}
                href={`tel:${phone}`}
                dir="ltr"
                className="font-title text-title-lg text-dark-on-surface hover:text-lavender-pale tabular-nums self-start min-h-[40px] inline-flex items-center"
              >
                {phone}
              </a>
            ))}
          </div>
        </aside>
      </div>
    </main>
  );
}
