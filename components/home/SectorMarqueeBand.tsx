"use client";

import { useLanguage } from "@/lib/context/LanguageContext";

const services = [
  { ar: "تطبيقات الجوال", en: "Mobile applications" },
  { ar: "أنظمة الأعمال", en: "Business systems" },
  { ar: "المتاجر الإلكترونية", en: "E-commerce" },
  { ar: "منصات الويب", en: "Web platforms" },
  { ar: "واجهات وتجارب رقمية", en: "Digital product design" },
  { ar: "الربط والتكاملات", en: "APIs and integrations" },
] as const;

export function SectorMarqueeBand() {
  const { t, lang } = useLanguage();

  return (
    <section
      aria-label={t("خدمات Codely", "Codely services")}
      className="relative overflow-x-clip py-2 sm:py-4"
    >
      <div className="marquee-wrapper -mx-5 rotate-[-1.3deg] border-y border-[#29445F] bg-[#0D2743] py-3.5 sm:py-4">
        <div dir="ltr" aria-hidden="true" className="marquee-track-ltr gap-8 whitespace-nowrap sm:gap-12">
          {[...services, ...services].map((service, index) => (
            <span
              key={`${service.en}-${index}`}
              dir={lang === "ar" ? "rtl" : "ltr"}
              className="inline-flex shrink-0 items-center gap-3 text-[12px] font-semibold text-white/90 sm:text-sm"
            >
              <span className="h-2 w-2 rotate-45 bg-[#4AA5DE]" />
              {t(service.ar, service.en)}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
