"use client";

import Link from "next/link";
import {
  Building2,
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

export function IntroServices() {
  const { t } = useLanguage();
  const { openModal } = useQuickContact();

  const items = [
    {
      icon: Smartphone,
      scope: "mobile",
      title: t("تطوير تطبيقات الجوال", "Mobile App Development"),
      desc: t(
        "تصميم وبرمجة تطبيقات iOS وAndroid سريعة ومستقرة (توصيل، حجوزات، خدمات، ومتاجر) مع النشر الكامل على App Store وGoogle Play.",
        "Fast, reliable iOS & Android apps for bookings, delivery, marketplaces, and services — including full App Store and Google Play launch."
      ),
      tags: [t("تطبيقات iOS وAndroid", "iOS & Android"), t("نشر على المتاجر", "Store Publishing"), t("لوحة تحكم كاملة", "Admin Dashboard")],
    },
    {
      icon: ShoppingBag,
      scope: "store",
      title: t("المتاجر الإلكترونية المخصصة", "Custom E-Commerce Stores"),
      desc: t(
        "بناء متجر إلكتروني احترافي سريع يعرض منتجاتك بوضوح، مربوط ببوابات الدفع الإلكتروني وشركات الشحن وإدارة المخزون والطلبات.",
        "High-converting custom online stores integrated with local payment gateways, shipping carriers, inventory, and order fulfillment."
      ),
      tags: [t("ربط الدفع والشحن", "Payments & Shipping"), t("عربي وإنجليزي", "Arabic & English"), t("سلة شراء سريعة", "Fast Checkout")],
    },
    {
      icon: Globe,
      scope: "website",
      title: t("مواقع الشركات والمنصات التعريفية", "Corporate & Company Websites"),
      desc: t(
        "موقع رسمي يليق باسم شركتك، مصمم للظهور القوي في محركات البحث وتحويل الزوار إلى عملاء واستفسارات مباشرة على الموبايل والكمبيوتر.",
        "Clean, modern company websites engineered for speed, SEO visibility, and direct lead conversion on mobile and desktop."
      ),
      tags: [t("هوية بصرية واضحة", "Clean Brand Presence"), t("متوافق مع الموبايل", "Mobile-First"), t("تهيئة لمحركات البحث", "SEO Ready")],
    },
    {
      icon: Building2,
      scope: "pos-erp",
      title: t("أنظمة إدارة الأعمال (ERP & POS)", "Business Systems (ERP & POS)"),
      desc: t(
        "أنظمة مبيعات ونقاط بيع سحابية، إدارة مخازن وفروع، محاسبة وتقارير أرباح، وفوترة إلكترونية معتمدة (ZATCA) مفصّلة على طريقة شغلك.",
        "Cloud POS terminals, branch inventory, accounting reports, and ZATCA e-invoicing tailored to your day-to-day workflows."
      ),
      tags: [t("نقاط البيع POS", "Cloud POS"), t("الفوترة الإلكترونية ZATCA", "ZATCA E-Invoicing"), t("المخازن والفروع", "Inventory & Branches")],
    },
    {
      icon: GraduationCap,
      scope: "education",
      title: t("المنصات التعليمية ومنصات الحجوزات", "Learning & Booking Platforms"),
      desc: t(
        "منصات كورسات وأكاديميات أونلاين، أو أنظمة حجوزات للمراكز والعيادات والخدمات المنزلية بحسابات منفصلة للإدارة والعملاء ومقدمي الخدمة.",
        "Online course academies, school portals, and clinic/service booking marketplaces with dedicated roles for admins, providers, and users."
      ),
      tags: [t("دورات واختبارات", "Courses & Quizzes"), t("إدارة الحجوزات", "Smart Bookings"), t("صلاحيات متعددة", "Multi-Role Access")],
    },
    {
      icon: Wrench,
      scope: "existing",
      title: t("تطوير وصيانة المشاريع القائمة", "Support & Product Upgrades"),
      desc: t(
        "لو عندك تطبيق أو موقع قائم يحتاج إصلاح مشاكل، تسريع الأداء، تحديث التصميم، أو استكمال مزايا جديدة بدون ما تبدأ من الصفر.",
        "Already have a live app or website? We audit, fix bottlenecks, refresh the UI, and ship new features without rebuilding from scratch."
      ),
      tags: [t("تسريع وإصلاح أعطال", "Fixes & Speed"), t("تحديث الواجهة", "UI Modernization"), t("إضافة مزايا جديدة", "New Features")],
    },
  ];

  return (
    <section className="section-space border-b border-[#E4EAF1] bg-[#F6F8FB]">
      <div className="container-codely">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={t("خدماتنا", "Our Services")}
            title={t(
              "ماذا نبني لك؟ حلول عملية لكل مرحلة في مشروعك.",
              "What we build — practical digital solutions for every stage."
            )}
            body={t(
              "نختصر عليك التعقيد التقني ونركز على النتيجة: تطبيق، متجر، أو نظام إدارة يشتغل بثبات ويخدم عملاءك بسهولة.",
              "No buzzwords — just clear scope and dependable apps, stores, websites, and management systems built around your business."
            )}
          />
          <Link href="/services" className="button-secondary group shrink-0">
            <span>{t("تفاصيل خدماتنا", "All services")}</span>
            <DirectionalArrow />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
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
