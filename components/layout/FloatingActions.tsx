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
            className="focus-ring flex h-11 w-11 items-center justify-center rounded-full border border-[#15803D] bg-[#16A34A] text-white shadow-lg transition-colors duration-150 hover:bg-[#15803D]"
          >
            <MessageCircle className="h-5 w-5" />
          </a>
        )}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DFDFD8] bg-white/95 px-4 py-2.5 backdrop-blur-md md:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2">
          <button
            type="button"
            onClick={() => openModal()}
            className="focus-ring inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-[#0B0F17] px-4 text-xs font-semibold text-white"
          >
            <MessageSquarePlus className="h-4 w-4" />
            <span>{t("احصل على استشارة سريعة", "Quick consultation")}</span>
          </button>

          {COMPANY_INFO.whatsapp && (
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp Codely"
              className="focus-ring inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[#15803D] bg-[#16A34A] px-3.5 text-xs font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t("واتساب", "WhatsApp")}</span>
            </a>
          )}
        </div>
      </div>
    </>
  );
}
