import cinematicEyePosterImg from '../assets/images/cinematic_eye_poster_1797449119523.jpg';
import eyeExamImg from '../assets/images/panel_eye_exam_1797449120703.jpg';
import cataractSuiteImg from '../assets/images/panel_cataract_suite_1797449119154.jpg';
import visionLaserImg from '../assets/images/panel_vision_laser_1797449121939.jpg';
import retinaScanImg from '../assets/images/panel_retina_scan_1797449119600.jpg';
import clinicArchImg from '../assets/images/panel_clinic_arch_1797449121033.jpg';

export type Lang = 'ar' | 'en';

export type PageRoute =
  | '/'
  | '/about'
  | '/services'
  | '/surgeries'
  | '/technology'
  | '/doctors'
  | '/patient-guide'
  | '/faq'
  | '/contact'
  | '/appointments';

export const CLINIC_IMAGES = {
  logo: `${import.meta.env.BASE_URL}assets/aistudio/783012239_122213285270324623_3917781214249980082_n_02dba8b6.png`,
  videoPoster: cinematicEyePosterImg,
  eyeExam: eyeExamImg,
  cataract: cataractSuiteImg,
  visionCorrection: visionLaserImg,
  retina: retinaScanImg,
  eyelidCare: retinaScanImg,
  dryEye: eyeExamImg,
  technologyOptics: visionLaserImg,
  clinicArchitecture: clinicArchImg,
} as const;

export const CLINIC_VIDEO_SOURCES = [
  `${import.meta.env.BASE_URL}assets/aistudio/Your_eyes_are_better_than_a_4K_camera._Watch_this______966b5dee.mp4`,
] as const;

export const CLINIC_PHONES = ['07840244043', '07840244042', '07744178818'] as const;

export const CLINIC_PRIMARY_PHONE = CLINIC_PHONES[0];

export function normalizeIraqWhatsAppNumber(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('00964')) return digits.slice(2);
  if (digits.startsWith('964')) return digits;
  if (digits.startsWith('0')) return `964${digits.slice(1)}`;
  return `964${digits}`;
}

export const CLINIC_WHATSAPP_NUMBER = normalizeIraqWhatsAppNumber(CLINIC_PRIMARY_PHONE);

