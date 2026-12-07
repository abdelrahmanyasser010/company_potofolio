"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/context/LanguageContext";
import { useQuickContact } from "@/lib/context/QuickContactContext";
import { PROJECT_SCOPE_OPTIONS } from "@/lib/data/projectScopes";
import { DirectionalArrow } from "@/components/common/DirectionalArrow";
import { DeviceMockup } from "@/components/common/DeviceMockup";
import { QuickConsultForm } from "@/components/common/QuickConsultForm";

const showcaseItems = [
  {
    id: "deliver-it",
    label: "Deliver It",
    domain: "deliver-it-dashboard.vercel.app",
    sector_ar: "تشغيل لوجستيات وشحن B2B/B2C",
    sector_en: "B2B/B2C Logistics & Parcel Operations",
    desktopImage: "/projects/deliver-it/overview.webp",
    mobileImage: "/projects/deliver-it/operations-center.webp",
    mobileImageClassName: "object-cover object-[92%_18%]",
    summary_ar: "لوحة تحكم تربط الاستلام بالباركود، التوزيع، التسليم الجزئي، وعهد المناديب.",
    summary_en: "Operations hub linking barcode intake, dispatch, partial delivery, and COD custody.",
    href: "/portfolio/deliver-it",
  },
  {
    id: "tog-pos",
    label: "TOG Cloud",
    domain: "tog.sa",
    sector_ar: "نقاط بيع ومحاسبة سحابية · زاتكا",
    sector_en: "Cloud POS & Accounting · ZATCA",
    desktopImage: "/projects/tog/tog-sunmi-v2s.webp",
    mobileImage: "/projects/tog/tog-pos.webp",
    mobileImageClassName: "object-cover object-bottom scale-[1.85] origin-[50%_82%]",
    summary_ar: "نقاط بيع على الأجهزة الذكية والمحمولة مع المخزون والفوترة الإلكترونية.",
    summary_en: "Smart & handheld POS tied directly to inventory, reporting, and e-invoicing.",
    href: "/portfolio/tog-pos",
  },
  {
    id: "drralbayan",
    label: "Dorar Al Bayan",
    domain: "drralbayan.com",
    sector_ar: "تجارة إلكترونية مخصصة وتجهيز طلبات",
    sector_en: "Custom E-Commerce & Fulfillment",
    desktopImage: "/projects/drralbayan/drralbayan-1.webp",
    mobileImage: "/projects/drralbayan/drralbayan-2.webp",
    mobileImageClassName: "object-cover object-[76%_56%]",
    summary_ar: "منصة تسوق بتخصيص الأوزان والتقطيعات وسلة شراء سريعة على الجوال والويب.",
    summary_en: "Custom cut/weight ordering storefront built for fast mobile and desktop checkout.",
    href: "/portfolio/drralbayan",
  },
] as const;

