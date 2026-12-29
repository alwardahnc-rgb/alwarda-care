/* =====================================================================
   شركة الوردة البيضاء للتمريض المنزلي ورعاية كبار السن
   (شركة القاق والذيبة ومطر)
   Bilingual AR/EN controller + Interactive Coverage & Booking Map + Lightbox
   ===================================================================== */

const PHONE_MAIN = "962799456382";
const PHONE_PSYCH = "962772311193";
const PHONE_EQUIP = "962777427166";
const EMAIL_ADDR = "alwarda.hnc@gmail.com";

// Shmeisani (near The Specialty Hospital), Amman HQ
const HQ = {
  lat: 31.9786,
  lng: 35.9006,
};

const SERVICE_HUBS = [
  { key: "amman", lat: 31.9786, lng: 35.9006, radiusKm: 20, zoom: 12, ar: "عمّان", en: "Amman" },
  { key: "zarqa", lat: 32.0728, lng: 36.088, radiusKm: 14, zoom: 12, ar: "الزرقاء", en: "Zarqa" },
  { key: "salt", lat: 32.0392, lng: 35.7272, radiusKm: 12, zoom: 12, ar: "السلط", en: "As-Salt" },
  { key: "madaba", lat: 31.7197, lng: 35.7939, radiusKm: 12, zoom: 12, ar: "مادبا", en: "Madaba" },
];

