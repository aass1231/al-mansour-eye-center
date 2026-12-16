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
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrCbiCFWfYfwj3igP62nqvwyiUeZh8s49aIWANo7uQbWdOMBithUECi51E_XjMDFydVK3GLZPnCknieALDNh0i3Dm6glTJYAps6CLH-ouLvzw5yBi5Apbxh3anlBMe2WZzx-UoswFwa41DMFSdfBS3E1azcLvsawxs5ygb24G2p0NjB0Z2aOzEc5ejmREPXzubs1vylvND6tyB37abUFXg8N5JThdICMzGhiVMufmuEn1LH5ytAs-8HyEUk',
  videoPoster:
    'https://lh3.googleusercontent.com/aida/ALJJyrDcbZPclGB5XseW0vVcmDn16jfUY0sV2Tbw7gIoqnQlo-ES_1bj3k32bWlHlG71Y1SRSFNKnUw7eAm5SuQF313yw15V7EGKt9ijqWoDysZkKEC-r3WwZKDNQI9ZmlPGO59cM54fWB_aY8Ne8cLZRfxLKipp6cIrLlKfBoSEGmBbYr9axrWEcU6tVwhGXlFhXpWhENhV01WaeAenMq--BkXwW0fODWDYmJQ-dGDIYe27rBO9ZS0f',
  eyeExam:
    'https://lh3.googleusercontent.com/aida/ALJJyrBAiVvK_dYRn-f6EDtPTKdm0PDJLQxbIg0thV95fWQZ7FQZqxYQYgodwFDdHF1OhIeL8bLDCNgONSpwripGvi7cVWCd6k37gkDe60tyDanU4zliDZastN5aVOCx6Zxk31mlioBsYt-i33po8BqPPKP9ykc5x9QqFB9Fm8Tnal-kLRkZMUS3ZIijALelR0xzKEu2kFThzOajDCIqqQwqxVtY6bjVf2_Om1ONyXCOHQIyk_ttnWx0no55',
  cataract:
    'https://lh3.googleusercontent.com/aida/ALJJyrAr4aW0ZG5BkvyeyGnyvg377kwrsnsEWwa8P7jahtlT6I4uMxfizUU0mSQdxGBqU8VX40fOc8wZeYCUM3GGGMnSC7VQwxkDrDu0ujONbAczLxWrktekKJiduUx01PWX7hWRDVsaMfBXrm9lB1IzlZPU-DtTShuvYh4ZAQ1IxYwkQR_IX2chEP9VX_QoZllQtnH3rap4lquGY7siG4W7pKc9MmXOoVFrVXkH_jbo14ysxtVd2nhS1TQ',
  visionCorrection:
    'https://lh3.googleusercontent.com/aida/ALJJyrDqGexG7jWHTQPzmRKqecsiLBDuqnVTHR66xLQi7v8TE_zvqCGoQdStknhTDCnMAf6Dgf1xgOJVwGt_GNPjv2gH3PsXGfXmdASC6yqHJZgqteLrnRViTljpn00_iib92p7d66-OIFUvLjIQmLfu7SJb3Q8Vh9GhYN4UXeD1UB4aL4i04xJJFDxor0Ry0QGS5sVbdVwTxUL4K-Wiv6V_cr5RRwZYe2WxFqh16OLAGoVbXjqZIiRS1VVjRm-v6vZnzBu1',
  retina:
    'https://lh3.googleusercontent.com/aida/ALJJyrAQ4xxdOx55YvUvWT915xUoF2RbYRBsMTo2aZ6VnijtvVORI32tcJgLQNrLyMrmVLupgNAvOqXueCAT6XxkhhOcvoOdTQqlfQNbCV-fIjFt3EV9mjtPsTdLl2CxmhE2S2zIhXiDZV6nI9w-TvQRkoAVSUsSDpGuV2QJ8v0f6pt1CXav5HMQVgc6wEkcBnjv4Y1cxKWQpaHiCwmeynv9LB-22XkAvsgSP95b3YysV8NB5EZe-ri0',
  eyelidCare:
    'https://lh3.googleusercontent.com/aida/ALJJyrAxgcqgwzjp4PzSLyuiQlUm3a5jtk9C0gejqqSve5xDa-ve9LzCL_yVTnuMbFeKjfKzmvwKOF3P9Q_qosIaeMj1z2gAi3mpKeQw47bG4gziCOjFD9XOA0pAHLhSmHfVDkFZkYcJqFODbw0KPqh0wgXc3g1rfGeAF1hF6LqTk73CO67W6OsXRrB21A0UDhPcmz8GI6NXS7YV8wK1rgqXsg4eIPCkT2XcJK3sRy4H6jPsVTITHIQwCbOM6Bw9',
  dryEye:
    'https://lh3.googleusercontent.com/aida/ALJJyrB-R5dVyQJUQtP1CvdwqSSD4ghlw9FVhaoex7YNIEy9fk3sfqSl2ty-gyAXIayrNFKFsE3TxjqT5DTLE6naU8OE8m1hWjf9UFm_j-P3LU2Q3ZRgQIItWBADImOI8e8vra7FFb6xeF14bTdpflQyd903LNbWgNClo3Gm6TyKBxSHbSLVeh7N-AudQsijFgaOhmqK7k9yRY9cZVq10WlMOYgfpJHHyJYcVXKu52o6bpEa4PTR2Nxonw',
  technologyOptics:
    'https://lh3.googleusercontent.com/aida/ALJJyrB_D0mseeR2LtCTijDCS_kfI5s-XERUD1P3bBL-g_hvHWzOfpod5aadGxtVMBw41E9yzP66qEgE9RP35PLG-O5hWccY7KFfzXxKnOXVhKrTKAla9GKYx6EFi3on2-vt8QZZbUVG4uQWL7Loezp11w-bu7VYbclnBFliCw1WwTp-DulbwH4rUihKq4Z-gAlTunlWs98PYbf7BsWvqTF2bKZa4u6RDNw8swC1ty3mMKUWA-0Ava03hjnz5kUydDnnUVB4',
  clinicArchitecture:
    'https://lh3.googleusercontent.com/aida/ALJJyrBMY7_W0bqf5KWkZjwccWGzoWinHk-7U5fbmdmwwL5idMPONxC3S9vaJZP9ELFylCW75uG-H_M8xjJJyd61AyWCjCN7mW5431W62YLAeUw60-NxaTCuks5Xan0BAR4wfB9uY9zYVVIoTZC4cYHtHRbliIC1DADBpsNiAin-DvofSaTZBKIqccx40crhTK_Yu3n-C3_yQS59bRbWTMrMU5hvg8ZocMAGxqI62bcVYR38ZBuGNqkmg7NHZp3rs4_aEbZZ4zk',
} as const;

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
