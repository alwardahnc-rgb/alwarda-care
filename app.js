/* =====================================================================
   شركة الوردة البيضاء للتمريض المنزلي ورعاية كبار السن
   (شركة القاق والذيبة ومطر)
   Bilingual AR/EN controller + Interactive Coverage & Booking Map
   ===================================================================== */

const PHONE_INTL = "962799456382";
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
    pageTitle: "شركة الوردة البيضاء للتمريض المنزلي ورعاية كبار السن | الشميساني – عمّان 24/7",
    pageDesc: "شركة الوردة البيضاء للخدمات الطبية والتمريض المنزلي ورعاية كبار السن (شركة القاق والذيبة ومطر) – مرخصة من وزارة الصحة الأردنية. مقرنا الشميساني، عمّان، خدمة 24/7 في جميع مناطق عمّان والمحافظات القريبة.",
    skip: "انتقل إلى المحتوى",
    brandShort: "الوردة البيضاء",
    brandFull: "شركة الوردة البيضاء للتمريض المنزلي ورعاية كبار السن",
    brandTag: "للتمريض المنزلي ورعاية كبار السن",
    navServices: "خدماتنا",
    navEquipment: "التأهيل والأجهزة",
    navTeam: "الإدارة والفريق",
    navBooking: "احجز بالخريطة",
    navContact: "تواصل معنا",
    callNow: "اتصل الآن",
    heroEyebrow: "مرخصة من وزارة الصحة الأردنية · خدمة 24/7",
    heroTitle: "شركة الوردة البيضاء للتمريض المنزلي ورعاية كبار السن",
    heroLead: "رعاية تمريضية متخصصة ورحيمة لكبار السن والمرضى في راحة منازلهم، على يد كادر طبي وتمريضي ذي خبرة عالية بإدارة متخصصة من الشميساني إلى جميع مناطق عمّان والمحافظات القريبة.",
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
    s1Desc: "مناوبات مرنة (8، 12، أو 24 ساعة) وزيارات سريعة لمتابعة العلامات الحيوية، تنظيم الأدوية، رعاية الجروح والتقرحات، ومتابعة الحالات المزمنة وما بعد العمليات.",
    s2Title: "رعاية كبار السن ومرافقة المرضى",
    s2Desc: "مرافقة ورعاية شاملة لكبار السن باهتمام وأمان مع الحفاظ على الكرامة والراحة النفسية والجسدية في المنزل وأثناء المراجعات الطبية.",
    s3Title: "العلاج الوريدي والحقن والعناية بالجروح",
    s3Desc: "إعطاء الإبر والمحاليل الوريدية بإشراف مباشر من كادر تمريضي متخصص في العلاج الوريدي والحقن، بالإضافة لغيار الجروح والقسطرة البولية.",
    s4Title: "أجهزة الأكسجين والأسرة الطبية",
    s4Desc: "بيع وتأجير أجهزة توليد الأكسجين والأسرة الطبية الكهربائية ومستلزمات العناية المنزلية والتقويمية مع التوصيل والتركيب في المنزل.",
    s5Title: "طبيب منزلي وعلاج طبيعي ومختبر",
    s5Desc: "تنسيق زيارات طبيب منزلي، جلسات علاج طبيعي وتأهيل بعد العمليات، وسحب عينات المختبر مباشرة من منزلكم.",
    s6Title: "إعادة التأهيل والتمارين التكيفية",
    s6Desc: "جلسات تأهيل بدني، مساج علاجي، وتمارين تكيفية وتصحيحية لكبار السن ومرضى ما بعد العمليات باستخدام أجهزة مساعدة مثل Medolight وVentMed BiPAP.",
    eqKicker: "الأجهزة والمستلزمات الطبية",
    eqTitle: "تجهيز منزلك بالأكسجين والأسرة والأجهزة المساعدة",
    eqDesc: "نوفر حلولاً متكاملة لرعاية المريض داخل البيت، من أجهزة الأكسجين والأسرة الطبية للبيع أو التأجير، إلى استخدام أجهزة علاجية وتنفسية مساعدة مثل Medolight وVentMed BiPAP.",
    eqPoint1: "أجهزة أكسجين منزلية ومحمولة للبيع والتأجير",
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
    teamTitle: "الإدارة والكادر القيادي",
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
    teamWa: "واتساب",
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
    optElderly: "رعاية كبار السن ومرافقة المرضى",
    optWounds: "العلاج الوريدي والحقن والعناية بالجروح والقسطرة",
    optEquipment: "بيع أو تأجير أجهزة أكسجين / أسرة طبية / Medolight / VentMed BiPAP",
    optDoctor: "زيارة طبيب منزلي / علاج طبيعي / سحب عينات مختبر",
    optExercise: "إعادة التأهيل والمساج العلاجي والتمارين التكيفية",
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
    sendEmail: "إرسال بالبريد الإلكتروني",
    copyOrder: "نسخ ملخص الطلب",
    contactKicker: "المقر الرئيسي والتواصل",
    contactTitle: "تواصل معنا في أي وقت على مدار 24 ساعة",
    cAddrLabel: "المقر الرئيسي",
    cAddrVal: "الشميساني – قرب المستشفى التخصصي، عمّان، الأردن",
    cPhoneLabel: "الرقم الرئيسي وواتساب",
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
    footerAbout: "رعاية تمريضية وطبية منزلية بإنسانية ومهنية عالية، مع توفير الأجهزة والمستلزمات الطبية في جميع مناطق عمّان والمحافظات القريبة.",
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
    pageTitle: "Al Warda Al Baeda Home Nursing & Elderly Care | Shmeisani – Amman 24/7",
    pageDesc: "Al Warda Al Baeda for Medical Services & Home Nursing (Al-Qaq, Al-Theebeh & Matar Co.) — Licensed by the Jordan Ministry of Health. Based in Shmeisani, Amman, providing 24/7 care across Amman and nearby governorates.",
    skip: "Skip to content",
    brandShort: "Al Warda Al Baeda",
    brandFull: "Al Warda Al Baeda Home Nursing & Elderly Care",
    brandTag: "Home Nursing & Elderly Care",
    navServices: "Services",
    navEquipment: "Rehab & Equipment",
    navTeam: "Leadership",
    navBooking: "Map Booking",
    navContact: "Contact",
    callNow: "Call Now",
    heroEyebrow: "Licensed by the Jordan Ministry of Health · 24/7 Service",
    heroTitle: "Al Warda Al Baeda Home Nursing & Elderly Care",
    heroLead: "Compassionate, specialized home nursing care for seniors and patients in the comfort of their homes, led by experienced clinical management from Shmeisani to every area of Amman and nearby governorates.",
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
    s1Desc: "Flexible 8, 12, or 24-hour shifts and quick visits for vital signs monitoring, medication management, wound and bedsore care, and chronic or post-surgical recovery.",
    s2Title: "Elderly Care & Companionship",
    s2Desc: "Attentive, dignified daily support for older adults safeguarding both physical comfort and emotional well-being at home and during medical visits.",
    s3Title: "IV Therapy, Injections & Wound Care",
    s3Desc: "Injections and intravenous infusions administered under direct supervision of IV-specialized nurses, alongside sterile wound dressing and catheter care.",
    s4Title: "Oxygen & Medical Beds",
    s4Desc: "Sale and rental of home oxygen concentrators, electric adjustable medical beds, and orthopedic recovery supplies with delivery and home setup.",
    s5Title: "Home Doctor, Physio & Lab",
    s5Desc: "Coordinated home doctor visits, physical therapy rehabilitation sessions, and at-home laboratory sample collection.",
    s6Title: "Rehabilitation & Adaptive Exercise",
    s6Desc: "Physical rehabilitation, therapeutic massage, and adaptive corrective exercises for seniors and post-op patients using assistive devices such as Medolight and VentMed BiPAP.",
    eqKicker: "Medical Equipment & Supplies",
    eqTitle: "Oxygen, medical beds & assistive recovery devices",
    eqDesc: "Complete in-home equipment solutions, from oxygen concentrators and medical beds for sale or rent to supportive therapy and respiratory devices such as Medolight and VentMed BiPAP.",
    eqPoint1: "Home & portable oxygen concentrators for sale or rent",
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
    teamTitle: "Management & Clinical Leadership",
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
    teamWa: "WhatsApp",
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
    optElderly: "Elderly care & companionship",
    optWounds: "IV therapy, injections, wound dressing & catheter care",
    optEquipment: "Oxygen / medical bed / Medolight / VentMed BiPAP",
    optDoctor: "Home doctor / physiotherapy / lab tests",
    optExercise: "Rehabilitation, therapeutic massage & adaptive exercise",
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
    sendEmail: "Send via Email",
    copyOrder: "Copy Summary",
    contactKicker: "Headquarters & Contact",
    contactTitle: "Reach us anytime — open 24/7",
    cAddrLabel: "Headquarters",
    cAddrVal: "Shmeisani – near The Specialty Hospital, Amman, Jordan",
    cPhoneLabel: "Main Line & WhatsApp",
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
    footerAbout: "Compassionate, professional home nursing and medical services, plus oxygen and supportive medical equipment across Amman and nearby governorates.",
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

