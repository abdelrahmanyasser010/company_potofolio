"use client";

import { useState } from "react";
import { ChevronDown, Mail, MessageCircle } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { useQuickContact } from "@/lib/context/QuickContactContext";
import { COMPANY_INFO } from "@/lib/data/initialData";
import { DirectionalArrow } from "@/components/common/DirectionalArrow";

export function CTASection() {
  const { t } = useLanguage();
  const { openModal } = useQuickContact();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: t("هل أستلم الكود المصدري بالكامل؟", "Do we receive full source code ownership?"),
      a: t(
        "نعم. عند تسليم كل مرحلة واعتمادها، تكون ملفات المشروع والكود المصدري ملكًا كاملًا لك مع توثيق واضح للتشغيل.",
        "Yes. You retain full ownership of the repository, source code, and operational documentation without lock-in."
      ),
    },
    {
      q: t("هل يمكن البدء بنسخة أولى (MVP) ثم التوسع لاحقًا؟", "Can we start with an MVP and expand later?"),
      a: t(
        "نفضّل ذلك في أغلب المشاريع: نبني النسخة الأساسية التي تثبت العمل بأسرع وقت وتكلفة مدروسة، ثم نضيف المزايا حسب الاستخدام الفعلي.",
        "Yes, and we usually recommend it. Launching the core workflow first reduces cost and lets real user feedback guide phase two."
      ),
    },
    {
      q: t("كم يستغرق تنفيذ المشروع وكيف تتم الدفعات؟", "How long does delivery take and how are payments structured?"),
      a: t(
        "تختلف المدة حسب النطاق (عادة 3 إلى 6 أسابيع للأنظمة الأولية، وأكثر للمنصات المتعددة الأدوار). الدفعات مرتبطة بمراحل تسليم فعلية قابلة للمراجعة.",
        "Timelines depend on scope (typically 3–6 weeks for focused MVPs, longer for multi-role platforms), with payments tied to reviewable milestones."
      ),
    },
    {
      q: t("هل تعملون على مشاريع قائمة تحتاج إصلاحًا أو تطويرًا؟", "Do you take over or improve existing codebases?"),
      a: t(
        "نعم. نراجع الكود والبنية الحالية أولًا ونوضح لك ما يمكن إصلاحه وتطويره مباشرة وما الذي يستحق إعادة بناء جزئية فقط.",
        "Yes. We audit the current repository and architecture first, separating quick reliability fixes from areas that genuinely need refactoring."
      ),
    },
  ];

  return (
    <section className="section-space bg-white">
      <div className="container-codely space-y-10 md:space-y-16">
        <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <div className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
              {t("أسئلة متكررة", "Common questions")}
            </div>
            <h2 className="mt-3 text-2xl font-bold text-[#0E2346] sm:text-3xl">
              {t("إجابات مختصرة قبل أن تتواصل معنا.", "Straight answers before we talk.")}
            </h2>
          </div>

          <div className="divide-y divide-[#E4EAF1] overflow-hidden rounded-xl border border-[#E4EAF1] bg-white">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="focus-ring flex w-full items-center justify-between gap-4 px-5 py-4 text-start text-sm font-bold text-[#0E2346] transition-colors hover:bg-[#F8FAFC]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#4E5D78] transition-transform duration-150 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs leading-6 text-[#4E5D78] sm:text-sm">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-[#1B355F] bg-[#0E2346] px-6 py-10 text-white md:px-12 md:py-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div dir="ltr" className="w-fit text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                {COMPANY_INFO.tagline}
              </div>
              <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                {t(
                  "جاهز لمناقشة مشروعك أو تطوير نظامك القائم؟",
                  "Ready to scope a new product or evolve an existing system?"
                )}
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-300 md:text-base">
                {t(
                  "شاركنا الفكرة أو لقطات الشاشة أو الوضع الحالي، ونرتب جلسة سريعة لتحديد النطاق والخطوة العملية الأولى.",
                  "Share your brief, screenshots, or current constraints, and we will outline a realistic scope and first milestone."
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openModal()}
                className="focus-ring group inline-flex h-11 items-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-[#0E2346] transition-colors hover:bg-slate-200"
              >
                <span>{t("استشارة سريعة لمشروعك", "Start quick consult")}</span>
                <DirectionalArrow />
              </button>

              {COMPANY_INFO.whatsapp ? (
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring inline-flex h-11 items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  <span>{t("واتساب", "WhatsApp")}</span>
                </a>
              ) : (
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="focus-ring inline-flex h-11 items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <Mail className="h-4 w-4" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
