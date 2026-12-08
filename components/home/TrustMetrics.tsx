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
      className="scroll-reveal border-y border-[#D8E3ED] bg-[#EEF4F8] py-3 sm:py-5"
    >
      <div className="container-codely grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        {metrics.map((metric, index) => (
          <div
            key={metric.labelEn}
            data-reveal
            style={{ transitionDelay: `${index * 70}ms` }}
            className="scroll-reveal flex min-h-[72px] flex-col items-center justify-center rounded-2xl border border-[#D8E3ED] bg-white px-2 py-2.5 text-center shadow-[0_8px_24px_rgba(13,39,67,0.04)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_10px_26px_rgba(13,39,67,0.1)] sm:min-h-[88px] sm:py-3"
          >
            <span dir="ltr" className="text-xl font-black leading-none text-[#1877B9] sm:text-2xl">
              {metric.value}
            </span>
            <span className="mt-1.5 text-[10.5px] font-semibold leading-4 text-[#52677F] sm:text-xs">
              {t(metric.labelAr, metric.labelEn)}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
