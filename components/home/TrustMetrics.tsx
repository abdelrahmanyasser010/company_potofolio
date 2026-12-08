"use client";

import { useLanguage } from "@/lib/context/LanguageContext";
import { COMPANY_MARKETS, DELIVERY_STEPS, PROJECTS_DELIVERED } from "@/lib/data/companyProfile";
import { INITIAL_SERVICES } from "@/lib/data/initialData";

export function TrustMetrics() {
  const { t } = useLanguage();

  const metrics = [
    {
      value: PROJECTS_DELIVERED,
      labelAr: "مشروع منفذ",
      labelEn: "Projects delivered",
    },
    {
      value: COMPANY_MARKETS.length,
      labelAr: "أسواق ضمن نطاق الخدمة",
      labelEn: "Target markets",
    },
    {
      value: INITIAL_SERVICES.length,
      labelAr: "مجالات خدمة",
      labelEn: "Service lines",
    },
    {
      value: DELIVERY_STEPS.length,
      labelAr: "مراحل تنفيذ واضحة",
      labelEn: "Delivery stages",
    },
  ];

  return (
    <section
      aria-label={t("نظرة سريعة على Codely", "Codely at a glance")}
      data-reveal
      className="scroll-reveal border-y-2 border-[#211A2E] bg-[#D7FF59] py-3 sm:py-5"
    >
      <div className="container-codely grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        {metrics.map((metric) => (
          <div
            key={metric.labelEn}
            className="flex min-h-[72px] flex-col items-center justify-center rounded-xl border-2 border-[#211A2E] bg-white px-2 py-2.5 text-center shadow-[3px_3px_0_#211a2e] sm:min-h-[88px] sm:py-3"
          >
            <span dir="ltr" className="text-xl font-black leading-none text-[#7651ED] sm:text-2xl">
              {metric.value}
            </span>
            <span className="mt-1.5 text-[10.5px] font-semibold leading-4 text-[#526074] sm:text-xs">
              {t(metric.labelAr, metric.labelEn)}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
