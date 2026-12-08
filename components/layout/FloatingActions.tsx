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
            className="focus-ring flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#211A2E] bg-[#16A34A] text-white shadow-[0_3px_0_#211a2e] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#15803D] hover:shadow-[0_5px_0_#211a2e]"
          >
            <MessageCircle className="h-5 w-5" />
          </a>
        )}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-[#211A2E] bg-[#F4EEFF]/95 px-4 py-2.5 backdrop-blur-md md:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2">
          <button
            type="button"
            onClick={() => openModal()}
            className="button-primary focus-ring h-10 flex-1 px-3 text-xs"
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
              className="focus-ring inline-flex h-10 items-center justify-center gap-1.5 rounded-full border-2 border-[#211A2E] bg-[#16A34A] px-3.5 text-xs font-bold text-white shadow-[0_2px_0_#211a2e] transition-all hover:-translate-y-0.5 hover:bg-[#15803D]"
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
