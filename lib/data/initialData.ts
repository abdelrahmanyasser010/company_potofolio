export type ServiceIcon = "web" | "mobile" | "dashboard" | "backend" | "systems" | "rescue";

export interface ServiceItem {
  id: string;
  title_ar: string;
  title_en: string;
  description_ar: string;
  description_en: string;
  icon: ServiceIcon;
  deliverables_ar: string[];
  deliverables_en: string[];
}

export interface PortfolioItem {
  slug: string;
  title_ar: string;
  title_en: string;
  eyebrow_ar: string;
  eyebrow_en: string;
  category: "business" | "mobile" | "web" | "platform";
  summary_ar: string;
  summary_en: string;
  challenge_ar: string;
  challenge_en: string;
  solution_ar: string;
  solution_en: string;
  highlights_ar: string[];
  highlights_en: string[];
  technologies: string[];
  accent: "cyan" | "violet" | "blue" | "indigo" | "sky" | "amber" | "gold" | "bronze" | "teal";
  visual: "shipping" | "pos" | "education" | "legal" | "cv" | "mobile-showcase" | "erp";
  frameTone?: "dark" | "light";
  country_ar?: string;
  country_en?: string;
  iconImage?: string;
  brandColor?: string;
  uiModules_ar?: string[];
  uiModules_en?: string[];
  coverImage?: string;
  website?: string;
  playStore?: string;
  playStoreCaptain?: string;
  appStore?: string;
  galleryTitle_ar?: string;
  galleryTitle_en?: string;
  galleryIntro_ar?: string;
  galleryIntro_en?: string;
  gallery?: {
    src: string;
    title_ar: string;
    title_en: string;
    caption_ar: string;
    caption_en: string;
  }[];
}

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    "id": "web-platforms",
    "title_ar": "منصات وتطبيقات الويب",
    "title_en": "Web Platforms",
    "description_ar": "تصميم وتطوير منصات سحابية ومواقع تفاعلية عالية الأداء، مصممة وفق أحدث المعايير البرمجية لضمان السرعة والتوسع المستقبلي.",
    "description_en": "From company websites to SaaS products and operational platforms, we build clear experiences on scalable foundations.",
    "icon": "web",
    "deliverables_ar": [
      "مواقع شركات",
      "منصات SaaS",
      "بوابات عملاء",
      "تطبيقات ويب داخلية"
    ],
    "deliverables_en": [
      "Company websites",
      "SaaS platforms",
      "Client portals",
      "Internal web apps"
    ]
  },
  {
    "id": "mobile-apps",
    "title_ar": "تطبيقات الموبايل",
    "title_en": "Mobile Apps",
    "description_ar": "تطوير تطبيقات هواتف ذكية (iOS & Android) فائقة السلاسة، متصلة بنظام خلفي متين ومصممة لتوفير تجربة مستخدم استثنائية.",
    "description_en": "Practical Flutter apps connected to robust backends and designed around real user workflows.",
    "icon": "mobile",
    "deliverables_ar": [
      "Android و iOS",
      "Flutter",
      "Offline-first عند الحاجة",
      "إشعارات وربط APIs"
    ],
    "deliverables_en": [
      "Android & iOS",
      "Flutter",
      "Offline-first when needed",
      "Notifications & APIs"
    ]
  },
  {
    "id": "dashboards",
    "title_ar": "لوحات التحكم والتشغيل",
    "title_en": "Dashboards & Operations",
    "description_ar": "لوحات تشغيل وإدارة مركزية تمكنك من متابعة العمليات، الصلاحيات، الحسابات والتقارير عبر واجهات منظمة ودقيقة.",
    "description_en": "Operational dashboards for orders, users, accounting, reports and permissions — built around workflows, not just tables.",
    "icon": "dashboard",
    "deliverables_ar": [
      "RBAC وصلاحيات",
      "تقارير وفلاتر",
      "إجراءات جماعية",
      "حالات تحميل وخطأ واضحة"
    ],
    "deliverables_en": [
      "RBAC & permissions",
      "Reports & filters",
      "Bulk actions",
      "Clear loading & error states"
    ]
  },
  {
    "id": "backend-apis",
    "title_ar": "Backend و APIs",
    "title_en": "Backend & APIs",
    "description_ar": "هندسة وبناء برمجيات خلفية (APIs) متطورة وآمنة تربط التطبيقات والمنصات وتتكامل بسلاسة مع الأنظمة الخارجية.",
    "description_en": "Structured, secure APIs that connect web and mobile products with permissions, data and external integrations.",
    "icon": "backend",
    "deliverables_ar": [
      "Laravel",
      "REST APIs",
      "Authentication",
      "Queues & integrations"
    ],
    "deliverables_en": [
      "Laravel",
      "REST APIs",
      "Authentication",
      "Queues & integrations"
    ]
  },
  {
    "id": "business-systems",
    "title_ar": "أنظمة الأعمال المخصصة",
    "title_en": "Custom Business Systems",
    "description_ar": "أتمتة وحوكمة إجراءات العمل التشغيلية في نظام برمجي موحد يربط المبيعات والمخزون والعمليات الميدانية.",
    "description_en": "We turn day-to-day operations into focused software for retail, logistics, education, services and internal teams.",
    "icon": "systems",
    "deliverables_ar": [
      "POS ومخزون",
      "إدارة عمليات",
      "أنظمة متعددة الأدوار",
      "تقارير وطباعات"
    ],
    "deliverables_en": [
      "POS & inventory",
      "Operations management",
      "Multi-role systems",
      "Reports & printing"
    ]
  },
  {
    "id": "existing-products",
    "title_ar": "تطوير وإنقاذ المشاريع القائمة",
    "title_en": "Existing Product Rescue",
    "description_ar": "فحص وتطوير البرمجيات القائمة، إعادة هيكلة البنية البرمجية، رفع مستويات الأمان والأداء، وتحسين تجربة الاستخدام.",
    "description_en": "We review existing products, clean structure, fix defects, integrate APIs and improve UX without unnecessary rewrites.",
    "icon": "rescue",
    "deliverables_ar": [
      "Code review",
      "إصلاح المشاكل",
      "Refactoring",
      "Production hardening"
    ],
    "deliverables_en": [
      "Code review",
      "Bug fixing",
      "Refactoring",
      "Production hardening"
    ]
  }
];

