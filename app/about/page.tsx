"use client";

import Image from "next/image";
import Link from "next/link";
import { Blocks, Braces, Layers3, MessageSquareMore, ServerCog, ShieldCheck, Smartphone } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { SectionHeading } from "@/components/common/SectionHeading";
import { DirectionalArrow } from "@/components/common/DirectionalArrow";
import { COMPANY_MARKETS, PROJECTS_DELIVERED } from "@/lib/data/companyProfile";
import { INITIAL_SERVICES } from "@/lib/data/initialData";

export default function AboutPage() {
  const { t } = useLanguage();

  const markets = COMPANY_MARKETS.map(({ code, ar, en }) => [code, t(ar, en)] as const);

  const expertise = [
    ["POS", t("أنظمة نقاط البيع والمحاسبة", "POS & accounting systems")],
    ["ERP", t("أنظمة ERP وإدارة الأعمال", "ERP & business management")],
    ["Commerce", t("متاجر ومنصات بيع", "Commerce platforms")],
    ["Operations", t("لوحات تشغيل وإدارة", "Operations & admin systems")],
    ["Mobile", t("تطبيقات موبايل متعددة الأدوار", "Multi-role mobile apps")],
    ["APIs", t("Backend وIntegrations", "Backend & integrations")],
  ];

  const team = [
    [Smartphone, "Mobile"],
    [Braces, "Frontend"],
    [ServerCog, "Backend"],
    [Layers3, "Full-stack"],
    [Blocks, "UI/UX · QA · DevOps"],
  ] as const;

  const principles = [
    [
      Braces,
      t("نفهم التشغيل قبل الكود", "Understand operations before code"),
      t(
        "ندرس أدوار المستخدمين والصلاحيات وتدفق البيانات قبل اختيار البنية أو التقنية.",
        "We clarify user roles, permissions, and data flow before choosing architecture or tooling."
      ),
    ],
    [
      Layers3,
      t("أساس قابل للتطوير لاحقًا", "Maintainable foundations"),
      t(
        "هيكلة واضحة للملفات والـ APIs والمكونات حتى يظل التوسع بعد الإطلاق سلسًا.",
        "Clean structure across files, APIs, and components so post-launch iteration stays fast."
      ),
    ],
    [
      MessageSquareMore,
      t("مراجعة مستمرة على مراحل", "Milestone-driven communication"),
      t(
        "نعرض أجزاء تعمل أثناء التنفيذ ونوضح المخاطر مبكرًا بدل مفاجآت نهاية المشروع.",
        "You review working builds throughout delivery and hear technical risks early."
      ),
    ],
    [
      ShieldCheck,
      t("الاعتمادية جزء من المنتج", "Reliability from day one"),
      t(
        "معالجة الأخطاء والصلاحيات والحالات التشغيلية الطرفية أساسية قبل التسليم.",
        "Error handling, role permissions, and edge cases are built in from the start."
      ),
    ],
  ] as const;

  return (
    <div className="bg-[#F6F8FB]">
      <section data-reveal className="scroll-reveal border-b border-[#E4EAF1] bg-white">
        <div className="container-codely grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.08fr_.92fr]">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1877B9]" />
              ABOUT CODELY
            </div>
            <h1 className="mt-4 max-w-3xl text-balance text-3xl font-bold text-[#0D2743] sm:text-4xl md:text-5xl">
              {t(
                "فريق هندسي متكامل لتصميم وبناء المنتجات الرقمية.",
                "An engineering studio for designing and building digital products."
              )}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#4E5D78] md:text-base">
              {t(
                "Codely تجمع تخصصات Frontend وBackend وMobile وFull-stack إلى جانب UI/UX وQA وDevOps. بنينا أنظمة ومنتجات في مصر والسعودية والكويت وعُمان والأردن عبر قطاعات POS وERP واللوجستيات والحجوزات والتجارة.",
                "Codely brings together Frontend, Backend, Mobile, and Full-stack engineers alongside UI/UX, QA, and DevOps — building products across Egypt, Saudi Arabia, Kuwait, Oman, and Jordan."
              )}
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {team.map(([Icon, label], index) => (
                <span
                  key={label}
                  data-reveal
                  style={{ transitionDelay: `${index * 55}ms` }}
                  className="scroll-reveal inline-flex items-center gap-2 rounded-lg border border-[#E4EAF1] bg-[#F6F8FB] px-3 py-1.5 text-xs font-semibold text-[#0D2743]"
                >
                  <Icon className="h-3.5 w-3.5 text-[#4E5D78]" />
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="relative aspect-square overflow-hidden rounded-2xl border border-[#1B355F] bg-[#0D2743]">
            <Image
              src="/codely-logo.jpg"
              alt="Codely — We Build. You Grow."
              width={700}
              height={700}
              className="h-full w-full object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <section data-reveal className="scroll-reveal section-space border-b border-[#E4EAF1] bg-[#F6F8FB]">
        <div className="container-codely">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              [PROJECTS_DELIVERED, t("مشروع منفذ", "projects delivered")],
              [String(COMPANY_MARKETS.length), t("أسواق ضمن نطاق الخدمة", "regional target markets")],
              [String(INITIAL_SERVICES.length), t("مجالات خدمة", "service lines")],
            ].map(([num, label], index) => (
              <div
                key={num}
                data-reveal
                style={{ transitionDelay: `${index * 75}ms` }}
                className="scroll-reveal rounded-xl border border-[#E4EAF1] bg-white p-7 transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_6px_0_rgba(13,39,67,0.12)]"
              >
                <div dir="ltr" className="w-fit text-4xl font-bold text-[#0D2743]">
                  {num}
                </div>
                <div className="mt-3 text-sm text-[#4E5D78]">{label}</div>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
            <div>
              <div className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1877B9]" />
                {t("خبرة إقليمية", "Regional experience")}
              </div>
              <h2 className="mt-3 text-2xl font-bold text-[#0D2743] sm:text-3xl">
                {t("نفهم اختلاف السوق، لا اختلاف اللغة فقط.", "Built for regional business rules, not just localization.")}
              </h2>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {markets.map(([code, name], index) => (
                <div
                  key={code}
                  data-reveal="right"
                  style={{ transitionDelay: `${index * 55}ms` }}
                  className="scroll-reveal flex items-center justify-between rounded-xl border border-[#E4EAF1] bg-white p-5 transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_4px_0_rgba(13,39,67,0.12)]"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-lg border border-[#E4EAF1] bg-[#F6F8FB] font-mono text-xs font-bold text-[#0D2743]">
                    {code}
                  </span>
                  <strong className="text-base text-[#0D2743]">{name}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <SectionHeading
              eyebrow={t("مجالات الخبرة", "What we build")}
              title={t("خبرة عملية في أنظمة تشغيل وأعمال متنوعة.", "Practical experience across real business systems.")}
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {expertise.map(([tag, label], index) => (
                <div
                  key={tag}
                  data-reveal
                  style={{ transitionDelay: `${index * 55}ms` }}
                  className="scroll-reveal rounded-xl border border-[#E4EAF1] bg-white p-6 transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_5px_0_rgba(13,39,67,0.12)]"
                >
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1877B9]">
                    {tag}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[#0D2743]">{label}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section data-reveal className="scroll-reveal section-space bg-white">
        <div className="container-codely">
          <SectionHeading
            eyebrow={t("طريقة التفكير", "Engineering principles")}
            title={t("الجودة تبدأ من القرارات التي تحمي التشغيل.", "Software quality starts with operational clarity.")}
          />

          <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-[#E4EAF1] bg-[#E4EAF1] md:grid-cols-2">
            {principles.map(([Icon, a, b], index) => (
              <div
                key={a}
                data-reveal
                style={{ transitionDelay: `${index * 70}ms` }}
                className="scroll-reveal bg-white p-7 transition-colors hover:bg-[#F8FBFE] md:p-8"
              >
                <div className="mb-5 grid h-10 w-10 place-items-center rounded-lg border border-[#E4EAF1] bg-[#F6F8FB] text-[#0D2743]">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="text-lg font-bold text-[#0D2743]">{a}</h3>
                <p className="mt-2.5 text-sm leading-6 text-[#4E5D78]">{b}</p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link href="/portfolio" className="button-secondary group">
              <span>{t("استعرض الأعمال ودراسات الحالة", "Explore our case studies")}</span>
              <DirectionalArrow />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
