"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpLeft,
  Code2,
  Cpu,
  GraduationCap,
  ShoppingBag,
  Smartphone,
  Wrench,
} from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { useQuickContact } from "@/lib/context/QuickContactContext";

const SERVICE_TILES = [
  {
    scope: "mobile",
    icon: Smartphone,
    titleAr: "تطبيقات الجوال",
    titleEn: "Mobile Apps",
    lineAr: "iOS و Android سريعة ومربوطة بالمتاجر.",
    lineEn: "iOS and Android apps built around your product needs.",
    surface: "bg-white",
  },
  {
    scope: "store",
    icon: ShoppingBag,
    titleAr: "متاجر إلكترونية",
    titleEn: "Online Stores",
    lineAr: "نظّم المنتجات والدفع والشحن في رحلة شراء سهلة.",
    lineEn: "Online stores with product, checkout, and payment flows.",
    surface: "bg-white",
  },
  {
    scope: "website",
    icon: Code2,
    titleAr: "مواقع الشركات",
    titleEn: "Corporate Sites",
    lineAr: "موقع سريع يوضح خدمات شركتك ويسهّل التواصل.",
    lineEn: "Company websites that clarify services and make contact easy.",
    surface: "bg-white",
  },
  {
    scope: "pos-erp",
    icon: Cpu,
    titleAr: "أنظمة POS والـ ERP",
    titleEn: "POS & ERP Systems",
    lineAr: "تابع المبيعات والمخزون والفواتير من نظام واحد.",
    lineEn: "Cloud POS, stock, and finance dashboards.",
    surface: "bg-white",
  },
  {
    scope: "education",
    icon: GraduationCap,
    titleAr: "منصات تعليمية",
    titleEn: "EdTech & LMS",
    lineAr: "أدِر التعلم والاختبارات وتقدم الطلاب في مكان واحد.",
    lineEn: "Courses, quizzes, and student management.",
    surface: "bg-white",
  },
  {
    scope: "existing",
    icon: Wrench,
    titleAr: "تطوير ودعم مستمر",
    titleEn: "Ongoing Support",
    lineAr: "حسّن نظامك الحالي وأضف مزايا بدون إعادة بنائه.",
    lineEn: "Updates, fixes, and planned features for existing systems.",
    surface: "bg-white",
  },
];

export const IntroServices: React.FC = () => {
  const { lang } = useLanguage();
  const { openModal } = useQuickContact();

  return (
    <section id="services" data-reveal className="scroll-reveal border-y border-[#D8E3ED] bg-[#F4F7FA] py-9 sm:py-14">
      <div className="container-codely">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-[22px] font-black tracking-[-0.02em] text-[#0D2743] sm:text-[30px]">
              {lang === "ar" ? "خدماتنا" : "Services"}
            </h2>
            <p className="text-[13px] font-medium text-[#52677F] sm:text-[15px]">
              {lang === "ar"
                ? "اختر الخدمة المناسبة لنبدأ العمل مباشرة."
                : "Pick what you need to launch fast."}
            </p>
          </div>
          <Link
            href="/services"
            className="focus-ring inline-flex items-center gap-1.5 self-start rounded-lg px-2 py-1.5 text-xs font-bold text-[#1877B9] transition-colors hover:bg-blue-50 sm:self-auto"
          >
            <span>{lang === "ar" ? "تفاصيل كل الخدمات" : "Explore all services"}</span>
            <ArrowUpLeft className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Ultra-compact 2x3 Tile Grid on Mobile / 3x2 on Desktop — Zero Scroll Bloat */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-4 lg:grid-cols-3">
          {SERVICE_TILES.map((svc, index) => {
            const Icon = svc.icon;
            return (
              <button
                key={svc.scope}
                type="button"
                onClick={() => openModal(svc.scope)}
                data-reveal
                style={{ transitionDelay: `${index * 55}ms` }}
                className={`scroll-reveal group flex flex-col justify-between rounded-2xl border border-[#D8E3ED] ${svc.surface} p-3.5 text-start shadow-[0_8px_24px_rgba(13,39,67,0.05)] transition-all hover:-translate-y-1 hover:border-[#AACCE5] hover:shadow-[0_14px_32px_rgba(13,39,67,0.1)] sm:p-5`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#D8E3ED] bg-[#F0F6FB] text-[#1877B9] transition-colors group-hover:border-[#1877B9] group-hover:bg-[#1877B9] group-hover:text-white">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <ArrowUpLeft className="h-4 w-4 text-[#0D2743]/60 transition group-hover:text-[#0D2743]" />
                  </div>

                  <h3 className="mt-2.5 text-[14px] font-black text-[#0D2743] sm:text-[16px]">
                    {lang === "ar" ? svc.titleAr : svc.titleEn}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11.5px] leading-[1.5] font-medium text-[#52677F] sm:text-[13px]">
                    {lang === "ar" ? svc.lineAr : svc.lineEn}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
