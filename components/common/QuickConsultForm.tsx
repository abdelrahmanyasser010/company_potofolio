"use client";

import { FormEvent, useEffect, useId, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronDown, MessageCircle } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { COMPANY_INFO } from "@/lib/data/initialData";
import { PROJECT_MARKET_OPTIONS } from "@/lib/data/companyProfile";
import { normalizeProjectScope, PROJECT_SCOPE_OPTIONS } from "@/lib/data/projectScopes";
import { DirectionalArrow } from "@/components/common/DirectionalArrow";
import { ProjectScopeDropdown } from "@/components/common/ProjectScopeDropdown";

export function QuickConsultForm({
  presetType = "not-sure",
  variant = "modal",
  onDone,
}: {
  presetType?: string;
  variant?: "modal" | "inline";
  onDone?: () => void;
}) {
  const { lang, t } = useLanguage();
  const optionalDetailsId = useId();
  const [scope, setScope] = useState(() => normalizeProjectScope(presetType));
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [market, setMarket] = useState("");
  const [budget, setBudget] = useState("");
  const [note, setNote] = useState("");
  const [showOptionalDetails, setShowOptionalDetails] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setScope(normalizeProjectScope(presetType));
  }, [presetType]);

  const valid = Boolean(name.trim() && phone.trim());

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!valid || !COMPANY_INFO.whatsapp) return;

    const selected = PROJECT_SCOPE_OPTIONS.find((c) => c.id === scope);
    const scopeLabel = selected ? (lang === "ar" ? selected.ar : selected.en) : scope;
    const selectedMarket = PROJECT_MARKET_OPTIONS.find((option) => option.id === market);
    const marketLabel = selectedMarket
      ? lang === "ar"
        ? selectedMarket.ar
        : selectedMarket.en
      : lang === "ar"
        ? "غير محدد"
        : "Not specified";
    const text =
      lang === "ar"
        ? `مرحبًا Codely — طلب استشارة سريعة\n\nالاسم: ${name.trim()}\nرقم الواتساب: ${phone.trim()}\nنوع المشروع: ${scopeLabel}\nالسوق: ${marketLabel}\nالميزانية التقريبية: ${budget.trim() || "غير محددة"}\nالنشاط / التفاصيل: ${note.trim() || "غير محدد"}`
        : `Hello Codely — Quick Project Consultation\n\nName: ${name.trim()}\nWhatsApp: ${phone.trim()}\nProject Type: ${scopeLabel}\nMarket: ${marketLabel}\nApproximate budget: ${budget.trim() || "Not specified"}\nDetails: ${note.trim() || "Not specified"}`;

    window.open(
      `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSent(true);
  };

  const isInline = variant === "inline";

  return (
    <form onSubmit={handleSubmit} className={isInline ? "space-y-2" : "space-y-3"}>
      <div>
        {!isInline && (
          <label className="mb-1.5 block text-[11px] font-bold text-[#4E5D78]">
            {t("نوع المشروع", "Project type")}
          </label>
        )}
        <ProjectScopeDropdown
          value={scope}
          variant={isInline ? "compact" : "default"}
          onChange={(next) => {
            setScope(normalizeProjectScope(next));
            setSent(false);
          }}
        />
      </div>

      <div className={isInline ? "grid grid-cols-2 gap-2" : "grid gap-3 sm:grid-cols-2"}>
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setSent(false);
          }}
          placeholder={t("الاسم", "Your name")}
          required
          aria-label={t("الاسم", "Your name")}
          className={`form-field py-2 text-xs sm:text-sm ${isInline ? "h-10" : "h-11"}`}
        />

        <input
          type="tel"
          dir="ltr"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            setSent(false);
          }}
          placeholder={isInline ? t("واتساب (+20/+966)", "WhatsApp") : t("رقم الواتساب (+20... / +966...)", "WhatsApp (+20... / +966...)")}
          required
          aria-label={t("رقم الواتساب", "WhatsApp number")}
          className={`form-field py-2 text-xs sm:text-sm ${isInline ? "h-10" : "h-11"}`}
        />
      </div>

      <div>
        <button
          type="button"
          aria-expanded={showOptionalDetails}
          aria-controls={`${optionalDetailsId}-fields`}
          onClick={() => setShowOptionalDetails((value) => !value)}
          className="focus-ring inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-[#52677F] transition-colors hover:bg-slate-100 hover:text-[#0D2743]"
        >
          <span>
            {showOptionalDetails
              ? t("إخفاء التفاصيل الاختيارية", "Hide optional details")
              : t("أضف السوق والميزانية أو تفاصيل أخرى (اختياري)", "Add market, budget or other details (optional)")}
          </span>
          <ChevronDown className={`h-3.5 w-3.5 transition-transform ${showOptionalDetails ? "rotate-180" : ""}`} />
        </button>

        {showOptionalDetails && (
          <div id={`${optionalDetailsId}-fields`} className="mt-2 space-y-2">
            <div className="grid gap-2 sm:grid-cols-2">
              <label className="sr-only" htmlFor={`${optionalDetailsId}-market`}>
                {t("دولة المشروع (اختياري)", "Project country (optional)")}
              </label>
              <select
                id={`${optionalDetailsId}-market`}
                value={market}
                onChange={(e) => {
                  setMarket(e.target.value);
                  setSent(false);
                }}
                className="form-field h-10 py-2 text-xs sm:text-sm"
              >
                <option value="">{t("دولة المشروع (اختياري)", "Project country (optional)")}</option>
                {PROJECT_MARKET_OPTIONS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {t(option.ar, option.en)}
                  </option>
                ))}
              </select>

              <label className="sr-only" htmlFor={`${optionalDetailsId}-budget`}>
                {t("ميزانية تقريبية والعملة (اختياري)", "Approximate budget and currency (optional)")}
              </label>
              <input
                id={`${optionalDetailsId}-budget`}
                type="text"
                value={budget}
                onChange={(e) => {
                  setBudget(e.target.value);
                  setSent(false);
                }}
                placeholder={t("ميزانية تقريبية والعملة (اختياري)", "Approximate budget and currency (optional)")}
                className="form-field h-10 py-2 text-xs sm:text-sm"
              />
            </div>

            <label className="sr-only" htmlFor={`${optionalDetailsId}-note`}>
              {t("مجال نشاطك أو ملخص سريع", "Industry or brief note")}
            </label>
            <textarea
              id={`${optionalDetailsId}-note`}
              value={note}
              onChange={(e) => {
                setNote(e.target.value);
                setSent(false);
              }}
              rows={2}
              placeholder={t(
                "مجال نشاطك أو المطلوب باختصار (اختياري)",
                "Industry or a short project brief (optional)"
              )}
              className="form-field resize-y py-2 text-xs sm:text-sm"
            />
          </div>
        )}
      </div>

      {sent && (
        <div className="flex items-center gap-2 rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-2 text-xs font-medium text-[#166534]">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>
            {t(
              "تم تجهيز الرسالة وفتح واتساب — تقدر ترسلها مباشرة الآن.",
              "WhatsApp message prepared — send whenever you are ready."
            )}
          </span>
        </div>
      )}

      <div className="flex flex-col gap-2 pt-0.5 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className={`button-whatsapp w-full sm:flex-1 ${isInline ? "h-10 text-xs sm:text-sm" : ""}`}>
          <MessageCircle className="h-4 w-4" />
          <span>{t("احصل على استشارة عبر واتساب", "Get free WhatsApp consultation")}</span>
        </button>

        {variant === "modal" && (
          <Link
            href={`/contact?type=${scope}`}
            onClick={onDone}
            className="focus-ring inline-flex h-10 items-center justify-center gap-1 rounded-lg px-3 text-xs font-semibold text-[#4E5D78] transition-colors hover:bg-[#F6F8FB] hover:text-[#0D2743]"
          >
            <span>{t("نموذج المشروع المفصّل", "Detailed brief")}</span>
            <DirectionalArrow className="h-3.5 w-3.5" animate={false} />
          </Link>
        )}
      </div>
      {isInline && (
        <p className="text-center text-[10px] leading-5 text-[#70849A]">
          {t("ستراجع الرسالة في واتساب قبل إرسالها.", "Review the prepared message in WhatsApp before sending it.")}
        </p>
      )}
    </form>
  );
}
