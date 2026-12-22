/* =====================================================================
   الوردة البيضاء للخدمات الطبية والتمريض المنزلي
   Bilingual AR/EN controller + Interactive Coverage & Booking Map
   ===================================================================== */

const PHONE_INTL = "962799456382";
const EMAIL_ADDR = "alwarda.hnc@gmail.com";

const HQ = {
  lat: 32.0225,
  lng: 35.864,
};

const SERVICE_HUBS = [
  { key: "amman", lat: 32.0225, lng: 35.864, radiusKm: 18, zoom: 12, ar: "عمّان", en: "Amman" },
  { key: "zarqa", lat: 32.0728, lng: 36.088, radiusKm: 14, zoom: 12, ar: "الزرقاء", en: "Zarqa" },
  { key: "salt", lat: 32.0392, lng: 35.7272, radiusKm: 12, zoom: 12, ar: "السلط", en: "As-Salt" },
  { key: "madaba", lat: 31.7197, lng: 35.7939, radiusKm: 12, zoom: 12, ar: "مادبا", en: "Madaba" },
];

const I18N = {
  ar: {
    pageTitle: "الوردة البيضاء للخدمات الطبية والتمريض المنزلي | عمّان والأردن 24/7",
    pageDesc: "خدمات تمريض منزلي 24 ساعة في عمّان والزرقاء والسلط ومادبا: مناوبات 8 و12 و24 ساعة، رعاية كبار السن، تمارين رياضية للمسنين، العناية بالجروح، أجهزة الأكسجين والأسرة الطبية، وزيارات الطبيب والعلاج الطبيعي والمختبر.",
    skip: "انتقل إلى المحتوى",
    brandShort: "الوردة البيضاء",
    brandFull: "الوردة البيضاء للخدمات الطبية والتمريض المنزلي",
    brandTag: "للخدمات الطبية والتمريض المنزلي",
    navServices: "خدماتنا",
    navEquipment: "الأجهزة والعناية",
    navBooking: "احجز بالخريطة",
    navContact: "موقعنا وتواصلنا",
    callNow: "اتصل الآن",
    heroEyebrow: "الوردة البيضاء للخدمات الطبية والتمريض المنزلي",
    heroTitle: "رعاية تمريضية وطبية موثوقة في راحة منزلك",
    heroLead: "نوفر كادراً تمريضياً مؤهلاً على مدار الساعة لخدمة مرضاكم وكبار السن، مع توفير أجهزة الأكسجين والأسرة الطبية والمستلزمات الصحية في عمّان والزرقاء والسلط ومادبا.",
    heroCtaBook: "احجز زيارة أو جهاز بالخريطة",
    heroCtaWa: "واتساب مباشر",
    factHoursLabel: "ساعات العمل",
    factHoursVal: "24 ساعة / 7 أيام",
    factBaseLabel: "المقر الرئيسي",
    factBaseVal: "الجبيهة – الرشيد، عمّان",
    factPhoneLabel: "الهاتف المباشر",
    heroCaption: "نغطي عمّان، الزرقاء، السلط، ومادبا",
    heroCheckArea: "تحقق من منطقتك ←",
    servicesKicker: "خدماتنا الطبية والمنزلية",
    servicesTitle: "كل ما يحتاجه المريض في بيته بأمان واهتمام",
    servicesDesc: "اختر الخدمة المناسبة لطلبها مباشرة عبر نموذج الحجز وتحديد موقعك على الخريطة.",
    requestService: "اطلب الخدمة",
    s1Title: "تمريض منزلي ومناوبات",
    s1Desc: "مناوبات مرنة (8، 12، أو 24 ساعة) وزيارات تمريضية سريعة لقياس العلامات الحيوية وإعطاء الأدوية ومتابعة الحالة.",
    s2Title: "رعاية كبار السن ومرافقة المرضى",
    s2Desc: "عناية يومية شاملة لكبار السن وذوي الاحتياجات الخاصة، مع مرافقة مريحة وآمنة في المنزل وأثناء مراجعات المستشفى.",
    s3Title: "العناية بالجروح والحقن والمحاليل",
    s3Desc: "غيار الجروح والقدم السكري والتقرحات، إعطاء الحقن الوريدية والعضلية، تركيب المحاليل الوريدية والقسطرة البولية.",
    s4Title: "أجهزة الأكسجين والأسرة الطبية",
    s4Desc: "بيع وتأجير أجهزة توليد الأكسجين والأسرة الطبية الكهربائية ومستلزمات العناية المنزلية والتقويمية مع توصيل وتركيب.",
    s5Title: "طبيب منزلي وعلاج طبيعي ومختبر",
    s5Desc: "تنسيق زيارات طبيب منزلي، جلسات علاج طبيعي وتأهيل بعد العمليات، وسحب عينات المختبر مباشرة من منزلكم.",
    s6Title: "تمارين رياضية لكبار السن",
    s6Desc: "برامج حركة وتمارين خفيفة وآمنة بإشراف متخصص لمساعدة كبار السن على تحسين المرونة والتوازن والنشاط اليومي.",
    eqKicker: "الأجهزة والمستلزمات الطبية",
    eqTitle: "تجهيز منزلك بالأكسجين والأسرة الطبية بسرعة",
    eqDesc: "عند حاجة مريضك لجهاز أكسجين أو سرير طبي في البيت، نسهل عليك الأمر بتوفير خيارات للبيع أو التأجير مع التوصيل والتركيب والشرح الكامل لطريقة الاستخدام.",
    eqPoint1: "أجهزة أكسجين منزلية ومحمولة للبيع والتأجير",
    eqPoint2: "أسرة طبية كهربائية وفرشات طبية مانعة للتقرحات",
    eqPoint3: "مستلزمات طبية وتقويمية وتوصيل لعمّان والمحافظات القريبة",
    eqCta: "اطلب جهازاً طبياً الآن",
    exKicker: "نشاط وصحة لكبار السن",
    exTitle: "تمارين رياضية آمنة وممتعة لكبار السن في المنزل",
    exDesc: "الحركة المنتظمة تحافظ على استقلالية كبير السن وتحسّن مزاجه ونشاطه. نقدم جلسات تمارين منزلية مخصصة حسب قدرة كل شخص وبإشراف داعم ومشجع.",
    exPoint1: "تمارين مرونة وإطالة خفيفة وآمنة للمفاصل",
    exPoint2: "تدريبات توازن وتقوية العضلات لتقليل مخاطر السقوط",
    exPoint3: "تُنفذ بخصوصية تامة وراحة كاملة داخل البيت",
    exCta: "احجز جلسة تمارين منزلية",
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
    bookDesc: "نخدم عمّان، الزرقاء، السلط، ومادبا على مدار 24 ساعة. عند إرسال الطلب سيُرفق رابط موقعك مباشرة ليفتح على Google Maps.",
    cityAmman: "عمّان (الجبيهة)",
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
    optNursing: "تمريض منزلي ومناوبات (8 / 12 / 24 ساعة أو زيارة سريعة)",
    optElderly: "رعاية كبار السن ومرافقة المرضى",
    optWounds: "العناية بالجروح والحقن والمحاليل والقسطرة",
    optEquipment: "بيع أو تأجير أجهزة أكسجين / أسرة طبية / مستلزمات",
    optDoctor: "زيارة طبيب منزلي / علاج طبيعي / سحب عينات مختبر",
    optExercise: "تمارين رياضية لكبار السن",
    labelShift: "نظام التمريض / المدة",
    shiftVisit: "زيارة تمريضية سريعة",
    shift8: "مناوبة 8 ساعات",
    shift12: "مناوبة 12 ساعة",
    shift24: "مناوبة / إقامة 24 ساعة",
    labelName: "الاسم",
    phName: "مثال: أحمد علي",
    labelPhone: "رقم الهاتف",
    labelAddress: "الحي / أقرب معلم / رقم البناية",
    phAddress: "مثال: الجبيهة – قرب دوار المنهل، عمارة 12",
    labelNotes: "ملاحظات إضافية (اختياري)",
    phNotes: "اذكر حالة المريض باختصار أو نوع الجهاز المطلوب...",
    submitWa: "إرسال الطلب مع الموقع عبر واتساب",
    sendEmail: "إرسال بالبريد الإلكتروني",
    copyOrder: "نسخ ملخص الطلب",
    contactKicker: "المقر الرئيسي والتواصل",
    contactTitle: "تواصل معنا في أي وقت على مدار 24 ساعة",
    cAddrLabel: "العنوان",
    cAddrVal: "عمّان – الجبيهة، حي الرشيد، عمارة اللوزي",
    cPhoneLabel: "الهاتف وواتساب",
    cEmailLabel: "البريد الإلكتروني",
    cHoursLabel: "أوقات العمل",
    cHoursVal: "خدمة 24 ساعة طوال أيام الأسبوع",
    cAreasLabel: "مناطق التغطية",
    cAreasVal: "عمّان · الزرقاء · السلط · مادبا",
    waBtn: "محادثة واتساب",
    directionsBtn: "الاتجاهات على الخريطة",
    footerLinksTitle: "روابط سريعة",
    footerContactTitle: "تواصل مباشر",
    footerAbout: "رعاية تمريضية وطبية منزلية بإنسانية ومهنية عالية، مع توفير الأجهزة والمستلزمات الطبية في عمّان والزرقاء والسلط ومادبا.",
    copyright: "© 2026 الوردة البيضاء للخدمات الطبية والتمريض المنزلي. جميع الحقوق محفوظة.",
    footerAreas: "نخدم: عمّان · الزرقاء · السلط · مادبا",
    fabWa: "واتساب 24/7",
    hqPopup: "المقر الرئيسي: الوردة البيضاء (الجبيهة – الرشيد)",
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
    pageTitle: "Al Warda Al Baeda Medical Services & Home Nursing | Amman & Jordan 24/7",
    pageDesc: "24/7 home nursing and medical services in Amman, Zarqa, As-Salt, and Madaba: nursing shifts (8/12/24h), elderly care, senior exercise sessions, wound care, oxygen concentrators, medical beds, doctor visits, physiotherapy, and lab tests.",
    skip: "Skip to content",
    brandShort: "Al Warda Al Baeda",
    brandFull: "Al Warda Al Baeda for Medical Services & Home Nursing",
    brandTag: "Medical Services & Home Nursing",
    navServices: "Services",
    navEquipment: "Equipment & Care",
    navBooking: "Map Booking",
    navContact: "Location & Contact",
    callNow: "Call Now",
    heroEyebrow: "Al Warda Al Baeda for Medical Services & Home Nursing",
    heroTitle: "Trusted home nursing & medical care in the comfort of home",
    heroLead: "Qualified 24/7 nursing teams caring for patients and seniors, plus oxygen concentrators, medical beds, and home healthcare supplies delivered across Amman, Zarqa, As-Salt, and Madaba.",
    heroCtaBook: "Book Visit or Equipment on Map",
    heroCtaWa: "WhatsApp Us",
    factHoursLabel: "Availability",
    factHoursVal: "24 Hours / 7 Days",
    factBaseLabel: "Headquarters",
    factBaseVal: "Al-Jubeiha – Al-Rasheed, Amman",
    factPhoneLabel: "Direct Phone",
    heroCaption: "Serving Amman, Zarqa, As-Salt & Madaba",
    heroCheckArea: "Check your area →",
    servicesKicker: "Our Medical & Home Services",
    servicesTitle: "Complete, attentive care delivered to your door",
    servicesDesc: "Choose a service below to pre-fill the booking form and pin your location on the map.",
    requestService: "Request Service",
    s1Title: "Home Nursing & Shifts",
    s1Desc: "Flexible 8, 12, or 24-hour nursing shifts and quick visits for vital signs monitoring, medication, and ongoing recovery care.",
    s2Title: "Elderly Care & Companionship",
    s2Desc: "Compassionate daily support for seniors and patients with special needs, both at home and during hospital visits.",
    s3Title: "Wound Care, Injections & IV Therapy",
    s3Desc: "Professional dressing for surgical wounds, bedsores, and diabetic feet, plus IV/IM injections, IV drips, and catheter care.",
    s4Title: "Oxygen & Medical Beds",
    s4Desc: "Sale and rental of home oxygen concentrators, electric medical beds, and orthopedic recovery equipment with delivery and setup.",
    s5Title: "Home Doctor, Physio & Lab",
    s5Desc: "Coordinated home doctor visits, physical therapy rehabilitation sessions, and at-home laboratory sample collection.",
    s6Title: "Senior Fitness & Exercises",
    s6Desc: "Guided, gentle movement and exercise sessions tailored for older adults to maintain mobility, balance, and daily energy.",
    eqKicker: "Medical Equipment & Supplies",
    eqTitle: "Fast setup for oxygen and medical beds at home",
    eqDesc: "When a loved one needs oxygen therapy or a medical bed at home, we provide sale and rental options with prompt delivery, installation, and clear guidance.",
    eqPoint1: "Home & portable oxygen concentrators for sale or rent",
    eqPoint2: "Electric adjustable medical beds & anti-bedsore mattresses",
    eqPoint3: "Orthopedic & medical supplies delivered across our coverage areas",
    eqCta: "Request Medical Equipment",
    exKicker: "Active Senior Living",
    exTitle: "Safe, uplifting home exercises for older adults",
    exDesc: "Consistent gentle movement helps seniors stay independent and energized. We offer tailored at-home exercise sessions adapted to each individual’s comfort and ability.",
    exPoint1: "Gentle flexibility and joint-friendly stretching routines",
    exPoint2: "Balance and light strength exercises to lower fall risk",
    exPoint3: "Conducted privately and comfortably right inside the home",
    exCta: "Book a Senior Exercise Session",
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
    bookDesc: "We cover Amman, Zarqa, As-Salt, and Madaba 24/7. Submitting your form attaches a direct Google Maps link for the exact pin.",
    cityAmman: "Amman (Al-Jubeiha)",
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
    optNursing: "Home nursing & shifts (8 / 12 / 24h or quick visit)",
    optElderly: "Elderly care & companionship",
    optWounds: "Wound care, injections, IV drips & catheter care",
    optEquipment: "Oxygen concentrator / medical bed / supplies (sale or rent)",
    optDoctor: "Home doctor / physiotherapy / lab tests",
    optExercise: "Senior fitness & guided home exercises",
    labelShift: "Nursing Schedule",
    shiftVisit: "Quick nursing visit",
    shift8: "8-hour shift",
    shift12: "12-hour shift",
    shift24: "24-hour shift / live-in care",
    labelName: "Name",
    phName: "e.g. Ahmad Ali",
    labelPhone: "Phone Number",
    labelAddress: "Area / Landmark / Building",
    phAddress: "e.g. Al-Jubeiha, near Al-Manhal Circle, Bldg 12",
    labelNotes: "Additional Notes (optional)",
    phNotes: "Brief patient condition or specific equipment needed...",
    submitWa: "Send Request & Location via WhatsApp",
    sendEmail: "Send via Email",
    copyOrder: "Copy Summary",
    contactKicker: "Headquarters & Contact",
    contactTitle: "Reach us anytime — open 24/7",
    cAddrLabel: "Address",
    cAddrVal: "Amman – Al-Jubeiha, Al-Rasheed, Al-Lawzi Building",
    cPhoneLabel: "Phone & WhatsApp",
    cEmailLabel: "Email",
    cHoursLabel: "Working Hours",
    cHoursVal: "Open 24 hours, 7 days a week",
    cAreasLabel: "Coverage Areas",
    cAreasVal: "Amman · Zarqa · As-Salt · Madaba",
    waBtn: "WhatsApp Chat",
    directionsBtn: "Get Directions",
    footerLinksTitle: "Quick Links",
    footerContactTitle: "Direct Contact",
    footerAbout: "Compassionate, professional home nursing and medical services, plus oxygen and medical equipment across Amman, Zarqa, As-Salt, and Madaba.",
    copyright: "© 2026 Al Warda Al Baeda for Medical Services & Home Nursing. All rights reserved.",
    footerAreas: "Serving: Amman · Zarqa · As-Salt · Madaba",
    fabWa: "WhatsApp 24/7",
    hqPopup: "HQ: Al Warda Al Baeda (Al-Jubeiha – Al-Rasheed)",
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

  // Draw subtle coverage circles for Amman, Zarqa, As-Salt, Madaba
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
      "السلام عليكم، أرغب بطلب خدمة من الوردة البيضاء للخدمات الطبية والتمريض المنزلي:",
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
    "Hello, I would like to request a service from Al Warda Al Baeda Medical Services & Home Nursing:",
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
  // Sticky header shadow
  const header = document.getElementById("site-header");
  window.addEventListener(
    "scroll",
    () => {
      header.classList.toggle("scrolled", window.scrollY > 10);
    },
    { passive: true }
  );

  // Mobile menu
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

  // Language toggle
  document.getElementById("lang-toggle").addEventListener("click", () => {
    applyLanguage(currentLang === "ar" ? "en" : "ar");
  });

  // Service cards & spotlights pre-selection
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

  // City chips
  document.querySelectorAll(".city-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const hub = SERVICE_HUBS.find((h) => h.key === chip.dataset.city);
      if (hub) setPatientPin(hub.lat, hub.lng, hub.zoom);
    });
  });

  // Geolocation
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

  // Booking submit -> WhatsApp
  document.getElementById("booking-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const message = encodeURIComponent(getOrderSummary());
    window.open(`https://wa.me/${PHONE_INTL}?text=${message}`, "_blank", "noopener,noreferrer");
  });

  // Email summary
  document.getElementById("email-order-btn").addEventListener("click", () => {
    const subject = encodeURIComponent(
      currentLang === "ar"
        ? "طلب خدمة - الوردة البيضاء للخدمات الطبية والتمريض المنزلي"
        : "Service Request - Al Warda Al Baeda Home Nursing"
    );
    const body = encodeURIComponent(getOrderSummary());
    window.location.href = `mailto:${EMAIL_ADDR}?subject=${subject}&body=${body}`;
  });

  // Copy summary
  document.getElementById("copy-order-btn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(getOrderSummary());
      showToast(t("copied"));
    } catch {
      showToast(t("copyFail"));
    }
  });

  // Reveal on scroll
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
