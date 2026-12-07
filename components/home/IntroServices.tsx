"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  Globe,
  GraduationCap,
  ShoppingBag,
  Smartphone,
  Wrench,
} from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { useQuickContact } from "@/lib/context/QuickContactContext";
import { SectionHeading } from "@/components/common/SectionHeading";
import { DirectionalArrow } from "@/components/common/DirectionalArrow";
import { scrollCardInTrack } from "@/lib/utils/scrollCard";

export function IntroServices() {
  const { dir, t } = useLanguage();
  const { openModal } = useQuickContact();
  const trackRef = useRef<HTMLDivElement>(null);
  const [mobileIdx, setMobileIdx] = useState(0);

  const items = [
    {
      icon: Smartphone,
      scope: "mobile",
      title: t("تطوير تطبيقات الجوال", "Mobile App Development"),
      desc: t(
        "تطبيقات iOS وAndroid سريعة (توصيل، حجوزات، وخدمات) مع النشر الكامل على App Store وGoogle Play.",
        "Fast, reliable iOS & Android apps for bookings, delivery, and services — with full App Store & Google Play launch."
      ),
      tags: [t("iOS وAndroid", "iOS & Android"), t("نشر على المتاجر", "Store Launch")],
    },
    {
      icon: ShoppingBag,
      scope: "store",
      title: t("المتاجر الإلكترونية المخصصة", "Custom E-Commerce Stores"),
      desc: t(
        "متجر سريع يعرض منتجاتك بوضوح ومربوط ببوابات الدفع الإلكتروني وشركات الشحن والمخزون.",
        "High-converting custom online stores integrated with payment gateways, shipping carriers, and inventory."
      ),
      tags: [t("الدفع والشحن", "Payments & Shipping"), t("عربي وإنجليزي", "AR & EN")],
    },
    {
      icon: Globe,
      scope: "website",
      title: t("مواقع الشركات والمنصات التعريفية", "Corporate & Company Websites"),
      desc: t(
        "موقع رسمي يليق بشركتك، مصمم للظهور القوي في جوجل وتحويل الزوار إلى عملاء مباشرة.",
        "Modern company websites built for speed, Google visibility, and direct lead conversion on mobile and desktop."
      ),
      tags: [t("متوافق مع الموبايل", "Mobile-First"), t("تهيئة SEO", "SEO Ready")],
    },
    {
      icon: Building2,
      scope: "pos-erp",
      title: t("أنظمة إدارة الأعمال (ERP & POS)", "Business Systems (ERP & POS)"),
      desc: t(
        "نقاط بيع سحابية، إدارة مخازن وفروع، محاسبة وتقارير أرباح، وفوترة إلكترونية معتمدة ZATCA.",
        "Cloud POS terminals, branch inventory, accounting, and ZATCA e-invoicing tailored to your business."
      ),
      tags: [t("نقاط البيع POS", "Cloud POS"), t("فواتير ZATCA", "ZATCA")],
    },
    {
      icon: GraduationCap,
      scope: "education",
      title: t("المنصات التعليمية والحجوزات", "Learning & Booking Platforms"),
      desc: t(
        "منصات كورسات وأكاديميات أو أنظمة حجوزات للمراكز والعيادات بصلاحيات واضحة لكل دور.",
        "Online course academies and clinic/service booking marketplaces with dedicated portals for each role."
      ),
      tags: [t("دورات واختبارات", "Courses & Quizzes"), t("إدارة الحجوزات", "Bookings")],
    },
    {
      icon: Wrench,
      scope: "existing",
      title: t("تطوير وصيانة المشاريع القائمة", "Support & Product Upgrades"),
      desc: t(
        "نراجع تطبيقك أو موقعك القائم، نحل الأعطال ونسرّع الأداء أو نضيف مزايا جديدة دون إعادة البناء.",
        "We audit live apps and websites, fix bottlenecks, refresh UI, and add features without starting over."
      ),
      tags: [t("إصلاح الأعطال", "Bug Fixes"), t("تحديث الواجهة", "UI Upgrade")],
    },
  ];

  const slideMobile = (next: number) => {
    const bounded = (next + items.length) % items.length;
    setMobileIdx(bounded);
    scrollCardInTrack(trackRef.current, bounded, dir);
  };

  const PrevIcon = dir === "rtl" ? ChevronRight : ChevronLeft;
  const NextIcon = dir === "rtl" ? ChevronLeft : ChevronRight;

  return (
    <section className="section-space border-b border-[#E4EAF1] bg-[#F6F8FB]">
      <div className="container-codely">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-6">
          <SectionHeading
            eyebrow={t("خدماتنا", "Our Services")}
            title={t(
              "ماذا نبني لك؟ حلول عملية لكل مرحلة في مشروعك.",
              "What we build — practical digital solutions for every stage."
            )}
            body={t(
              "تطبيق، متجر إلكتروني، أو نظام إدارة يشتغل بثبات ويخدم عملاءك بسهولة.",
              "Clear scope and dependable apps, stores, websites, and management systems built around your business."
            )}
          />

          <div className="flex items-center justify-between gap-3 md:justify-end">
            <div className="flex items-center gap-1.5 md:hidden">
              <button
                type="button"
                onClick={() => slideMobile(mobileIdx - 1)}
                aria-label={t("الخدمة السابقة", "Previous service")}
                className="focus-ring grid h-9 w-9 place-items-center rounded-full border border-[#D4DCE6] bg-white text-[#0E2346]"
              >
                <PrevIcon className="h-4 w-4" />
              </button>
              <span dir="ltr" className="min-w-[42px] text-center font-mono text-xs font-bold text-[#334155]">
                {String(mobileIdx + 1).padStart(2, "0")}/{String(items.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => slideMobile(mobileIdx + 1)}
                aria-label={t("الخدمة التالية", "Next service")}
                className="focus-ring grid h-9 w-9 place-items-center rounded-full border border-[#D4DCE6] bg-white text-[#0E2346]"
              >
                <NextIcon className="h-4 w-4" />
              </button>
            </div>

            <Link href="/services" className="button-secondary group shrink-0">
              <span>{t("تفاصيل خدماتنا", "All services")}</span>
              <DirectionalArrow />
            </Link>
          </div>
        </div>

        {/* Mobile peeking horizontal carousel */}
        <div
          ref={trackRef}
          onScroll={() => {
            const track = trackRef.current;
            const first = track?.firstElementChild as HTMLElement | null;
            if (!track || !first) return;
            const step = first.offsetWidth + 14;
            const idx = Math.min(items.length - 1, Math.max(0, Math.round(Math.abs(track.scrollLeft) / step)));
            if (idx !== mobileIdx) setMobileIdx(idx);
          }}
          className="scrollbar-none mt-6 flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 md:hidden"
        >
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="flex w-[78vw] max-w-[295px] shrink-0 snap-start flex-col rounded-2xl border border-[#DCE5F0] bg-white p-4 shadow-[0_4px_16px_rgba(15,23,42,0.03)]"
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#DCE5F0] bg-[#F6F8FB] text-[#1D4ED8]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-base font-bold text-[#0E2346]">{item.title}</h3>
                </div>

                <p className="mt-3 text-xs leading-6 text-[#334155]">{item.desc}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#E4EAF1] bg-[#F8FAFC] px-2 py-0.5 text-[10px] font-semibold text-[#334155]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-4">
                  <button
                    type="button"
                    onClick={() => openModal(item.scope)}
                    className="focus-ring group inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8]"
                  >
                    <span>{t("اطلب استشارة", "Request service")}</span>
                    <DirectionalArrow className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Desktop 3x2 grid */}
        <div className="mt-10 hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="flex flex-col rounded-2xl border border-[#DCE5F0] bg-white p-6 shadow-[0_4px_16px_rgba(15,23,42,0.03)] transition-all duration-150 hover:border-[#B6C5D9] hover:shadow-[0_10px_26px_rgba(15,23,42,0.06)] md:p-7"
              >
                <div className="grid h-11 w-11 place-items-center rounded-xl border border-[#DCE5F0] bg-[#F6F8FB] text-[#1D4ED8]">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-5 text-lg font-bold text-[#0E2346]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-7 text-[#334155]">{item.desc}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#E4EAF1] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-[#334155]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-5">
                  <button
                    type="button"
                    onClick={() => openModal(item.scope)}
                    className="focus-ring group inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] transition-colors hover:text-[#0E2346]"
                  >
                    <span>{t("اطلب استشارة لهذه الخدمة", "Request this service")}</span>
                    <DirectionalArrow className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
