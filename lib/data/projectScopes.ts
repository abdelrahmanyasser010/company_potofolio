export const PROJECT_SCOPE_OPTIONS = [
  { id: "store", ar: "متجر إلكتروني", en: "Online store" },
  { id: "website", ar: "موقع تعريفي لشركة", en: "Company website" },
  { id: "education", ar: "منصة تعليمية", en: "Learning platform" },
  { id: "mobile", ar: "تطبيق جوال", en: "Mobile app" },
  { id: "pos-erp", ar: "نظام محاسبة / ERP / POS", en: "ERP / POS system" },
  { id: "existing", ar: "تطوير مشروع قائم", en: "Improve existing site" },
] as const;

export type ProjectScopeId = (typeof PROJECT_SCOPE_OPTIONS)[number]["id"];

export function normalizeProjectScope(value: string | null | undefined): ProjectScopeId {
  if (!value) return "store";
  if (PROJECT_SCOPE_OPTIONS.some((opt) => opt.id === value)) {
    return value as ProjectScopeId;
  }
  if (value === "web" || value === "new-product") return "website";
  if (value === "dashboard") return "pos-erp";
  return "store";
}