const I18N = {
  ar: {
    pageTitle: "تمريض منزلي، رعاية كبار السن وعلاج نفسي منزلي 24/7 في عمّان | الوردة البيضاء",
    pageDesc: "شركة الوردة البيضاء للتمريض المنزلي ورعاية كبار السن في الشميساني، عمّان (مرخصة من وزارة الصحة). خدمات 24/7، زيارة تمريضية يومية 300 دينار شهرياً، جلسات علاج نفسي منزلية مع د. يوسف خضر، علاج وريدي، غيار جروح، وأجهزة أكسجين وأسرة طبية.",
    skip: "انتقل إلى المحتوى",
    brandShort: "الوردة البيضاء",
    brandFull: "شركة الوردة البيضاء للتمريض المنزلي ورعاية كبار السن",
    brandTag: "للتمريض المنزلي ورعاية كبار السن",
    navServices: "خدماتنا",
    navPsych: "العلاج النفسي",
    navEquipment: "الأجهزة والعروض",
    navTeam: "الفريق والإدارة",
    navGuides: "دليل التوعية",
    navBooking: "احجز بالخريطة",
    navContact: "تواصل معنا",
    callNow: "اتصل الآن",
    heroEyebrow: "مرخصة من وزارة الصحة الأردنية · خدمة 24/7",
    heroTitle: "شركة الوردة البيضاء للتمريض المنزلي ورعاية كبار السن",
    heroLead: "رعاية تمريضية متخصصة ورحيمة لكبار السن والمرضى في راحة منازلهم، بالإضافة لجلسات العلاج النفسي المنزلية بسرّية تامة وتوفير أجهزة وأسطوانات الأكسجين والأسرة الطبية من الشميساني إلى جميع مناطق عمّان والمحافظات القريبة.",
    heroCtaBook: "احجز زيارة أو جهاز بالخريطة",
    heroCtaWa: "واتساب مباشر",
    factHoursLabel: "ساعات العمل",
    factHoursVal: "24 ساعة / 7 أيام",
    factBaseLabel: "المقر الرئيسي",
    factBaseVal: "الشميساني، عمّان",
    factPhoneLabel: "الرقم الرئيسي",
    heroCaption: "نغطي جميع مناطق عمّان، الزرقاء، السلط، ومادبا",
    heroCheckArea: "تحقق من منطقتك ←",
    servicesKicker: "خدماتنا الطبية والتمريضية",
    servicesTitle: "رعاية منزلية متكاملة على مدار الساعة",
    servicesDesc: "اختر الخدمة المناسبة لطلبها مباشرة عبر نموذج الحجز وتحديد موقعك على الخريطة.",
    requestService: "اطلب الخدمة",
    s1Title: "التمريض المنزلي (24/7)",
    s1Desc: "زيارات بالساعة أو مناوبات يومية (8، 12، 24 ساعة) وإقامة كاملة لمتابعة العلامات الحيوية، تنظيم الأدوية، رعاية الجروح والتقرحات، ومتابعة الحالات المزمنة وما بعد العمليات.",
    s2Title: "رعاية كبار السن ومرافقة المرضى",
    s2Desc: "مرافقة ورعاية شاملة لكبار السن باهتمام وأمان مع الحفاظ على الكرامة والراحة النفسية والجسدية في المنزل وأثناء المراجعات الطبية.",
    s3Title: "العلاج الوريدي والحقن والعناية بالجروح",
    s3Desc: "إعطاء الإبر والمحاليل الوريدية بإشراف مباشر من كادر تمريضي متخصص، بالإضافة لغيار الجروح والوقاية من تقرحات الفراش والقسطرة البولية.",
    s4Title: "أجهزة وأسطوانات الأكسجين والأسرة الطبية",
    s4Desc: "تأجير وبيع أجهزة تركيز الأكسجين، أسطوانات الأكسجين الطبية، والأسرة الطبية الكهربائية ومستلزمات العناية مع توصيل وتركيب فوري.",
    s5Title: "طبيب منزلي وعلاج طبيعي ومختبر",
    s5Desc: "تنسيق زيارات طبيب منزلي، جلسات علاج طبيعي وتأهيل بعد العمليات، وسحب عينات المختبر مباشرة من منزلكم.",
    s6Title: "إعادة التأهيل والتمارين التكيفية",
    s6Desc: "جلسات تأهيل بدني، مساج علاجي، وتمارين تكيفية وتصحيحية لكبار السن ومرضى ما بعد العمليات باستخدام أجهزة مساعدة مثل Medolight وVentMed BiPAP.",
    s7Title: "خدمة جديدة: الطب النفسي والعلاج النفسي المنزلي (بسرّية تامة)",
    s7Desc: "بإشراف الدكتور يوسف خضر – أخصائي الطب النفسي وعلاج الإدمان (سابقاً في مستشفى الرشيد). جلسات تقييم وعلاج نفسي خاصة داخل منزلكم في عمّان للقلق، الاكتئاب، اضطرابات النوم، وعلاج الإدمان.",
    s7Cta: "احجز بسرّية تامة",
    psychKicker: "خدمة جديدة · خصوصية وراحة بال",
    psychTitle: "الرعاية النفسية المتخصصة توصلك لبيتك",
    psychDesc: "نرحّب بانضمام الدكتور يوسف خضر – أخصائي الطب النفسي وعلاج الإدمان (سابقاً في مستشفى الرشيد) إلى فريق شركة الوردة البيضاء لتوفير جلسات خاصة للعلاج النفسي المنزلية داخل منزلكم في عمّان بأعلى درجات السرّية والاحترافية.",
    psychPoint1: "جلسات تقييم وعلاج نفسي منزلية خاصة لكبار السن، المرضى، وأفراد العائلة",
    psychPoint2: "متابعة حالات القلق، الاكتئاب، اضطرابات النوم، وعلاج الإدمان ضمن بيئة منزلية آمنة ومريحة",
    psychPoint3: "خبرة طبية موثوقة تحفظ خصوصية المريض وتخفّف عناء وتوتر مراجعة العيادات",
    psychWaBtn: "حجز سري عبر واتساب: 0772311193",
    offerKicker: "باقة شهرية متكاملة",
    offerTitle: "زيارة تمريضية يومية إلى منزلك",
    offerPriceNum: "300",
    offerPriceUnit: "دينار شهرياً فقط",
    offerDesc: "باقة عملية ومريحة للعائلات التي تحتاج متابعة يومية ثابتة وموثوقة في المنزل داخل عمّان انطلاقاً من فرعنا في الشميساني.",
    offerPoint1: "كادر تمريضي ذكوري متخصص ومؤهل",
    offerPoint2: "عناية شخصية يومية ومراقبة العلامات الحيوية",
    offerPoint3: "مرونة في المواعيد مع إشراف طبي وتمريضي مستمر",
    offerCta: "احجز باقة الزيارة اليومية",
    eqKicker: "الأجهزة والمستلزمات الطبية",
    eqTitle: "تأجير وتوصيل وتركيب الأجهزة الطبية المنزلية",
    eqDesc: "نوفر حلولاً متكاملة لرعاية المريض داخل البيت، من أجهزة وأسطوانات الأكسجين والأسرة الطبية للبيع أو التأجير مع التوصيل والتركيب الفوري، إلى أجهزة علاجية وتنفسية مساعدة مثل Medolight وVentMed BiPAP.",
    eqPoint1: "أجهزة تركيز الأكسجين (Oxygen Concentrators) وأسطوانات الأكسجين الطبية",
    eqPoint2: "أسرة طبية كهربائية وفرشات مانعة للتقرحات ومستلزمات تقويمية",
    eqPoint3: "رعاية مدعومة بأجهزة مساعدة مثل Medolight وVentMed BiPAP",
    eqCta: "اطلب جهازاً طبياً الآن",
    exKicker: "إعادة التأهيل والنشاط",
    exTitle: "تمارين تكيفية ومساج علاجي لكبار السن في المنزل",
    exDesc: "بإشراف متخصص معتمد بشهادة NASM في التدريب التكيفي والتمارين التصحيحية، نقدم جلسات تأهيل بدني ومساج علاجي وتمارين آمنة لكبار السن ومرضى ما بعد العمليات داخل منازلهم.",
    exPoint1: "تمارين تكيفية وتصحيحية تناسب حالة كل مريض",
    exPoint2: "جلسات تأهيل بدني ومساج علاجي لما بعد العمليات",
    exPoint3: "تُنفذ بخصوصية تامة وراحة كاملة داخل البيت",
    exCta: "احجز جلسة تأهيل وتمارين",
    teamKicker: "الخبرة والقيادة",
    teamTitle: "الإدارة والكادر الطبي القيادي",
    teamDesc: "شركة الوردة البيضاء للخدمات الطبية والتمريض المنزلي (مسجلة تحت شركة القاق والذيبة ومطر)",
    t1Name: "أحمد رياض القاق",
    t1Role: "المدير التنفيذي",
    t1Bio: "ممرض بخبرة 15 عاماً في التمريض السريري والميداني والمنزلي، حاصل على شهادة NASM في التدريب التكيفي والتمارين التصحيحية.",
    t2Name: "العقيد المتقاعد عزيزة مطر",
    t2Role: "المدير العام",
    t2Bio: "مديرة التمريض السابقة في مدينة الحسين الطبية / الخدمات الطبية الملكية.",
    t3Name: "رامي إبراهيم",
    t3Role: "مدير العلاقات العامة ومدير التمريض",
    t3Bio: "متخصص في العلاج الوريدي والحقن والرعاية التمريضية المنزلية.",
    t4Name: "الدكتور يوسف خضر",
    t4Role: "أخصائي الطب النفسي وعلاج الإدمان",
    t4Bio: "سابقاً في مستشفى الرشيد. يقدم جلسات تقييم وعلاج نفسي منزلية خاصة بسرّية تامة لحالات القلق، الاكتئاب، اضطرابات النوم، وعلاج الإدمان.",
    teamWa: "واتساب",
    teamWaConfidential: "واتساب سري",
    guidesKicker: "مكتبة التوعية وبرامج الرعاية",
    guidesTitle: "دليل الوقاية من تقرحات الفراش ونشراتنا",
    guidesDesc: "اضغط على أي بطاقة لعرضها بالحجم الكامل وقراءة الإرشادات والتفاصيل بوضوح.",
    guideSub1: "دليل الوقاية من تقرحات الفراش لكبار السن",
    gCap1: "مقدمة الدليل",
    gCap2: "التقليب كل ساعتين",
    gCap3: "جلد نظيف وجاف",
    gCap4: "علامات الإنذار المبكر",
    gCap5: "رعاية على مدار الساعة",
    guideSub2: "برامج الرعاية والأجهزة المتوفرة",
    fCap1: "تأجير وتوصيل الأجهزة الطبية",
    fCap2: "برامج الرعاية بعد الخروج من المستشفى",
    fCap3: "نظرة شاملة على خدماتنا",
    stepsKicker: "خطوات بسيطة",
    stepsTitle: "كيف تصلكم خدمتنا؟",
    step1Title: "حدد الخدمة وموقعك على الخريطة",
    step1Desc: "اختر نوع الرعاية أو الجهاز وضع الدبوس على موقع المنزل أو اضغط زر تحديد موقعي تلقائياً.",
    step2Title: "أرسل الطلب مباشرة عبر واتساب",
    step2Desc: "تُجهَّز رسالتك تلقائياً مع رابط موقعك الدقيق على خرائط جوجل لنرد عليك بسرعة ونؤكد التفاصيل.",
    step3Title: "وصول الكادر أو الجهاز لمنزلك",
    step3Desc: "يصلكم الفريق المختص أو الجهاز المطلوب إلى باب البيت في الوقت المتفق عليه مع متابعة مستمرة.",
    bookKicker: "الحجز الذكي ومناطق التغطية",
    bookTitle: "حدد موقعك على الخريطة واحجز زيارتك",
    bookDesc: "نخدم جميع مناطق عمّان (انطلاقاً من الشميساني)، بالإضافة إلى الزرقاء والسلط ومادبا على مدار 24 ساعة. عند إرسال الطلب سيُرفق رابط موقعك مباشرة ليفتح على Google Maps.",
    cityAmman: "عمّان (الشميساني)",
    cityZarqa: "الزرقاء",
    citySalt: "السلط",
    cityMadaba: "مادبا",
    locateMe: "موقعي الحالي",
    mapHint: "اضغط على أي مكان في الخريطة أو اسحب الدبوس لتحديد موقع المنزل بدقة.",
    openPinGmaps: "معاينة الدبوس في Google Maps",
    openHqGmaps: "موقع المقر في Google Maps",
    formTitle: "تفاصيل الطلب",
    formSubtitle: "املأ البيانات وسنحوّل الطلب فوراً إلى رسالة واتساب مرتبة وجاهزة للإرسال.",
    labelService: "نوع الخدمة المطلوبة",
    optNursing: "التمريض المنزلي (مناوبات 8 / 12 / 24 ساعة أو زيارة سريعة)",
    optDaily300: "باقة الزيارة التمريضية اليومية (300 دينار شهرياً)",
    optPsychiatry: "جلسة تقييم أو علاج نفسي منزلية (د. يوسف خضر – سرّية تامة)",
    optElderly: "رعاية كبار السن ومرافقة المرضى",
    optWounds: "العلاج الوريدي والحقن والعناية بالجروح والقسطرة",
    optExercise: "إعادة التأهيل والمساج العلاجي والتمارين التكيفية",
    optEquipment: "تأجير أو بيع أجهزة وأسطوانات أكسجين / أسرة طبية / Medolight / VentMed BiPAP",
    optDoctor: "زيارة طبيب منزلي / علاج طبيعي / سحب عينات مختبر",
    psychFormNote: "يُحوَّل طلب العلاج النفسي مباشرة وبسرّية تامة إلى الرقم المخصّص للحجوزات النفسية: 0772311193.",
    equipFormNote: "لتوصيل وتركيب الأجهزة الطبية بسرعة يمكنك أيضاً الاتصال مباشرة على خط الأجهزة: 0777427166.",
    labelShift: "نظام التمريض / المدة",
    shiftVisit: "زيارة تمريضية سريعة",
    shift8: "مناوبة 8 ساعات",
    shift12: "مناوبة 12 ساعة",
    shift24: "مناوبة / إقامة 24 ساعة",
    labelName: "الاسم",
    phName: "مثال: أحمد علي",
    labelPhone: "رقم الهاتف",
    labelAddress: "المنطقة / أقرب معلم / رقم البناية",
    phAddress: "مثال: الشميساني – قرب شارع الثقافة، عمارة 12",
    labelNotes: "ملاحظات إضافية (اختياري)",
    phNotes: "اذكر حالة المريض باختصار أو نوع الجهاز المطلوب...",
    submitWa: "إرسال الطلب مع الموقع عبر واتساب",
    submitWaPsych: "إرسال طلب العلاج النفسي بسرّية (0772311193)",
    sendEmail: "إرسال بالبريد الإلكتروني",
    copyOrder: "نسخ ملخص الطلب",
    contactKicker: "المقر الرئيسي والتواصل",
    contactTitle: "تواصل معنا في أي وقت على مدار 24 ساعة",
    cAddrLabel: "المقر الرئيسي",
    cAddrVal: "الشميساني – قرب المستشفى التخصصي، عمّان، الأردن",
    cPhoneLabel: "الرقم الرئيسي وخط الأجهزة",
    cPsychLabel: "حجز العلاج النفسي المنزلي (سرّية تامة)",
    cEmailLabel: "البريد الإلكتروني",
    cHoursLabel: "أوقات العمل والترخيص",
    cHoursVal: "خدمة 24/7 • مرخصة من وزارة الصحة الأردنية",
    cAreasLabel: "مناطق التغطية",
    cAreasVal: "جميع مناطق عمّان · الزرقاء · السلط · مادبا",
    waBtn: "محادثة واتساب",
    directionsBtn: "الاتجاهات على الخريطة",
    footerLinksTitle: "روابط سريعة",
    footerContactTitle: "تواصل مباشر",
    footerLicense: "الشميساني – قرب المستشفى التخصصي، عمّان • مرخصة من وزارة الصحة الأردنية",
    footerAbout: "رعاية تمريضية وطبية ونفسية منزلية بإنسانية ومهنية عالية، مع توفير الأجهزة والمستلزمات الطبية في جميع مناطق عمّان والمحافظات القريبة.",
    copyright: "© 2026 شركة الوردة البيضاء للخدمات الطبية والتمريض المنزلي (شركة القاق والذيبة ومطر).",
    footerAreas: "نخدم: عمّان · الزرقاء · السلط · مادبا",
    fabWa: "واتساب 24/7",
    hqPopup: "المقر الرئيسي: شركة الوردة البيضاء (الشميساني – قرب المستشفى التخصصي)",
    pinPopup: "موقع الزيارة المختار",
    covInside: (city, km) => `ضمن نطاق التغطية: ${city} (حوالي ${km} كم من المقر الرئيسي)`,
    covOutside: (km) => `خارج النطاق الأساسي (${km} كم من عمّان) — أرسل الطلب وسنؤكد الإمكانية مباشرة`,
    locLoading: "جاري تحديد موقعك...",
    locError: "تعذر تحديد موقعك تلقائياً. يمكنك الضغط على الخريطة لوضع الدبوس.",
    locSuccess: "تم تحديد موقعك على الخريطة بنجاح",
    copied: "تم نسخ ملخص الطلب",
    copyFail: "تعذر النسخ تلقائياً",
    serviceSelectedToast: "تم اختيار الخدمة — حدد موقعك وأرسل الطلب",
    toggleLabel: "EN",
  },
  en: {
    pageTitle: "Home Nursing, Elderly Care & Home Psychiatry 24/7 in Amman | Al Warda Al Baeda",
    pageDesc: "Al Warda Al Baeda for Medical Services & Home Nursing in Shmeisani, Amman (MOH licensed). 24/7 nursing, 300 JOD/month daily visit package, private home psychiatry with Dr. Yousef Khader, IV therapy, wound care, oxygen & medical beds.",
    skip: "Skip to content",
    brandShort: "Al Warda Al Baeda",
    brandFull: "Al Warda Al Baeda Home Nursing & Elderly Care",
    brandTag: "Home Nursing & Elderly Care",
    navServices: "Services",
    navPsych: "Psychiatry",
    navEquipment: "Equipment & Offers",
    navTeam: "Team",
    navGuides: "Guides",
    navBooking: "Map Booking",
    navContact: "Contact",
    callNow: "Call Now",
    heroEyebrow: "Licensed by the Jordan Ministry of Health · 24/7 Service",
    heroTitle: "Al Warda Al Baeda Home Nursing & Elderly Care",
    heroLead: "Compassionate, specialized home nursing care for seniors and patients, confidential home psychiatric therapy sessions, and oxygen/medical bed delivery from Shmeisani across Amman and nearby governorates.",
    heroCtaBook: "Book Visit or Equipment on Map",
    heroCtaWa: "WhatsApp Us",
    factHoursLabel: "Availability",
    factHoursVal: "24 Hours / 7 Days",
    factBaseLabel: "Headquarters",
    factBaseVal: "Shmeisani, Amman",
    factPhoneLabel: "Main Line",
    heroCaption: "Serving all of Amman, Zarqa, As-Salt & Madaba",
    heroCheckArea: "Check your area →",
    servicesKicker: "Our Medical & Nursing Services",
    servicesTitle: "Comprehensive 24/7 care inside your home",
    servicesDesc: "Choose a service below to pre-fill the booking form and pin your location on the map.",
    requestService: "Request Service",
    s1Title: "Home Nursing (24/7)",
    s1Desc: "Hourly visits, flexible 8, 12, or 24-hour shifts, and full live-in care for vital signs monitoring, medication management, wound care, and chronic or post-surgical recovery.",
    s2Title: "Elderly Care & Companionship",
    s2Desc: "Attentive, dignified daily support for older adults safeguarding both physical comfort and emotional well-being at home and during medical visits.",
    s3Title: "IV Therapy, Injections & Wound Care",
    s3Desc: "Injections and intravenous infusions under specialized nursing supervision, alongside sterile wound dressing, bedsore prevention, and catheter care.",
    s4Title: "Oxygen Concentrators, Cylinders & Beds",
    s4Desc: "Rental and sale of oxygen concentrators, medical oxygen cylinders, electric medical beds, and home healthcare supplies with fast delivery and setup.",
    s5Title: "Home Doctor, Physio & Lab",
    s5Desc: "Coordinated home doctor visits, physical therapy rehabilitation sessions, and at-home laboratory sample collection.",
    s6Title: "Rehabilitation & Adaptive Exercise",
    s6Desc: "Physical rehabilitation, therapeutic massage, and adaptive corrective exercises for seniors and post-op patients using assistive devices such as Medolight and VentMed BiPAP.",
    s7Title: "New: Confidential Home Psychiatry & Therapy",
    s7Desc: "Led by Dr. Yousef Khader — Psychiatry & Addiction Specialist (formerly at Al-Rasheed Hospital). Private at-home evaluation and therapy in Amman for anxiety, depression, sleep disorders, and addiction recovery.",
    s7Cta: "Book Confidentially",
    psychKicker: "New Service · Privacy & Peace of Mind",
    psychTitle: "Specialized mental health care, right at home",
    psychDesc: "We welcome Dr. Yousef Khader — Psychiatry & Addiction Specialist (formerly at Al-Rasheed Hospital) to Al Warda Al Baeda, providing private, confidential home psychiatric sessions in Amman with the highest standards of professionalism.",
    psychPoint1: "Private at-home psychiatric evaluation and therapy for seniors, patients, and family members",
    psychPoint2: "Ongoing care for anxiety, depression, sleep disorders, and addiction in a safe, familiar home setting",
    psychPoint3: "Trusted medical expertise protecting patient privacy and sparing the stress of clinic visits",
    psychWaBtn: "Confidential WhatsApp: 0772311193",
    offerKicker: "Monthly Care Package",
    offerTitle: "Daily Home Nursing Visit",
    offerPriceNum: "300",
    offerPriceUnit: "JOD / month only",
    offerDesc: "A reliable, convenient monthly plan for families seeking consistent daily nursing follow-up across Amman from our Shmeisani branch.",
    offerPoint1: "Qualified, specialized male nursing staff",
    offerPoint2: "Personal daily care & vital signs monitoring",
    offerPoint3: "Flexible scheduling with continuous clinical supervision",
    offerCta: "Book the Daily Visit Plan",
    eqKicker: "Medical Equipment & Supplies",
    eqTitle: "Rental, delivery & setup of home medical devices",
    eqDesc: "Complete in-home equipment solutions — from oxygen concentrators, medical oxygen cylinders, and electric medical beds to supportive devices such as Medolight and VentMed BiPAP.",
    eqPoint1: "Oxygen concentrators & medical oxygen cylinders",
    eqPoint2: "Electric medical beds, anti-bedsore mattresses & orthopedic supplies",
    eqPoint3: "Supportive care devices including Medolight and VentMed BiPAP",
    eqCta: "Request Medical Equipment",
    exKicker: "Rehabilitation & Active Aging",
    exTitle: "Adaptive exercise & therapeutic massage at home",
    exDesc: "Guided by a NASM-certified specialist in adaptive training and corrective exercise, we deliver safe rehabilitation sessions, therapeutic massage, and senior fitness programs inside the home.",
    exPoint1: "Adaptive & corrective exercises tailored to each patient",
    exPoint2: "Rehabilitation and therapeutic massage for post-surgery recovery",
    exPoint3: "Conducted privately and comfortably right inside your home",
    exCta: "Book a Rehab & Exercise Session",
    teamKicker: "Experience & Leadership",
    teamTitle: "Management & Medical Leadership",
    teamDesc: "Al Warda Al Baeda for Medical Services & Home Nursing (registered under Al-Qaq, Al-Theebeh & Matar Co.)",
    t1Name: "Ahmad Riyad Al-Qaq",
    t1Role: "Chief Executive Officer",
    t1Bio: "Nurse with 15 years of clinical, field, and home nursing experience; NASM-certified in adaptive training and corrective exercise.",
    t2Name: "Ret. Col. Aziza Matar",
    t2Role: "General Manager",
    t2Bio: "Former Director of Nursing at King Hussein Medical City / Royal Medical Services.",
    t3Name: "Rami Ibrahim",
    t3Role: "PR & Nursing Director",
    t3Bio: "Specialist in IV therapy, injections, and home nursing care.",
    t4Name: "Dr. Yousef Khader",
    t4Role: "Psychiatry & Addiction Specialist",
    t4Bio: "Formerly at Al-Rasheed Hospital. Provides confidential at-home evaluation and therapy for anxiety, depression, sleep disorders, and addiction treatment.",
    teamWa: "WhatsApp",
    teamWaConfidential: "Confidential WA",
    guidesKicker: "Awareness Library & Programs",
    guidesTitle: "Bedsore Prevention Guide & Care Flyers",
    guidesDesc: "Tap any card to open it full-size and read all care tips clearly.",
    guideSub1: "Bedsore Prevention Guide for Seniors",
    gCap1: "Guide Overview",
    gCap2: "Turn Every 2 Hours",
    gCap3: "Clean & Dry Skin",
    gCap4: "Early Warning Signs",
    gCap5: "24/7 Prevention Care",
    guideSub2: "Care Programs & Available Equipment",
    fCap1: "Medical Equipment Rental & Delivery",
    fCap2: "Post-Hospital Discharge Programs",
    fCap3: "Services Overview",
    stepsKicker: "Simple Process",
    stepsTitle: "How to arrange care",
    step1Title: "Pick your service & drop a map pin",
    step1Desc: "Select the care or equipment needed and tap the map—or use your current location—to mark the home.",
    step2Title: "Send straight to WhatsApp",
    step2Desc: "Your request opens neatly formatted with a direct Google Maps link to your pin for instant confirmation.",
    step3Title: "Care team or equipment arrives",
    step3Desc: "Our nurses or delivery team arrive at the scheduled time with continuous follow-up support.",
    bookKicker: "Smart Map Booking",
    bookTitle: "Pin your location & request a visit",
    bookDesc: "Serving all of Amman (from Shmeisani), plus Zarqa, As-Salt, and Madaba 24/7. Submitting your form attaches a direct Google Maps link to the exact pin.",
    cityAmman: "Amman (Shmeisani)",
    cityZarqa: "Zarqa",
    citySalt: "As-Salt",
    cityMadaba: "Madaba",
    locateMe: "My Location",
    mapHint: "Click anywhere on the map or drag the pin to set your exact home location.",
    openPinGmaps: "View Pin on Google Maps",
    openHqGmaps: "View HQ on Google Maps",
    formTitle: "Request Details",
    formSubtitle: "Fill in a few details to prepare a ready-to-send WhatsApp message.",
    labelService: "Service Needed",
    optNursing: "Home nursing (8 / 12 / 24h shifts or quick visit)",
    optDaily300: "Daily nursing visit package (300 JOD / month)",
    optPsychiatry: "Private home psychiatry session (Dr. Yousef Khader – confidential)",
    optElderly: "Elderly care & companionship",
    optWounds: "IV therapy, injections, wound dressing & catheter care",
    optExercise: "Rehabilitation, therapeutic massage & adaptive exercise",
    optEquipment: "Oxygen concentrator / cylinder / medical bed / Medolight / BiPAP",
    optDoctor: "Home doctor / physiotherapy / lab tests",
    psychFormNote: "Psychiatry requests go directly and confidentially to our dedicated booking line: 0772311193.",
    equipFormNote: "For fast medical equipment delivery and setup, you can also call our equipment line directly: 0777427166.",
    labelShift: "Nursing Schedule",
    shiftVisit: "Quick nursing visit",
    shift8: "8-hour shift",
    shift12: "12-hour shift",
    shift24: "24-hour shift / live-in care",
    labelName: "Name",
    phName: "e.g. Ahmad Ali",
    labelPhone: "Phone Number",
    labelAddress: "Area / Landmark / Building",
    phAddress: "e.g. Shmeisani, near Culture St., Bldg 12",
    labelNotes: "Additional Notes (optional)",
    phNotes: "Brief patient condition or specific equipment needed...",
    submitWa: "Send Request & Location via WhatsApp",
    submitWaPsych: "Send Confidential Request (0772311193)",
    sendEmail: "Send via Email",
    copyOrder: "Copy Summary",
    contactKicker: "Headquarters & Contact",
    contactTitle: "Reach us anytime — open 24/7",
    cAddrLabel: "Headquarters",
    cAddrVal: "Shmeisani – near The Specialty Hospital, Amman, Jordan",
    cPhoneLabel: "Main Line & Equipment Line",
    cPsychLabel: "Home Psychiatry Booking (Confidential)",
    cEmailLabel: "Email",
    cHoursLabel: "Hours & Licensing",
    cHoursVal: "24/7 Service • Licensed by Jordan Ministry of Health",
    cAreasLabel: "Coverage Areas",
    cAreasVal: "All Amman Areas · Zarqa · As-Salt · Madaba",
    waBtn: "WhatsApp Chat",
    directionsBtn: "Get Directions",
    footerLinksTitle: "Quick Links",
    footerContactTitle: "Direct Contact",
    footerLicense: "Shmeisani – near The Specialty Hospital, Amman • Licensed by Jordan Ministry of Health",
    footerAbout: "Compassionate, professional home nursing, medical, and confidential psychiatric care, plus oxygen and supportive medical equipment across Amman and nearby governorates.",
    copyright: "© 2026 Al Warda Al Baeda for Medical Services & Home Nursing (Al-Qaq, Al-Theebeh & Matar Co.).",
    footerAreas: "Serving: Amman · Zarqa · As-Salt · Madaba",
    fabWa: "WhatsApp 24/7",
    hqPopup: "HQ: Al Warda Al Baeda (Shmeisani – near The Specialty Hospital)",
    pinPopup: "Selected Visit Location",
    covInside: (city, km) => `Within coverage area: ${city} (~${km} km from HQ)`,
    covOutside: (km) => `Outside primary zones (${km} km from Amman) — send your request and we will confirm availability`,
    locLoading: "Detecting your location...",
    locError: "Could not detect location automatically. Tap on the map to place your pin.",
    locSuccess: "Your location has been pinned on the map",
    copied: "Order summary copied",
    copyFail: "Could not copy automatically",
    serviceSelectedToast: "Service selected — pin your location and send",
    toggleLabel: "عربي",
  },
};

