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
  logo: `${import.meta.env.BASE_URL}clinic-logo.svg`,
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
  `${import.meta.env.BASE_URL}uploads/your-eyes-are-better-than-a-4k-camera-wa-966b5d.mp4`,
  `${import.meta.env.BASE_URL}videos/your-eyes-are-better-than-a-4k-camera-wa-966b5d.mp4`,
  `${import.meta.env.BASE_URL}${encodeURIComponent('Your eyes are better than a 4K camera. Watch this! 👁️📸.mp4')}`,
  `${import.meta.env.BASE_URL}uploads/${encodeURIComponent('Your eyes are better than a 4K camera. Watch this! 👁️📸.mp4')}`,
] as const;

export const CLINIC_PHONES = ['07840244043', '07840244042', '07744178818'] as const;

export const CLINIC_SOCIALS = {
  instagram: 'https://www.instagram.com/al_mansoureyes/',
  facebook: 'https://www.facebook.com/61559738697633/',
} as const;

export interface Hotspot {
  ar: string;
  en: string;
  arDesc: string;
  enDesc: string;
  pos: [number, number, number];
}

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
  color: number;
  hotspots: Hotspot[];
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
    color: 0x8052c8,
    hotspots: [
      {
        ar: 'القرنية',
        en: 'Cornea',
        arDesc: 'الطبقة الأمامية الشفافة المسؤولة عن تجميع الضوء؛ تُقيَّم بدقة قبل أي إجراء.',
        enDesc: 'Transparent anterior dome refracting light; evaluated precisely before any procedure.',
        pos: [0, 0.4, 1.4],
      },
      {
        ar: 'العدسة البلورية',
        en: 'Crystalline Lens',
        arDesc: 'تُفحص للتحقق من صفائها وقدرتها على تركيز الصورة على الشبكية.',
        enDesc: 'Examined for clarity and optical focusing onto the retina.',
        pos: [0, 0, 0.7],
      },
    ],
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
    color: 0xb69ae8,
    hotspots: [
      {
        ar: 'تشخيص الساد',
        en: 'Cataract Evaluation',
        arDesc: 'تقييم درجة عتامة العدسة الطبيعية وتأثيرها على وضوح الرؤية.',
        enDesc: 'Assessing natural lens opacity and its impact on visual clarity.',
        pos: [0, 0.1, 0.8],
      },
      {
        ar: 'زراعة العدسة (IOL)',
        en: 'Intraocular Lens (IOL)',
        arDesc: 'استبدال العدسة المعتمة بعدسة طبية صافية تُزرع داخل العين.',
        enDesc: 'Replacing the clouded lens with a clear implanted intraocular lens.',
        pos: [0.3, -0.2, 0.6],
      },
    ],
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
    color: 0x9f7aea,
    hotspots: [
      {
        ar: 'SMILE Pro & VISX',
        en: 'SMILE Pro & VISX',
        arDesc: 'تقنيات تصحيح البصر بالليزر على مستوى القرنية بعد التقييم الطبي.',
        enDesc: 'Corneal laser vision correction technologies selected after clinical screening.',
        pos: [0, 0.3, 1.35],
      },
      {
        ar: 'عدسات ICL',
        en: 'ICL Lenses',
        arDesc: 'عدسات تُزرع داخل العين خلف القزحية وأمام العدسة الطبيعية.',
        enDesc: 'Implantable lenses positioned behind the iris and in front of the natural lens.',
        pos: [0, -0.1, 0.9],
      },
    ],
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
    color: 0xc4b5fd,
    hotspots: [
      {
        ar: 'الشبكية',
        en: 'Retina',
        arDesc: 'النسيج العصبي الحساس للضوء في الجزء الخلفي من العين، ويشمل متابعة اعتلال الشبكية السكري.',
        enDesc: 'Light-sensitive neural tissue at the back of the eye, including diabetic retinopathy care.',
        pos: [0, 0.2, -1.1],
      },
      {
        ar: 'الجسم الزجاجي',
        en: 'Vitreous Body',
        arDesc: 'المادة الهلامية الشفافة التي تملأ تجويف العين الخلفي.',
        enDesc: 'Transparent gel filling the posterior chamber of the eye.',
        pos: [0, 0, -0.2],
      },
    ],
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
    color: 0xa78bfa,
    hotspots: [
      {
        ar: 'عضلات العين والحول',
        en: 'Extraocular Alignment',
        arDesc: 'تقييم توازن حركات العينين وعلاج حالات الحول.',
        enDesc: 'Evaluating binocular alignment and strabismus management.',
        pos: [1.1, 0.2, 0],
      },
      {
        ar: 'تشريح الجفن',
        en: 'Eyelid Structure',
        arDesc: 'تشخيص وعلاج الحالات الوظيفية والجراحية للجفون.',
        enDesc: 'Diagnosis and surgical management of eyelid conditions.',
        pos: [0, 0.9, 1.0],
      },
    ],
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
    color: 0xddd6fe,
    hotspots: [
      {
        ar: 'سطح العين والدموع',
        en: 'Ocular Surface & Tear Film',
        arDesc: 'تقييم استقرار الطبقة الدمعية وصحة سطح العين لوضع خطة علاجية مناسبة.',
        enDesc: 'Assessing tear film stability and ocular surface health for tailored treatment.',
        pos: [0, 0.2, 1.45],
      },
    ],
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
