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
  { ar: "مصر · السعودية · عُمان · الأردن", en: "Egypt · Saudi · Oman · Jordan" },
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
      className="marquee-wrapper relative overflow-hidden border-b border-[#E2E2DC] bg-[#F7F7F4] py-6"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#F7F7F4] to-transparent sm:w-20" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#F7F7F4] to-transparent sm:w-20" />

      <div dir="ltr" className="space-y-2.5">
        <div className="marquee-track-ltr gap-2.5">
          {[...topBand, ...topBand].map((item, index) => (
            <div
              key={`${item.en}-top-${index}`}
              className="flex shrink-0 items-center gap-2 rounded-lg border border-[#E2E2DC] bg-white px-4 py-2 text-xs font-semibold text-[#0B0F17]"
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
              className="flex shrink-0 items-center gap-2 rounded-lg border border-[#DCDCD4] bg-[#EFEFE9] px-4 py-2 text-xs font-medium text-[#374151]"
            >
              <span className="h-1 w-1 rounded-full bg-[#525B6C]" />
              <span>{t(item.ar, item.en)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
