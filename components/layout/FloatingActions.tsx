"use client";

import { MessageCircle, MessageSquarePlus } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { useQuickContact } from "@/lib/context/QuickContactContext";
import { COMPANY_INFO } from "@/lib/data/initialData";

export function FloatingActions() {
  const { t } = useLanguage();
  const { openModal } = useQuickContact();

  return (
    <>
      <div className="fixed bottom-5 end-5 z-40 hidden md:flex">
        {COMPANY_INFO.whatsapp && (
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp Codely"
            className="focus-ring flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-700 bg-[#16A34A] text-white shadow-[0_8px_24px_rgba(13,39,67,0.16)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#15803D]"
          >
            <MessageCircle className="h-5 w-5" />
          </a>
        )}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D8E3ED] bg-white/95 px-4 pt-2 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] shadow-[0_-8px_24px_rgba(13,39,67,0.08)] backdrop-blur-xl md:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2.5">
          <button type="button" onClick={() => openModal()} className="button-primary focus-ring h-10 flex-1 px-3 text-xs">
            <MessageSquarePlus className="h-4 w-4" />
            <span>{t("احصل على استشارة سريعة", "Quick consultation")}</span>
          </button>

          {COMPANY_INFO.whatsapp && (
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              aria-label={t("تواصل عبر واتساب", "Message us on WhatsApp")}
              className="focus-ring inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 transition-colors hover:bg-emerald-100"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </>
  );
}