let currentLang = localStorage.getItem("alwarda_lang") === "en" ? "en" : "ar";
let selectedCoords = { lat: HQ.lat, lng: HQ.lng };
let detectedAreaText = "";
let map = null;
let hqMarker = null;
let patientMarker = null;
let toastTimer = null;

// Lightbox state
let lightboxItems = [];
let lightboxIndex = 0;

function t(key) {
  return I18N[currentLang][key] ?? I18N.ar[key] ?? key;
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
}

function distanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function findCoverage(lat, lng) {
  const fromHq = distanceKm(HQ.lat, HQ.lng, lat, lng);
  let matched = null;
  let best = Infinity;
  for (const hub of SERVICE_HUBS) {
    const d = distanceKm(hub.lat, hub.lng, lat, lng);
    if (d <= hub.radiusKm && d < best) {
      best = d;
      matched = hub;
    }
  }
  return { matched, fromHqKm: Math.max(0, Math.round(fromHq)) };
}

function updateCoverageUI() {
  const statusEl = document.getElementById("coverage-status");
  const msgEl = document.getElementById("coverage-message");
  const coordsEl = document.getElementById("coverage-coords");
  const gmapsPin = document.getElementById("pin-gmaps-link");

  const { lat, lng } = selectedCoords;
  const { matched, fromHqKm } = findCoverage(lat, lng);

  if (matched) {
    const cityName = currentLang === "ar" ? matched.ar : matched.en;
    detectedAreaText = cityName;
    statusEl.classList.remove("warn");
    msgEl.textContent = t("covInside")(cityName, fromHqKm);
    document.querySelectorAll(".city-chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.city === matched.key);
    });
  } else {
    detectedAreaText = currentLang === "ar" ? "خارج النطاق الأساسي" : "Outside primary zone";
    statusEl.classList.add("warn");
    msgEl.textContent = t("covOutside")(fromHqKm);
    document.querySelectorAll(".city-chip").forEach((chip) => chip.classList.remove("active"));
  }

  coordsEl.textContent = `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
  gmapsPin.href = `https://www.google.com/maps?q=${lat.toFixed(6)},${lng.toFixed(6)}`;
}