export const INITIAL_PORTFOLIO: PortfolioItem[] = [
  {
    "slug": "tog-pos",
    "title_ar": "طوق السحابي (TOG)",
    "title_en": "TOG Cloud",
    "eyebrow_ar": "نظام محاسبي سحابي ونقاط بيع",
    "eyebrow_en": "Cloud Accounting & POS System",
    "category": "business",
    "summary_ar": "نظام محاسبي سحابي متكامل للمؤسسات الصغيرة والمتوسطة، يجمع نقاط البيع وإدارة المنتجات والمخزون والمعاملات المالية والفوترة الإلكترونية والتقارير في تجربة واحدة يمكن الوصول إليها من الأجهزة الذكية.",
    "summary_en": "An integrated cloud accounting system for small and medium businesses, combining point of sale, products, inventory, financial transactions, e-invoicing and reporting in one experience accessible across smart devices.",
    "challenge_ar": "إدارة المبيعات والمخزون والفواتير والحسابات من أدوات منفصلة تخلق أخطاء وتكرارًا في العمل وتُصعّب على صاحب النشاط معرفة وضعه المالي والتشغيلي بسرعة، خصوصًا مع الحاجة إلى الفوترة الإلكترونية وضريبة القيمة المضافة والطباعة اليومية.",
    "challenge_en": "Running sales, inventory, invoices and accounting across separate tools creates duplicated work and makes it harder for business owners to understand their financial and operational position, especially when e-invoicing, VAT and day-to-day printing are part of the workflow.",
    "solution_ar": "تم بناء طوق كمنظومة موحدة تربط نقطة البيع بالمنتجات والمخزون والملخصات والتقارير والفواتير الإلكترونية والطباعة. الواجهة مصممة لتقليل خطوات التشغيل اليومية، مع وصول سحابي ودعم الأجهزة الذكية وخيارات دفع وباقات تناسب أحجام أعمال مختلفة.",
    "solution_en": "TOG was shaped as one connected system linking point of sale with products, inventory, summaries, reports, electronic invoices and printing. The experience reduces daily operational steps while supporting cloud access, smart devices and flexible payment and plan options.",
    "highlights_ar": [
      "نقطة بيع سريعة وواضحة",
      "إدارة المنتجات والمخزون",
      "فواتير إلكترونية وربط ضريبي",
      "ملخصات وتقارير يومية",
      "طباعة الفواتير وربط الطابعات",
      "دعم ضريبة القيمة المضافة",
      "أجهزة كاشير محمولة وملحقات POS",
      "وصول سحابي من الأجهزة الذكية",
      "خيارات دفع وباقات متعددة بينها باقة مجانية محدودة المدة"
    ],
    "highlights_en": [
      "Fast, focused point of sale",
      "Product & inventory management",
      "Electronic invoicing & tax integration",
      "Daily summaries & reports",
      "Invoice printing & printer setup",
      "VAT support",
      "Mobile POS devices & accessories",
      "Cloud access across smart devices",
      "Multiple payment options and plans, including a limited free plan"
    ],
    "technologies": [
      "Flutter",
      "Cloud Platform",
      "POS",
      "E-Invoicing",
      "ZATCA Integration"
    ],
    "accent": "amber",
    "visual": "pos",
    "frameTone": "light",
    "country_ar": "السعودية",
    "country_en": "Saudi Arabia",
    "coverImage": "/projects/tog/tog-sunmi-v2s.webp",
    "website": "https://tog.sa/",
    "playStore": "https://play.google.com/store/apps/details?id=com.manaratalasr.apps.tog1_3&hl=ar",
    "galleryTitle_ar": "طوق داخل بيئة العمل",
    "galleryTitle_en": "TOG in the real workflow",
    "galleryIntro_ar": "بدل عرض Mockups عامة، هذه لقطات فعلية من تجربة طوق توضح نقطة البيع، المنتجات، التقارير، الفوترة والطباعة كأجزاء مترابطة من نفس النظام.",
    "galleryIntro_en": "Rather than generic mockups, these product views show TOG across the actual workflow: point of sale, products, reports, invoicing and printing as connected parts of the same system.",
    "gallery": [
      {
        "src": "/projects/tog/tog-pos.webp",
        "title_ar": "نقطة البيع",
        "title_en": "Point of Sale",
        "caption_ar": "واجهة بيع موجهة للاستخدام السريع مع المنتجات والتسعير وإتمام الفاتورة.",
        "caption_en": "A checkout-focused interface for products, pricing and completing the sale quickly."
      },
      {
        "src": "/projects/tog/tog-summary-reports.webp",
        "title_ar": "الملخصات والتقارير",
        "title_en": "Summaries & Reports",
        "caption_ar": "متابعة المبيعات والمقبوضات والمصروفات والمرتجعات بصورة يومية واضحة.",
        "caption_en": "A clear daily view of sales, receipts, expenses and returns."
      },
      {
        "src": "/projects/tog/tog-electronic-invoices.webp",
        "title_ar": "الفوترة الإلكترونية",
        "title_en": "Electronic Invoicing",
        "caption_ar": "إصدار الفواتير إلكترونيًا ضمن نفس تدفق المبيعات بدون فصل المستخدم عن النظام.",
        "caption_en": "Electronic invoices issued as part of the same sales workflow without moving users to a separate tool."
      },
      {
        "src": "/projects/tog/tog-printing.webp",
        "title_ar": "الطباعة",
        "title_en": "Printing",
        "caption_ar": "إعداد الطابعات واختبارها والتحكم في سيناريوهات طباعة الفواتير.",
        "caption_en": "Printer setup, testing and control over invoice printing scenarios."
      },
      {
        "src": "/projects/tog/tog-products.webp",
        "title_ar": "إدارة المنتجات",
        "title_en": "Product Management",
        "caption_ar": "قائمة منتجات قابلة للبحث والمتابعة ضمن إدارة النشاط اليومية.",
        "caption_en": "Searchable product management integrated into everyday business operations."
      },
      {
        "src": "/projects/tog/tog-services.webp",
        "title_ar": "الخدمات والعمليات",
        "title_en": "Services & Operations",
        "caption_ar": "وصول موحد لنقطة البيع والفروع والملخص والمناوبات والسندات والتقارير.",
        "caption_en": "Unified access to POS, branches, summaries, shifts, vouchers and reports."
      },
      {
        "src": "/projects/tog/tog-ecosystem.webp",
        "title_ar": "منظومة متعددة الأجهزة",
        "title_en": "Multi-device Ecosystem",
        "caption_ar": "تجربة تمتد بين الموبايل وشاشة التشغيل وأجهزة نقطة البيع في نفس بيئة العمل.",
        "caption_en": "An experience spanning mobile, operations screens and point-of-sale hardware in one environment."
      },
      {
        "src": "/projects/tog/tog-brand.webp",
        "title_ar": "هوية طوق",
        "title_en": "TOG Identity",
        "caption_ar": "هوية المنتج المرئية المبنية حول اللون الأصفر وطابع نقاط البيع والتجارة.",
        "caption_en": "The product identity built around TOG's yellow retail and point-of-sale visual language."
      },
      {
        "src": "/projects/tog/tog-sunmi-v2s.webp",
        "title_ar": "نقطة بيع محمولة SUNMI V2s",
        "title_en": "SUNMI V2s Mobile POS",
        "caption_ar": "تشغيل طوق على جهاز كاشير محمول يجمع شاشة نقطة البيع والطباعة والدفع في جهاز واحد مناسب للعمل الميداني ونقاط البيع السريعة.",
        "caption_en": "TOG running on a handheld SUNMI V2s terminal that combines the POS interface, printing and payment-ready hardware in one mobile device."
      },
      {
        "src": "/projects/tog/tog-accounting-ecosystem-poster.webp",
        "title_ar": "منظومة طوق المحاسبية",
        "title_en": "TOG Accounting Ecosystem",
        "caption_ar": "عرض متكامل للبرنامج مع الشاشات والأجهزة والطابعات والباركود والملحقات التي تخدم نقاط البيع والمخزون والمحاسبة.",
        "caption_en": "A complete view of the software alongside screens, printers, barcode devices and accessories used across POS, inventory and accounting workflows."
      },
      {
        "src": "/projects/tog/tog-zatca-integration.webp",
        "title_ar": "الربط مع هيئة الزكاة والضريبة والجمارك",
        "title_en": "ZATCA Integration",
        "caption_ar": "تكامل الفوترة مع هيئة الزكاة والضريبة والجمارك لتسهيل إرسال الفواتير ودعم الامتثال داخل دورة البيع.",
        "caption_en": "E-invoicing integration with the Zakat, Tax and Customs Authority to simplify invoice submission and support compliance within the sales flow."
      },
      {
        "src": "/projects/tog/tog-mobile-cashier.webp",
        "title_ar": "كاشير متنقل",
        "title_en": "Mobile Cashier",
        "caption_ar": "تجربة كاشير محمولة للمطاعم والكافيهات والتموينات والمتاجر والمندوبين مع طباعة فورية وإدارة المبيعات والمخزون.",
        "caption_en": "A mobile cashier experience for restaurants, cafés, retail and field teams with instant receipt printing plus sales and inventory operations."
      },
      {
        "src": "/projects/tog/tog-complete-showcase.webp",
        "title_ar": "طوق كنظام تشغيل متكامل",
        "title_en": "TOG Complete Showcase",
        "caption_ar": "تجميع بصري يوضح البرنامج، الكاشير المحمول، التكامل الضريبي، الأجهزة والملحقات كمنظومة واحدة مترابطة.",
        "caption_en": "A portfolio overview presenting the software, mobile cashier, tax integration, devices and accessories as one connected operating system."
      }
    ]
  },
  {
    "slug": "hogga",
    "title_ar": "حُجّة (Hogga)",
    "title_en": "Hogga",
    "eyebrow_ar": "تطبيق ومنصة الخدمات والاستشارات القانونية",
    "eyebrow_en": "Legal Consultations & Case Management App — Oman",
    "category": "mobile",
    "summary_ar": "منصة تطبيقات جوال متكاملة في سلطنة عُمان لربط العملاء بالمحامين المعتمدين، وإدارة الاستشارات القانونية، الطلبات، المحادثات، والمكالمات الصوتية وتنظيم ملفات القضايا.",
    "summary_en": "Dedicated legal-services mobile platform for the Omani market connecting clients with licensed lawyers for consultations, case requests, audio calls, and structured file tracking.",
    "challenge_ar": "تنظيم التواصل القانوني والمكالمات والملفات بين العميل والمحامي يتطلب خصوصية عالية وجدولة مواعيد دقيقة تحت إشراف المنصة.",
    "challenge_en": "Connecting clients and lawyers requires structured case intake, privacy-safe voice/chat flows, and administrative oversight.",
    "solution_ar": "تم بناء تطبيق Flutter متكامل يدعم حسابات العملاء وحسابات المحامين، مع شاشات استقبال المكالمات الواردة، متابعة الطلبات، وحفظ تاريخ الاستشارات.",
    "solution_en": "Engineered a dual-role Flutter application for clients and lawyers supporting consultation bookings, in-app call launching, and case progress tracking.",
    "highlights_ar": [
      "ربط مباشر بين العملاء والمحامين المعتمدين في عُمان",
      "واجهة خاصة للعميل وأخرى لإدارة طلبات المحامي",
      "إشعارات وتكامل مكالمات واردة",
      "هوية بصرية عربية متماسكة وواضحة"
    ],
    "highlights_en": [
      "Verified client-to-lawyer marketplace built for Oman",
      "Separate client consultation and lawyer request workspaces",
      "In-app incoming call and case status alerts",
      "Clean RTL Arabic Flutter UX"
    ],
    "technologies": [
      "Flutter",
      "Dart",
      "REST APIs",
      "State Management",
      "Push & Call Launcher"
    ],
    "accent": "amber",
    "visual": "mobile-showcase",
    "frameTone": "light",
    "country_ar": "سلطنة عُمان",
    "country_en": "Oman",
    "iconImage": "/projects/hogga/icon.png",
    "brandColor": "#422716",
    "uiModules_ar": [
      "طلب استشارة قانونية",
      "تصفح المحامين",
      "اتصالات وملفات القضايا",
      "حسابات العميل والمحامي"
    ],
    "uiModules_en": [
      "Request Legal Advice",
      "Browse Lawyers",
      "Case Files & Calls",
      "Client & Lawyer Views"
    ],
    "coverImage": "/projects/hogga/cover.png",
    "playStore": "https://play.google.com/store/apps/details?id=com.hogga.app.hogga",
    "appStore": "https://apps.apple.com/sa/app/hogga/id6785798483",
    "galleryTitle_ar": "شاشات تطبيق حُجّة على المتاجر",
    "galleryTitle_en": "Hogga App Screens on Stores",
    "galleryIntro_ar": "لقطات فعلية لتجربة المستخدم في تطبيق حُجّة المنشور على Apple App Store وGoogle Play.",
    "galleryIntro_en": "Real user workflow screens from the live Hogga app published on Apple App Store & Google Play.",
    "gallery": [
      {
        "src": "/projects/hogga/screen-1.png",
        "title_ar": "حجز الاستشارات القانونية",
        "title_en": "Book Legal Advice",
        "caption_ar": "اختيار نوع الاستشارة والتواصل عبر المكالمة أو الاجتماع الأونلاين.",
        "caption_en": "Choose consultation mode via call or online meeting."
      },
      {
        "src": "/projects/hogga/screen-2.png",
        "title_ar": "إدارة ومتابعة القضايا",
        "title_en": "Cases Management",
        "caption_ar": "البحث والفرز لمتابعة القضايا قيد العمل والمكتملة.",
        "caption_en": "Search and filter active and completed legal cases."
      },
      {
        "src": "/projects/hogga/screen-3.png",
        "title_ar": "مراحل سير القضية",
        "title_en": "Step-by-Step Tracking",
        "caption_ar": "تتبع حالة الطلب من الطلب الجديد حتى الاعتماد والاكتامل مع المستندات.",
        "caption_en": "Track every milestone from intake to resolution with uploaded docs."
      },
      {
        "src": "/projects/hogga/screen-4.png",
        "title_ar": "استشارة أونلاين والمحادثات",
        "title_en": "Live Online Sessions",
        "caption_ar": "جلسات مرئية ومحادثات فورية آمنة مع المحامين.",
        "caption_en": "Secure live video and voice legal consultations."
      }
    ]
  },
  {
    "slug": "a2-store",
    "title_ar": "A² Store",
    "title_en": "A² Store",
    "eyebrow_ar": "متجر أزياء رجالية ثنائي اللغة ولوحة تشغيل",
    "eyebrow_en": "Bilingual Fashion Storefront & Ops Dashboard",
    "category": "platform",
    "summary_ar": "متجر إلكتروني متكامل لبيع الملابس والأزياء الرجالية، مبني بـ Next.js وPostgreSQL وPrisma، مع تسعير ديناميكي للشحن عبر 27 محافظة مصرية ومعالجة ذرية للمخزون والطلبات.",
    "summary_en": "Full bilingual fashion e-commerce platform powered by Next.js, Prisma, and PostgreSQL, featuring atomic stock control, admin media library, and live shipping across all 27 Egyptian governorates.",
    "challenge_ar": "متاجر الملابس تحتاج تجربة تصفح سريعة تبرز تفاصيل القطع وتمنع أخطاء المخزون أثناء الطلبات المتزامنة مع إدارة مرنة لمناطق الشحن والخصومات.",
    "challenge_en": "Fashion storefronts require crisp mobile browsing paired with race-free inventory locking and flexible regional shipping calculations.",
    "solution_ar": "بنينا الواجهة بأسلوب editorial عصري ثنائي اللغة (عربي/إنجليزي) مع لوحة إدارة متكاملة للطلبات والمتغيرات والمكتبة الإعلامية وإعدادات الشحن.",
    "solution_en": "Engineered a bilingual storefront with full RTL support alongside an admin operations dashboard managing products, variants, orders, and governorate shipping.",
    "highlights_ar": [
      "واجهة ثنائية اللغة عربية وإنجليزية كاملة",
      "تسعير شحن ديناميكي لـ 27 محافظة",
      "إدارة المخزون والمتغيرات ومعالجة ذرية للطلبات",
      "لوحة تحكم ومكتبة وسائط متكاملة"
    ],
    "highlights_en": [
      "Complete Arabic & English storefront experience",
      "Dynamic shipping calculator across 27 governorates",
      "Atomic checkout inventory locking with PostgreSQL & Prisma",
      "Built-in operations dashboard & media library"
    ],
    "technologies": [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Tailwind CSS",
      "Framer Motion"
    ],
    "accent": "indigo",
    "visual": "pos",
    "frameTone": "dark",
    "country_ar": "مصر",
    "country_en": "Egypt",
    "coverImage": "/projects/a2-store/cover.png",
    "galleryTitle_ar": "متجر A² Store من الداخل",
    "galleryTitle_en": "Inside A² Store",
    "galleryIntro_ar": "لقطات فعلية من واجهة المتجر الرئيسية وقائمة المنتجات وتفاصيل التسوق.",
    "galleryIntro_en": "Live renders of the storefront homepage, featured collection, and product cards.",
    "gallery": [
      {
        "src": "/projects/a2-store/cover.png",
        "title_ar": "الواجهة الرئيسية",
        "title_en": "Storefront Hero",
        "caption_ar": "عرض هوية البراند مع تنقل فوري بين الأقسام واللغتين.",
        "caption_en": "Hero presentation highlighting collections with seamless bilingual toggle."
      },
      {
        "src": "/projects/a2-store/products.png",
        "title_ar": "شبكة المنتجات والخصومات",
        "title_en": "Product Catalog & Discounts",
        "caption_ar": "عرض الأسعار والخصومات والمقاسات وتجربة المعاينة السريعة.",
        "caption_en": "Product grid with active badges, pricing comparisons, and quick wishlist controls."
      }
    ]
  },
  {
    "slug": "bub-book-your-beauty",
    "title_ar": "BUB – Book Your Beauty",
    "title_en": "BUB – Book Your Beauty",
    "eyebrow_ar": "منصة حجز صالونات وخدمات تجميل",
    "eyebrow_en": "Beauty Services Booking Platform",
    "category": "mobile",
    "summary_ar": "تطبيق ذكي لحجز صالونات التجميل وخدمات العناية الشخصية في عُمان، يجمع اكتشاف المراكز ومقارنة الخدمات والفلترة والحجز والمتابعة والدفع في تجربة واحدة، مع أدوات تشغيل لمقدمي الخدمات.",
    "summary_en": "A beauty-services booking app for Oman that brings salon discovery, service comparison, filtering, booking, tracking and payment into one experience, alongside operating tools for service providers.",
    "challenge_ar": "الوصول إلى مركز تجميل مناسب غالبًا يتطلب مكالمات ورسائل ومقارنة غير منظمة بين الأسعار والمواعيد والخدمات. وفي الجهة الأخرى يحتاج مقدم الخدمة إلى إدارة الموظفين والخدمات والحجوزات بطريقة واضحة بدون الاعتماد على متابعة يدوية متفرقة.",
    "challenge_en": "Finding the right beauty provider often means calls, messages and scattered comparisons across pricing, availability and services. Providers also need a clear way to manage staff, services and bookings without fragmented manual follow-up.",
    "solution_ar": "تم تصميم BUB كمنصة تربط العميل بالمركز من أول البحث والفلترة واختيار الخدمة والموعد، ثم إرسال طلب الحجز وانتظار موافقة المركز قبل الدفع. ويكمل ذلك جانب إداري لمقدمي الخدمات لإدارة الموظفين والخدمات والحجوزات من نفس المنظومة.",
    "solution_en": "BUB connects customers with providers from search and filtering through service and time selection, booking request, provider approval and then payment. A provider-side management flow complements the customer app with staff, services and booking administration.",
    "highlights_ar": [
      "اكتشاف صالونات ومراكز التجميل",
      "بحث وفلترة حسب المنطقة والسعر والخدمة والتقييم",
      "اختيار الخدمة والموعد المناسب",
      "تأكيد المركز للحجز قبل الدفع",
      "متابعة حالة الحجوزات",
      "المفضلة ومقارنة الخيارات",
      "إدارة الموظفين والخدمات لمقدم الخدمة",
      "تجربة عربية واضحة وموجهة للموبايل"
    ],
    "highlights_en": [
      "Salon and beauty-center discovery",
      "Filtering by location, price, service and rating",
      "Service and appointment selection",
      "Provider approval before payment",
      "Booking status tracking",
      "Favorites and option comparison",
      "Provider staff and service management",
      "Arabic-first mobile experience"
    ],
    "technologies": [
      "Mobile App",
      "Booking Platform",
      "Service Marketplace",
      "Payments & Scheduling"
    ],
    "accent": "gold",
    "visual": "cv",
    "frameTone": "light",
    "country_ar": "سلطنة عُمان",
    "country_en": "Oman",
    "coverImage": "/projects/bub/cover.webp",
    "playStore": "https://play.google.com/store/apps/details?id=com.bub1.app",
    "appStore": "https://apps.apple.com/us/app/bub-book-your-beauty/id6773297044",
    "galleryTitle_ar": "رحلة الحجز وإدارة الخدمة داخل BUB",
    "galleryTitle_en": "Booking and provider operations inside BUB",
    "galleryIntro_ar": "اللقطات التالية توضح المنتج من الجهتين: العميل الذي يبحث ويقارن ويحجز، ومقدم الخدمة الذي يدير بياناته وخدماته وحجوزاته.",
    "galleryIntro_en": "These product views show both sides of the platform: the customer discovering and booking services, and the provider managing listings, staff and appointments.",
    "gallery": [
      {
        "src": "/projects/bub/overview.webp",
        "title_ar": "نظرة شاملة على المنتج",
        "title_en": "Product overview",
        "caption_ar": "عرض يجمع رحلة البحث والحجوزات وإدارة الموظفين والخدمات ضمن هوية BUB.",
        "caption_en": "A combined view of discovery, bookings and provider operations in the BUB visual identity."
      },
      {
        "src": "/projects/bub/home.webp",
        "title_ar": "الرئيسية واكتشاف الخدمات",
        "title_en": "Home & discovery",
        "caption_ar": "تصنيفات وخدمات مقترحة مع وصول سريع للبحث والحجز والمفضلة.",
        "caption_en": "Categories and featured services with fast access to search, booking and favorites."
      },
      {
        "src": "/projects/bub/search.webp",
        "title_ar": "البحث",
        "title_en": "Search",
        "caption_ar": "بحث مباشر عن صالون أو مركز تجميل أو خدمة محددة مع اختيار نطاق البحث.",
        "caption_en": "Direct search across salons, beauty centers and specific services with focused search modes."
      },
      {
        "src": "/projects/bub/results.webp",
        "title_ar": "نتائج البحث والفلاتر",
        "title_en": "Results & filters",
        "caption_ar": "فلترة النتائج ومقارنة المراكز والخدمات للوصول إلى الاختيار الأنسب.",
        "caption_en": "Filtered results help users compare providers and services before choosing."
      },
      {
        "src": "/projects/bub/service-detail.webp",
        "title_ar": "تفاصيل الخدمة والحجز",
        "title_en": "Service detail & booking",
        "caption_ar": "تفاصيل الخدمة والموقع والحالة والتقييم مع دعوة واضحة لإرسال طلب الحجز.",
        "caption_en": "Service, location, availability and rating details with a clear booking action."
      },
      {
        "src": "/projects/bub/favorites.webp",
        "title_ar": "المفضلة",
        "title_en": "Favorites",
        "caption_ar": "حفظ الخدمات والمراكز المفضلة للرجوع إليها والمقارنة بينها بسهولة.",
        "caption_en": "Saved providers and services make repeat discovery and comparison easier."
      },
      {
        "src": "/projects/bub/provider-dashboard.webp",
        "title_ar": "لوحة مقدم الخدمة",
        "title_en": "Provider dashboard",
        "caption_ar": "إدارة المكان والخدمات والموظفين من جانب مقدم الخدمة ضمن نفس المنصة.",
        "caption_en": "Provider-side management for the venue, services and staff inside the same platform."
      }
    ]
  },
  {
    "slug": "deliver-it",
    "title_ar": "Deliver It",
    "title_en": "Deliver It",
    "eyebrow_ar": "منصة مؤسسية لإدارة الشحن والعمليات اللوجستية",
    "eyebrow_en": "Enterprise Logistics & Parcel Delivery Operations Platform",
    "category": "business",
    "summary_ar": "منصة تشغيل متكاملة لشركات الشحن وإدارة توصيل الطرود B2B/B2C، تغطي دورة حياة الشحنة من طلبات الاستلام لدى التجار والاستلام بالباركود داخل المخزن، مرورًا بالتوزيع الميداني والتسليم الجزئي، وحتى التحصيلات المالية وتسويات التجار وعهد المناديب.",
    "summary_en": "An enterprise B2B/B2C logistics operations platform that manages the shipment lifecycle from merchant pickup requests and warehouse barcode intake through field dispatch, partial delivery, COD reconciliation, merchant settlements and driver cash custody.",
    "challenge_ar": "عمليات الشحن اليومية تجمع بين التجار والمخازن والمناديب والعملاء والمحاسبة، ومع تعدد حالات الشحنة تصبح الأخطاء التشغيلية والمالية أكثر احتمالًا، خصوصًا في التسليم الجزئي والمرتجعات والتحصيل النقدي واعتماد الحالات الميدانية. المطلوب كان نظامًا يجعل شركة الشحن صاحبة الحالة الرسمية ويجمع التشغيل والمحاسبة والصلاحيات في مسار واحد قابل للمراجعة.",
    "challenge_en": "Daily logistics operations span merchants, warehouses, couriers, recipients and accounting teams. With many shipment states, the risk of operational and financial errors grows around partial delivery, returns, cash collection and field updates. The platform needed to keep the logistics company as the authority over official statuses while connecting operations, accounting and permissions in one auditable workflow.",
    "solution_ar": "تم تصميم لوحة Deliver It كمركز قيادة تشغيلي يربط إدارة الشحنات بمركز العمليات، المندوبين، التجار، المحادثات، التقارير والمحاسبة. يدعم النظام محرك تسليم جزئي يقسم البوليصة عند استلام بعض العناصر ورفض أخرى، ونظام استلام بالباركود، وطباعة مجمعة للملصقات الحرارية وA4، وتسويات التجار وعهد المناديب وقيود مالية، مع RBAC لأدوار الإدارة والعمليات والمحاسبة والدعم.",
    "solution_en": "Deliver It was designed as an operational command center connecting shipment management, operations, drivers, merchants, chat, reporting and accounting. It includes a partial-delivery engine that splits shipments when only part of an order is accepted, warehouse barcode intake, bulk thermal/A4 label printing, merchant settlements, driver COD custody and ledger workflows, all protected by role-based access for management, operations, accounting and support.",
    "highlights_ar": [
      "مركز عمليات موحد للاستلام والتأكيد والتوزيع والتحديثات والمرتجعات",
      "محرك تسليم جزئي وتقسيم البوالص مع Retry وReturn Cases",
      "احتساب COD للقطع المستلمة مع الحفاظ على قواعد رسوم الشحن",
      "استلام مخزني بالباركود مع كشف المسح المكرر والدفعات الناقصة",
      "طباعة Bulk للملصقات الحرارية 10×15 وA4 مع CODE128 SVG",
      "إدارة المناديب والتجار والمستخدمين والصلاحيات RBAC",
      "مطابقة عهد المناديب والتحصيلات النقدية وتسويات التجار",
      "دفتر قيود مالية وإغلاق ومراجعة الفترات الشهرية",
      "تقارير تشغيلية ومالية قابلة للتصفية والتصدير",
      "محادثات داخلية تربط الدعم والتشغيل بالتجار"
    ],
    "highlights_en": [
      "Unified operations center for pickup, intake, dispatch, field updates and returns",
      "Partial-delivery shipment splitting with retry and return child cases",
      "COD calculation for accepted items while preserving shipping-fee rules",
      "Warehouse barcode intake with duplicate-scan and missing-batch handling",
      "Bulk 10×15 thermal and A4 label printing with a pure CODE128 SVG engine",
      "Drivers, merchants, users and role-based access control",
      "Driver cash custody, COD reconciliation and merchant settlements",
      "Automated ledger workflows and monthly accounting close",
      "Filterable operational and financial reporting with export workflows",
      "Internal chat connecting support, operations and merchants"
    ],
    "technologies": [
      "React 19",
      "TypeScript",
      "Vite",
      "Context API",
      "Domain Reducers",
      "Lucide React",
      "CODE128 SVG",
      "LocalStorage"
    ],
    "accent": "indigo",
    "visual": "shipping",
    "frameTone": "dark",
    "country_ar": "مصر",
    "country_en": "Egypt",
    "coverImage": "/projects/deliver-it/deliver-it-cover.webp",
    "website": "https://deliver-it-dashboard.vercel.app/",
    "galleryTitle_ar": "لوحة Deliver It عبر دورة التشغيل الكاملة",
    "galleryTitle_en": "Deliver It across the full logistics workflow",
    "galleryIntro_ar": "هذه لقطات فعلية من لوحة التشغيل توضح كيف تم تنظيم المراحل الأساسية داخل شركة الشحن: المتابعة اليومية، مركز العمليات، إدارة الشحنات، المندوبين والتجار، الصلاحيات، المحاسبة، التقارير والمحادثات — ضمن واجهة واحدة متماسكة.",
    "galleryIntro_en": "These real dashboard views show how the logistics workflow is organized across daily monitoring, the operations center, shipment management, drivers, merchants, permissions, accounting, reporting and internal chat within one coherent interface.",
    "gallery": [
      {
        "src": "/projects/deliver-it/overview.webp",
        "title_ar": "الرئيسية ومؤشرات التشغيل",
        "title_en": "Operations overview",
        "caption_ar": "ملخص لحظي للشحنات وحالات التسليم والتحصيلات والتسويات والمندوبين النشطين مع أحدث الشحنات.",
        "caption_en": "A live operational overview of shipments, delivery states, collections, settlements, active drivers and recent shipments."
      },
      {
        "src": "/projects/deliver-it/operations-center.webp",
        "title_ar": "مركز العمليات",
        "title_en": "Operations center",
        "caption_ar": "واجهة تشغيلية لتأكيد الاستلام من التجار، توزيع الشحنات، متابعة البوالص واعتماد الحالات قبل انتقالها للمرحلة التالية.",
        "caption_en": "An operational workspace for merchant pickup intake, shipment assignment, airwaybill handling and controlled status approval."
      },
      {
        "src": "/projects/deliver-it/shipments.webp",
        "title_ar": "إدارة الشحنات",
        "title_en": "Shipment management",
        "caption_ar": "بحث وفلاتر حسب الحالة والمحافظة والمندوب والتاجر مع عرض رقم الشحنة والحالة والدفع والمبلغ والإجراءات المتاحة.",
        "caption_en": "Search and filters by status, governorate, driver and merchant with shipment identifiers, payment state, amounts and actions."
      },
      {
        "src": "/projects/deliver-it/users-permissions.webp",
        "title_ar": "المستخدمون والصلاحيات",
        "title_en": "Users & permissions",
        "caption_ar": "إدارة المستخدمين والأدوار والصلاحيات التفصيلية مع فصل واضح بين الإدارة والعمليات والمحاسبة والدعم.",
        "caption_en": "Detailed user, role and permission management separating management, operations, accounting and support responsibilities."
      },
      {
        "src": "/projects/deliver-it/drivers.webp",
        "title_ar": "إدارة المناديب",
        "title_en": "Driver management",
        "caption_ar": "متابعة حالة المندوب والمنطقة والعهدة وتسليمات اليوم والكاش المعلق مع إجراءات الإدارة والتعديل.",
        "caption_en": "Driver status, zones, custody, daily deliveries and pending cash with operational management actions."
      },
      {
        "src": "/projects/deliver-it/merchants.webp",
        "title_ar": "إدارة التجار",
        "title_en": "Merchant management",
        "caption_ar": "بيانات التجار وأحجام الشحنات وقيم الدوران والتسويات المعلقة وإجمالي التجارة في شاشة واحدة.",
        "caption_en": "Merchant profiles, shipment volumes, turnover, pending settlements and overall merchant activity in one view."
      },
      {
        "src": "/projects/deliver-it/accounting-close.webp",
        "title_ar": "المحاسبة وتقفيلة الشهر",
        "title_en": "Accounting & monthly close",
        "caption_ar": "مراجعة قيمة أوردرات البزنس والتحصيل COD ومستحقات التجار وصافي الشركة مع قائمة تحقق لإغلاق الفترة.",
        "caption_en": "Monthly reconciliation of order value, COD collections, merchant liabilities and company net position with a close checklist."
      },
      {
        "src": "/projects/deliver-it/reports.webp",
        "title_ar": "التقارير والإحصائيات",
        "title_en": "Reports & analytics",
        "caption_ar": "تقارير مرنة للمبيعات والبلاد والتشغيل والمناديب والمحافظات مع مؤشرات سريعة وتصدير Excel.",
        "caption_en": "Flexible reporting across sales, regions, operations, drivers and governorates with quick KPIs and Excel export."
      },
      {
        "src": "/projects/deliver-it/chat.webp",
        "title_ar": "المحادثات",
        "title_en": "Internal chat",
        "caption_ar": "مساحة تواصل داخلية بين فريق التشغيل والتجار لمتابعة الاستفسارات وحالات الشحنات بدون فصلها عن النظام.",
        "caption_en": "Built-in communication between operations teams and merchants so shipment discussions stay inside the operating system."
      },
      {
        "src": "/projects/deliver-it/shipments-alt.webp",
        "title_ar": "فلاتر وحالات الشحنات",
        "title_en": "Shipment status filtering",
        "caption_ar": "عرض آخر لإدارة الشحنات يبرز حالات مثل في الطريق والمرتجع مع التحكم في الفلاتر وإعادة الضبط والإجراءات السريعة.",
        "caption_en": "A shipment-state view highlighting in-transit and returned cases with filter controls, reset actions and quick row tools."
      }
    ]
  },
  {
    "slug": "muthamin",
    "title_ar": "مُثمّن (Muthamin)",
    "title_en": "Muthamin",
    "eyebrow_ar": "تطبيق التقييم العقاري والفحص الفني",
    "eyebrow_en": "Real Estate Appraisal & Inspection App",
    "category": "mobile",
    "summary_ar": "تطبيق متخصص لتقديم وإدارة طلبات التقييم والتثمين العقاري، يربط العملاء والبنوك والشركات بمقيّمين معتمدين مع رفع بيانات العقار ومتابعة إصدار تقارير التقييم.",
    "summary_en": "Dedicated real-estate valuation platform connecting property owners and institutional clients with certified appraisers for structured inspection intake and valuation report delivery.",
    "challenge_ar": "طلبات التقييم العقاري تحتاج إدخال بيانات دقيقة لموقع العقار ومستنداته ومتابعة حالة المعاينة حتى صدور التقرير المعتمد.",
    "challenge_en": "Property valuation workflows need accurate asset intake, site inspection checklists, and transparent status updates through report delivery.",
    "solution_ar": "تطبيق Flutter احترافي بهوية كحلية رسمية يدعم رفع طلبات التثمين، متابعة خطوات الفحص، وحفظ التقارير في سجل موحد.",
    "solution_en": "Delivered an institutional-grade Flutter app streamlining appraisal requests, field review tracking, and report archiving.",
    "highlights_ar": [
      "تقديم طلبات التقييم والتثمين العقاري إلكترونيًا",
      "متابعة حالة المعاينة والتقرير لحظيًا",
      "واجهة موثوقة ومباشرة للأفراد والشركات",
      "توثيق وإدارة كاملة لطلبات العقارات"
    ],
    "highlights_en": [
      "Digital property appraisal request submission",
      "Live field inspection and report tracking",
      "Trusted corporate visual identity",
      "Centralized valuation order history"
    ],
    "technologies": [
      "Flutter",
      "Real Estate Tech",
      "REST APIs",
      "Appraisal Flow"
    ],
    "accent": "blue",
    "visual": "mobile-showcase",
    "frameTone": "light",
    "country_ar": "السعودية والخليج",
    "country_en": "Saudi & Gulf",
    "iconImage": "/projects/muthamin/icon.png",
    "brandColor": "#122954",
    "uiModules_ar": [
      "طلب تقييم عقاري جديد",
      "رفع مستندات وموقع العقار",
      "متابعة حالة المعاينة",
      "إصدار تقرير التثمين"
    ],
    "uiModules_en": [
      "New Appraisal Request",
      "Asset Docs & Location",
      "Inspection Status",
      "Valuation Reports"
    ],
    "coverImage": "/projects/muthamin/cover.png",
    "playStore": "https://play.google.com/store/apps/details?id=com.muthamin.app.muthamin",
    "appStore": "https://apps.apple.com/sa/app/muthamin-%D9%85%D8%AB%D9%85%D9%86/id6787793573",
    "galleryTitle_ar": "شاشات تطبيق مُثمّن على المتاجر",
    "galleryTitle_en": "Muthamin App Screens on Stores",
    "galleryIntro_ar": "لقطات رسمية من تطبيق مُثمّن للتثمين العقاري على Apple App Store وGoogle Play.",
    "galleryIntro_en": "Official Muthamin property valuation screens published on App Store & Google Play.",
    "gallery": [
      {
        "src": "/projects/muthamin/screen-1.png",
        "title_ar": "تسجيل العميل وشركة التثمين",
        "title_en": "Client & Appraiser Sign-In",
        "caption_ar": "فصل واضح لتسجيل العملاء وشركات التثمين المعتمدة.",
        "caption_en": "Dedicated entry points for clients and certified appraisal firms."
      },
      {
        "src": "/projects/muthamin/screen-2.png",
        "title_ar": "تسجيل الدخول الآمن",
        "title_en": "Verified Sign-In",
        "caption_ar": "دخول برقم الهاتف وإدارة جلسات العمل.",
        "caption_en": "Phone-verified login for property owners and inspectors."
      },
      {
        "src": "/projects/muthamin/screen-3.png",
        "title_ar": "اختيار المقيّمين العقاريين",
        "title_en": "Select Appraisers",
        "caption_ar": "مقارنة شركات التقييم حسب التقييم، سرعة الاستجابة والموقع.",
        "caption_en": "Compare accredited appraisal firms by response time and ratings."
      },
      {
        "src": "/projects/muthamin/screen-4.png",
        "title_ar": "متابعة طلبات التثمين",
        "title_en": "Appraisal Request Tracking",
        "caption_ar": "سجل متكامل لطلبات التثمين والتقارير الصادرة.",
        "caption_en": "Full order status tracking and delivered valuation reports."
      }
    ]
  },
  {
    "slug": "drralbayan",
    "title_ar": "درر البيان",
    "title_en": "Dorar Al Bayan",
    "eyebrow_ar": "متجر إلكتروني لبيع اللحوم الطازجة",
    "eyebrow_en": "Fresh Meat E-commerce Store",
    "category": "platform",
    "summary_ar": "منصة تجارة إلكترونية متخصصة في بيع وتوصيل اللحوم الطازجة، مصممة لتوفير تجربة تسوق سلسة من تصفح الأقسام واختيار التقطيعات المناسبة حتى إتمام الطلب ومتابعة التوصيل.",
    "summary_en": "An e-commerce platform specialized in selling and delivering fresh meat, designed to provide a seamless shopping experience from browsing cuts to checkout and delivery tracking.",
    "challenge_ar": "بيع اللحوم عبر الإنترنت يتطلب نظام طلب مرن يسمح للعملاء باختيار التقطيع والتغليف والوزن المناسب، بالإضافة إلى ضرورة بناء ثقة مع العميل من خلال واجهة احترافية ومريحة.",
    "challenge_en": "Selling meat online requires a flexible ordering system that allows customers to choose the cut, packaging, and weight, in addition to building trust through a professional and convenient interface.",
    "solution_ar": "تم بناء متجر متكامل بواجهة مستخدم سهلة لتصفح المنتجات المتنوعة، مع نظام سلة وإتمام طلب مبسط، وتضمين أقسام لضمان الجودة والأسئلة الشائعة لتسهيل قرار الشراء.",
    "solution_en": "Built a comprehensive store with an intuitive UI for browsing diverse products, a simplified cart and checkout system, and integrated quality guarantee and FAQ sections to facilitate purchasing decisions.",
    "highlights_ar": [
      "متجر إلكتروني متكامل",
      "خيارات التقطيع والتغليف",
      "دورة إتمام طلب سريعة",
      "تجربة مستخدم مريحة",
      "إدارة الطلبات",
      "إجابة استفسارات العملاء"
    ],
    "highlights_en": [
      "Complete e-commerce store",
      "Custom cut & packaging options",
      "Fast checkout flow",
      "Smooth user experience",
      "Order management",
      "Customer FAQ"
    ],
    "technologies": [
      "E-commerce",
      "Web Platform",
      "UI/UX Design",
      "Responsive"
    ],
    "accent": "blue",
    "visual": "pos",
    "frameTone": "light",
    "country_ar": "السعودية والخليج",
    "country_en": "Saudi & Gulf",
    "coverImage": "/projects/drralbayan/drralbayan-1.webp",
    "website": "https://www.drralbayan.com/",
    "galleryTitle_ar": "متجر درر البيان من الداخل",
    "galleryTitle_en": "Dorar Al Bayan Store",
    "galleryIntro_ar": "جولة داخل صفحات المتجر توضح تصميم الواجهات بداية من الصفحة الرئيسية وعرض الأقسام، مروراً بصفحات الثقة والأسئلة الشائعة، وصولاً إلى شاشة إتمام الطلب السلسة.",
    "galleryIntro_en": "A tour through the store pages showing the UI design from the homepage and categories to the trust sections, FAQs, and seamless checkout screen.",
    "gallery": [
      {
        "src": "/projects/drralbayan/drralbayan-1.webp",
        "title_ar": "الصفحة الرئيسية",
        "title_en": "Homepage",
        "caption_ar": "واجهة ترحيبية جذابة تركز على جودة اللحوم الطازجة وتشجع العميل على الطلب.",
        "caption_en": "An attractive welcoming interface focusing on fresh meat quality."
      },
      {
        "src": "/projects/drralbayan/drralbayan-2.webp",
        "title_ar": "تصفح الأقسام",
        "title_en": "Browsing Categories",
        "caption_ar": "عرض واضح لأقسام اللحوم المختلفة مثل العجول والمفروم والقطيعات الخاصة لتسهيل الاختيار.",
        "caption_en": "Clear display of different meat categories to facilitate selection."
      },
      {
        "src": "/projects/drralbayan/drralbayan-3.webp",
        "title_ar": "ميزات المتجر والثقة",
        "title_en": "Store Features & Trust",
        "caption_ar": "قسم مخصص لإبراز ميزات الجودة والتغليف والتوصيل السريع لبناء ثقة العميل.",
        "caption_en": "A dedicated section highlighting quality, packaging, and fast delivery to build trust."
      },
      {
        "src": "/projects/drralbayan/drralbayan-4.webp",
        "title_ar": "الأسئلة الشائعة",
        "title_en": "FAQs",
        "caption_ar": "إجابات واضحة على تساؤلات العملاء المعتادة حول جودة اللحوم والتوصيل.",
        "caption_en": "Clear answers to common customer questions regarding meat quality and delivery."
      },
      {
        "src": "/projects/drralbayan/drralbayan-5.webp",
        "title_ar": "إتمام الطلب (Checkout)",
        "title_en": "Checkout",
        "caption_ar": "شاشة مبسطة في خطوة واحدة لإتمام عملية الشراء وإدخال بيانات التوصيل والدفع بسهولة.",
        "caption_en": "A simplified checkout screen for easy purchasing and data entry."
      }
    ]
  },
  {
    "slug": "zone-services",
    "title_ar": "Zone",
    "title_en": "Zone",
    "eyebrow_ar": "سوق خدمات وحجوزات متعددة المجالات",
    "eyebrow_en": "Multi-category Services Marketplace",
    "category": "mobile",
    "summary_ar": "منصة رقمية تعمل كوسيط بين المستخدمين ومقدمي الخدمات، وتجمع خدمات مثل قاعات الأفراح ومراكز التجميل والصيانة وغيرها في مكان واحد لاكتشاف الخيارات والتواصل معها وحجزها بسهولة.",
    "summary_en": "A digital marketplace connecting users with service providers across categories such as wedding venues, beauty centers, maintenance and everyday services, making discovery, contact and booking easier from one place.",
    "challenge_ar": "تعدد مقدمي الخدمات واختلاف طرق التواصل والحجز يجعل البحث عن خيار مناسب عملية تستغرق وقتًا، كما يحتاج مقدم الخدمة إلى طريقة موحدة لإدارة خدماته وحجوزاته ومواعيده بدل الاعتماد على أدوات منفصلة.",
    "challenge_en": "Scattered providers and inconsistent booking methods make service discovery time-consuming. Providers also need one place to manage their services, bookings and schedules instead of relying on disconnected tools.",
    "solution_ar": "تم بناء Zone كطبقة وسيطة منظمة بين الطرفين: المستخدم يستكشف الخدمات ويحجز ويتابع حالته، بينما يحصل مقدم الخدمة على لوحة تحكم لإدارة الخدمات والجداول والمواعيد والحجوزات والتواصل من داخل نفس المنصة.",
    "solution_en": "Zone acts as an organized layer between both sides: users discover services, place bookings and follow their status, while providers manage offerings, schedules, appointments and booking operations from the same platform.",
    "highlights_ar": [
      "اكتشاف خدمات من مجالات متعددة",
      "حجوزات ومتابعة حالة الطلب",
      "إدارة المواعيد والجداول",
      "مفضلة للوصول السريع للخدمات",
      "لوحة تحكم لمقدم الخدمة",
      "إدارة الخدمات والحجوزات من مكان واحد",
      "دعم تصنيفات مثل المناسبات والتجميل والصيانة",
      "تجربة عربية مباشرة على الموبايل"
    ],
    "highlights_en": [
      "Multi-category service discovery",
      "Bookings and request-status tracking",
      "Schedule and appointment management",
      "Favorites for quick access",
      "Provider control panel",
      "Services and bookings managed in one place",
      "Categories spanning events, beauty and maintenance",
      "Arabic-first mobile UX"
    ],
    "technologies": [
      "Mobile App",
      "Service Marketplace",
      "Bookings",
      "Scheduling"
    ],
    "accent": "bronze",
    "visual": "cv",
    "frameTone": "light",
    "country_ar": "الخليج",
    "country_en": "Gulf",
    "coverImage": "/projects/zone/cover.png",
    "playStore": "https://play.google.com/store/apps/details?id=com.zone.app.zone",
    "galleryTitle_ar": "من اكتشاف الخدمة إلى إدارة الحجز",
    "galleryTitle_en": "From service discovery to booking operations",
    "galleryIntro_ar": "تعرض هذه اللقطات كيف يخدم Zone المستخدم ومقدم الخدمة معًا، من تصفح التصنيفات والحجوزات وحتى ضبط الجداول ولوحة التحكم.",
    "galleryIntro_en": "These views show how Zone supports both users and providers, from browsing categories and bookings to schedule configuration and provider controls.",
    "gallery": [
      {
        "src": "/projects/zone/screen-1.png",
        "title_ar": "لوحة تحكم الخدمات والخصومات",
        "title_en": "Provider Control Panel",
        "caption_ar": "إدارة الخدمات والأسعار والخصومات النشطة من داخل التطبيق.",
        "caption_en": "Manage services, pricing, and active discounts directly in the app."
      },
      {
        "src": "/projects/zone/screen-2.png",
        "title_ar": "المزيد ولوحة المزوّد",
        "title_en": "Provider Menu & Hub",
        "caption_ar": "الوصول السريع للحجوزات، الإعدادات، والملف الشخصي لمقدم الخدمة.",
        "caption_en": "Quick navigation to bookings, settings, and provider profile."
      },
      {
        "src": "/projects/zone/screen-3.png",
        "title_ar": "إدارة مواعيد العمل",
        "title_en": "Schedule & Hours Management",
        "caption_ar": "تحديد مواعيد العمل الأسبوعية وأيام الإجازات وساعات التوقف.",
        "caption_en": "Configure weekly working shifts, days off, and break intervals."
      }
    ],
    "appStore": "https://apps.apple.com/sa/app/zone-app/id6782894071"
  },
  {
    "slug": "aksaty",
    "title_ar": "أقساطي (Aksaty SaaS)",
    "title_en": "Aksaty ERP",
    "eyebrow_ar": "منصة سحابية متكاملة لإدارة المبيعات بالتقسيط",
    "eyebrow_en": "Multi-Tenant Installment Sales SaaS Platform",
    "category": "business",
    "summary_ar": "نظام SaaS متعدد المستأجرين مبني بـ Angular 21 وNode.js/Prisma وSQL Server لإدارة المبيعات بالتقسيط: العملاء، المخزون، جداول الأقساط، التحصيلات، المصروفات، والتدفقات النقدية.",
    "summary_en": "Production-grade multi-tenant installment sales ERP combining an Angular 21 + PrimeNG RTL frontend with a Node.js + Prisma + SQL Server backend covering customers, schedules, collections, and cash flow.",
    "challenge_ar": "شركات البيع بالتقسيط تحتاج حسابات دقيقة لجداول الأقساط وتواريخ الاستحقاق والتأخيرات وكشوف العملاء والتقارير النقدية بدون أخطاء أو تداخل حسابات الفروع.",
    "challenge_en": "Installment merchants require multi-tenant ledger safety for staggered payment schedules, overdue tracking, expenses, and branch cash-flow visibility.",
    "solution_ar": "هندسة نظام متكامل يفصل قاعدة بيانات/بيئة كل مستأجر مع واجهة عربية متجاوبة، مع حساب تلقائي لجدولة الأقساط، سجل التحصيل، وإغلاق المصروفات.",
    "solution_en": "Engineered a full Arabic/RTL SaaS platform featuring automated installment schedule calculation, collection logs, expense tracking, and financial reporting.",
    "highlights_ar": [
      "نظام متعدد الشركات والمستأجرين (Multi-Tenant)",
      "جدولة تلقائية للأقساط ومتابعة الاستحقاقات",
      "إدارة العملاء والمنتجات والمصروفات والنقدية",
      "واجهة عربية بالكامل بـ Angular 21 + PrimeNG"
    ],
    "highlights_en": [
      "Multi-tenant isolation for merchants & branches",
      "Automated installment schedules & overdue alerts",
      "Customer ledger, collections & expense cash flow",
      "Angular 21 + Node.js + Prisma + SQL Server"
    ],
    "technologies": [
      "Angular 21",
      "PrimeNG",
      "Node.js",
      "TypeScript",
      "Prisma",
      "SQL Server"
    ],
    "accent": "indigo",
    "visual": "erp",
    "frameTone": "light",
    "country_ar": "مصر والخليج",
    "country_en": "Egypt & Gulf",
    "brandColor": "#0E2346",
    "uiModules_ar": [
      "جداول الأقساط والاستحقاق",
      "تحصيلات النقدية اليومية",
      "ملفات العملاء والضامنين",
      "تقارير المبيعات والأرباح"
    ],
    "uiModules_en": [
      "Installment Schedules",
      "Daily Cash Collections",
      "Customer Ledgers",
      "Profitability Reports"
    ],
    "coverImage": "/projects/aksaty/cover.png"
  },
  {
    "slug": "my-fanni",
    "title_ar": "ماي فني",
    "title_en": "My Fanni",
    "eyebrow_ar": "منصة حجز خدمات صيانة وفنيين",
    "eyebrow_en": "Maintenance & Technician Booking Platform",
    "category": "mobile",
    "summary_ar": "منصة تساعد المستخدم على الوصول إلى فنيين لخدمات الصيانة المختلفة، مع حجز الموعد المناسب، متابعة الخدمة، الاطلاع على التقييمات، والتحقق من بيانات الفنيين لتقديم تجربة أكثر ثقة وتنظيمًا.",
    "summary_en": "A maintenance-services platform that helps users reach technicians, book suitable appointments, track service progress, review ratings and rely on verified technician information for a more organized and trusted experience.",
    "challenge_ar": "طلب خدمات الصيانة غالبًا يبدأ بمشكلة ثقة: من الفني المناسب؟ هل سيصل في الموعد؟ وما مستوى جودة عمله؟ كما أن الاعتماد على المكالمات فقط يجعل الحجز والمتابعة والتقييم غير منظمين.",
    "challenge_en": "Home maintenance starts with a trust problem: finding the right technician, knowing when they will arrive and judging service quality. Phone-only coordination also makes booking, tracking and feedback fragmented.",
    "solution_ar": "ماي فني يجمع رحلة الخدمة في تطبيق واحد: اختيار نوع الصيانة، تحديد الموعد، التعامل مع فنيين موثقين، متابعة الفني والخدمة، ثم الاستفادة من التقييمات والمراجعات. ويضيف النظام عناصر ثقة مثل الكفالة وخيارات الدفع الآمنة وخدمة العملاء.",
    "solution_en": "My Fanni brings the service journey into one app: choose the maintenance category, book a time, work with verified technicians, follow the technician and service, then use ratings and reviews. Trust features such as service warranty, secure payment options and customer support reinforce the flow.",
    "highlights_ar": [
      "حجز المواعيد حسب التاريخ والوقت",
      "تتبع الفني والخدمة في الوقت الفعلي",
      "تقييمات ومراجعات قبل الحجز",
      "توثيق بيانات وخبرات الفنيين",
      "كفالة على الخدمات",
      "خيارات دفع آمنة",
      "خدمات تكييف وسباكة وكهرباء وصيانة عامة",
      "خدمة عملاء ودعم داخل رحلة الخدمة"
    ],
    "highlights_en": [
      "Date and time appointment booking",
      "Real-time technician and service tracking",
      "Ratings and reviews before booking",
      "Verified technician data and experience",
      "Service warranty",
      "Secure payment options",
      "HVAC, plumbing, electrical and general maintenance",
      "Customer support throughout the service journey"
    ],
    "technologies": [
      "Mobile App",
      "Field Services",
      "Booking",
      "Real-time Tracking"
    ],
    "accent": "teal",
    "visual": "cv",
    "frameTone": "light",
    "country_ar": "الكويت والخليج",
    "country_en": "Kuwait & Gulf",
    "coverImage": "/projects/my-fanni/cover.png",
    "appStore": "https://apps.apple.com/kw/app/%D9%85%D8%A7%D9%8A-%D9%81%D9%86%D9%8A/id6746807479",
    "galleryTitle_ar": "خدمات الصيانة والثقة داخل ماي فني",
    "galleryTitle_en": "Maintenance workflows and trust inside My Fanni",
    "galleryIntro_ar": "الواجهات توضح تصنيفات الخدمات، ضمانات المنصة، والتنقل داخل تجربة حجز الصيانة، مع هوية تركوازية وصفراء واضحة.",
    "galleryIntro_en": "The product views show service categories, platform guarantees and the maintenance-booking experience within a clear teal-and-yellow identity.",
    "gallery": [
      {
        "src": "/projects/my-fanni/screen-1.png",
        "title_ar": "القائمة الرئيسية والخدمات",
        "title_en": "Main Menu & Services",
        "caption_ar": "تنقل سريع بين الطلبات الجارية، عروض الأسعار، الفواتير والمحفظة.",
        "caption_en": "Quick access to active orders, quotes, invoices, and wallet."
      },
      {
        "src": "/projects/my-fanni/screen-2.png",
        "title_ar": "كتالوج الصيانة والأسعار",
        "title_en": "Service Catalog & Pricing",
        "caption_ar": "استعراض خدمات الكهرباء والسباكة والتكييف بأسعار شفافة.",
        "caption_en": "Browse electrical, plumbing, and AC repairs with transparent pricing."
      },
      {
        "src": "/projects/my-fanni/screen-3.png",
        "title_ar": "ضمان ماي فني",
        "title_en": "My Fanni Guarantee",
        "caption_ar": "عرض سياسات الكفالة والفنيين المعتمدين ووسائل الدفع الآمنة.",
        "caption_en": "Verified technicians guarantee, service warranty, and secure payment."
      }
    ]
  },
  {
    "slug": "dion-derma",
    "title_ar": "ديون ديرما",
    "title_en": "Dion Derma",
    "eyebrow_ar": "متجر إلكتروني متقدم لمستحضرات التجميل والعناية بالبشرة",
    "eyebrow_en": "Advanced Cosmetics & Skincare Platform",
    "category": "platform",
    "summary_ar": "منصة تجارة إلكترونية متطورة لمنتجات التجميل والعناية بالبشرة، تجمع بين الموثوقية السريرية وتجربة التسوق الفاخرة مع سرعة استجابة فائقة وتحديث لحظي لسلة الشراء.",
    "summary_en": "A cutting-edge skincare and cosmetics e-commerce platform combining clinical trust with luxury UX, real-time cart interactions, and swift checkout.",
    "challenge_ar": "كان التحدي يتمثل في إنشاء واجهة متجر رقمية تعكس كلاً من الموثوقية السريرية والجمال الفاخر، مع التعامل مع سمات المنتجات المعقدة (نوع البشرة، المكونات، الاستخدام) وتوفير تجربة تصفح سريعة كالبرق عبر جميع الأجهزة خصوصاً الهواتف المحمولة.",
    "challenge_en": "The challenge was to create a digital storefront reflecting clinical trustworthiness and luxury aesthetics, handling complex product attributes (skin type, active ingredients, regimens) with lightning-fast mobile responsiveness.",
    "solution_ar": "باستخدام Laravel و Next.js و Blade، قمنا ببناء محرك تجارة إلكترونية محسّن للغاية، مع دمج تقنية Ajax لتصفية المنتجات وتحديثات سلة التسوق في الوقت الفعلي لضمان تفاعل خالي من التأخير، ولوحة تحكم مخصصة لفريق ديون ديرما لإدارة المخزون والطلبات آلياً.",
    "solution_en": "Engineered an optimized e-commerce engine with real-time cart updates, smart dermatological filtering, and a bespoke dashboard for inventory management and automated order tracking.",
    "highlights_ar": [
      "تصفية متطورة حسب نوع البشرة والمكونات الفعالة",
      "تحديث فوري لسلة التسوق بدون إعادة تحميل الصفحة",
      "بوابات دفع إلكتروني متعددة وآمنة",
      "لوحة إدارة شاملة للمنتجات والطلبات والمخزون"
    ],
    "highlights_en": [
      "Smart filtering by skin type & active ingredients",
      "Zero-lag real-time shopping cart",
      "Multi-gateway secure payment checkout",
      "Comprehensive order & inventory management dashboard"
    ],
    "technologies": [
      "Laravel",
      "Next.js",
      "Ajax Engine",
      "Tailwind CSS",
      "REST APIs"
    ],
    "accent": "cyan",
    "visual": "pos",
    "frameTone": "light",
    "country_ar": "مصر والخليج",
    "country_en": "Egypt & Gulf",
    "coverImage": "/projects/dion-derma/cover.webp",
    "website": "https://midnightblue-woodpecker-805076.hostingersite.com/ar/shop",
    "galleryTitle_ar": "واجهات وتجربة متجر ديون ديرما",
    "galleryTitle_en": "Dion Derma Store Experience",
    "galleryIntro_ar": "استعراض الواجهات وعروض المنتجات وتجربة التسوق السلسة في متجر ديون ديرما.",
    "galleryIntro_en": "Showcase of store interfaces, product banners, and streamlined shopping experience.",
    "gallery": [
      {
        "src": "/projects/dion-derma/cover.webp",
        "title_ar": "الواجهة الرئيسية للمتجر",
        "title_en": "Storefront Homepage",
        "caption_ar": "تصميم فخم يعكس الهوية الطبية والتجميلية للعلامة مع إبراز المنتجات الأكثر طلباً.",
        "caption_en": "Luxury storefront design reflecting clinical trust and highlighting top products."
      },
      {
        "src": "/projects/dion-derma/offers.webp",
        "title_ar": "عروض وباقات العناية بالبشرة",
        "title_en": "Skincare Offers & Bundles",
        "caption_ar": "قسم ديناميكي لعرض باقات العناية المتكاملة مع فلاتر حسب المشاكل الجلدية.",
        "caption_en": "Dynamic section for complete skincare routine packages."
      },
      {
        "src": "/projects/dion-derma/catalog.webp",
        "title_ar": "كتالوج المنتجات والتركيبات العلاجية",
        "title_en": "Product Catalog & Formulations",
        "caption_ar": "عرض مفصل للمنتجات مع شرح المكونات وطريقة الاستخدام الموصى بها طبياً.",
        "caption_en": "Detailed product breakdown showcasing ingredients and usage guidelines."
      },
      {
        "src": "/projects/dion-derma/accent.webp",
        "title_ar": "تجربة التصفح والشراء السريع",
        "title_en": "Seamless Browsing & Cart Flow",
        "caption_ar": "سلة مشتريات فورية وتجربة دفع في خطوة واحدة دون تعقيد.",
        "caption_en": "Instant shopping cart and simplified one-step checkout."
      }
    ]
  },
  {
    "slug": "medskai",
    "title_ar": "MedSkAi",
    "title_en": "MedSkAi",
    "eyebrow_ar": "منصة تعليمية ومجتمع مهني للعلوم الطبية والصحية التطبيقية",
    "eyebrow_en": "Digital Learning & Career Platform for Applied Medical & Health Sciences",
    "category": "mobile",
    "summary_ar": "منصة رقمية مخصصة لطلاب وخريجي وممارسي العلوم الطبية والصحية التطبيقية في مصر والشرق الأوسط، تجمع بين الدورات التدريبية التخصصية، مجتمعات التخصص المباشرة، شهادات الكفاءة الموثقة، وفرص التوظيف والتدريب العملي.",
    "summary_en": "A digital learning and career platform built specifically for Applied Medical and Health Sciences students, graduates, and professionals in Egypt and the MENA region, integrating specialized courses, specialty communities, verified certificates, and career opportunities.",
    "challenge_ar": "تنشأ في مجال العلوم الطبية التطبيقية فجوة بين الدراسة النظرية والتطبيق الكلينيكي والميداني في المستشفيات والمعامل. ويواجه الطلاب والممارسون صعوبة في الوصول لمحتوى عملي متخصص، الحصول على شهادات مرتبطة بتقييمات حقيقية، وبناء ملف شخصي يبرز كفاءاتهم لدى المؤسسات الطبية وسوق العمل.",
    "challenge_en": "Applied medical and health science professionals face a gap between academic theory and practical clinical/laboratory practice. Students and practitioners struggle to find structured continuing education, earn performance-tied certificates, and showcase verified skills to healthcare employers.",
    "solution_ar": "تم تطوير تطبيق MedSkAi لتوفير بيئة تعليمية هاتفية متكاملة تشمل دورات تخصصية يقدمها خبراء وممارسون في 12+ تخصصاً طبياً (مثل الأشعة، التخدير والرعاية المركزة، المختبرات، الأجهزة الطبية)، مع تقييمات واختبارات قياس الكفاءة، وشهادات موثقة، ومجتمعات لمناقشة الحالات الكلينيكية، ومحرك وظائف وتدريب يعتمد عليه أكثر من 1,200 طالب وخريج عبر 17+ جامعة.",
    "solution_en": "MedSkAi was developed to deliver a mobile-first learning experience featuring expert-led courses across 12+ medical specialties (Radiology, Respiratory Care, ICU & Anesthesia, Medical Labs, Biomedical Engineering, etc.), competency-based assessment, verified certificates, specialty discussion groups, and a career profile builder trusted by 1,200+ students and graduates across 17+ universities.",
    "highlights_ar": [
      "دورات تدريبية عملية في 12+ تخصصاً طبياً وصحياً تطبيقياً",
      "نظام اختبارات وتدريبات عملية مرتبطة بالشهادات الموثقة",
      "مجتمعات تخصصية لمناقشة الحالات الكلينيكية وتبادل الخبرات",
      "بناء ملف شخصي وسيرة ذاتية موثقة للممارسين والطلاب",
      "ربط الخريجين بفرص التوظيف والتدريب والورش العمل (MedSkAi Careers)",
      "مدونة طبية متجددة لمتابعة أحدث التقنيات والتطورات الطبية",
      "دعم تحميل الدروس والتعلم بدون إنترنت (Offline Access)",
      "تجربة تطبيق موبايل متجاوبة وسلسة للأندرويد والأيفون"
    ],
    "highlights_en": [
      "Expert-led practical courses across 12+ medical specialties",
      "Competency-based quizzes and performance-verified certificates",
      "Specialty-focused discussion communities for clinical cases",
      "Professional CV and career profile builder for medical pros",
      "Career bridge linking graduates to jobs, internships and workshops",
      "Medical articles and blogs on emerging healthcare technologies",
      "Offline lesson downloading for continuous learning",
      "Native mobile user experience optimized for iOS & Android"
    ],
    "technologies": [
      "Flutter",
      "REST APIs",
      "Firebase",
      "State Management",
      "PDF Certificates",
      "Media Streaming"
    ],
    "accent": "indigo",
    "visual": "education",
    "frameTone": "light",
    "country_ar": "مصر والشرق الأوسط",
    "country_en": "Egypt & MENA",
    "coverImage": "/projects/medskai/cover-studio.png",
    "playStore": "https://play.google.com/store/apps/details?id=com.medskai.app",
    "galleryTitle_ar": "واجهات تطبيق MedSkAi وتجربة التعلم والتشغيل",
    "galleryTitle_en": "MedSkAi App Screens & User Workflow",
    "galleryIntro_ar": "لقطات حقيقية من داخل التطبيق تظهر الشاشة الرئيسية وتصنيفات التخصصات الطبية، تصفح الدورات والأسعار، متابعة الكورسات المسجلة والإنجاز، الملف الشخصي وإدارة الإعدادات والشهادات.",
    "galleryIntro_en": "Real application screens highlighting medical specialty discovery, course catalog and pricing, learning progress tracking, and professional profile management.",
    "gallery": [
      {
        "src": "/projects/medskai/home.webp",
        "title_ar": "الرئيسية واكتشاف التخصصات",
        "title_en": "Home & Specialty Discovery",
        "caption_ar": "الشاشة الرئيسية للتطبيق تتيح اكتشاف التخصصات الطبية المختلفة مثل الأشعة، الصحة العامة، والمهارات الطبية، بالإضافة للدورات الأكثر إقبالاً.",
        "caption_en": "Main home screen featuring medical specialty discovery including Radiology, Public Health, and Soft Skills alongside popular courses."
      },
      {
        "src": "/projects/medskai/courses.webp",
        "title_ar": "كتالوج الدورات والتفاصيل",
        "title_en": "Course Catalog & Details",
        "caption_ar": "استعراض الدورات المتاحة مع الفلاتر، التخصصات، المحاضرين، التسعير وإمكانية البدء المباشر في الدورة.",
        "caption_en": "Browse available courses with filters, specialties, instructors, pricing and instant enrollment."
      },
      {
        "src": "/projects/medskai/my-course.webp",
        "title_ar": "متابعة التعلم والدورات المسجلة",
        "title_en": "My Courses & Progress",
        "caption_ar": "متابعة نسبة إنجاز الدورات المسجلة، حالة التقدم، الدروس المكتملة ومدة الاشتراك.",
        "caption_en": "Track enrollment progress, course completion percentages, and subscription validity."
      },
      {
        "src": "/projects/medskai/profile.webp",
        "title_ar": "الملف الشخصي والإعدادات",
        "title_en": "Profile & Achievements",
        "caption_ar": "إدارة الملف الشخصي، الوصول إلى الشهادات المكتسبة، المشتريات، المجموعات التخصصية والدروس المحملة.",
        "caption_en": "Manage profile settings, access earned certificates, order history, specialty groups, and downloaded lessons."
      }
    ]
  },
  {
    "slug": "gear",
    "title_ar": "Gear",
    "title_en": "Gear",
    "eyebrow_ar": "منصة نقل وطلب رحلات متعددة الخدمات",
    "eyebrow_en": "Multi-service Transportation Platform",
    "category": "mobile",
    "summary_ar": "منصة نقل تجمع تطبيق الراكب وتطبيق الكابتن في تجربة واحدة، وتغطي الحجز الفوري، الرحلات داخل المدينة وخارجها، التأجير بالساعة، التوصيل، متابعة الرحلة، الأرباح والمحفظة والتقييمات.",
    "summary_en": "A transportation platform combining the rider app and the captain app in one experience, covering instant booking, in-city and outstation trips, hourly rental, delivery, trip tracking, earnings, wallet flows and ratings.",
    "challenge_ar": "تطبيقات النقل لا تعتمد فقط على الخريطة؛ بل على تدفق متكامل يربط البحث عن الرحلة، التسعير، اختيار نوع الخدمة، إدارة الطلبات، سجل الرحلات، المحفظة، التقييمات وتجربة السائق والراكب بشكل متناسق وسهل الاستخدام.",
    "challenge_en": "Mobility products are not just about maps. They depend on a coherent flow connecting trip search, pricing, service types, order handling, trip history, wallet flows, ratings and a smooth experience for both riders and captains.",
    "solution_ar": "تم تقديم Gear كمنظومة تشغيل واضحة: تطبيق للراكب يركز على سهولة الحجز واختيار الخدمة والتسعير الشفاف ومتابعة المسار، وتطبيق للكابتن يركز على استقبال الطلبات وإدارة الرحلات والأرباح والمحفظة والحساب الشخصي، مع دعم أنواع متعددة من الرحلات والخدمات.",
    "solution_en": "Gear was presented as a focused operating system for mobility: a rider app built around fast booking, service selection, transparent pricing and route tracking, alongside a captain app centered on accepting requests, managing trips, earnings, wallet activity and profile controls, with support for multiple trip types and services.",
    "highlights_ar": [
      "تطبيق راكب وتطبيق كابتن",
      "رحلات داخل المدينة وخارجها",
      "تأجير بالساعة وخدمة التوصيل",
      "خرائط وتتبع مباشر للمسار",
      "تقدير تكلفة الرحلة قبل التأكيد",
      "سجل الرحلات والتقييمات",
      "الأرباح والمحفظة للسائق",
      "إشعارات وتجربة تشغيل يومية واضحة"
    ],
    "highlights_en": [
      "Rider app and captain app",
      "In-city and outstation trips",
      "Hourly rental and delivery service",
      "Maps and live route tracking",
      "Fare preview before confirmation",
      "Trip history and ratings",
      "Captain earnings and wallet",
      "Notifications and clear daily operations"
    ],
    "technologies": [
      "Flutter",
      "Maps & Geolocation",
      "Trip Management",
      "Wallet & Ratings"
    ],
    "accent": "blue",
    "visual": "shipping",
    "frameTone": "light",
    "country_ar": "مصر",
    "country_en": "Egypt",
    "coverImage": "/projects/gear/cover-studio.png",
    "playStore": "https://play.google.com/store/apps/details?id=com.gear.app",
    "playStoreCaptain": "https://play.google.com/store/apps/details?id=com.gearcaptain.app&hl=ar",
    "galleryTitle_ar": "Gear من منظور الراكب والكابتن",
    "galleryTitle_en": "Gear across rider and captain workflows",
    "galleryIntro_ar": "هذه لقطات حقيقية من المنتج توضح كيف تم التعامل مع رحلات الراكب وعمليات الكابتن داخل نفس المنصة، من الحجز والخريطة واختيار نوع الرحلة حتى السجل والأرباح والمحفظة.",
    "galleryIntro_en": "These product views show how the platform handles both rider journeys and captain operations in one system, from booking, maps and trip-type selection to history, earnings and wallet management.",
    "gallery": [
      {
        "src": "/projects/gear/play-1.png",
        "title_ar": "شاشة الطلب والخريطة الحية",
        "title_en": "Live Map & Booking Screen",
        "caption_ar": "تحديد موقع الانطلاق والوجهة واختيار نوع المركبة مع الخريطة الفورية.",
        "caption_en": "Select pickup, destination, and vehicle class on the live map."
      },
      {
        "src": "/projects/gear/play-2.png",
        "title_ar": "الوضع الليلي وتتبع الرحلة",
        "title_en": "Dark Mode & Trip Tracking",
        "caption_ar": "دعم كامل للوضع الليلي أثناء الرحلات وتتبع خط السير.",
        "caption_en": "Full dark-theme support for night rides and live route tracking."
      },
      {
        "src": "/projects/gear/play-4.png",
        "title_ar": "حجز الرحلات الخارجية والتأجير",
        "title_en": "Outstation & Intercity Trips",
        "caption_ar": "جدولة الرحلات بين المراكز والمحافظات باختيار التاريخ وعدد الركاب.",
        "caption_en": "Intercity and outstation scheduling with date, time, and passenger selection."
      },
      {
        "src": "/projects/gear/captain-earnings.webp",
        "title_ar": "تطبيق الكابتن والأرباح",
        "title_en": "Captain App & Earnings",
        "caption_ar": "متابعة الأرباح اليومية، سجل الرحلات، وتفاصيل المحفظة للكابتن.",
        "caption_en": "Daily captain earnings summary, ride history, and wallet balance."
      }
    ]
  },
  {
    "slug": "fix365-kuwait",
    "title_ar": "FIX 365 الكويت",
    "title_en": "FIX 365 Kuwait",
    "eyebrow_ar": "منصة حجز خدمات صيانة الأجهزة المنزلية 24 ساعة",
    "eyebrow_en": "24/7 Home Appliance Maintenance Platform — Kuwait",
    "category": "web",
    "summary_ar": "منصة خدمات سريعة لطلب فنيي تصليح وصيانة الغسالات والتكييفات والطباخات والثلاجات في جميع مناطق الكويت مع تواصل فوري عبر الهاتف وواتساب.",
    "summary_en": "Conversion-ready maintenance landing portal for booking certified appliance repair technicians across all Kuwait governorates with instant hotline and WhatsApp dispatch.",
    "challenge_ar": "عميل الصيانة المنزلية يبحث عن استجابة فورية من الهاتف مع وضوح التغطية الجغرافية والكفالة في أقل عدد نقرات.",
    "challenge_en": "Homeowners dealing with appliance breakdowns need 1-tap call/WhatsApp dispatch and immediate coverage reassurance on mobile.",
    "solution_ar": "بنينا صفحة هبوط خفيفة فائقة السرعة متوافقة مع الجوال ومهيأة لمحركات البحث المحلية في الكويت مع مسارات طلب خدمة سريعة.",
    "solution_en": "Engineered a responsive high-speed Arabic portal structured around service areas in Kuwait with mobile-first quick booking controls.",
    "highlights_ar": [
      "تصميم متجاوب مخصص لطلب الخدمة من الهاتف",
      "تغطية منظمة لتصنيفات الأجهزة والمناطق بالكويت",
      "أزرار اتصال وواتساب مباشرة في كل مرحلة",
      "معرض أعمال وآراء وكفالة الخدمة"
    ],
    "highlights_en": [
      "Mobile-first 1-tap call and WhatsApp dispatch",
      "Structured coverage for Kuwait regions and appliances",
      "SEO-structured Arabic service pages",
      "Lightweight zero-bloat frontend performance"
    ],
    "technologies": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive UI",
      "Local SEO"
    ],
    "accent": "teal",
    "visual": "shipping",
    "frameTone": "dark",
    "country_ar": "الكويت",
    "country_en": "Kuwait",
    "coverImage": "/projects/fix365-kuwait/cover.png"
  },
  {
    "slug": "jahez-erp",
    "title_ar": "نظام ERP جاهز",
    "title_en": "Jahez ERP System",
    "eyebrow_ar": "نظام تخطيط موارد المؤسسات لقطاعات التجزئة والخدمات",
    "eyebrow_en": "Enterprise ERP & POS Accounting System",
    "category": "business",
    "summary_ar": "نظام محاسبي وإداري متكامل للشركات والمؤسسات يدعم الفواتير الإلكترونية المعتمدة، إدارة المستودعات، نقاط البيع السحابية، والتقارير المالية والضريبية بدقة متناهية.",
    "summary_en": "A robust enterprise ERP system powering multi-branch accounting, Zatca electronic invoicing, warehouse management, and real-time financial reporting.",
    "challenge_ar": "بناء نظام محاسبي سحابي فائق الاستقرار يدعم الفواتير الإلكترونية المعتمدة ومتعدد الفروع والشركات بذكاء، مع ضمان حماية استثنائية وسلامة للبيانات والعمليات المالية الضخمة.",
    "challenge_en": "Architecting a multi-tenant cloud ERP handling accredited e-invoicing, distributed branch synchronization, and large-scale transactional integrity without failure.",
    "solution_ar": "صممنا قاعدة بيانات متقدمة تدعم التراجع الآمن عن المعاملات وحواجز تحقق صارمة، مع نظام POS للويب تم بناؤه لتنفيذ عمليات الدفع السريع الكثيفة وتتبع المخزون اللحظي وإصدار الإقرارات الضريبية بضغطة زر.",
    "solution_en": "Engineered high-throughput ACID database architecture with fail-safe rollback mechanisms, rapid web POS engine, automated tax reporting, and live multi-warehouse sync.",
    "highlights_ar": [
      "دعم كامل للفاتورة الإلكترونية والربط المعتمد",
      "إدارة متعددة الفروع والشركات والمستودعات",
      "نقاط بيع سحابية POS فائقة السرعة",
      "تقارير مالية وتحليلات أرباح تفاعلية لحظية"
    ],
    "highlights_en": [
      "Accredited compliant e-invoicing integration",
      "Multi-branch, multi-company & warehouse management",
      "High-speed cloud POS terminals",
      "Real-time dynamic financial analytics & P&L reports"
    ],
    "technologies": [
      "Node.js",
      "PostgreSQL",
      "React",
      "Next.js",
      "Docker",
      "Tailwind CSS"
    ],
    "accent": "violet",
    "visual": "pos",
    "frameTone": "light",
    "country_ar": "مصر والخليج",
    "country_en": "Egypt & Gulf",
    "uiModules_ar": [
      "نقاط البيع السحابية POS",
      "إدارة المستودعات",
      "الفواتير الإلكترونية",
      "تقارير الأرباح والضرائب"
    ],
    "uiModules_en": [
      "Cloud POS terminals",
      "Warehouse stock control",
      "E-invoicing compliance",
      "Live P&L & tax reports"
    ],
    "coverImage": "/projects/jahez-erp/cover.png"
  },
  {
    "slug": "zdraft",
    "title_ar": "Z DRAFT",
    "title_en": "Z DRAFT",
    "eyebrow_ar": "منصة ذكية للعقود القانونية",
    "eyebrow_en": "Smart Legal Contracts Platform",
    "category": "platform",
    "summary_ar": "منصة ذكية متخصصة في إعداد وصياغة العقود القانونية الذكية ومراجعة العقود القائمة. تتيح للمستخدمين صياغة عقودهم بأنفسهم بخطوات سهلة، أو طلب إعدادها ومراجعتها بواسطة محامين مختصين، مع لوحة تحكم متكاملة لإدارة الطلبات والمدفوعات.",
    "summary_en": "A specialized smart platform for drafting legal contracts and reviewing existing ones. It allows users to draft their own contracts through easy steps, or request preparation and review by specialized lawyers, featuring a comprehensive dashboard for request and payment management.",
    "challenge_ar": "صياغة العقود القانونية الموثوقة تتطلب دقة وتكلفة عالية وتستغرق وقتاً طويلاً. الحاجة لمنصة تبسط هذه العملية وتوفر قوالب معتمدة أو وصولاً سريعاً لمحامين بتجربة رقمية سهلة.",
    "challenge_en": "Drafting reliable legal contracts requires high precision, cost, and time. There is a need for a platform that simplifies this process, providing certified templates and quick access to lawyers through an easy digital experience.",
    "solution_ar": "تم تطوير Z DRAFT لتوفير نماذج عقود ذكية (مثل عقود الإيجار والبيع) مع معالج إلكتروني يسهل تعبئتها واعتمادها، بالإضافة لنظام لطلب التدقيق القانوني وإدارة حساب العميل بشكل رقمي بالكامل.",
    "solution_en": "Z DRAFT was developed to provide smart contract templates (like rental and sales) with a wizard for easy completion and approval, plus a system for requesting legal audits and managing client accounts entirely digitally.",
    "highlights_ar": [
      "صياغة عقود فورية وتلقائية",
      "قوالب عقود إيجار وبيع معتمدة",
      "طلب مراجعة من محام",
      "إدارة الملف الشخصي والمدفوعات",
      "محفظة رقمية وتتبع الطلبات",
      "معالج (Wizard) لبناء العقد خطوة بخطوة"
    ],
    "highlights_en": [
      "Instant automated drafting",
      "Certified rent and sale contract templates",
      "Request lawyer review",
      "Profile & payment management",
      "Digital wallet & request tracking",
      "Step-by-step contract wizard"
    ],
    "technologies": [
      "Next.js",
      "Web Dashboard",
      "Smart Contracts",
      "PDF Generation"
    ],
    "accent": "indigo",
    "visual": "legal",
    "frameTone": "light",
    "country_ar": "السعودية",
    "country_en": "Saudi Arabia",
    "coverImage": "/projects/zdraft/zdraft-1.webp",
    "website": "https://zdraft.tech/wizard/rental?contractId=11",
    "galleryTitle_ar": "واجهات منصة Z DRAFT",
    "galleryTitle_en": "Z DRAFT Platform Interfaces",
    "galleryIntro_ar": "نظرة على واجهات المنصة لتصفح الخدمات، النماذج، بناء العقود، وتقديم طلبات المراجعة للمحامين.",
    "galleryIntro_en": "A look at the platform interfaces for browsing services, templates, building contracts, and submitting review requests to lawyers.",
    "gallery": [
      {
        "src": "/projects/zdraft/zdraft-1.webp",
        "title_ar": "الرئيسية والخدمات الذكية",
        "title_en": "Home & Smart Services",
        "caption_ar": "الواجهة الرئيسية للمنصة تعرض خدمات الصياغة الذاتية والمراجعة وإعداد العقود بواسطة محامين.",
        "caption_en": "The main interface displaying self-drafting, reviewing, and lawyer-prepared contract services."
      },
      {
        "src": "/projects/zdraft/zdraft-2.webp",
        "title_ar": "استكشاف الخدمات",
        "title_en": "Service Discovery",
        "caption_ar": "قائمة الخدمات المتاحة وتسهيل الاختيار حسب احتياج العميل.",
        "caption_en": "List of available services, simplifying selection based on client needs."
      },
      {
        "src": "/projects/zdraft/zdraft-3.webp",
        "title_ar": "مكتبة العقود والقوالب",
        "title_en": "Contract Templates Library",
        "caption_ar": "استعراض عقود الإيجار والبيع بأنواعها المتعددة لاختيار العقد المناسب للبدء.",
        "caption_en": "Browsing various rental and sale contracts to select the appropriate starting template."
      },
      {
        "src": "/projects/zdraft/zdraft-4.webp",
        "title_ar": "طلب مراجعة العقد",
        "title_en": "Contract Review Request",
        "caption_ar": "نموذج لرفع العقود القائمة وتحديد تفاصيل المراجعة المطلوبة من المحامي المختص ودفع الرسوم.",
        "caption_en": "A form to upload existing contracts, specify required review details from a lawyer, and pay fees."
      },
      {
        "src": "/projects/zdraft/zdraft-5.webp",
        "title_ar": "معالج صياغة العقد",
        "title_en": "Contract Drafting Wizard",
        "caption_ar": "تجربة مستخدم تفاعلية (Wizard) لبناء وتعبئة بيانات العقد خطوة بخطوة مع المعاينة المباشرة.",
        "caption_en": "An interactive wizard experience for building and filling contract data step-by-step with live preview."
      }
    ]
  },
  {
    "slug": "edubridge",
    "title_ar": "EduBridge",
    "title_en": "EduBridge",
    "eyebrow_ar": "نظام إدارة المدارس المتكامل",
    "eyebrow_en": "Integrated School Management System",
    "category": "business",
    "summary_ar": "نظام سحابي متكامل لإدارة المدارس والعمليات التعليمية، يربط بين الإدارة، المعلمين، الطلاب، وأولياء الأمور في بيئة رقمية موحدة لتبسيط المهام اليومية ومتابعة الأداء التعليمي.",
    "summary_en": "An integrated cloud-based school management system that connects administration, teachers, students, and parents in a unified digital environment to streamline daily operations and track educational performance.",
    "challenge_ar": "تعدد الأنظمة وتشتت البيانات بين الإدارة المدرسية وشؤون الطلاب والمعلمين والمالية يؤدي إلى إهدار الوقت وصعوبة اتخاذ القرارات. المدارس بحاجة لنظام مركزي يربط كافة الأطراف بفعالية.",
    "challenge_en": "Scattered data across school administration, student affairs, teachers, and finance leads to wasted time and poor decision-making. Schools need a centralized system that effectively connects all parties.",
    "solution_ar": "تم تطوير EduBridge ليكون لوحة تحكم وتشغيل متكاملة للمدارس، تشمل إدارة الفصول، الطلاب، الحضور، الدرجات، والمصروفات، مع واجهات مخصصة تضمن سهولة الوصول للمعلومات لكل دور من أدوار النظام.",
    "solution_en": "EduBridge was developed as a comprehensive dashboard and operating system for schools, covering class management, students, attendance, grades, and fees, with tailored interfaces ensuring easy access to information for every role.",
    "highlights_ar": [
      "لوحة تحكم إدارية شاملة",
      "إدارة شؤون الطلاب والمعلمين",
      "متابعة الحضور والانصراف والدرجات",
      "إدارة الجداول الدراسية والامتحانات",
      "نظام تواصل بين الإدارة وأولياء الأمور"
    ],
    "highlights_en": [
      "Comprehensive admin dashboard",
      "Student and teacher affairs management",
      "Attendance and grading tracking",
      "Class schedules and exam management",
      "Communication system between admin and parents"
    ],
    "technologies": [
      "Web Dashboard",
      "Cloud Platform",
      "Role-Based Access",
      "Reporting"
    ],
    "accent": "sky",
    "visual": "education",
    "frameTone": "light",
    "country_ar": "السعودية ومصر",
    "country_en": "Saudi & Egypt",
    "coverImage": "/projects/edubridge/edubridge-1.webp",
    "website": "https://edubridge-dashboard-two.vercel.app/grades",
    "galleryTitle_ar": "واجهات نظام EduBridge",
    "galleryTitle_en": "EduBridge System Interfaces",
    "galleryIntro_ar": "نظرة على واجهات النظام المختلفة التي تغطي لوحات المعلومات، إعدادات النظام، ومتابعة الأنشطة المدرسية اليومية.",
    "galleryIntro_en": "A look at the various system interfaces covering dashboards, system configurations, and daily school activity monitoring.",
    "gallery": [
      {
        "src": "/projects/edubridge/edubridge-1.webp",
        "title_ar": "لوحة المعلومات والتقارير",
        "title_en": "Dashboard and Reports",
        "caption_ar": "واجهة تحكم تستعرض إحصائيات عامة للمدرسة ومؤشرات الأداء الأساسية.",
        "caption_en": "A dashboard displaying general school statistics and key performance indicators."
      },
      {
        "src": "/projects/edubridge/edubridge-2.webp",
        "title_ar": "إدارة الإعدادات والتهيئات",
        "title_en": "Settings and Configuration",
        "caption_ar": "شاشة لضبط إعدادات النظام وتخصيص الصلاحيات وإدارة البيانات الأساسية.",
        "caption_en": "A screen to configure system settings, permissions, and manage core data."
      },
      {
        "src": "/projects/edubridge/edubridge-3.webp",
        "title_ar": "العمليات اليومية",
        "title_en": "Daily Operations",
        "caption_ar": "متابعة المهام اليومية والأنشطة المدرسية ضمن بيئة عمل منظمة.",
        "caption_en": "Monitoring daily tasks and school activities within an organized workspace."
      },
      {
        "src": "/projects/edubridge/edubridge-4.webp",
        "title_ar": "إدارة الفصول والشؤون",
        "title_en": "Classes and Affairs",
        "caption_ar": "واجهة مخصصة لإدارة بيانات الفصول والطلاب والمتابعة الأكاديمية.",
        "caption_en": "A dedicated interface for managing class data, students, and academic tracking."
      },
      {
        "src": "/projects/edubridge/edubridge-5.webp",
        "title_ar": "شؤون الموظفين والمعلمين",
        "title_en": "Staff and Teachers",
        "caption_ar": "نظام لإدارة شؤون المعلمين والموظفين والجداول الزمنية.",
        "caption_en": "A system for managing teacher and staff affairs and schedules."
      },
      {
        "src": "/projects/edubridge/edubridge-6.webp",
        "title_ar": "الفصول والمواد الدراسية",
        "title_en": "Classes and Subjects",
        "caption_ar": "دليل المقررات والمواد التعليمية والفصول والشعب الدراسية وتوزيعها.",
        "caption_en": "Guide for academic subjects, classes, and their distribution."
      },
      {
        "src": "/projects/edubridge/edubridge-7.webp",
        "title_ar": "الجداول وحصص الانتظار",
        "title_en": "Schedules and Substitutions",
        "caption_ar": "جداول حصص الفصول الأسبوعية وتكليف معلمي الانتظار لتغطية غياب زملائهم.",
        "caption_en": "Weekly class schedules and assigning substitute teachers."
      },
      {
        "src": "/projects/edubridge/edubridge-8.webp",
        "title_ar": "السلوك والمواظبة",
        "title_en": "Behavior and Attendance",
        "caption_ar": "الملاحظات السلوكية المرصودة واعتمادها لإشعار ولي الأمر بالتدخل التربوي.",
        "caption_en": "Monitored behavioral notes and approvals for parent notifications."
      },
      {
        "src": "/projects/edubridge/edubridge-9.webp",
        "title_ar": "الحضور والغياب",
        "title_en": "Attendance and Absence",
        "caption_ar": "رصد غياب الطلاب اليومي وقائمة الإنذار المبكر للمتجاوزين للحد المسموح.",
        "caption_en": "Daily student absence tracking and early warning list for limit exceeders."
      },
      {
        "src": "/projects/edubridge/edubridge-10.webp",
        "title_ar": "الدرجات والاختبارات",
        "title_en": "Grades and Exams",
        "caption_ar": "كنترول الدرجات الأكاديمي، قوالب التقييم، واعتماد نتائج منتصف ونهاية الفصل.",
        "caption_en": "Academic grade control, evaluation templates, and term results approval."
      }
    ]
  },
  {
    "slug": "hiring-cnc",
    "title_ar": "CNC Hirex",
    "title_en": "CNC Hirex",
    "eyebrow_ar": "منصة توظيف فنيي ومبرمجي ماكينات CNC",
    "eyebrow_en": "Industrial CNC Talent & Factory Hiring Platform",
    "category": "platform",
    "summary_ar": "منظومة توظيف صناعية تربط فنيي ومبرمجي ماكينات CNC (فرايز، مخارط، 5 محاور، Mastercam & Fanuc) بكبرى المصانع والورش الإنتاجية في المناطق الصناعية بمصر.",
    "summary_en": "Specialized industrial recruitment platform connecting verified CNC machinists, CAD/CAM programmers, and multi-axis operators with factories across major industrial zones in Egypt.",
    "challenge_ar": "قطاع التصنيع والورش يفتقد منصة تقنية تفهم فروق الكنترولات الهندسية (Fanuc, Siemens, G-code) وتسمح بتصنيف الكفاءات قبل المقابلة.",
    "challenge_en": "Industrial hiring lacks structured filtering for controller families (Fanuc, Siemens, Mastercam) and verifiable pre-interview technical screening.",
    "solution_ar": "تم تصميم المنصة مع قاعدة كفاءات قابلة للفلترة حسب نوع الماكينة والمنطقة الصناعية (العاشر من رمضان، 6 أكتوبر، برج العرب) بجانب لوحة إعلان وظائف المصانع.",
    "solution_en": "Built a structured candidate directory filterable by CNC specialty, control system, and industrial city alongside a factory job-posting flow.",
    "highlights_ar": [
      "تصنيف دقيق حسب الكنترول وبرامج CAD/CAM",
      "دليل للمصانع والكفاءات بالمناطق الصناعية",
      "دعم اللغتين العربية والإنجليزية",
      "قاعدة بيانات PostgreSQL عبر Prisma"
    ],
    "highlights_en": [
      "Specialty tagging by CNC controller & CAD/CAM tools",
      "Industrial zone directory across Cairo, 10th of Ramadan & Borg El Arab",
      "Bilingual factory and candidate portals",
      "Next.js App Router + Prisma ORM architecture"
    ],
    "technologies": [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Tailwind CSS"
    ],
    "accent": "blue",
    "visual": "education",
    "frameTone": "dark",
    "country_ar": "مصر",
    "country_en": "Egypt",
    "coverImage": "/projects/hiring-cnc/cover.png"
  },
  {
    "slug": "innobridge",
    "title_ar": "إينوبريدج (Innobridge)",
    "title_en": "Innobridge",
    "eyebrow_ar": "الاستشارات الاستراتيجية العالمية والتحول الرقمي",
    "eyebrow_en": "Strategic Consulting & Digital Transformation",
    "category": "platform",
    "summary_ar": "منصة استشارية مؤسسية عالمية تجمع الخدمات الاستراتيجية وقصص النجاح الدولية للشركة في تجربة تفاعلية ثنائية اللغة مع لوحة قياس الأثر الرقمي.",
    "summary_en": "An enterprise consulting platform consolidating global advisory services and impact metrics into a bilingual modular experience.",
    "challenge_ar": "كانت إينوبريدج بحاجة إلى توحيد مجموعتها الواسعة من الخدمات الاستشارية وقصص النجاح العالمية في منصة رقمية موحدة يمكن الوصول إليها، وتقديم المفاهيم المعقدة (مثل التكامل الذكي والتخطيط الاستراتيجي) بتنسيق جذاب وسهل الهضم.",
    "challenge_en": "Innobridge needed to unify its wide array of strategic services and international success stories into an accessible portal, communicating complex concepts with clarity.",
    "solution_ar": "قمنا بتطوير موقع ويب مؤسسي عالي الأداء بنظام تصميم نمطي (Modular)، مع لوحة معلومات تفاعلية 'التأثير بالأرقام'، وتقديم محتوى مترجم بالكامل (عربي/إنجليزي) مع سرعة تحميل فائقة وتوافق كامل لمحركات البحث العالمية.",
    "solution_en": "Engineered a modular corporate platform featuring interactive impact metrics, complete bilingual localization, and SEO performance optimization.",
    "highlights_ar": [
      "لوحة معلومات تفاعلية لمؤشرات التأثير بالأرقام",
      "دعم كامل للغتين العربية والإنجليزية",
      "بنية برمجية معيارية سريعة التحميل",
      "أعلى معايير تحسين محركات البحث العالمية"
    ],
    "highlights_en": [
      "Interactive impact metrics dashboard",
      "Full Arabic & English bilingual support",
      "High-performance modular architecture",
      "Global SEO & accessibility compliance"
    ],
    "technologies": [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Modular UI",
      "i18n Engine"
    ],
    "accent": "blue",
    "visual": "education",
    "frameTone": "light",
    "country_ar": "استشارات دولية",
    "country_en": "Global Advisory",
    "coverImage": "/projects/innobridge/home.webp",
    "website": "https://innobridge.net/",
    "galleryTitle_ar": "استعراض منصة إينوبريدج المؤسسية",
    "galleryTitle_en": "Innobridge Corporate Platform Views",
    "galleryIntro_ar": "نظرة على واجهات المنصة، صفحات الخدمات الاستشارية، ولوحة قياس الأثر الرقمي.",
    "galleryIntro_en": "A look at the platform interfaces, consulting service modules, and impact metric dashboards.",
    "gallery": [
      {
        "src": "/projects/innobridge/home.webp",
        "title_ar": "الواجهة الرئيسية للمنصة",
        "title_en": "Platform Homepage",
        "caption_ar": "تصميم مؤسسي رفيع المستوى يقدم هوية إينوبريدج العالمية ومجالات الاستشارات الرئيسية.",
        "caption_en": "High-level enterprise design presenting global consulting capabilities."
      }
    ]
  },
  {
    "slug": "roadik",
    "title_ar": "روديك (Roadik)",
    "title_en": "Roadik",
    "eyebrow_ar": "منظومة وتطبيق خدمات السيارات والوكلاء",
    "eyebrow_en": "Automotive Services & Dealership Ecosystem App",
    "category": "mobile",
    "summary_ar": "تطبيق جوال شامل لعالم السيارات والوكلاء ومراكز الصيانة: استعراض الماركات والخدمات، فيديوهات وريلز تعريفية، محادثة فورية، تقييمات، ولوحة لإدارة النشاط وتعزيز الحساب.",
    "summary_en": "Comprehensive automotive mobile ecosystem connecting car owners with dealers and service centers via make-filtered discovery, reels feed, live chat, ratings, and store promotion tools.",
    "challenge_ar": "تشتت أصحاب السيارات بين صفحات التواصل للبحث عن مركز صيانة أو وكيل موثوق أو مقارنة التقييمات قبل التوجه للورشة.",
    "challenge_en": "Car owners rely on scattered social pages to discover trusted workshops, browse real video showcases, and compare dealer reviews.",
    "solution_ar": "تطبيق Flutter متعدد الأوضاع يجمع التصفح حسب الماركة (Vehicle Makes)، خلاصة الفيديوهات القصيرة، الدردشة الفورية مع الوكلاء، وإدارة ملفات الأنشطة التجارية.",
    "solution_en": "Built a Flutter marketplace featuring brand-specific catalogs, short reels feeds, direct chat with businesses, and verified profile management.",
    "highlights_ar": [
      "تصنيف متقدم حسب ماركات وموديلات السيارات",
      "خلاصة فيديوهات وريلز تفاعلية للمراكز والوكلاء",
      "محادثة مباشرة وتقييمات موثقة",
      "أدوات إدارة الأنشطة وتعزيز الظهور"
    ],
    "highlights_en": [
      "Vehicle make and service discovery filters",
      "Integrated business reels and showcase videos",
      "In-app chat & verified workshop ratings",
      "Business profile controls and visibility boosts"
    ],
    "technologies": [
      "Flutter",
      "Dart",
      "Cubit / Bloc",
      "Media Feed",
      "Chat & Ratings"
    ],
    "accent": "indigo",
    "visual": "mobile-showcase",
    "frameTone": "light",
    "country_ar": "مصر والخليج",
    "country_en": "Egypt & Gulf",
    "iconImage": "/projects/roadik/icon.png",
    "brandColor": "#0E2346",
    "uiModules_ar": [
      "دليل السيارات والوكلاء",
      "ريلز ومقاطع تعريفية",
      "محادثة فورية",
      "تقييمات وتعزيز النشاط"
    ],
    "uiModules_en": [
      "Makes & Dealerships",
      "Video Reels Feed",
      "Direct Dealer Chat",
      "Ratings & Business Hub"
    ],
    "coverImage": "/projects/roadik/cover.png"
  },
  {
    "slug": "factory-hr",
    "title_ar": "Factory HR",
    "title_en": "Factory HR",
    "eyebrow_ar": "نظام Mini-ERP لإدارة عمالة المصانع والمصروفات",
    "eyebrow_en": "Offline Mini-ERP for Factory Workforce & Expenses",
    "category": "business",
    "summary_ar": "نظام إدارة تشغيلية للمصانع يعمل محليًا بدون اشتراط اتصال دائم بالإنترنت، يغطي شؤون العمال والأقسام (تشطيب، تفصيل، ميكانيكا، تعبئة)، الحضور والانصراف، والمصروفات التشغيلية.",
    "summary_en": "Offline-capable factory operations ERP tracking department rosters (finishing, stitching, mechanics, packaging), daily attendance shifts, advances, and plant maintenance expenses.",
    "challenge_ar": "المصانع والورش الإنتاجية داخل المناطق الصناعية تحتاج أداة سريعة تعمل بكفاءة حتى عند ضعف الشبكة لتسجيل حضور العمال وحساب المصروفات والصيانة اليومية.",
    "challenge_en": "Manufacturing floors need reliable zero-latency attendance, shift logs, and maintenance expense ledgers independent of constant internet.",
    "solution_ar": "تطوير تطبيق Flutter / Web متكامل بقاعدة بيانات محلية منظمة تدعم تصفية الأقسام، حساب اليوميات، ومراجعة مصروفات الصيانة والنقل والمرافق.",
    "solution_en": "Built an offline-first ERP client featuring department tabs, shift attendance checklists, worker payroll logs, and categorized plant expenses.",
    "highlights_ar": [
      "يعمل محليًا بدون انقطاع (Offline Mini-ERP)",
      "تقسيم العمال حسب أقسام وخطوط الإنتاج",
      "رصد الحضور اليومي والأجور والسلف",
      "تسجيل مصروفات الصيانة والخامات والمرافق"
    ],
    "highlights_en": [
      "Reliable offline-first factory data engine",
      "Department-level workforce management",
      "Daily attendance, shifts & payroll logs",
      "Structured plant maintenance & expense ledger"
    ],
    "technologies": [
      "Flutter",
      "Offline Storage",
      "Workforce ERP",
      "Expense Ledger"
    ],
    "accent": "blue",
    "visual": "erp",
    "frameTone": "light",
    "country_ar": "مصر",
    "country_en": "Egypt",
    "iconImage": "/projects/factory-hr/icon.png",
    "brandColor": "#1E293B",
    "uiModules_ar": [
      "سجل الأقسام والعمال",
      "الحضور والانصراف",
      "اليوميات والسلف",
      "مصروفات المصنع والصيانة"
    ],
    "uiModules_en": [
      "Floor Departments",
      "Shift Attendance",
      "Daily Payroll & Advances",
      "Plant Expense Ledger"
    ],
    "coverImage": "/projects/factory-hr/cover.png"
  },
  {
    "slug": "fi-alkhair",
    "title_ar": "فيك الخير (Feek Alkhair)",
    "title_en": "Feek Alkhair",
    "eyebrow_ar": "تطبيق التنقل المجتمعي ولوحة الإدارة — مصر",
    "eyebrow_en": "Community Ride-Sharing App & Admin Dashboard — Egypt",
    "category": "mobile",
    "summary_ar": "تطبيق تنقل مجتمعي يغطي جمهورية مصر العربية بحساب موحد (يمكن للمستخدم طلب مساعدة أو تقديم توصيلة)، مع توثيق الهوية والسيارة وفلاتر «سيدات فقط» ولوحة إدارة مستقلة بـ Next.js.",
    "summary_en": "Nationwide community ride-sharing platform across Egypt with a unified account model for riders and volunteer drivers, ID/vehicle verification, women-only safety mode, and a Next.js Admin Dashboard.",
    "challenge_ar": "بناء منظومة مشاركة مشاوير آمنة في مصر تتطلب فصلًا دقيقًا لحالات المطابقة والرحلة والتحقق من التوثيق بدون تعقيد على المستخدم.",
    "challenge_en": "Community mobility in Egypt requires strict verification gates, dual-mode rider/driver state separation, and clean dispatch matching.",
    "solution_ar": "تم تطوير تطبيق Flutter مع معمارية Cubit وRepository فصلت `HelpRequest` عن `RequestMatch` لضمان موثوقية الرحلات بجانب لوحة إدارة مستقلة لإدارة التوثيق والطلبات.",
    "solution_en": "Architected a Flutter + Cubit client cleanly decoupling help requests from matches alongside an independent Next.js admin operations portal.",
    "highlights_ar": [
      "حساب واحد لطلب المساعدة أو تقديم التوصيلة في مصر",
      "توثيق الهوية والسيارة ومسارات «سيدات فقط»",
      "فصل معماري لحالة المطابقة وتتبع الرحلة",
      "لوحة إدارة ومراقبة مستقلة بـ Next.js"
    ],
    "highlights_en": [
      "Unified passenger & helper roles across Egypt",
      "Verified ID, car registration & women-only filter",
      "Clean Cubit & Repository state separation",
      "Dedicated Next.js Admin Portal"
    ],
    "technologies": [
      "Flutter",
      "Cubit",
      "Next.js Admin",
      "TypeScript",
      "Geolocation"
    ],
    "accent": "teal",
    "visual": "mobile-showcase",
    "frameTone": "light",
    "country_ar": "مصر",
    "country_en": "Egypt",
    "iconImage": "/projects/fi-alkhair/icon.png",
    "brandColor": "#15806B",
    "uiModules_ar": [
      "طلب / تقديم مشوار",
      "توثيق الهوية والسيارة",
      "تفضيل سيدات فقط",
      "لوحة إدارة Next.js"
    ],
    "uiModules_en": [
      "Ride & Volunteer Modes",
      "ID Verification",
      "Women-Only Safety",
      "Next.js Admin Portal"
    ],
    "coverImage": "/projects/fi-alkhair/cover.png"
  },
  {
    "slug": "fatoora-lite",
    "title_ar": "فاتورة لايت (Fatoora Lite)",
    "title_en": "Fatoora Lite",
    "eyebrow_ar": "تطبيق نقاط البيع والفوترة والمخزون السريع",
    "eyebrow_en": "Lightweight POS, Invoicing & Stock App",
    "category": "business",
    "summary_ar": "تطبيق نقاط بيع وفوترة عملي وسريع للمحلات والأنشطة التجارية، يشمل سلة البيع المباشر، إدارة الفئات والمنتجات، متابعة المخزون والمرتجعات، وتقارير المبيعات اليومية.",
    "summary_en": "Fast, streamlined point-of-sale application for retail counters covering quick checkout cart, category & SKU stock control, returns tracking, and sales reports.",
    "challenge_ar": "المحلات والمتاجر الصغيرة والمتوسطة تحتاج كاشير سريع يعمل فورًا على الهاتف أو التابلت بدون تعقيدات أنظمة المحاسبة الثقيلة.",
    "challenge_en": "Small and mid-sized retailers need instant tablet/phone POS checkout, stock alerts, and returns tracking without enterprise ERP overhead.",
    "solution_ar": "بناء واجهة عربية سلسة في Flutter مع فصل واضح لشاشات الكاشير والسلة والفئات والمرتجعات وتقارير الإغلاق.",
    "solution_en": "Developed an intuitive Arabic POS application separating fast catalog search, cart calculation, returns handling, and daily summaries.",
    "highlights_ar": [
      "نقطة بيع وسلة فاتورة سريعة الاستجابة",
      "إدارة الفئات والمنتجات والكميات بالمخزون",
      "تسجيل المرتجعات وإدارة الفواتير",
      "تقارير مبيعات واضحة لصاحب النشاط"
    ],
    "highlights_en": [
      "Rapid POS checkout & cart calculator",
      "Category, product SKU & stock management",
      "Returns logging & receipt history",
      "Concise daily revenue summaries"
    ],
    "technologies": [
      "Flutter",
      "POS Engine",
      "Inventory",
      "Invoices & Returns"
    ],
    "accent": "blue",
    "visual": "pos",
    "frameTone": "light",
    "country_ar": "مصر والخليج",
    "country_en": "Egypt & Gulf",
    "iconImage": "/projects/fatoora-lite/icon.png",
    "brandColor": "#1D4ED8",
    "uiModules_ar": [
      "نقطة البيع السريعة",
      "إدارة المخزون والفئات",
      "سجل المبيعات والمرتجعات",
      "تقارير الكاشير اليومية"
    ],
    "uiModules_en": [
      "Fast POS Terminal",
      "Stock & Categories",
      "Sales & Returns Log",
      "Daily Summary Reports"
    ],
    "coverImage": "/projects/fatoora-lite/cover.png"
  },
  {
    "slug": "akar-bns",
    "title_ar": "عقار BNS (تطبيق + لوحة إدارة)",
    "title_en": "Akar BNS",
    "eyebrow_ar": "منصة وتطبيق العقارات والسكن — مصر",
    "eyebrow_en": "Real Estate & Student Housing App + Next.js Admin",
    "category": "mobile",
    "summary_ar": "تطبيق جوال لاكتشاف العقارات والشقق والسكن الطلابي في مصر (بأدوار العميل ومقدم العقار في نفس التطبيق)، مع لوحة إدارة مستقلة مبنية بـ Next.js لإدارة الإعلانات والملاك والطلبات.",
    "summary_en": "Dual-role real estate discovery mobile application supporting apartment & student housing listings, backed by a standalone Next.js administrative dashboard and automated API contract suite.",
    "challenge_ar": "تنظيم عرض الشقق والسكن المغترب والطالبي مع ربطه بلوحة إدارة تراجع المعلنين وتمنع تكرار العقارات غير المتاحة.",
    "challenge_en": "Managing rapid turnover in student housing and local rentals requires fast listing moderation and clear role separation between seeker and owner.",
    "solution_ar": "بناء تطبيق Flutter سريع مع لوحة تحكم Next.js مستقلة متصلة بواجهات برمجية ومختبرة أوتوماتيكيًا لسلامة العقود والعمليات.",
    "solution_en": "Delivered a Flutter app for seekers & property owners paired with a Next.js admin workspace protected by contract & API integration checks.",
    "highlights_ar": [
      "بحث وتصفح عقارات وسكن طلابي وتصفية بالمناطق",
      "دوران متكاملان (مستأجر ومالك) في نفس التطبيق",
      "لوحة إدارة مستقلة بـ Next.js لمراجعة الإعلانات",
      "تكامل API موثق ومختبر بالكامل"
    ],
    "highlights_en": [
      "Property & student housing discovery with smart filters",
      "Unified seeker and property owner workspaces",
      "Standalone Next.js administrative review dashboard",
      "Tested backend API contracts"
    ],
    "technologies": [
      "Flutter",
      "Next.js Admin",
      "TypeScript",
      "REST APIs",
      "API Testing"
    ],
    "accent": "blue",
    "visual": "mobile-showcase",
    "frameTone": "light",
    "country_ar": "مصر",
    "country_en": "Egypt",
    "iconImage": "/projects/akar-bns/icon.png",
    "brandColor": "#075985",
    "uiModules_ar": [
      "استكشاف الشقق والسكن",
      "إدارة عقارات المالك",
      "لوحة Next.js للإدارة",
      "مراجعة الطلبات والحجز"
    ],
    "uiModules_en": [
      "Housing Discovery",
      "Owner Listings",
      "Next.js Admin Control",
      "Booking Moderation"
    ],
    "coverImage": "/projects/akar-bns/cover.png"
  },
  {
    "slug": "manarat-elasr",
    "title_ar": "مؤسسة منارات العصر",
    "title_en": "Manarat Elasr Portal",
    "eyebrow_ar": "بوابة عرض خطط وحلول الأنظمة التجارية",
    "eyebrow_en": "Enterprise Product Plans & Solutions Portal",
    "category": "platform",
    "summary_ar": "بوابة تنظيمية تعرض منظومة منتجات طوق (طوق الأونلاين، طوق المحلي، ومتاجر طوق) مع تفاصيل الباقات، خرائط المراحل، وجداول التسليم الزمنية.",
    "summary_en": "Structured executive portal presenting Manarat Elasr software initiatives (TOG Cloud, TOG Offline POS, and Tawq Stores) with clear stage roadmaps and delivery milestones.",
    "challenge_ar": "تجميع عدة مسارات تطويرية (سحابي، أوفلاين، ومتاجر White-Label) في مرجع واحد واضح للإدارة والعملاء لمتابعة التقدم والنطاق.",
    "challenge_en": "Consolidating parallel product tracks—cloud SaaS, offline POS, and white-label stores—into one transparent project governance interface.",
    "solution_ar": "بوابة ويب خفيفة تفصل كل منتج ومراحله وميزانيته ونسبة الإنجاز مع صفحة تفاصيل لكل مسار.",
    "solution_en": "Designed a clear portal categorizing each system, milestone budget, status badge, and release drill-down.",
    "highlights_ar": [
      "عرض منظم لمسارات طوق الأونلاين والمحلي والمتاجر",
      "متابعة حالة التطوير والميزانيات والمواعيد",
      "تصفح سريع للمواصفات والإصدارات",
      "واجهة عربية نظيفة وخفيفة"
    ],
    "highlights_en": [
      "Side-by-side visibility into Cloud, Offline POS & Store apps",
      "Clear stage, timeline, and release tracking",
      "Clean Arabic portal layout",
      "Dedicated project breakdown views"
    ],
    "technologies": [
      "HTML5",
      "Tailwind / CSS",
      "JavaScript",
      "Portal UI"
    ],
    "accent": "amber",
    "visual": "pos",
    "frameTone": "light",
    "country_ar": "السعودية",
    "country_en": "Saudi Arabia",
    "coverImage": "/projects/manarat-elasr/cover.png"
  },
  {
    "slug": "thiyab",
    "title_ar": "ثياب (Thiyab)",
    "title_en": "Thiyab",
    "eyebrow_ar": "تطبيق تفصيل الأزياء الرجالية والأقمشة",
    "eyebrow_en": "Custom Menswear & Tailoring E-Commerce App",
    "category": "mobile",
    "summary_ar": "تطبيق تجارة إلكترونية وتفصيل ملابس رجالية بتجربة مستخدم عربية مصممة بعناية لاختيار الأقمشة، تفاصيل التفصيل والمقاسات، ومتابعة حالة الطلب من التجهيز حتى التوصيل.",
    "summary_en": "Bespoke tailoring and menswear mobile commerce application allowing customers to browse fabrics, configure garment details, manage measurements, and track order fulfillment.",
    "challenge_ar": "بيع الأثواب والتفصيل أونلاين يتطلب جمع مواصفات القماش والقصة والمقاسات بسلاسة داخل الجوال دون تشتيت العميل.",
    "challenge_en": "Online custom tailoring demands intuitive measurement capture and fabric configuration without overwhelming mobile shoppers.",
    "solution_ar": "تطوير تطبيق Flutter بهوية بصرية دافئة وأنيقة تدعم تصفح الكتالوج والفيديو التعريفي، سلة التفصيل، ومتابعة الطلبات خطوة بخطوة.",
    "solution_en": "Built a polished Flutter commerce app supporting curated fabric discovery, custom order parameters, cart flows, and status tracking.",
    "highlights_ar": [
      "استعراض الأقمشة والتصاميم بجودة عالية",
      "تتبع الطلبات من التأكيد حتى التسليم",
      "دعم الفيديو التعريفي بالمنتجات",
      "تجربة تسوق عربية مصقولة على الجوال"
    ],
    "highlights_en": [
      "High-clarity fabric & style browsing",
      "Order progress tracking from tailoring to delivery",
      "Product showcase video integration",
      "Tailored Arabic RTL mobile UX"
    ],
    "technologies": [
      "Flutter",
      "E-Commerce",
      "REST APIs",
      "Order Tracking"
    ],
    "accent": "amber",
    "visual": "mobile-showcase",
    "frameTone": "light",
    "country_ar": "الخليج",
    "country_en": "Gulf",
    "iconImage": "/projects/thiyab/icon.png",
    "brandColor": "#1E293B",
    "uiModules_ar": [
      "كتالوج الأقمشة والتفصيل",
      "تخصيص الطلب والمقاسات",
      "متابعة حالة التجهيز",
      "السلة والدفع الآمن"
    ],
    "uiModules_en": [
      "Fabric & Cut Catalog",
      "Custom Fit Options",
      "Tailoring Status",
      "Mobile Checkout"
    ],
    "coverImage": "/projects/thiyab/cover.png"
  },
  {
    "slug": "cv-studio",
    "title_ar": "CV Studio",
    "title_en": "CV Studio",
    "eyebrow_ar": "منصة إنشاء السير الذاتية وفحص التوافق ATS",
    "eyebrow_en": "Bilingual Local-First Resume & ATS Builder",
    "category": "platform",
    "summary_ar": "تطبيق ويب متكامل لبناء السير الذاتية باللغتين العربية والإنجليزية مع معاينة فورية للطباعة بصيغة A4 وإرشادات توافق ATS مع خصوصية كاملة للمستخدم.",
    "summary_en": "Production-hardened bilingual resume studio featuring guided career tracks, live A4 print preview, transparent ATS readiness checks, and local-first browser privacy.",
    "challenge_ar": "أدوات السير الذاتية التقليدية إما تفرض نماذج ضعيفة بالعربي أو ترسل بيانات المستخدم الخاصة لخوادم خارجية.",
    "challenge_en": "Most resume builders break RTL Arabic typography or send sensitive personal data externally without clear transparency.",
    "solution_ar": "تطوير معالج ذكي بوضعين (خطوة بخطوة أو مسار سريع) وحفظ محلي على المتصفح مع استيراد وتصدير نسخ احتياطية وإخراج نظيف للطباعة.",
    "solution_en": "Built dual guided onboarding tracks with local browser persistence, JSON backup import/export, and crisp Arabic/English A4 templates.",
    "highlights_ar": [
      "مساران للإنشاء (مبتدئ خطوة بخطوة / صاحب خبرة)",
      "قوالب A4 مضبوطة للغتين العربية والإنجليزية",
      "فحص شفاف لمؤشرات ATS قبل التقديم",
      "حفظ محلي آمن بدون تسريب البيانات"
    ],
    "highlights_en": [
      "Dual guided & fast-track resume workflows",
      "Print-ready bilingual A4 resume templates",
      "Transparent ATS-readiness scoring",
      "Local-first persistence with backup export"
    ],
    "technologies": [
      "JavaScript",
      "HTML5",
      "CSS3",
      "ATS Engine",
      "Node.js",
      "i18n"
    ],
    "accent": "blue",
    "visual": "cv",
    "frameTone": "light",
    "country_ar": "مصر والعالم العربي",
    "country_en": "Egypt & Arab World",
    "coverImage": "/projects/cv-studio/cover.png"
  }
];

export const COMPANY_INFO = {
  name: "Codely",
  email: "agency.codely@gmail.com",
  tagline: "WE BUILD. YOU GROW.",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "201023817658",
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "+20 102 381 7658",
};
