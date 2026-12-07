"use client";

import Link from "next/link";
import { Blocks, CheckCircle2, Layers3, RefreshCcw, ServerCog, Smartphone } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { SectionHeading } from "@/components/common/SectionHeading";
import { DirectionalArrow } from "@/components/common/DirectionalArrow";

export default function ServicesPage() {
  const { t } = useLanguage();

  const tracks = [
    {
      icon: Layers3,
      title: t("منتج كامل من الفكرة إلى الإطلاق", "End-to-end product development"),
      text: t(
        "فريق واحد يمسك المنتج كاملًا: تحليل النطاق، تجربة الاستخدام، الواجهات، الـ Backend، الموبايل، الاختبار والتسليم.",
        "One cohesive team owning discovery, UX, frontend, backend, mobile, integrations, QA, and handoff."
      ),
      bullets: [
        t("MVP ومنتجات SaaS", "MVP & SaaS products"),
        t("منصات ويب وتطبيقات موبايل", "Web platforms & mobile apps"),
        t("تسليم على مراحل ومراجعات واضحة", "Milestone-based delivery"),
      ],
    },
    {
      icon: Blocks,
      title: t("أنظمة الأعمال والتشغيل", "Business & operations systems"),
      text: t(
        "أنظمة مخصصة تدير التشغيل الحقيقي بدل الاعتماد على ملفات Excel وأدوات متفرقة.",
        "Custom software built to run real operations instead of fragmented spreadsheets and disconnected tools."
      ),
      bullets: [
        t("POS ومحاسبة ومخزون", "POS, accounting & inventory"),
        t("ERP وأنظمة إدارة مخصصة", "ERP & custom management systems"),
        t("Dashboards وتقارير وصلاحيات", "Dashboards, reports & permissions"),
      ],
    },
    {
      icon: Smartphone,
      title: t("تطبيقات العميل والميدان", "Customer & field applications"),
      text: t(
        "تطبيقات جوال لعملائك أو فرق الميدان مع الخرائط، الإشعارات، وسيناريوهات العمل الواقعية.",
        "Mobile apps for customers and field teams with maps, notifications, offline support, and reliable workflows."
      ),
      bullets: [
        "Flutter · Android · iOS",
        t("تطبيقات متعددة الأدوار", "Multi-role apps"),
        t("خرائط وتتبع وإشعارات", "Maps, tracking & notifications"),
      ],
    },
    {
      icon: ServerCog,
      title: t("Backend وAPIs والتكاملات", "Backend, APIs & integrations"),
      text: t(
        "بنية خلفية منظمة وآمنة تربط المنتج بالدفع والشحن والرسائل والخرائط والأنظمة الخارجية.",
        "Structured, secure backends connecting products to payments, logistics, messaging, maps, and external APIs."
      ),
      bullets: [
        "Laravel · Node.js · REST APIs",
        t("صلاحيات وبيانات متعددة الأدوار", "RBAC & multi-role data"),
        t("تكاملات وخدمات خارجية", "Third-party integrations"),
      ],
    },
    {
      icon: RefreshCcw,
      title: t("تطوير أو إنقاذ مشروع قائم", "Existing product rescue & evolution"),
      text: t(
        "نراجع المشروع القائم أولًا ونفصل بين ما يحتاج إصلاحًا مباشرًا وما يستحق إعادة هيكلة دون هدر وقت وميزانية.",
        "We audit your existing codebase first and separate targeted reliability fixes from areas that genuinely need refactoring."
      ),
      bullets: [
        t("مراجعة بنية وكود", "Code & architecture review"),
        t("إصلاح تدفقات وأخطاء", "Workflow & reliability fixes"),
        t("تجهيز للربط أو الإطلاق", "API integration & launch readiness"),
      ],
    },
  ];

  const domains = [
    "POS",
    "ERP",
    "E-commerce",
    "Logistics",
    "Booking",
    "Marketplaces",
    "Admin Systems",
    "Fintech flows",
    "Reporting",
    "Inventory",
  ];

  return (
    <div className="bg-[#F7F7F4]">
      <section className="border-b border-[#E2E2DC] bg-white">
        <div className="container-codely py-14 md:py-20">
          <div className="max-w-3xl">
            <div className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
              {t("القدرات ومسارات العمل", "Capabilities & engagement")}
            </div>
            <h1 className="mt-4 text-balance text-3xl font-bold text-[#0B0F17] sm:text-4xl md:text-5xl">
              {t(
                "نشكل الفريق والبنية البرمجية وفق احتياج مشروعك الحقيقي.",
                "We structure the engineering team and architecture around your actual product requirements."
              )}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#525B6C] md:text-base">
              {t(
                "يمكننا استلام تنفيذ المنتج بالكامل أو التعاون مع فريقك على طبقة محددة، مع نطاق مكتوب ومسؤولية واضحة في كل مرحلة.",
                "We can own end-to-end delivery or collaborate on a specific layer — with written scope and clear accountability at every milestone."
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="section-space border-b border-[#E2E2DC] bg-[#F7F7F4]">
        <div className="container-codely">
          <SectionHeading
            eyebrow={t("مسارات العمل", "Engagement tracks")}
            title={t("ابدأ بالمشكلة التي تريد حلها، لا باسم التقنية.", "Start with the workflow problem, not the buzzword.")}
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {tracks.map((item, i) => (
              <article
                key={item.title}
                className={`rounded-xl border border-[#E2E2DC] bg-white p-6 md:p-7 ${
                  i === 0 ? "lg:col-span-2" : ""
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#E2E2DC] bg-[#F7F7F4] text-[#0B0F17]">
                    <item.icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <div className="font-mono text-xs font-bold text-[#1D4ED8]">0{i + 1}</div>
                    <h2 className="mt-1 text-lg font-bold text-[#0B0F17] md:text-xl">{item.title}</h2>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-[#525B6C]">{item.text}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.bullets.map((x) => (
                        <span
                          key={x}
                          className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E2DC] bg-[#F7F7F4] px-2.5 py-1 text-[11px] font-medium text-[#374151]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#1D4ED8]" />
                          {x}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space border-b border-[#E2E2DC] bg-white">
        <div className="container-codely grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <div className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
              {t("القطاعات", "Domain experience")}
            </div>
            <h2 className="mt-3 text-2xl font-bold text-[#0B0F17] sm:text-3xl">
              {t("خبرة عملية في أنظمة تشغيل وبيانات حقيقية.", "Experience across real business operations.")}
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#525B6C]">
              {t(
                "عملنا على منتجات المبيعات، المحاسبة، الشحن، الحجوزات، المخزون والتقارير — وهو ما يختصر وقت الفهم في أي مشروع جديد.",
                "We have shipped systems across retail, accounting, logistics, booking, inventory, and reporting — accelerating discovery on every new build."
              )}
            </p>
          </div>

          <div className="flex flex-wrap content-start gap-2.5">
            {domains.map((x) => (
              <span
                key={x}
                className="rounded-lg border border-[#E2E2DC] bg-[#F7F7F4] px-4 py-2.5 text-xs font-bold text-[#0B0F17]"
              >
                {x}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-[#F7F7F4]">
        <div className="container-codely">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#1D2433] bg-[#0B0F17] p-8 text-white md:flex-row md:items-center md:p-12">
            <div className="max-w-2xl">
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                {t("تريد تقييم مشروعك؟", "Need a scoping review?")}
              </div>
              <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                {t(
                  "شاركنا متطلباتك الحالية، ونحدد معك الخطوة الهندسية الأولى.",
                  "Share your requirements, and we will define the first engineering milestone."
                )}
              </h2>
            </div>

            <Link
              href="/contact"
              className="focus-ring group inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-[#0B0F17] transition-colors hover:bg-slate-200"
            >
              <span>{t("ناقش مشروعك معنا", "Discuss your project")}</span>
              <DirectionalArrow />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
