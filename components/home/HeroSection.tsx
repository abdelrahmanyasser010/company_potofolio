"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpLeft, MessageCircle } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";

export const HeroSection: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <section
      id="hero"
      data-reveal
      className="hero-wash scroll-reveal relative overflow-hidden border-b-2 border-[#211A2E] pt-5 pb-7 sm:pt-12 sm:pb-12 lg:pt-14 lg:pb-16"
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
              <span className="inline-block rounded-xl border-2 border-[#211A2E] bg-[#D7FF59] px-2.5 py-0.5 text-[#211A2E] shadow-[3px_3px_0_#211a2e]">
                تطبيقات ومواقع
              </span>{" "}
              وأنظمة تخدم شغلك.
            </>
          ) : (
            <>
              We build{" "}
              <span className="inline-block rounded-xl border-2 border-[#211A2E] bg-[#D7FF59] px-2.5 py-0.5 text-[#211A2E] shadow-[3px_3px_0_#211a2e]">
                apps, websites
              </span>{" "}
              & systems that power your business.
            </>
          )}
        </h1>

        {/* Concise 1-line Subtitle */}
        <p className="mx-auto mt-2.5 max-w-[540px] text-[14px] leading-[1.6] font-medium text-[#526074] sm:mt-4 sm:text-[17px]">
          {lang === "ar"
            ? "من الفكرة حتى الإطلاق على المتاجر — تصميم مخصص، تنفيذ سريع، ودعم مستمر."
            : "From concept to store launch — custom UI, fast engineering, and ongoing support."}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:mt-6 sm:gap-3">
          <a
            href="#portfolio"
            className="button-primary"
          >
            <span>{lang === "ar" ? "استعرض مشاريعنا" : "Explore our work"}</span>
            <ArrowUpLeft className="h-4 w-4" />
          </a>
          <Link href="/contact" className="button-secondary">
            <MessageCircle className="h-4 w-4" />
            <span>{lang === "ar" ? "ابدأ مشروعك" : "Start a project"}</span>
          </Link>
        </div>
      </div>
    </section>
  );
};
