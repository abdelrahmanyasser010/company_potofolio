"use client";

import React, { useState } from "react";
import { Check, X } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";

const COMPARISON_DATA = {
  codely: [
    { ar: "تصميم مخصص لهوية نشاطك بعيداً عن القوالب", en: "Custom UI designed around your exact brand" },
    { ar: "تطبيقات ومواقع سريعة ومهيأة لمحركات البحث", en: "Fast apps & SEO-ready web builds from day one" },
    { ar: "مراحل تسليم أسبوعية واضحة وتجربة حية", en: "Clear weekly milestones with live preview builds" },
    { ar: "دعم فني وصيانة حقيقية بعد الإطلاق", en: "Real technical support and scaling after launch" },
  ],
  traditional: [
    { ar: "قوالب مكررة تشبه عشرات المواقع والتطبيقات", en: "Generic recycled templates lacking uniqueness" },
    { ar: "بطء في التحميل يضيّع الزوار والعملاء", en: "Slow load times that hurt conversions" },
    { ar: "تأخير في التسليم بدون متابعة أو خطة واضحة", en: "Delayed handoffs with unclear timelines" },
    { ar: "انقطاع الدعم بمجرد استلام المشروع", en: "Minimal support once the project ships" },
  ],
};

const STEPS = [
  { num: "01", arTitle: "تواصل معنا", enTitle: "Discovery", arDesc: "مكالمة أو واتساب لفهم هدفك.", enDesc: "Quick chat to map goals." },
  { num: "02", arTitle: "خطة واضحة", enTitle: "Scope & Plan", arDesc: "عرض سعر ومدة بدون مفاجآت.", enDesc: "Clear timeline & pricing." },
  { num: "03", arTitle: "تنفيذ وتجربة", enTitle: "Build & Review", arDesc: "متابعة أسبوعية لنسخ حية.", enDesc: "Weekly interactive builds." },
  { num: "04", arTitle: "إطلاق ودعم", enTitle: "Launch & Care", arDesc: "رفع على المتاجر ودعم مستمر.", enDesc: "Store release & support." },
];

export const PartnersMarquee: React.FC = () => {
  const { lang } = useLanguage();
  const [mode, setMode] = useState<"codely" | "traditional">("codely");

  const list = COMPARISON_DATA[mode];

  return (
    <section className="overflow-x-clip border-t border-slate-100 bg-white py-9 sm:py-16">
      <div className="container-codely">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-12">
          {/* Left: DigitFans-inspired Interactive Switcher ("مع Codely" vs "الطريقة التقليدية") */}
          <div className="min-w-0">
            <h2 className="text-[22px] leading-tight font-black tracking-[-0.02em] text-[#0E2346] sm:text-[30px]">
              {lang === "ar" ? "الفرق مع Codely" : "Why Teams Choose Codely"}
            </h2>
            <p className="mt-1 text-[13px] font-medium text-[#526074] sm:text-[15px]">
              {lang === "ar"
                ? "لا نبني مشروعاً ينتهي بالتسليم — بل منتجاً ينمو معك."
                : "We build reliable digital products engineered to convert and scale."}
            </p>

            {/* 2-pill switcher */}
            <div className="mt-4 inline-flex rounded-full border border-slate-200 bg-[#F8FAFC] p-1">
              <button
                type="button"
                onClick={() => setMode("codely")}
                className={`rounded-full px-4 py-1.5 text-[12px] font-extrabold transition ${
                  mode === "codely"
                    ? "bg-[#1D4ED8] text-white shadow-xs"
                    : "text-[#526074] hover:text-[#0E2346]"
                }`}
              >
                {lang === "ar" ? "مع Codely" : "With Codely"}
              </button>
              <button
                type="button"
                onClick={() => setMode("traditional")}
                className={`rounded-full px-4 py-1.5 text-[12px] font-extrabold transition ${
                  mode === "traditional"
                    ? "bg-[#0E2346] text-white shadow-xs"
                    : "text-[#526074] hover:text-[#0E2346]"
                }`}
              >
                {lang === "ar" ? "الطريقة التقليدية" : "Traditional Way"}
              </button>
            </div>

            <div className="mt-3.5 space-y-2">
              {list.map((item, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-[13px] font-bold ${
                    mode === "codely"
                      ? "border-blue-100 bg-blue-50/40 text-[#0E2346]"
                      : "border-slate-200 bg-slate-50 text-[#64748B]"
                  }`}
                >
                  <span
                    className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                      mode === "codely"
                        ? "bg-[#1D4ED8] text-white"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {mode === "codely" ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                  </span>
                  <span>{lang === "ar" ? item.ar : item.en}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Compact 4-Step Workflow (Horizontal Swipe on Mobile / 2x2 Grid on Desktop) */}
          <div className="min-w-0">
            <h3 className="text-[19px] font-black text-[#0E2346] sm:text-[24px]">
              {lang === "ar" ? "في 4 خطوات واضحة" : "4-Step Delivery"}
            </h3>
            <p className="mt-1 text-[13px] font-medium text-[#526074]">
              {lang === "ar" ? "مسار سريع بدون تعقيد." : "Fast path from brief to store release."}
            </p>

            <div className="-mx-4 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0">
              {STEPS.map((st) => (
                <div
                  key={st.num}
                  className="w-[62vw] max-w-[230px] shrink-0 snap-start rounded-[16px] border border-slate-200 bg-[#F8FAFC] p-4 sm:w-auto sm:max-w-none"
                >
                  <span className="text-[18px] font-black text-[#1D4ED8]">{st.num}</span>
                  <h4 className="mt-1.5 text-[14.5px] font-black text-[#0E2346]">
                    {lang === "ar" ? st.arTitle : st.enTitle}
                  </h4>
                  <p className="mt-1 text-[12px] font-medium text-[#526074]">
                    {lang === "ar" ? st.arDesc : st.enDesc}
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
