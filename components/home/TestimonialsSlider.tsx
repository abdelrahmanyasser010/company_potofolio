"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { SectionHeading } from "@/components/common/SectionHeading";
import { scrollCardInTrack } from "@/lib/utils/scrollCard";

// Representative client feedback cards structured for production quotes (replace with verified client quotes as approved).
const testimonials = [
  {
    id: "retail-pos",
    initials: "خ ع",
    name_ar: "خالد العتيبي",
    name_en: "Khaled Al-Otaibi",
    role_ar: "مدير التشغيل · قطاع التجزئة — الرياض",
    role_en: "Operations Director · Retail Sector — Riyadh",
    project_ar: "نظام POS وفوترة سحابية",
    project_en: "Cloud POS & E-Invoicing",
    quote_ar:
      "أهم فرق واجهناه بعد الإطلاق هو توحيد الكاشير والمخزون والتقارير اليومية في شاشة واحدة واضحة للفروع بدون اعتماد على أكثر من أداة.",
    quote_en:
      "The biggest operational shift after launch was unifying POS, inventory, and daily branch reporting inside one consistent workspace.",
  },
  {
    id: "logistics",
    initials: "أ م",
    name_ar: "أحمد المنصوري",
    name_en: "Ahmed El-Mansouri",
    role_ar: "مؤسس شركة شحن وتوزيع — القاهرة",
    role_en: "Logistics & Courier Founder — Cairo",
    project_ar: "منصة تشغيل لوجستيات B2B",
    project_en: "B2B Logistics Operations Hub",
    quote_ar:
      "كنا نعاني من تضارب عهد المناديب والتسويات مع التجار في شيتات منفصلة. الآن دورة الاستلام بالباركود حتى الإقفال المالي تمشي بدقة.",
    quote_en:
      "Courier cash custody and merchant settlements used to live in disconnected sheets. Barcode intake through monthly close now runs cleanly.",
  },
  {
    id: "booking-app",
    initials: "س ز",
    name_ar: "سارة الزدجالي",
    name_en: "Sara Al-Zadjali",
    role_ar: "مؤسسة منصة حجوزات — مسقط",
    role_en: "Booking Platform Founder — Muscat",
    project_ar: "تطبيق عملاء ومقدمي خدمة",
    project_en: "Marketplace & Booking Apps",
    quote_ar:
      "التزام واضح بالمراحل الأسبوعية — كل أسبوع كنا نراجع نسخة تشتغل فعليًا على الموبايل ونختبر التدفق خطوة بخطوة قبل التسليم النهائي.",
    quote_en:
      "Weekly milestone builds made all the difference — we tested real mobile builds step by step instead of waiting until final delivery.",
  },
  {
    id: "edtech",
    initials: "ط ش",
    name_ar: "د. طارق الشهابي",
    name_en: "Dr. Tarek Al-Shihabi",
    role_ar: "مؤسس منصة تدريب طبي — عمّان",
    role_en: "Medical Academy Founder — Amman",
    project_ar: "منصة تعليمية وتطبيق جوال",
    project_en: "LMS Platform & Mobile App",
    quote_ar:
      "ثبات التطبيق وقت ضغط الدفعات وسهولة إدارة الكورسات والشهادات وفّر على فريق الدعم الإداري ساعات عمل يومية متكررة.",
    quote_en:
      "App stability under peak enrollment and streamlined certificate management saved our support team hours of repetitive manual work.",
  },
  {
    id: "ecommerce",
    initials: "ف س",
    name_ar: "فهد السبيعي",
    name_en: "Fahad Al-Subaie",
    role_ar: "شريك إداري · متاجر متخصصة — جدة",
    role_en: "Managing Partner · Specialty Retail — Jeddah",
    project_ar: "متجر إلكتروني مخصص",
    project_en: "Custom E-Commerce Storefront",
    quote_ar:
      "تحسن تجربة التصفح والطلب من الجوال انعكس مباشرة على إتمام الطلبات بدون تعقيد أو خطوات زيادة على العميل.",
    quote_en:
      "Streamlining mobile browsing and single-page checkout noticeably reduced drop-offs for first-time mobile shoppers.",
  },
  {
    id: "rescue",
    initials: "ك ع",
    name_ar: "كريم عبد الرحمن",
    name_en: "Karim Abdelrahman",
    role_ar: "مدير منتج · شركة حلول أعمال — الإسكندرية",
    role_en: "Product Lead · Business Tech — Alexandria",
    project_ar: "إعادة هيكلة وتطوير نظام قائم",
    project_en: "Existing Codebase Rescue",
    quote_ar:
      "بدل اقتراح إعادة كتابة مكلفة من الصفر، راجعوا الكود القائم وعالجوا نقاط البطء والأخطاء الحرجة مع تسليم مستودع نظيف وموثق.",
    quote_en:
      "Instead of pushing an unnecessary rewrite, they audited our existing codebase, fixed bottlenecks, and left a clean documented repository.",
  },
] as const;

