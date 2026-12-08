"use client";

import Link from "next/link";
import {
  Building2,
  CheckCircle2,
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

export default function ServicesPage() {
  const { t } = useLanguage();
  const { openModal } = useQuickContact();

  const tracks = [
    {
      icon: Smartphone,
      scope: "mobile",
      title: t("تطوير تطبيقات الجوال (iOS & Android)", "Mobile App Development (iOS & Android)"),
      text: t(
        "نطوّر تطبيقات جوال سريعة وعملية بـ Flutter لكل من العملاء ومقدمي الخدمات، بدءاً من تصميم الواجهات حتى الرفع الكامل على Google Play وApp Store.",
        "We design and build fast Flutter mobile apps for customers and service providers — from UI/UX wireframes through App Store and Google Play launch."
      ),
      bullets: [
        t("تطبيقات الحجوزات والتوصيل والخدمات", "Booking, delivery & service apps"),
        t("إشعارات فورية وتتبع على الخريطة", "Push notifications & live maps"),
        t("نشر كامل على Apple App Store وGoogle Play", "Full App Store & Google Play publishing"),
      ],
    },
    {
      icon: ShoppingBag,
      scope: "store",
      title: t("تصميم وبرمجة المتاجر الإلكترونية", "Custom E-Commerce Storefronts"),
      text: t(
        "متاجر إلكترونية مصممة لزيادة المبيعات وتسهيل إتمام الطلب على الموبايل، مع لوحة إدارة للمنتجات والمخزون وربط مباشر مع بوابات الدفع والشحن.",
        "Conversion-focused e-commerce platforms engineered for mobile shoppers with inventory control, shipping zones, and local payment integrations."
      ),
      bullets: [
        t("ربط بوابات الدفع الإلكتروني والشحن", "Payment & shipping gateway integration"),
        t("إدارة المنتجات والطلبات والعروض", "Products, orders & coupon management"),
        t("دعم كامل للعربية والإنجليزية", "Full Arabic & English support"),
      ],
    },
    {
      icon: Globe,
      scope: "website",
      title: t("مواقع الشركات والمنصات التعريفية", "Corporate & Business Websites"),
      text: t(
        "مواقع احترافية سريعة تعبّر عن حجم شركتك وتعرض خدماتك وأعمالك بوضوح، وتساعدك في جذب عملاء وطلبات تواصل يومية.",
        "Modern, fast corporate sites structured to build credibility, rank cleanly on Google, and turn visitors into inquiries."
      ),
      bullets: [
        t("تصميم متجاوب ومريح على الموبايل", "Mobile-first responsive layouts"),
        t("سرعة تحميل عالية وتهيئة SEO", "Fast load speed & SEO structure"),
        t("نماذج استشارة وتواصل فوري عبر واتساب", "Instant inquiry & WhatsApp flows"),
      ],
    },
    {
      icon: Building2,
      scope: "pos-erp",
      title: t("أنظمة إدارة الأعمال (ERP & POS)", "Business Systems (ERP & POS)"),
      text: t(
        "أنظمة مخصصة تغنيك عن العمل اليدوي وملفات الإكسل: نقاط بيع سحابية، مستودعات، حسابات، وفواتير إلكترونية معتمدة (ZATCA).",
        "Tailored operational software replacing spreadsheets: cloud POS terminals, branch inventory, accounting, and ZATCA e-invoicing."
      ),
      bullets: [
        t("نقاط بيع سحابية وعلى الأجهزة الذكية", "Cloud & handheld POS systems"),
        t("فوترة إلكترونية ZATCA وضريبة VAT", "ZATCA e-invoicing & VAT compliance"),
        t("إدارة الفروع والمخازن وصلاحيات الفريق", "Multi-branch stock & staff permissions"),
      ],
    },
    {
      icon: GraduationCap,
      scope: "education",
      title: t("المنصات التعليمية ومنصات الحجوزات", "Learning & Booking Platforms"),
      text: t(
        "منصات دورات وتدريب أونلاين أو أنظمة حجز مواعيد للعيادات والصالونات ومراكز الصيانة بتجربة بسيطة للعميل والإدارة.",
        "Online academy portals, school dashboards, and service booking platforms tailored for educators, clinics, and service brands."
      ),
      bullets: [
        t("إدارة الدورات والطلاب والشهادات", "Courses, students & certificates"),
        t("حجوزات مواعيد وتنبيهات تلقائية", "Scheduling & automated reminders"),
        t("لوحات تحكم منفصلة لكل دور", "Role-based portals for admins & users"),
      ],
    },
    {
      icon: Wrench,
      scope: "existing",
      title: t("تطوير وصيانة المشاريع القائمة", "Support & Product Modernization"),
      text: t(
        "نستلم مشروعك الحالي، نفحصه بهدوء، ونعالج مشاكل الأداء والأعطال أو نضيف المزايا الجديدة التي تحتاجها بدون إعادة البناء من الصفر.",
        "We audit your existing app or website, fix performance and reliability bottlenecks, refresh the interface, and ship new milestones cleanly."
      ),
      bullets: [
        t("إصلاح الأعطال وتحسين سرعة النظام", "Bug fixes & speed optimization"),
        t("تحديث التصميم وتجربة المستخدم", "UI/UX modernization"),
        t("دعم فني مستمر وخطط تطوير", "Ongoing support & feature roadmap"),
      ],
    },
  ];

  const domains = [
    t("التجارة الإلكترونية", "E-Commerce"),
    t("نقاط البيع POS", "Cloud POS"),
    t("أنظمة ERP والمحاسبة", "ERP & Accounting"),
    t("الشحن واللوجستيات", "Logistics & Delivery"),
    t("الحجوزات والصالونات", "Bookings & Salons"),
    t("الصيانة والخدمات المنزلية", "Home & Field Services"),
    t("التعليم والدورات", "Education & LMS"),
    t("العقارات والتثمين", "Real Estate & Valuation"),
    t("الاستشارات القانونية", "Legal Tech"),
    t("الموارد البشرية والمصانع", "HR & Manufacturing"),
  ];

  return (
    <div className="bg-[#F6F8FB]">
      <section data-reveal className="hero-wash scroll-reveal border-b border-[#E4EAF1] bg-white">
        <div className="container-codely py-14 md:py-20">
          <div className="hero-content max-w-3xl">
            <div className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1877B9]" />
              {t("خدماتنا", "Our Services")}
            </div>
            <h1 className="mt-4 text-balance text-3xl font-bold text-[#0D2743] sm:text-4xl md:text-5xl">
              {t(
                "حلول برمجية واضحة ومصممة لتشغيل ونمو أعمالك.",
                "Clear software services designed to launch and grow your business."
              )}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#3E5268] md:text-base">
              {t(
                "سواء كنت تبدأ بفكرة تطبيق جوال، متجر إلكتروني، موقع شركة، أو نظام ERP متكامل — نشتغل معك بخطة واضحة، مراحل تسليم محددة، وملكية كاملة للكود.",
                "Whether you are launching a mobile app, online store, company website, or custom ERP system — we deliver in clear milestones with full source code ownership."
              )}
            </p>
          </div>
        </div>
      </section>

      <section data-reveal className="scroll-reveal section-space border-b border-[#E4EAF1] bg-[#F6F8FB]">
        <div className="container-codely">
          <SectionHeading
            eyebrow={t("ماذا نقدم", "What we deliver")}
            title={t("اختر الخدمة التي تناسب مشروعك الحالي.", "Choose the service track that fits your goal.")}
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {tracks.map((item, i) => (
              <article
                key={item.title}
                data-reveal
                style={{ transitionDelay: `${Math.min(i, 4) * 65}ms` }}
                className="scroll-reveal flex flex-col rounded-2xl border border-[#DCE5F0] bg-white p-6 shadow-[0_4px_16px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#AFCDE3] hover:shadow-[0_8px_24px_rgba(13,39,67,0.1)] md:p-7"
              >
                <div className="flex items-start gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#DCE5F0] bg-[#F6F8FB] text-[#1877B9]">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="font-mono text-xs font-bold text-[#1877B9]">0{i + 1}</div>
                    <h2 className="mt-1 text-lg font-bold text-[#0D2743] md:text-xl">{item.title}</h2>
                    <p className="mt-2 text-sm leading-7 text-[#3E5268]">{item.text}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.bullets.map((x) => (
                        <span
                          key={x}
                          className="inline-flex items-center gap-1.5 rounded-md border border-[#E4EAF1] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-[#3E5268]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#1877B9]" />
                          {x}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() => openModal(item.scope)}
                        className="focus-ring group inline-flex items-center gap-1.5 text-xs font-bold text-[#1877B9] hover:text-[#0D2743]"
                      >
                        <span>{t("اطلب استشارة مجانية لهذه الخدمة", "Request a free consultation")}</span>
                        <DirectionalArrow className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section data-reveal className="scroll-reveal section-space border-b border-[#E4EAF1] bg-white">
        <div className="container-codely grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <div className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1877B9]" />
              {t("القطاعات التي خدمناها", "Industries we serve")}
            </div>
            <h2 className="mt-3 text-2xl font-bold text-[#0D2743] sm:text-3xl">
              {t("خبرة عملية في أكثر من 10 قطاعات بالسوق العربي.", "Hands-on experience across 10+ regional sectors.")}
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#3E5268]">
              {t(
                "عملنا على تطبيقات ومواقع وأنظمة في التجارة، الشحن، الحجوزات، العقارات، التعليم والمحاسبة — مما يختصر وقت الفهم ويسرّع إطلاق مشروعك.",
                "Our team has launched real products across commerce, shipping, bookings, real estate, education, and accounting — accelerating discovery on every new build."
              )}
            </p>
          </div>

          <div className="flex flex-wrap content-start gap-2.5">
            {domains.map((x, index) => (
              <span
                key={x}
                data-reveal
                style={{ transitionDelay: `${Math.min(index, 6) * 45}ms` }}
                className="scroll-reveal rounded-xl border border-[#DCE5F0] bg-[#F6F8FB] px-4 py-2.5 text-xs font-bold text-[#0D2743] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#AFCDE3]"
              >
                {x}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section data-reveal className="scroll-reveal section-space bg-[#F6F8FB]">
        <div className="container-codely">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#1B355F] bg-[#0D2743] p-8 text-white md:flex-row md:items-center md:p-12">
            <div className="max-w-2xl">
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-300">
                {t("تريد تقييم مشروعك؟", "Ready to scope your project?")}
              </div>
              <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                {t(
                  "شاركنا فكرتك أو متطلباتك، ونرتب لك خطة وتكلفة تقديرية واضحة.",
                  "Share your goals and we will outline a clear scope and timeline."
                )}
              </h2>
            </div>

            <Link
              href="/contact"
              className="focus-ring group inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-[#0D2743] transition-colors hover:bg-slate-200"
            >
              <span>{t("احصل على استشارة مجانية", "Get a free consultation")}</span>
              <DirectionalArrow />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