export function buildWhatsAppUrl(message?: string): string {
  if (!CLINIC_WHATSAPP_NUMBER) return '';
  if (message && message.trim().length > 0) {
    return `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }
  return `https://wa.me/${CLINIC_WHATSAPP_NUMBER}`;
}

export const CLINIC_LOCATION = {
  lat: 33.3178489,
  lng: 44.3532009,
  googleMapsDirUrl: 'https://www.google.com/maps/dir/?api=1&destination=33.3178489,44.3532009',
  iraqOutlineImg: `${import.meta.env.BASE_URL}assets/aistudio/pngtree-iraq-map-in-vector-format-white-background-with-black-icon-vector-png-image_41096758_e1810334.jpg`,
} as const;

export const CLINIC_SOCIALS = {
  instagram: 'https://www.instagram.com/al_mansoureyes/',
  facebook: 'https://www.facebook.com/61559738697633/',
} as const;

export interface ServiceItem {
  slug: string;
  code: string;
  arTitle: string;
  enTitle: string;
  arSub: string;
  enSub: string;
  img: string;
  organicClass: string;
  homeSpan: string;
  catalogCurve: string;
  catalogImgCurve: string;
  items: [string, string][];
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    slug: 'comprehensive-exams',
    code: '01',
    arTitle: 'فحوصات العين الشاملة',
    enTitle: 'Comprehensive Eye Examinations',
    arSub: 'الفحص العام، تقييم حدة الإبصار، تشخيص أمراض العيون، تقييم القرنية والعدسة، وفحوصات ما قبل العمليات.',
    enSub: 'General eye exams, vision assessment, eye disease diagnosis, corneal & lens evaluation, and preoperative screening.',
    img: CLINIC_IMAGES.eyeExam,
    organicClass: 'organic-a',
    homeSpan: 'md:col-span-2 lg:col-span-12 min-h-[260px] sm:min-h-[300px] lg:min-h-[340px]',
    catalogCurve: 'rounded-[20px_42px_18px_36px/34px_18px_40px_20px] sm:rounded-[28px_68px_24px_56px/52px_24px_64px_28px] md:rounded-[40px_96px_32px_72px/68px_32px_84px_36px]',
    catalogImgCurve: 'rounded-[16px_36px_14px_30px/28px_14px_34px_16px] sm:rounded-[22px_56px_18px_44px/44px_18px_52px_22px]',
    items: [
      ['فحص العين العام والشامل', 'General eye examinations'],
      ['فحص وتقييم حدة الإبصار', 'Vision assessment'],
      ['تشخيص أمراض العيون', 'Eye disease diagnosis'],
      ['فحص وتقييم القرنية والعدسة', 'Corneal and lens evaluation'],
      ['الفحوصات التحضيرية قبل العمليات الجراحية', 'Preoperative examinations'],
    ],
  },
  {
    slug: 'cataract-surgery',
    code: '02',
    arTitle: 'جراحة المياه البيضاء (الساد)',
    enTitle: 'Cataract Surgery',
    arSub: 'تشخيص المياه البيضاء، إزالة المياه البيضاء جراحياً، وزراعة العدسات داخل العين.',
    enSub: 'Cataract diagnosis, cataract removal, and intraocular lens (IOL) implantation.',
    img: CLINIC_IMAGES.cataract,
    organicClass: 'organic-b',
    homeSpan: 'md:col-span-1 lg:col-span-7 min-h-[280px] sm:min-h-[320px] lg:min-h-[380px]',
    catalogCurve: 'rounded-[40px_18px_36px_20px/20px_38px_18px_34px] sm:rounded-[64px_24px_52px_28px/28px_56px_24px_48px] md:rounded-[92px_32px_68px_36px/36px_80px_32px_68px]',
    catalogImgCurve: 'rounded-[32px_14px_28px_16px/16px_30px_14px_28px] sm:rounded-[48px_20px_40px_24px/24px_44px_20px_38px]',
    items: [
      ['تشخيص المياه البيضاء (الساد)', 'Cataract diagnosis'],
      ['إزالة المياه البيضاء جراحياً', 'Cataract removal'],
      ['زراعة العدسات داخل العين', 'Intraocular lens implantation'],
    ],
  },
  {
    slug: 'vision-correction',
    code: '03',
    arTitle: 'تصحيح البصر',
    enTitle: 'Vision Correction',
    arSub: 'SMILE Pro، VISX، عدسات ICL، وفحص وتقييم الأهلية لتصحيح البصر بالليزر.',
    enSub: 'SMILE Pro, VISX, ICL lenses, and laser vision correction assessment.',
    img: CLINIC_IMAGES.visionCorrection,
    organicClass: 'organic-c',
    homeSpan: 'md:col-span-1 lg:col-span-5 min-h-[280px] sm:min-h-[320px] lg:min-h-[380px]',
    catalogCurve: 'rounded-[18px_36px_42px_20px/38px_20px_22px_40px] sm:rounded-[24px_52px_64px_28px/56px_28px_32px_60px] md:rounded-[32px_72px_88px_36px/76px_36px_40px_84px]',
    catalogImgCurve: 'rounded-[14px_30px_36px_16px/30px_16px_18px_32px] sm:rounded-[20px_42px_52px_24px/44px_24px_28px_48px]',
    items: [
      ['SMILE Pro', 'SMILE Pro'],
      ['VISX', 'VISX'],
      ['عدسات ICL', 'ICL lenses'],
      ['فحص وتقييم الأهلية لتصحيح البصر بالليزر', 'Laser vision correction assessment'],
    ],
  },
  {
    slug: 'retina-vitreous',
    code: '04',
    arTitle: 'جراحة الشبكية والجسم الزجاجي',
    enTitle: 'Retina and Vitreous Surgery',
    arSub: 'اعتلال الشبكية السكري، تقييم أمراض الشبكية، جراحة الشبكية والجسم الزجاجي، واستئصال الجسم الزجاجي.',
    enSub: 'Diabetic retinopathy, retinal disease assessment, vitreoretinal surgery, and vitrectomy.',
    img: CLINIC_IMAGES.retina,
    organicClass: 'organic-d',
    homeSpan: 'md:col-span-1 lg:col-span-5 min-h-[280px] sm:min-h-[320px] lg:min-h-[380px]',
    catalogCurve: 'rounded-[38px_20px_18px_42px/20px_36px_38px_18px] sm:rounded-[56px_28px_24px_64px/28px_52px_56px_24px] md:rounded-[80px_36px_32px_88px/36px_72px_80px_32px]',
    catalogImgCurve: 'rounded-[30px_16px_14px_34px/16px_28px_30px_14px] sm:rounded-[44px_24px_20px_52px/24px_42px_46px_20px]',
    items: [
      ['فحص ومتابعة اعتلال الشبكية السكري', 'Diabetic retinopathy'],
      ['تقييم وتشخيص أمراض الشبكية', 'Retinal disease assessment'],
      ['جراحة الشبكية والجسم الزجاجي', 'Vitreoretinal surgery'],
      ['عملية استئصال الجسم الزجاجي', 'Vitrectomy'],
    ],
  },
  {
    slug: 'eyelid-strabismus',
    code: '05',
    arTitle: 'جراحة الجفون والحول',
    enTitle: 'Eyelid and Strabismus Surgery',
    arSub: 'أمراض ومشاكل الجفون، جراحة الجفون، وفحص وتقييم وعلاج الحول.',
    enSub: 'Eyelid conditions, eyelid surgery, and strabismus assessment and treatment.',
    img: CLINIC_IMAGES.eyelidCare,
    organicClass: 'organic-e',
    homeSpan: 'md:col-span-1 lg:col-span-7 min-h-[280px] sm:min-h-[320px] lg:min-h-[380px]',
    catalogCurve: 'rounded-[40px_18px_34px_18px/18px_36px_20px_38px] sm:rounded-[60px_24px_48px_24px/24px_52px_28px_56px] md:rounded-[88px_32px_68px_28px/28px_76px_36px_80px]',
    catalogImgCurve: 'rounded-[32px_14px_26px_14px/14px_28px_16px_30px] sm:rounded-[48px_20px_38px_20px/20px_42px_24px_44px]',
    items: [
      ['أمراض ومشاكل الجفون', 'Eyelid conditions'],
      ['جراحة الجفون', 'Eyelid surgery'],
      ['فحص وتقييم وعلاج الحول', 'Strabismus assessment and treatment'],
    ],
  },
  {
    slug: 'dry-eye',
    code: '06',
    arTitle: 'علاج جفاف العين',
    enTitle: 'Dry Eye Treatment',
    arSub: 'فحص جفاف العين، تقييم سطح العين، ووضع خطة علاجية مخصصة.',
    enSub: 'Dry eye evaluation, ocular surface assessment, and treatment planning.',
    img: CLINIC_IMAGES.dryEye,
    organicClass: 'organic-f',
    homeSpan: 'md:col-span-2 lg:col-span-12 min-h-[250px] sm:min-h-[280px] lg:min-h-[300px]',
    catalogCurve: 'rounded-[20px_38px_22px_42px/38px_20px_34px_18px] sm:rounded-[28px_56px_32px_64px/56px_28px_48px_24px] md:rounded-[36px_80px_40px_92px/80px_36px_68px_32px]',
    catalogImgCurve: 'rounded-[16px_30px_18px_34px/30px_16px_28px_14px] sm:rounded-[24px_44px_26px_52px/44px_24px_38px_20px]',
    items: [
      ['فحص وتقييم جفاف العين', 'Dry eye evaluation'],
      ['تقييم سطح العين', 'Ocular surface assessment'],
      ['وضع خطة علاجية مخصصة', 'Treatment planning'],
    ],
  },
];

