export const PROJECTS_DELIVERED = "25+";

export const COMPANY_MARKETS = [
  { id: "egypt", code: "EG", ar: "مصر", en: "Egypt" },
  { id: "saudi", code: "SA", ar: "السعودية", en: "Saudi Arabia" },
  { id: "kuwait", code: "KW", ar: "الكويت", en: "Kuwait" },
  { id: "oman", code: "OM", ar: "عُمان", en: "Oman" },
  { id: "jordan", code: "JO", ar: "الأردن", en: "Jordan" },
] as const;

export const PROJECT_MARKET_OPTIONS = [
  ...COMPANY_MARKETS,
  { id: "other", code: "OTHER", ar: "دولة أخرى", en: "Other country" },
] as const;

export const DELIVERY_STEPS = [
  {
    num: "01",
    arTitle: "تواصل معنا",
    enTitle: "Discovery",
    arDesc: "مكالمة أو واتساب لفهم هدفك.",
    enDesc: "Quick chat to map goals.",
  },
  {
    num: "02",
    arTitle: "خطة واضحة",
    enTitle: "Scope & Plan",
    arDesc: "عرض سعر ومدة بدون مفاجآت.",
    enDesc: "Clear timeline & pricing.",
  },
  {
    num: "03",
    arTitle: "تنفيذ وتجربة",
    enTitle: "Build & Review",
    arDesc: "متابعة أسبوعية لنسخ حية.",
    enDesc: "Weekly interactive builds.",
  },
  {
    num: "04",
    arTitle: "إطلاق ودعم",
    enTitle: "Launch & Care",
    arDesc: "إطلاق المشروع ودعم حسب الاتفاق.",
    enDesc: "Project launch and agreed post-launch support.",
  },
] as const;