export function TestimonialsSlider() {
  const { dir, t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const scrollToCard = (nextIdx: number) => {
    const bounded = (nextIdx + testimonials.length) % testimonials.length;
    setActiveIdx(bounded);
    scrollCardInTrack(trackRef.current, bounded, dir);
  };

  useEffect(() => {
    if (paused) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => {
        const next = (prev + 1) % testimonials.length;
        scrollCardInTrack(trackRef.current, next, dir);
        return next;
      });
    }, 4400);

    return () => window.clearInterval(timer);
  }, [paused, dir]);

  const PrevIcon = dir === "rtl" ? ChevronRight : ChevronLeft;
  const NextIcon = dir === "rtl" ? ChevronLeft : ChevronRight;

  return (
    <section
      className="section-space border-b border-[#E2E2DC] bg-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div className="container-codely">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={t("آراء العملاء", "Client feedback")}
            title={t("انطباعات تشغيلية من مشاريع حقيقية.", "Operational feedback across shipped systems.")}
            body={t(
              "نركّز في كل مشروع على سهولة التشغيل اليومي للفريق ووضوح التسليمات — وهذه خلاصة تجربة العمل معنا.",
              "Every build is judged on daily reliability for operations teams and predictable milestone delivery."
            )}
          />

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollToCard(activeIdx - 1)}
              aria-label={t("الشهادة السابقة", "Previous testimonial")}
              className="focus-ring grid h-10 w-10 place-items-center rounded-lg border border-[#D4D4CC] bg-[#F7F7F4] text-[#0B0F17] transition-colors hover:border-[#9CA3AF] hover:bg-[#EFEFE9]"
            >
              <PrevIcon className="h-4 w-4" />
            </button>
            <div dir="ltr" className="min-w-[44px] text-center font-mono text-xs font-semibold text-[#525B6C]">
              {String(activeIdx + 1).padStart(2, "0")}/{String(testimonials.length).padStart(2, "0")}
            </div>
            <button
              type="button"
              onClick={() => scrollToCard(activeIdx + 1)}
              aria-label={t("الشهادة التالية", "Next testimonial")}
              className="focus-ring grid h-10 w-10 place-items-center rounded-lg border border-[#D4D4CC] bg-[#F7F7F4] text-[#0B0F17] transition-colors hover:border-[#9CA3AF] hover:bg-[#EFEFE9]"
            >
              <NextIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="scrollbar-none mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
        >
          {testimonials.map((item, idx) => {
            const isCurrent = idx === activeIdx;
            return (
              <article
                key={item.id}
                onClick={() => scrollToCard(idx)}
                className={`flex w-[84vw] max-w-[360px] shrink-0 snap-start cursor-pointer flex-col justify-between rounded-xl border p-5 transition-colors duration-150 sm:w-[360px] ${
                  isCurrent
                    ? "border-[#0B0F17] bg-[#F7F7F4]"
                    : "border-[#E2E2DC] bg-[#F7F7F4]/60 hover:border-[#B6B6AE] hover:bg-[#F7F7F4]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-[#E2E2DC] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1D4ED8]">
                      {t(item.project_ar, item.project_en)}
                    </span>
                    <Quote className="h-4 w-4 text-[#94A3B8]" />
                  </div>

                  <p className="mt-4 text-sm leading-7 text-[#0B0F17]">
                    “{t(item.quote_ar, item.quote_en)}”
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-[#E2E2DC] pt-4">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#0B0F17] text-xs font-bold text-white">
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold text-[#0B0F17]">
                      {t(item.name_ar, item.name_en)}
                    </div>
                    <div className="truncate text-xs text-[#525B6C]">
                      {t(item.role_ar, item.role_en)}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