export const COMMON_STRINGS = {
  ar: {
    skipToMain: 'تخطي إلى المحتوى الرئيسي',
    brandName: 'مركز المنصور للعيون',
    brandSub: 'AL MANSOUR EYE CENTER',
    fullCenterName: 'مركز المنصور التخصصي لطب وجراحة العيون',
    verifiedLocation: 'المنصور، حي المتنبي، بغداد، العراق',
    navHome: 'الرئيسية',
    navAbout: 'عن المركز',
    navServices: 'الخدمات الطبية',
    navSurgeries: 'العمليات الجراحية',
    navTech: 'التقنيات الطبية',
    navDoctors: 'الأطباء',
    navGuide: 'دليل المريض',
    navFaq: 'الأسئلة الشائعة',
    navContact: 'اتصل بنا',
    ctaAppointment: 'طلب موعد',
    footerPages: 'الصفحات الرئيسية',
    footerPatient: 'رعاية المريض',
    footerPhones: 'أرقام التواصل المعتمدة',
    footerDisclaimer: 'ملاحظة: إرسال طلب الموعد لا يُعد تأكيداً تلقائياً؛ يتواصل معكم فريق المركز لتأكيد الموعد.',
  },
  en: {
    skipToMain: 'Skip to main content',
    brandName: 'Al Mansour Eye Center',
    brandSub: 'AL MANSOUR SPECIALIZED EYE CENTER',
    fullCenterName: 'Al Mansour Specialized Eye Center',
    verifiedLocation: 'Al Mansour, Al-Mutanabbi District, Baghdad, Iraq',
    navHome: 'Home',
    navAbout: 'About',
    navServices: 'Medical Services',
    navSurgeries: 'Eye Surgeries',
    navTech: 'Technology',
    navDoctors: 'Our Doctors',
    navGuide: 'Patient Guide',
    navFaq: 'FAQ',
    navContact: 'Contact Us',
    ctaAppointment: 'Request Appointment',
    footerPages: 'Core Pages',
    footerPatient: 'Patient Care',
    footerPhones: 'Verified Contact Numbers',
    footerDisclaimer: 'Note: Submitting an appointment request is not an automatic confirmation; center staff will call to confirm.',
  },
} as const;