function updateShiftVisibility() {
  const serviceSelect = document.getElementById("service-select");
  const shiftGroup = document.getElementById("shift-group");
  shiftGroup.classList.toggle("hidden", serviceSelect.value !== "nursing");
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
    const lines = [
      "السلام عليكم، أرغب بطلب خدمة من شركة الوردة البيضاء للتمريض المنزلي ورعاية كبار السن:",
      `• الخدمة: ${serviceText}`,
    ];
    if (shiftText) lines.push(`• النظام/المدة: ${shiftText}`);
    if (name) lines.push(`• الاسم: ${name}`);
    if (phone) lines.push(`• الهاتف: ${phone}`);
    if (detectedAreaText) lines.push(`• المنطقة: ${detectedAreaText}`);
    if (address) lines.push(`• العنوان/المعلم: ${address}`);
    if (notes) lines.push(`• ملاحظات: ${notes}`);
    lines.push(`• الموقع على Google Maps: ${gmapsLink}`);
    return lines.join("\n");
  }

  const lines = [
    "Hello, I would like to request a service from Al Warda Al Baeda Home Nursing & Elderly Care:",
    `• Service: ${serviceText}`,
  ];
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

  updateCoverageUI();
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
      updateShiftVisibility();
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
      showToast(t("serviceSelectedToast"));
    });
  });

  document.getElementById("service-select").addEventListener("change", updateShiftVisibility);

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
    window.open(`https://wa.me/${PHONE_INTL}?text=${message}`, "_blank", "noopener,noreferrer");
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
  updateShiftVisibility();
  initInteractions();
});
