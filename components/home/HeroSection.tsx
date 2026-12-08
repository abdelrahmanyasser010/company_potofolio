"use client";

import Link from "next/link";
import { ArrowUpLeft, MessageCircle } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";

export function HeroSection() {
  const { lang } = useLanguage();

  return (
    <section id="hero" data-reveal className="hero-wash scroll-reveal relative overflow-hidden border-b border-[#E1E9F0] py-8 sm:py-14 lg:py-16">
      <div className="hero-content container-codely relative z-10 flex flex-col items-center text-center">
        <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-[#D8E3ED] bg-white/90 px-3.5 py-1.5 text-[11px] font-bold text-[#52677F] sm:mb-5 sm:text-xs">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#1877B9]" />
          {lang === "ar"
            ? "شريكك التقني في السعودية والخليج ومصر"
            : "Your Tech Partner in Saudi, Gulf & Egypt"}
        </div>

        <h1 className="mx-auto max-w-[920px] text-[29px] leading-[1.28] font-black tracking-[-0.025em] text-[#0D2743] sm:text-[46px] lg:text-[56px]">
          {lang === "ar" ? (
            <>
              نبني تطبيقات ومواقع وأنظمة{" "}
              <span className="hero-highlight inline-block whitespace-nowrap text-[#1877B9]">تخدم شغلك.</span>
            </>
          ) : (
            <>
              We build apps, websites, and systems{" "}
              <span className="hero-highlight inline-block text-[#1877B9]">that move your business forward.</span>
            </>
          )}
        </h1>

        <p className="mx-auto mt-3 max-w-[590px] text-[14px] leading-[1.8] font-medium text-[#52677F] sm:mt-4 sm:text-[17px]">
          {lang === "ar"
            ? "من الفكرة حتى الإطلاق والتشغيل — تصميم مخصص، تنفيذ واضح، ودعم مستمر."
            : "From idea to launch and beyond — thoughtful design, clear delivery, and ongoing support."}
        </p>

        <div className="mt-5 flex w-full max-w-[350px] flex-col items-stretch justify-center gap-2.5 sm:mt-7 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-3">
          <a href="#portfolio" className="button-primary group w-full sm:w-auto">
            <span>{lang === "ar" ? "استعرض مشاريعنا" : "Explore our work"}</span>
            <ArrowUpLeft className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
          </a>
          <Link href="/contact" className="button-secondary w-full sm:w-auto">
            <MessageCircle className="h-4 w-4" />
            <span>{lang === "ar" ? "ابدأ مشروعك" : "Start a project"}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
