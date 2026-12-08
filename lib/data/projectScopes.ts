export const PROJECT_SCOPE_OPTIONS = [
  { id: "not-sure", ar: "مش محدد بعد — ساعدوني أختار", en: "Not sure — help me choose" },
  { id: "store", ar: "متجر إلكتروني", en: "Online store" },
  { id: "website", ar: "موقع تعريفي لشركة", en: "Company website" },
  { id: "education", ar: "منصة تعليمية", en: "Learning platform" },
  { id: "mobile", ar: "تطبيق جوال", en: "Mobile app" },
  { id: "pos-erp", ar: "نظام محاسبة / ERP / POS", en: "ERP / POS system" },
  { id: "existing", ar: "تطوير مشروع قائم", en: "Improve existing site" },
] as const;

export type ProjectScopeId = (typeof PROJECT_SCOPE_OPTIONS)[number]["id"];

export function normalizeProjectScope(value: string | null | undefined): ProjectScopeId {
  if (!value) return "not-sure";
  if (PROJECT_SCOPE_OPTIONS.some((opt) => opt.id === value)) {
    return value as ProjectScopeId;
  }
  if (["web", "new-product", "corporate"].includes(value)) return "website";
  if (["ecommerce", "e-commerce"].includes(value)) return "store";
  if (["dashboard", "systems"].includes(value)) return "pos-erp";
  if (["app", "apps"].includes(value)) return "mobile";
  if (["edtech", "learning"].includes(value)) return "education";
  if (["upgrade", "support"].includes(value)) return "existing";
  return "not-sure";
}
