"use client";

import React from "react";
import { Check } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { DELIVERY_STEPS } from "@/lib/data/companyProfile";

const EXPECTATIONS = [
  {
    ar: "تصميم يناسب هوية مشروعك واحتياجاته.",
    en: "A design shaped around your brand and project needs.",
  },
  {
    ar: "اتفاق واضح على النطاق والجدول والتكلفة قبل التنفيذ.",
    en: "An agreed scope, timeline, and price before development.",
  },
  {
    ar: "مراجعة للتقدم والنسخ التجريبية خلال التنفيذ.",
    en: "Progress reviews and preview builds during development.",
  },
  {
    ar: "تحديد خطوات الإطلاق والدعم بعد التسليم ضمن الاتفاق.",
    en: "Launch and post-delivery support defined in the project plan.",
  },
] as const;

export const PartnersMarquee: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <section data-reveal className="scroll-reveal overflow-x-clip border-y-2 border-[#211A2E] bg-white py-9 sm:py-16">
      <div className="container-codely">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-12">
          <div className="min-w-0">
            <h2 className="text-[22px] leading-tight font-black tracking-[-0.02em] text-[#0E2346] sm:text-[30px]">
              {lang === "ar" ? "إيه اللي تتوقعه من رحلة المشروع؟" : "What to expect from the project journey"}
            </h2>
            <p className="mt-1 text-[13px] font-medium text-[#526074] sm:text-[15px]">
              {lang === "ar"
                ? "خطوات واضحة من أول نقاش لحد الإطلاق، حسب نطاق مشروعك."
                : "Clear steps from the first conversation to launch, shaped around your project scope."}
            </p>

            <div className="mt-4 space-y-2">
              {EXPECTATIONS.map((item, index) => (
                <div
                  key={item.en}
                  className={`flex items-start gap-2.5 rounded-xl border-2 border-[#211A2E] px-3.5 py-2.5 text-[13px] font-bold text-[#211A2E] shadow-[3px_3px_0_#211a2e] ${["bg-[#EEE5FF]", "bg-[#D7FF59]", "bg-[#C9EBFF]", "bg-[#FFD5E9]"][index]}`}
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-[#211A2E] bg-white text-[#211A2E]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{lang === "ar" ? item.ar : item.en}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="min-w-0">
            <h3 className="text-[19px] font-black text-[#0E2346] sm:text-[24px]">
              {lang === "ar" ? "أربع مراحل للتنفيذ" : "Four delivery stages"}
            </h3>
            <p className="mt-1 text-[13px] font-medium text-[#526074]">
              {lang === "ar" ? "من فهم الفكرة إلى الإطلاق والدعم." : "From understanding the brief to launch and support."}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {DELIVERY_STEPS.map((step, index) => (
                <div
                  key={step.num}
                  className={`w-auto max-w-none rounded-[18px] border-2 border-[#211A2E] p-4 shadow-[4px_4px_0_#211a2e] ${["bg-[#D7FF59]", "bg-[#EEE5FF]", "bg-[#C9EBFF]", "bg-[#FFD5E9]"][index]}`}
                >
                  <span className="inline-flex rounded-full border-2 border-[#211A2E] bg-white px-2 py-0.5 text-[13px] font-black text-[#7651ED]">{step.num}</span>
                  <h4 className="mt-1.5 text-[14.5px] font-black text-[#0E2346]">
                    {lang === "ar" ? step.arTitle : step.enTitle}
                  </h4>
                  <p className="mt-1 text-[12px] font-medium text-[#526074]">
                    {lang === "ar" ? step.arDesc : step.enDesc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