function initMap() {
  if (typeof L === "undefined") return;

  map = L.map("booking-map", {
    center: [HQ.lat, HQ.lng],
    zoom: 11,
    scrollWheelZoom: false,
  });

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: "&copy; OpenStreetMap",
  }).addTo(map);

  SERVICE_HUBS.forEach((hub) => {
    L.circle([hub.lat, hub.lng], {
      radius: hub.radiusKm * 1000,
      color: "#1a5f61",
      weight: 1.5,
      opacity: 0.45,
      fillColor: "#1a5f61",
      fillOpacity: 0.08,
    }).addTo(map);
  });

  const hqIcon = L.divIcon({
    className: "hq-pin",
    html: `<div style="width:16px;height:16px;border-radius:50%;background:#133e40;border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.3);"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });

  hqMarker = L.marker([HQ.lat, HQ.lng], { icon: hqIcon }).addTo(map).bindPopup(t("hqPopup"));

  patientMarker = L.marker([selectedCoords.lat, selectedCoords.lng], {
    draggable: true,
    title: t("pinPopup"),
  })
    .addTo(map)
    .bindPopup(t("pinPopup"));

  patientMarker.on("dragend", () => {
    const pos = patientMarker.getLatLng();
    selectedCoords = { lat: pos.lat, lng: pos.lng };
    updateCoverageUI();
  });

  map.on("click", (e) => {
    setPatientPin(e.latlng.lat, e.latlng.lng);
  });

  updateCoverageUI();
}

function setPatientPin(lat, lng, zoom) {
  selectedCoords = { lat, lng };
  if (patientMarker) {
    patientMarker.setLatLng([lat, lng]);
  }
  if (map && zoom) {
    map.setView([lat, lng], zoom, { animate: true });
  } else if (map) {
    map.panTo([lat, lng], { animate: true });
  }
  updateCoverageUI();
}

function updateServiceUI() {
  const val = document.getElementById("service-select").value;
  const shiftGroup = document.getElementById("shift-group");
  const noteEl = document.getElementById("service-note");
  const submitLabel = document.getElementById("submit-wa-label");

  shiftGroup.classList.toggle("hidden", val !== "nursing");

  if (val === "psychiatry") {
    noteEl.textContent = t("psychFormNote");
    noteEl.classList.remove("hidden");
    submitLabel.textContent = t("submitWaPsych");
  } else if (val === "equipment") {
    noteEl.textContent = t("equipFormNote");
    noteEl.classList.remove("hidden");
    submitLabel.textContent = t("submitWa");
  } else {
    noteEl.classList.add("hidden");
    submitLabel.textContent = t("submitWa");
  }
}

function getOrderTargetPhone() {
  const val = document.getElementById("service-select").value;
  return val === "psychiatry" ? PHONE_PSYCH : PHONE_MAIN;
}

function getOrderSummary() {
  const serviceEl = document.getElementById("service-select");
  const shiftEl = document.getElementById("shift-select");
  const name = document.getElementById("patient-name").value.trim();
  const phone = document.getElementById("patient-phone").value.trim();
  const address = document.getElementById("address-note").value.trim();
  const notes = document.getElementById("order-notes").value.trim();

  const serviceText = serviceEl.options[serviceEl.selectedIndex].textContent.trim();
  const shiftText = serviceEl.value === "nursing" ? shiftEl.options[shiftEl.selectedIndex].textContent.trim() : "";
  const gmapsLink = `https://www.google.com/maps?q=${selectedCoords.lat.toFixed(6)},${selectedCoords.lng.toFixed(6)}`;

  if (currentLang === "ar") {
    const intro =
      serviceEl.value === "psychiatry"
        ? "السلام عليكم، أرغب بحجز جلسة علاج نفسي منزلية بسرّية تامة مع الدكتور يوسف خضر (الوردة البيضاء):"
        : "السلام عليكم، أرغب بطلب خدمة من شركة الوردة البيضاء للتمريض المنزلي ورعاية كبار السن:";
    const lines = [intro, `• الخدمة: ${serviceText}`];
    if (shiftText) lines.push(`• النظام/المدة: ${shiftText}`);
    if (name) lines.push(`• الاسم: ${name}`);
    if (phone) lines.push(`• الهاتف: ${phone}`);
    if (detectedAreaText) lines.push(`• المنطقة: ${detectedAreaText}`);
    if (address) lines.push(`• العنوان/المعلم: ${address}`);
    if (notes) lines.push(`• ملاحظات: ${notes}`);
    lines.push(`• الموقع على Google Maps: ${gmapsLink}`);
    return lines.join("\n");
  }

  const intro =
    serviceEl.value === "psychiatry"
      ? "Hello, I would like to confidentially book a home psychiatry session with Dr. Yousef Khader (Al Warda Al Baeda):"
      : "Hello, I would like to request a service from Al Warda Al Baeda Home Nursing & Elderly Care:";
  const lines = [intro, `• Service: ${serviceText}`];
  if (shiftText) lines.push(`• Schedule: ${shiftText}`);
  if (name) lines.push(`• Name: ${name}`);
  if (phone) lines.push(`• Phone: ${phone}`);
  if (detectedAreaText) lines.push(`• Area: ${detectedAreaText}`);
  if (address) lines.push(`• Address / Landmark: ${address}`);
  if (notes) lines.push(`• Notes: ${notes}`);
  lines.push(`• Google Maps Location: ${gmapsLink}`);
  return lines.join("\n");
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("alwarda_lang", lang);

  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";

  document.getElementById("page-title").textContent = t("pageTitle");
  document.getElementById("page-desc").setAttribute("content", t("pageDesc"));
  document.getElementById("lang-toggle").textContent = t("toggleLabel");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = I18N[lang][key];
    if (typeof val === "string") {
      el.textContent = val;
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    const val = I18N[lang][key];
    if (typeof val === "string") {
      el.setAttribute("placeholder", val);
    }
  });

  if (hqMarker) hqMarker.setPopupContent(t("hqPopup"));
  if (patientMarker) patientMarker.setPopupContent(t("pinPopup"));

  const toastEl = document.getElementById("toast");
  if (toastEl) toastEl.classList.remove("show");

  updateServiceUI();
  updateCoverageUI();
}

