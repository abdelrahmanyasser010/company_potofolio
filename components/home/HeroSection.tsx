"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/context/LanguageContext";
import { useQuickContact } from "@/lib/context/QuickContactContext";
import { INITIAL_PORTFOLIO } from "@/lib/data/initialData";
import { DirectionalArrow } from "@/components/common/DirectionalArrow";
import { ProjectScopeDropdown } from "@/components/common/ProjectScopeDropdown";
import { QuickConsultForm } from "@/components/common/QuickConsultForm";

export function HeroSection() {
  const { t } = useLanguage();
  const { openModal } = useQuickContact();
  const [selectedScope, setSelectedScope] = useState<string>("store");

  return (
    <section className="hero-wash relative border-b border-[#E4EAF1] bg-white">
      <div className="container-codely relative py-12 md:py-20 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D8E2EE] bg-[#F6F8FB] px-4 py-1.5 text-xs font-bold text-[#0E2346]">
            <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" />
            {t("مشاريع منشورة في مصر والسعودية والخليج", "SHIPPED ACROSS EGYPT, SAUDI ARABIA & THE GULF")}
          </div>

          <h1 className="display-title mt-5 text-[#0E2346]">
            {t(
              "نبني تطبيقات ومواقع وأنظمة أعمال جاهزة للنمو.",
              "Mobile apps, websites, and business systems built to scale."
            )}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-8 text-[#334155] md:text-[17px]">
            {t(
              "شركة برمجة وتطوير منتجات رقمية نفّذت أكثر من ٢٧ مشروعاً فعلياً في مصر والسعودية والكويت وعُمان والأردن — نطوّر تطبيقات الجوال، المتاجر الإلكترونية، مواقع الشركات، وأنظمة ERP وPOS بخطة واضحة وملكية كاملة للكود.",
              "A software engineering studio with 27+ launched products across Egypt, Saudi Arabia, Kuwait, Oman, and Jordan — delivering mobile apps, e-commerce stores, corporate websites, and custom POS/ERP systems."
            )}
          </p>

          {/* Desktop clean single action bar with dropdown */}
          <div className="mt-9 hidden justify-center lg:flex">
            <div className="flex w-full max-w-2xl items-center gap-2.5 rounded-2xl border border-[#D4DCE6] bg-white p-2 shadow-[0_10px_28px_rgba(15,23,42,0.06)]">
              <div className="min-w-0 flex-1">
                <ProjectScopeDropdown value={selectedScope} onChange={setSelectedScope} />
              </div>
              <button
                type="button"
                onClick={() => openModal(selectedScope)}
                className="button-primary group shrink-0"
              >
                <span>{t("احصل على استشارة", "Get consultation")}</span>
                <DirectionalArrow />
              </button>
              <Link href="/portfolio" className="button-secondary group shrink-0">
                <span>{t("تصفح أعمالنا", "View portfolio")}</span>
                <DirectionalArrow />
              </Link>
            </div>
          </div>

          {/* Mobile compact instant consultation card with dropdown */}
          <div className="mt-7 lg:hidden">
            <div className="rounded-2xl border border-[#D4DCE6] bg-white p-4 text-start shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
              <div className="mb-3 flex items-center justify-between gap-2 border-b border-[#E4EAF1] pb-2.5">
                <div className="text-xs font-bold text-[#0E2346]">
                  {t("احصل على استشارة مجانية لمشروعك", "Get a free quick consultation")}
                </div>
                <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[10px] font-bold text-[#1D4ED8]">
                  {t("رد سريع", "Fast reply")}
                </span>
              </div>
              <QuickConsultForm presetType={selectedScope} variant="inline" />
            </div>

            <Link href="/portfolio" className="button-secondary group mt-3 w-full">
              <span>{t("تصفح أعمالنا", "View portfolio")}</span>
              <DirectionalArrow />
            </Link>
          </div>

          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-4 border-t border-[#E4EAF1] pt-7 text-center text-xs md:mt-12 md:pt-8">
            <div>
              <div className="mx-auto w-fit text-xl font-bold text-[#0E2346] sm:text-2xl" dir="ltr">
                {INITIAL_PORTFOLIO.length}+
              </div>
              <div className="mt-1 font-medium text-[#334155]">
                {t("تطبيق وموقع ونظام منشور", "Launched apps & systems")}
              </div>
            </div>
            <div>
              <div className="mx-auto w-fit text-xl font-bold text-[#0E2346] sm:text-2xl">
                {t("5 أسواق عربية", "5 Arab markets")}
              </div>
              <div className="mt-1 font-medium text-[#334155]">
                {t("مصر · السعودية · الكويت · عُمان · الأردن", "EG · KSA · KW · OM · JO")}
              </div>
            </div>
            <div>
              <div className="mx-auto w-fit text-xl font-bold text-[#0E2346] sm:text-2xl" dir="ltr">
                100%
              </div>
              <div className="mt-1 font-medium text-[#334155]">
                {t("ملكية الكود للعميل", "Client code ownership")}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
