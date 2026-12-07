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
      t("اتفاق واضح على المزايا ومواعيد التسليم في كل مرحلة.", "Clear deliverables and timelines."),
    ],
    [
      t("دفعات مرتبطة بالتسليم", "Milestone-tied payments"),
      t("لا تدفع ثمن مرحلة قبل أن تراها وتراجعها وهي تعمل.", "Pay per verified milestone."),
    ],
    [
      t("الكود المصدري لك", "Source code ownership"),
      t("تسليم كامل للمستودع والوثائق حتى لا ترتبط بمورّد واحد.", "Full repository with zero lock-in."),
    ],
    [
      t("مصارحة تقنية مبكرة", "Technical honesty"),
      t("نوضح أبسط حل وأنسب تكلفة لتوفير وقتك وميزانيتك.", "Straight advice from day one."),
    ],
  ];

  return (
    <section className="section-space border-b border-[#E4EAF1] bg-white">
      <div className="container-codely">
        <SectionHeading
          eyebrow={t("آلية التنفيذ والضمانات", "Process & commitments")}
          title={t("عمل منظم وواضح من أول جلسة حتى الإطلاق.", "Predictable execution from scoping to handoff.")}
        />

        {/* Mobile compact timeline (saves ~60% height vs stacked cards) */}
        <div className="mt-6 space-y-4 border-s-2 border-[#DCE5F0] ps-4 md:hidden">
          {steps.map(([n, title, desc]) => (
            <div key={n} className="relative">
              <span className="absolute -start-[25px] top-0.5 grid h-4 w-4 place-items-center rounded-full bg-[#1D4ED8] text-[9px] font-bold text-white" />
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-[#1D4ED8]">{n}</span>
                <h3 className="text-sm font-bold text-[#0E2346]">{title}</h3>
              </div>
              <p className="mt-1 text-xs leading-5 text-[#334155]">{desc}</p>
            </div>
          ))}
        </div>

        {/* Desktop 4-column steps */}
        <div className="mt-10 hidden gap-4 md:grid md:grid-cols-2 lg:grid-cols-4">
          {steps.map(([n, title, desc]) => (
            <div key={n} className="rounded-xl border border-[#DCE5F0] bg-[#F8FAFC] p-5">
              <div className="font-mono text-xs font-bold text-[#1D4ED8]">{n}</div>
              <h3 className="mt-3 text-base font-bold text-[#0E2346]">{title}</h3>
              <p className="mt-2 text-xs leading-6 text-[#334155]">{desc}</p>
            </div>
          ))}
        </div>

        {/* Compact 2x2 guarantees on mobile, 4-col bar on desktop */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 md:hidden">
          {guarantees.map(([title, desc]) => (
            <div key={title} className="rounded-xl border border-[#DCE5F0] bg-[#F8FAFC] p-3.5">
              <h3 className="text-xs font-bold text-[#0E2346]">{title}</h3>
              <p className="mt-1 text-[11px] leading-5 text-[#334155]">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 hidden gap-px overflow-hidden rounded-xl border border-[#DCE5F0] bg-[#DCE5F0] md:grid md:grid-cols-2 lg:grid-cols-4">
          {guarantees.map(([title, desc]) => (
            <div key={title} className="bg-white p-5">
              <h3 className="text-sm font-bold text-[#0E2346]">{title}</h3>
              <p className="mt-2 text-xs leading-6 text-[#334155]">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