function openLightbox(items, index) {
  lightboxItems = items;
  lightboxIndex = index;
  renderLightbox();
  const modal = document.getElementById("lightbox");
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const modal = document.getElementById("lightbox");
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

function renderLightbox() {
  if (!lightboxItems.length) return;
  const item = lightboxItems[lightboxIndex];
  const img = document.getElementById("lightbox-img");
  const cap = document.getElementById("lightbox-caption");
  const prev = document.getElementById("lightbox-prev");
  const next = document.getElementById("lightbox-next");
  img.src = item.src;
  img.alt = item.caption || "";
  cap.textContent = item.caption || "";
  const showNav = lightboxItems.length > 1;
  prev.style.display = showNav ? "grid" : "none";
  next.style.display = showNav ? "grid" : "none";
}

function initLightbox() {
  const allTriggerNodes = Array.from(document.querySelectorAll("[data-lightbox-src]"));
  allTriggerNodes.forEach((node) => {
    node.addEventListener("click", () => {
      const group = node.getAttribute("data-lightbox-group");
      const groupNodes = group
        ? allTriggerNodes.filter((n) => n.getAttribute("data-lightbox-group") === group)
        : [node];
      const items = groupNodes.map((n) => ({
        src: n.getAttribute("data-lightbox-src"),
        caption: n.getAttribute("data-lightbox-caption") || "",
      }));
      const idx = Math.max(0, groupNodes.indexOf(node));
      openLightbox(items, idx);
    });
  });

  const modal = document.getElementById("lightbox");
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", () => {
    lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
    renderLightbox();
  });
  document.getElementById("lightbox-next").addEventListener("click", () => {
    lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
    renderLightbox();
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (modal.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft" && lightboxItems.length > 1) {
      lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
      renderLightbox();
    }
    if (e.key === "ArrowRight" && lightboxItems.length > 1) {
      lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
      renderLightbox();
    }
  });
}

