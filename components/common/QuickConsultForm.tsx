"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { COMPANY_INFO } from "@/lib/data/initialData";
import { normalizeProjectScope, PROJECT_SCOPE_OPTIONS } from "@/lib/data/projectScopes";
import { DirectionalArrow } from "@/components/common/DirectionalArrow";

export function QuickConsultForm({
  presetType = "store",
  variant = "modal",
  onDone,
}: {
  presetType?: string;
  variant?: "modal" | "inline";
  onDone?: () => void;
}) {
  const { lang, t } = useLanguage();
  const [scope, setScope] = useState(() => normalizeProjectScope(presetType));
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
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
    const text =
      lang === "ar"
        ? `مرحبًا Codely — طلب استشارة سريعة\n\nالاسم: ${name.trim()}\nرقم الواتساب: ${phone.trim()}\nنوع المشروع: ${scopeLabel}\nالنشاط / التفاصيل: ${note.trim() || "غير محدد"}`
        : `Hello Codely — Quick Project Consultation\n\nName: ${name.trim()}\nWhatsApp: ${phone.trim()}\nProject Type: ${scopeLabel}\nDetails: ${note.trim() || "Not specified"}`;

    window.open(
      `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5">
      <div>
        <div className="mb-1.5 text-[11px] font-bold text-[#525B6C]">
          {t("نوع المشروع", "Project type")}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PROJECT_SCOPE_OPTIONS.map((chip) => {
            const active = scope === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => {
                  setScope(chip.id);
                  setSent(false);
                }}
                className={`focus-ring rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                  active
                    ? "border-[#0B0F17] bg-[#0B0F17] text-white"
                    : "border-[#D5D5CD] bg-[#F7F7F4] text-[#374151] hover:border-[#9CA3AF] hover:text-[#0B0F17]"
                }`}
              >
                {t(chip.ar, chip.en)}
              </button>
            );
          })}
        </div>
      </div>

      <div className={variant === "modal" ? "grid gap-3 sm:grid-cols-2" : "space-y-2.5"}>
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
          className="form-field h-10 py-2 text-xs sm:text-sm"
        />

        <input
          type="tel"
          dir="ltr"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            setSent(false);
          }}
          placeholder={t("رقم الواتساب (+20... / +966...)", "WhatsApp (+20... / +966...)")}
          required
          aria-label={t("رقم الواتساب", "WhatsApp number")}
          className="form-field h-10 py-2 text-xs sm:text-sm"
        />
      </div>

      <input
        type="text"
        value={note}
        onChange={(e) => {
          setNote(e.target.value);
          setSent(false);
        }}
        placeholder={t(
          "مجال نشاطك أو المطلوب باختصار (مثال: متجر، موقع شركة، منصة تعليمية)",
          "Industry or brief note (e.g. online store, company site, academy)"
        )}
        aria-label={t("مجال نشاطك أو ملخص سريع", "Industry or brief note")}
        className="form-field h-10 py-2 text-xs sm:text-sm"
      />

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
        <button
          type="submit"
          className="button-whatsapp w-full sm:flex-1"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{t("احصل على استشارة عبر واتساب", "Get free WhatsApp consultation")}</span>
        </button>

        {variant === "modal" && (
          <Link
            href={`/contact?type=${scope}`}
            onClick={onDone}
            className="focus-ring inline-flex h-10 items-center justify-center gap-1 rounded-lg px-3 text-xs font-semibold text-[#525B6C] transition-colors hover:bg-[#F7F7F4] hover:text-[#0B0F17]"
          >
            <span>{t("نموذج المشروع المفصّل", "Detailed brief")}</span>
            <DirectionalArrow className="h-3.5 w-3.5" animate={false} />
          </Link>
        )}
      </div>
    </form>
  );
}
