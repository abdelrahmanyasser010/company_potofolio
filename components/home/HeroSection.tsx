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
      <div className="container-codely relative pt-6 pb-8 md:py-20 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D8E2EE] bg-[#F6F8FB] px-3 py-1 text-[11px] font-bold text-[#0E2346] md:px-4 md:py-1.5 md:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8] md:h-2 md:w-2" />
            {t("مصر والسعودية والكويت وعُمان والأردن", "EGYPT · SAUDI · KUWAIT · OMAN · JORDAN")}
          </div>

          <h1 className="display-title mt-3 text-[#0E2346] md:mt-5">
            {t(
              "نبني تطبيقات ومواقع وأنظمة أعمال جاهزة للنمو.",
              "Mobile apps, websites, and business systems built to scale."
            )}
          </h1>

          <p className="mx-auto mt-2.5 max-w-2xl text-[13px] leading-6 text-[#334155] md:mt-5 md:text-[17px] md:leading-8">
            <span className="md:hidden">
              {t(
                "أكثر من ٢٧ مشروعاً منشوراً بين تطبيقات جوال ومتاجر إلكترونية ومواقع وأنظمة ERP وPOS بخطة واضحة وملكية كاملة للكود.",
                "27+ launched mobile apps, online stores, websites, and ERP/POS systems with full code ownership."
              )}
            </span>
            <span className="hidden md:inline">
              {t(
                "شركة برمجة وتطوير منتجات رقمية نفّذت أكثر من ٢٧ مشروعاً فعلياً في مصر والسعودية والكويت وعُمان والأردن — نطوّر تطبيقات الجوال، المتاجر الإلكترونية، مواقع الشركات، وأنظمة ERP وPOS بخطة واضحة وملكية كاملة للكود.",
                "A software engineering studio with 27+ launched products across Egypt, Saudi Arabia, Kuwait, Oman, and Jordan — delivering mobile apps, e-commerce stores, corporate websites, and custom POS/ERP systems."
              )}
            </span>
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

          {/* Mobile compact instant consultation card fitting cleanly above the fold */}
          <div className="mt-4 lg:hidden">
            <div className="rounded-2xl border border-[#D4DCE6] bg-white p-3.5 text-start shadow-[0_8px_22px_rgba(15,23,42,0.06)]">
              <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-[#E4EAF1] pb-2">
                <div className="text-xs font-bold text-[#0E2346]">
                  {t("احصل على استشارة مجانية لمشروعك", "Get a free quick consultation")}
                </div>
                <span className="rounded-full bg-[#EFF6FF] px-2 py-0.5 text-[10px] font-bold text-[#1D4ED8]">
                  {t("رد سريع", "Fast reply")}
                </span>
              </div>
              <QuickConsultForm presetType={selectedScope} variant="inline" />
            </div>
          </div>

          <div className="mx-auto mt-5 grid max-w-2xl grid-cols-3 gap-2 border-t border-[#E4EAF1] pt-4 text-center text-[11px] md:mt-12 md:gap-4 md:pt-8 md:text-xs">
            <div>
              <div className="mx-auto w-fit text-base font-bold text-[#0E2346] sm:text-2xl" dir="ltr">
                {INITIAL_PORTFOLIO.length}+
              </div>
              <div className="mt-0.5 font-medium text-[#334155]">
                {t("تطبيق ونظام منشور", "Launched products")}
              </div>
            </div>
            <div>
              <div className="mx-auto w-fit text-base font-bold text-[#0E2346] sm:text-2xl">
                {t("5 أسواق", "5 markets")}
              </div>
              <div className="mt-0.5 font-medium text-[#334155]">
                {t("مصر والخليج", "Egypt & Gulf")}
              </div>
            </div>
            <div>
              <div className="mx-auto w-fit text-base font-bold text-[#0E2346] sm:text-2xl" dir="ltr">
                100%
              </div>
              <div className="mt-0.5 font-medium text-[#334155]">
                {t("ملكية الكود", "Code ownership")}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
