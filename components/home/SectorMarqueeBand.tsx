"use client";

import { useLanguage } from "@/lib/context/LanguageContext";

const topBand = [
  { ar: "متاجر إلكترونية متكاملة", en: "Custom E-Commerce Stores" },
  { ar: "مواقع شركات تعريفية", en: "Corporate & Business Websites" },
  { ar: "منصات تعليمية وكورسات", en: "Educational & LMS Platforms" },
  { ar: "أنظمة ERP سحابية", en: "Cloud ERP Systems" },
  { ar: "نقاط البيع POS", en: "Smart POS Terminals" },
  { ar: "منصات الشحن واللوجستيات", en: "Logistics & Courier Ops" },
  { ar: "تطبيقات جوال Flutter", en: "Flutter Mobile Apps" },
] as const;

const bottomBand = [
  { ar: "السوق المصري والخليجي", en: "Egypt & Gulf Markets" },
  { ar: "مصر · السعودية · الكويت · عُمان · الأردن", en: "Egypt · Saudi · Kuwait · Oman · Jordan" },
  { ar: "الفوترة الإلكترونية ZATCA", en: "ZATCA E-Invoicing" },
  { ar: "منصات حجز ومواعيد", en: "Booking & Clinic Apps" },
  { ar: "ربط بوابات الدفع والشحن", en: "Payment & Shipping APIs" },
  { ar: "تطوير وإنقاذ مشاريع قائمة", en: "Existing Product Improvements" },
  { ar: "لوحات تشغيل وصلاحيات", en: "Operations Dashboards" },
] as const;

export function SectorMarqueeBand() {
  const { t } = useLanguage();

  return (
    <section
      aria-label={t("أنظمة وقطاعات العمل", "Systems and industries")}
      className="marquee-wrapper relative overflow-hidden border-b border-[#E4EAF1] bg-[#F6F8FB] py-6"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#F6F8FB] to-transparent sm:w-20" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#F6F8FB] to-transparent sm:w-20" />

      <div dir="ltr" className="space-y-2.5">
        <div className="marquee-track-ltr gap-2.5">
          {[...topBand, ...topBand].map((item, index) => (
            <div
              key={`${item.en}-top-${index}`}
              className="flex shrink-0 items-center gap-2 rounded-full border border-[#DCE5F0] bg-white px-4 py-2 text-xs font-bold text-[#0E2346]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
              <span>{t(item.ar, item.en)}</span>
            </div>
          ))}
        </div>

        <div className="marquee-track-rtl gap-2.5">
          {[...bottomBand, ...bottomBand].map((item, index) => (
            <div
              key={`${item.en}-btm-${index}`}
              className="flex shrink-0 items-center gap-2 rounded-full border border-[#DCE5F0] bg-white px-4 py-2 text-xs font-semibold text-[#334155]"
            >
              <span className="h-1 w-1 rounded-full bg-[#64748B]" />
              <span>{t(item.ar, item.en)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