function initInteractions() {
  const header = document.getElementById("site-header");
  window.addEventListener(
    "scroll",
    () => {
      header.classList.toggle("scrolled", window.scrollY > 10);
    },
    { passive: true }
  );

  const menuBtn = document.getElementById("menu-toggle");
  const nav = document.getElementById("site-nav");
  menuBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  document.getElementById("lang-toggle").addEventListener("click", () => {
    applyLanguage(currentLang === "ar" ? "en" : "ar");
  });

  document.querySelectorAll("[data-select-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-select-service");
      const sel = document.getElementById("service-select");
      sel.value = val;
      updateServiceUI();
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
      showToast(t("serviceSelectedToast"));
    });
  });

  document.getElementById("service-select").addEventListener("change", updateServiceUI);

  document.querySelectorAll(".city-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const hub = SERVICE_HUBS.find((h) => h.key === chip.dataset.city);
      if (hub) setPatientPin(hub.lat, hub.lng, hub.zoom);
    });
  });

  document.getElementById("locate-btn").addEventListener("click", () => {
    if (!navigator.geolocation) {
      showToast(t("locError"));
      return;
    }
    showToast(t("locLoading"));
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPatientPin(pos.coords.latitude, pos.coords.longitude, 15);
        showToast(t("locSuccess"));
      },
      () => {
        showToast(t("locError"));
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });

  document.getElementById("booking-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const message = encodeURIComponent(getOrderSummary());
    const targetPhone = getOrderTargetPhone();
    window.open(`https://wa.me/${targetPhone}?text=${message}`, "_blank", "noopener,noreferrer");
  });

  document.getElementById("email-order-btn").addEventListener("click", () => {
    const subject = encodeURIComponent(
      currentLang === "ar"
        ? "طلب خدمة - شركة الوردة البيضاء للتمريض المنزلي"
        : "Service Request - Al Warda Al Baeda Home Nursing"
    );
    const body = encodeURIComponent(getOrderSummary());
    window.location.href = `mailto:${EMAIL_ADDR}?subject=${subject}&body=${body}`;
  });

  document.getElementById("copy-order-btn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(getOrderSummary());
      showToast(t("copied"));
    } catch {
      showToast(t("copyFail"));
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(currentLang);
  initMap();
  updateServiceUI();
  initLightbox();
  initInteractions();
});
