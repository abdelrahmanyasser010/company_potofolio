"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { useQuickContact } from "@/lib/context/QuickContactContext";
import { useLanguage } from "@/lib/context/LanguageContext";
import { QuickConsultForm } from "@/components/common/QuickConsultForm";

export function QuickContactModal() {
  const { isOpen, presetType, closeModal } = useQuickContact();
  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeModal]);

  if (!isOpen) return null;

  return (
    <div
      onClick={closeModal}
      role="dialog"
      aria-modal="true"
      aria-label={t("استشارة سريعة لمشروعك", "Quick project consultation")}
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0E2346]/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-visible rounded-t-2xl border border-[#DCE3ED] bg-white shadow-2xl sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-4 rounded-t-2xl border-b border-[#E4EAF1] bg-[#F6F8FB] px-5 py-4 sm:px-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#1D4ED8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
              {t("تواصل سريع · أقل من دقيقة", "Quick brief · under 1 min")}
            </div>
            <h2 className="mt-1 text-lg font-bold text-[#0E2346]">
              {t("استشارة سريعة وخطة مبدئية لمشروعك", "Free quick scope & project consultation")}
            </h2>
            <p className="mt-1 text-xs leading-5 text-[#4E5D78]">
              {t(
                "اختر نوع المشروع واكتب بياناتك الأساسية، ونرتب معك النطاق والتكلفة التقديرية.",
                "Pick your project type and share two details to map scope and timeline."
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={closeModal}
            aria-label={t("إغلاق النافذة", "Close modal")}
            className="focus-ring grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#D4DCE6] bg-white text-[#0E2346] transition-colors hover:bg-[#F6F8FB]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          <QuickConsultForm presetType={presetType} variant="modal" onDone={closeModal} />
        </div>

        <div className="rounded-b-2xl border-t border-[#E4EAF1] bg-[#F8FAFD] px-5 py-3 text-[11px] text-[#4E5D78] sm:px-6">
          {t(
            "خبرة في السوق المصري والأسواق العربية (مصر · السعودية · الكويت · عُمان · الأردن)",
            "Shipped across Egypt & Arab markets (Egypt · Saudi Arabia · Kuwait · Oman · Jordan)"
          )}
        </div>
      </div>
    </div>
  );
}