export function HeroSection() {
  const { t } = useLanguage();
  const { openModal } = useQuickContact();
  const [selectedScope, setSelectedScope] = useState<string>("store");
  const [activeShowcase, setActiveShowcase] = useState<string>("deliver-it");

  const currentShowcase = showcaseItems.find((x) => x.id === activeShowcase) ?? showcaseItems[0];

  return (
    <section className="relative border-b border-[#E2E2DC] bg-[#F7F7F4]">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />

      <div className="container-codely relative py-10 md:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
          <div>
            <div className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
              {t("مشاريعنا في مصر والأسواق العربية", "SHIPPED ACROSS EGYPT & ARAB MARKETS")}
            </div>

            <h1 className="display-title mt-4 text-[#0B0F17]">
              {t(
                "نبني متاجر ومواقع وأنظمة رقمية تُشغّل أعمالك بثبات.",
                "Online stores, company sites, and digital systems built for real operations."
              )}
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-7 text-[#525B6C] md:mt-5 md:text-base">
              {t(
                "فريق هندسي نفّذ مشاريع فعلية في السوق المصري والأسواق العربية (السعودية، عُمان والأردن) — نبني المتاجر الإلكترونية، المواقع التعريفية، المنصات التعليمية، تطبيقات الجوال، وأنظمة ERP وPOS بنطاق واضح.",
                "An engineering team with live launches across Egypt and Arab markets (Saudi Arabia, Oman, and Jordan) — building online stores, company sites, learning platforms, mobile apps, and ERP & POS systems."
              )}
            </p>

            {/* Mobile instant consultation card right above the fold */}
            <div className="mt-6 rounded-xl border border-[#D4D4CC] bg-white p-4 shadow-sm lg:hidden">
              <div className="mb-3 flex items-center justify-between gap-2 border-b border-[#EFEFE9] pb-2.5">
                <div className="text-xs font-bold text-[#0B0F17]">
                  {t("احصل على استشارة مجانية لمشروعك", "Get a free quick consultation")}
                </div>
                <span className="rounded bg-[#EFF6FF] px-2 py-0.5 text-[10px] font-bold text-[#1D4ED8]">
                  {t("رد سريع", "Fast reply")}
                </span>
              </div>
              <QuickConsultForm presetType={selectedScope} variant="inline" />
            </div>

            {/* Desktop scope chips & CTA buttons */}
            <div className="mt-7 hidden lg:block">
              <div className="text-xs font-bold text-[#0B0F17]">
                {t("ما الذي تخطط لبنائه؟", "What are you planning to build?")}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {PROJECT_SCOPE_OPTIONS.map((opt) => {
                  const active = selectedScope === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedScope(opt.id)}
                      className={`focus-ring rounded-lg border px-3 py-2 text-xs font-semibold transition-colors duration-150 ${
                        active
                          ? "border-[#0B0F17] bg-[#0B0F17] text-white"
                          : "border-[#D4D4CC] bg-white text-[#374151] hover:border-[#9CA3AF] hover:text-[#0B0F17]"
                      }`}
                    >
                      {t(opt.ar, opt.en)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 lg:mt-6">
              <button
                type="button"
                onClick={() => openModal(selectedScope)}
                className="button-primary group hidden lg:inline-flex"
              >
                <span>{t("استشارة سريعة لمشروعك", "Quick consultation")}</span>
                <DirectionalArrow />
              </button>
              <Link href="/portfolio" className="button-secondary group w-full lg:w-auto">
                <span>{t("استعرض الأعمال", "Explore work")}</span>
                <DirectionalArrow />
              </Link>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-4 border-t border-[#E2E2DC] pt-5 text-xs md:mt-8 md:pt-6">
              <div>
                <div className="w-fit text-lg font-bold text-[#0B0F17]" dir="ltr">
                  13+
                </div>
                <div className="mt-0.5 text-[#525B6C]">{t("منتج وموقع منشور", "Shipped products & sites")}</div>
              </div>
              <div>
                <div className="text-lg font-bold text-[#0B0F17]">
                  {t("4 أسواق عربية", "4 Arab markets")}
                </div>
                <div className="mt-0.5 text-[#525B6C]">
                  {t("مصر · السعودية · عُمان · الأردن", "Egypt · KSA · Oman · Jordan")}
                </div>
              </div>
              <div>
                <div className="w-fit text-lg font-bold text-[#0B0F17]" dir="ltr">
                  100%
                </div>
                <div className="mt-0.5 text-[#525B6C]">{t("ملكية الكود للعميل", "Client code ownership")}</div>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#D8D8D0] bg-[#0B0F17] text-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
              <div className="flex flex-wrap gap-1.5">
                {showcaseItems.map((item) => {
                  const active = item.id === currentShowcase.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveShowcase(item.id)}
                      className={`focus-ring rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? "bg-white text-[#0B0F17]"
                          : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
              <Link
                href={currentShowcase.href}
                className="group inline-flex items-center gap-1 text-xs font-semibold text-slate-300 transition-colors hover:text-white"
              >
                <span>{t("دراسة الحالة", "Case study")}</span>
                <DirectionalArrow className="h-3.5 w-3.5" />
              </Link>
            </div>

            <Link href={currentShowcase.href} className="focus-ring block bg-[#0E131D]">
              <DeviceMockup
                desktopSrc={currentShowcase.desktopImage}
                mobileSrc={currentShowcase.mobileImage}
                mobileImageClassName={currentShowcase.mobileImageClassName}
                alt={currentShowcase.label}
                domain={currentShowcase.domain}
                priority
              />
              <div className="border-t border-white/10 bg-[#0B0F17] px-5 py-4">
                <div className="text-[11px] font-semibold text-slate-400">
                  {t(currentShowcase.sector_ar, currentShowcase.sector_en)}
                </div>
                <p className="mt-1 text-xs leading-6 text-slate-200 sm:text-sm">
                  {t(currentShowcase.summary_ar, currentShowcase.summary_en)}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
