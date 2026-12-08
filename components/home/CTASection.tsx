"use client";

import React, { useState } from "react";
import { ChevronDown, MessageCircle, Send } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { useQuickContact } from "@/lib/context/QuickContactContext";
import { COMPANY_INFO } from "@/lib/data/initialData";

const FAQS = [
  {
    q_ar: "كم مدة تنفيذ التطبيق أو الموقع؟",
    q_en: "How long does a project take?",
    a_ar: "المتاجر والمواقع 2–4 أسابيع، وتطبيقات الجوال والأنظمة 4–8 أسابيع حسب المميزات.",
    a_en: "Websites take 2–4 weeks; mobile apps and custom systems take 4–8 weeks.",
  },
  {
    q_ar: "هل ترفعون التطبيق على متجري أبل وجوجل؟",
    q_en: "Do you handle App Store & Google Play release?",
    a_ar: "نعم، نجهز الحسابات ونرفع النسخ حتى الاعتماد والنشر الرسمي.",
    a_en: "Yes, we manage store submission and compliance until live publication.",
  },
  {
    q_ar: "هل هناك دعم فني بعد التسليم؟",
    q_en: "Is post-launch support included?",
    a_ar: "نعم، نوفر ضماناً مجانياً بعد الإطلاق مع باقات صيانة وتطوير حسب حاجتك.",
    a_en: "Yes, post-launch warranty plus ongoing maintenance packages.",
  },
  {
    q_ar: "كيف تتم الدفعات؟",
    q_en: "How does payment work?",
    a_ar: "على دفعات مرحلية مرتبطة بتسليم كل مرحلة، مع تسعير ثابت ومكتوب مسبقاً.",
    a_en: "Split into milestone payments tied to delivered stages with fixed pricing.",
  },
];

export const CTASection: React.FC = () => {
  const { lang } = useLanguage();
  const { openModal } = useQuickContact();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section data-reveal className="scroll-reveal border-t border-[#D8E3ED] bg-[#F7F9FC] py-9 sm:py-16">
      <div className="container-codely">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-[22px] font-black text-[#0D2743] sm:text-[28px]">
            {lang === "ar" ? "الأسئلة الشائعة" : "Quick Answers"}
          </h2>

          <div className="mt-4 space-y-2">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="overflow-hidden rounded-2xl border border-[#D8E3ED] bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-start text-[13.5px] font-black text-[#0D2743] sm:text-[14.5px]"
                  >
                    <span>{lang === "ar" ? faq.q_ar : faq.q_en}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#52677F] transition-transform ${
                        isOpen ? "rotate-180 text-[#1877B9]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="animate-content-in border-t border-[#D8E3ED] bg-[#F7FAFD] px-4 py-2.5 text-[12.5px] leading-[1.6] font-medium text-[#52677F] sm:text-[13.5px]">
                      {lang === "ar" ? faq.a_ar : faq.a_en}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 rounded-3xl bg-[#0D2743] px-5 py-7 text-center text-white shadow-[0_18px_40px_rgba(13,39,67,0.14)] sm:mt-12 sm:px-10 sm:py-10">
          <h2 className="text-[22px] font-black leading-tight sm:text-[32px]">
            {lang === "ar" ? "جاهز تبدأ مشروعك؟" : "Ready to launch your product?"}
          </h2>
          <p className="mx-auto mt-2 max-w-[460px] text-[13px] font-medium text-white/90 sm:text-[15px]">
            {lang === "ar"
              ? "احصل على استشارة مجانية وعرض سعر واضح خلال 24 ساعة."
              : "Get a free consultation and clear proposal within 24 hours."}
          </p>

          <div className="mt-5 flex flex-col items-center justify-center gap-2.5 sm:flex-row sm:gap-3">
            <button
              type="button"
              onClick={() => openModal("app")}
              className="button-primary group w-full sm:w-auto"
            >
              <Send className="h-4 w-4" />
              <span>{lang === "ar" ? "احصل على استشارة مجانية" : "Get Free Consultation"}</span>
            </button>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 text-[13.5px] font-bold text-white shadow-[0_3px_0_rgba(0,0,0,0.2)] transition-all hover:-translate-y-0.5 hover:bg-white/15 hover:shadow-[0_5px_0_rgba(0,0,0,0.25)] active:translate-y-px sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 text-[#80BDE4]" />
              <span>{lang === "ar" ? "تحدث واتساب مباشرة" : "Chat on WhatsApp"}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
