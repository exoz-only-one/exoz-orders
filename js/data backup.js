const CATEGORIES = [
  { id: "rashq", name: "خدمات الرشق", subtitle: "خدمات سوشيال وخدمات مشابهة للفكرة الأصلية" },
  { id: "tools", name: "أدوات", subtitle: "أدوات تحليل، توليد، فحص، وخدمات مساعدة" },
  { id: "design", name: "تصميم", subtitle: "تصميم سوشيال، لوجو، هوية، واجهات" },
  { id: "subs", name: "اشتراكات", subtitle: "اشتراكات شهرية أو دورية" },
  { id: "programming", name: "برمجه", subtitle: "تطوير مواقع ولوحات تحكم وحلول خاصة" },
  { id: "courses", name: "كورسات", subtitle: "كورسات رقمية وتعليمية" },
  { id: "books", name: "كتب", subtitle: "كتب رقمية وملفات تعليمية" },
  { id: "software", name: "برامج", subtitle: "برامج وأدوات وتطبيقات" }
];

const PRODUCTS = [
  // خدمات الرشق
  {
    id: 1,
    section: "rashq",
    name: "مشاهدات تيليجرام",
    price: 25,
    unit: "EGP",
    min: 100,
    max: 100000,
    desc: "خدمة رشق عامة قابلة للتعديل والوصف والتسعير لاحقًا.",
    type: "رشق"
  },
  {
    id: 2,
    section: "rashq",
    name: "متابعين إنستجرام",
    price: 40,
    unit: "EGP",
    min: 50,
    max: 50000,
    desc: "عنصر تجريبي داخل قسم الرشق لتوضيح شكل الكروت.",
    type: "رشق"
  },
  {
    id: 3,
    section: "rashq",
    name: "مشتركين يوتيوب",
    price: 65,
    unit: "EGP",
    min: 10,
    max: 10000,
    desc: "يمكنك استبدال الاسم والوصف والسعر بسهولة.",
    type: "رشق"
  },

  // أدوات
  {
    id: 4,
    section: "tools",
    name: "أداة تحليل منافسين",
    price: 120,
    unit: "EGP",
    min: 1,
    max: 1,
    desc: "منتج افتراضي لتوضيح قسم الأدوات.",
    type: "أدوات"
  },
  {
    id: 5,
    section: "tools",
    name: "أداة توليد أفكار",
    price: 90,
    unit: "EGP",
    min: 1,
    max: 1,
    desc: "يمكن لاحقًا ربطها بنموذج طلب أو API.",
    type: "أدوات"
  },

  // تصميم
  {
    id: 6,
    section: "design",
    name: "تصميم بوست سوشيال",
    price: 80,
    unit: "EGP",
    min: 1,
    max: 20,
    desc: "خدمة تصميم مبدئية داخل الواجهة.",
    type: "تصميم"
  },
  {
    id: 7,
    section: "design",
    name: "تصميم لوجو",
    price: 250,
    unit: "EGP",
    min: 1,
    max: 1,
    desc: "استبدلها بأي خدمة تناسب نشاطك.",
    type: "تصميم"
  },
  {
    id: 8,
    section: "design",
    name: "تصميم هوية بصرية",
    price: 700,
    unit: "EGP",
    min: 1,
    max: 1,
    desc: "قسم التصميم قابل للتوسعة.",
    type: "تصميم"
  },

  // اشتراكات
  {
    id: 9,
    section: "subs",
    name: "اشتراك شهري مميز",
    price: 150,
    unit: "EGP",
    min: 1,
    max: 12,
    desc: "وصف مختصر لباقة أو اشتراك.",
    type: "اشتراكات"
  },
  {
    id: 10,
    section: "subs",
    name: "اشتراك VIP",
    price: 300,
    unit: "EGP",
    min: 1,
    max: 12,
    desc: "عنصر تجريبي لعرض شكل الباقات.",
    type: "اشتراكات"
  },

  // برمجه
  {
    id: 11,
    section: "programming",
    name: "برمجة Landing Page",
    price: 900,
    unit: "EGP",
    min: 1,
    max: 1,
    desc: "خدمة برمجية أولية ضمن القسم.",
    type: "برمجه"
  },
  {
    id: 12,
    section: "programming",
    name: "لوحة تحكم خاصة",
    price: 2500,
    unit: "EGP",
    min: 1,
    max: 1,
    desc: "يمكن تحويلها لاحقًا لنظام طلب فعلي.",
    type: "برمجه"
  },

  // كورسات
  {
    id: 13,
    section: "courses",
    name: "كورس أساسيات التسويق",
    price: 199,
    unit: "EGP",
    min: 1,
    max: 1,
    desc: "منتج رقمي تعليمي.",
    type: "كورسات"
  },
  {
    id: 14,
    section: "courses",
    name: "كورس UI/UX",
    price: 299,
    unit: "EGP",
    min: 1,
    max: 1,
    desc: "اسم افتراضي قابل للتعديل.",
    type: "كورسات"
  },

  // كتب
  {
    id: 15,
    section: "books",
    name: "كتاب نمو المشاريع",
    price: 49,
    unit: "EGP",
    min: 1,
    max: 1,
    desc: "قسم الكتب الرقمية أو PDF.",
    type: "كتب"
  },
  {
    id: 16,
    section: "books",
    name: "كتاب التسويق العملي",
    price: 59,
    unit: "EGP",
    min: 1,
    max: 1,
    desc: "مثال كتاب آخر.",
    type: "كتب"
  },

  // برامج
  {
    id: 17,
    section: "software",
    name: "برنامج إدارة عملاء",
    price: 499,
    unit: "EGP",
    min: 1,
    max: 1,
    desc: "وصف عام لبرنامج معروض.",
    type: "برامج"
  },
  {
    id: 18,
    section: "software",
    name: "أداة تنظيم مهام",
    price: 249,
    unit: "EGP",
    min: 1,
    max: 1,
    desc: "برنامج تجريبي قابل للاستبدال.",
    type: "برامج"
  }
];
