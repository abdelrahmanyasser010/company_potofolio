"use client";

import React from "react";
import { ArrowUpLeft } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { QuickConsultForm } from "@/components/common/QuickConsultForm";

export const HeroSection: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <section
      id="hero"
      className="hero-wash relative overflow-hidden pt-5 pb-7 sm:pt-12 sm:pb-12 lg:pt-14 lg:pb-16"
    >
      <div className="container-codely relative z-10 flex flex-col items-center text-center">
        {/* Clean Eyebrow */}
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-[12px] font-bold text-[#0E2346] shadow-xs sm:mb-4">
          <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
          {lang === "ar"
            ? "شريكك التقني في السعودية والخليج ومصر"
            : "Your Tech Partner in Saudi, Gulf & Egypt"}
        </div>

        {/* Crisp Impact Headline */}
        <h1 className="mx-auto max-w-[780px] text-[30px] leading-[1.18] font-black tracking-[-0.025em] text-[#0E2346] sm:text-[46px] lg:text-[56px]">
          {lang === "ar" ? (
            <>
              نبني{" "}
              <span className="inline-block rounded-xl bg-[#1D4ED8] px-2.5 py-0.5 text-white">
                تطبيقات ومواقع
              </span>{" "}
              تشتغل لبيزنسك.
            </>
          ) : (
            <>
              We build{" "}
              <span className="inline-block rounded-xl bg-[#1D4ED8] px-2.5 py-0.5 text-white">
                apps & platforms
              </span>{" "}
              that grow your business.
            </>
          )}
        </h1>

        {/* Concise 1-line Subtitle */}
        <p className="mx-auto mt-2.5 max-w-[540px] text-[14px] leading-[1.6] font-medium text-[#526074] sm:mt-4 sm:text-[17px]">
          {lang === "ar"
            ? "من الفكرة حتى الإطلاق على المتاجر — تصميم مخصص، تنفيذ سريع، ودعم مستمر."
            : "From concept to store launch — custom UI, fast engineering, and ongoing support."}
        </p>

        {/* Direct Quick Consult Box (Hero Primary Conversion) */}
        <div className="mt-4 w-full sm:mt-6">
          <QuickConsultForm />
        </div>

        {/* Compact Action + Trust Strip */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11.5px] font-bold text-[#526074] sm:mt-5 sm:gap-3 sm:text-[13px]">
          <a
            href="#portfolio"
            className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[#1D4ED8] transition hover:bg-blue-100"
          >
            <span>{lang === "ar" ? "استعرض نماذج أعمالنا" : "Explore Our Live Work"}</span>
            <ArrowUpLeft className="h-3.5 w-3.5" />
          </a>
          <span className="rounded-full bg-slate-100 px-3 py-1">
            {lang === "ar" ? "5 أسواق عربية" : "5 Regional Markets"}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1">
            {lang === "ar" ? "تسليم مرحلي واضح" : "Clear Milestones"}
          </span>
        </div>
      </div>
    </section>
  );
};
