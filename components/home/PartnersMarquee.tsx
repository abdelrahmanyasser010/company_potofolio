"use client";

import { useLanguage } from "@/lib/context/LanguageContext";
import { SectionHeading } from "@/components/common/SectionHeading";

export function PartnersMarquee() {
  const { t } = useLanguage();

  const steps = [
    ["01", t("تحديد النطاق", "Scope & flow"), t("نوثّق ما سيتم بناؤه، أدوار المستخدمين، وحدود المرحلة الأولى قبل كتابة كود.", "We document workflows, user roles, and phase-one boundaries before coding begins.")],
    ["02", t("تصميم وهيكلة", "Design & architecture"), t("نرسم الشاشات وتدفق البيانات والـ APIs وتعتمدها معنا قبل التنفيذ.", "Screens, data schemas, and API contracts reviewed with you before full implementation.")],
    ["03", t("بناء على مراحل", "Milestone builds"), t("تسليمات دورية لنسخ تعمل فعليًا تراجعها بنفسك بدل الانتظار لنهاية المشروع.", "Regular working builds you test throughout delivery instead of end-of-project surprises.")],
    ["04", t("اختبار وإطلاق", "QA & launch"), t("اختبار الحالات التشغيلية والربط، ثم التسليم مع ملكية كاملة للكود المصدري.", "Operational and integration testing followed by production launch and full code handoff.")],
  ];

  const guarantees = [
    [
      t("نطاق ومخرجات مكتوبة", "Written scope before kickoff"),
      t("اتفاق واضح على المزايا ومواعيد التسليم في كل مرحلة.", "Clear agreement on deliverables and timelines for every milestone."),
    ],
    [
      t("دفعات مرتبطة بالتسليم", "Milestone-tied payments"),
      t("لا تدفع ثمن مرحلة قبل أن تراها وتراجعها وهي تعمل.", "Payments follow verified progress you can review and test."),
    ],
    [
      t("الكود المصدري لك", "Full source code ownership"),
      t("تسليم كامل للمستودع والوثائق حتى لا ترتبط بمورّد واحد.", "Complete repository and handoff documentation with zero vendor lock-in."),
    ],
    [
      t("مصارحة تقنية مبكرة", "Early technical honesty"),
      t("لو هناك تعقيد زائد أو خيار أبسط، نوضحه مبكرًا لتوفير الوقت والتكلفة.", "If a simpler path exists or a requirement introduces risk, we flag it early."),
    ],
  ];

  return (
    <section className="section-space border-b border-[#E2E2DC] bg-white">
      <div className="container-codely">
        <SectionHeading
          eyebrow={t("آلية التنفيذ والضمانات", "Process & commitments")}
          title={t("عمل منظم وواضح من أول جلسة حتى الإطلاق.", "Predictable execution from scoping to handoff.")}
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(([n, title, desc]) => (
            <div key={n} className="rounded-xl border border-[#E2E2DC] bg-[#F7F7F4] p-5">
              <div className="font-mono text-xs font-bold text-[#1D4ED8]">{n}</div>
              <h3 className="mt-3 text-base font-bold text-[#0B0F17]">{title}</h3>
              <p className="mt-2 text-xs leading-6 text-[#525B6C]">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-px overflow-hidden rounded-xl border border-[#E2E2DC] bg-[#E2E2DC] md:grid-cols-2 lg:grid-cols-4">
          {guarantees.map(([title, desc]) => (
            <div key={title} className="bg-white p-5">
              <h3 className="text-sm font-bold text-[#0B0F17]">{title}</h3>
              <p className="mt-2 text-xs leading-6 text-[#525B6C]">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
