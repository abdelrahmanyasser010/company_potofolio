"use client";

import { AppWindow, Blocks, LayoutDashboard, ServerCog, Smartphone, Wrench } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/lib/context/LanguageContext";
import { INITIAL_SERVICES } from "@/lib/data/initialData";
import { SectionHeading } from "@/components/common/SectionHeading";
import { DirectionalArrow } from "@/components/common/DirectionalArrow";

const icons = {
  web: AppWindow,
  mobile: Smartphone,
  dashboard: LayoutDashboard,
  backend: ServerCog,
  systems: Blocks,
  rescue: Wrench,
};

export function IntroServices() {
  const { t } = useLanguage();

  return (
    <section className="section-space border-b border-[#E2E2DC] bg-white">
      <div className="container-codely">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={t("القدرات الهندسية", "Capabilities")}
            title={t("من الواجهة إلى الـ Backend وتشغيل الأعمال.", "From interface design to backend and operations.")}
            body={t(
              "نشكّل الفريق المناسب حسب مرحلة المشروع وحجمه بدل تحميله تعقيدًا أو تقنيات لا يحتاجها.",
              "We assemble the right engineering discipline for your product stage instead of forcing oversized stacks."
            )}
          />

          <Link href="/services" className="button-secondary group shrink-0">
            <span>{t("تفاصيل مسارات العمل", "Engagement tracks")}</span>
            <DirectionalArrow />
          </Link>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-[#E2E2DC] bg-[#E2E2DC] md:grid-cols-2 lg:grid-cols-3">
          {INITIAL_SERVICES.map((s, index) => {
            const Icon = icons[s.icon];
            return (
              <article key={s.id} className="bg-white p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <div className="grid h-10 w-10 place-items-center rounded-lg border border-[#E2E2DC] bg-[#F7F7F4] text-[#0B0F17]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#6E7787]">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-[#0B0F17]">
                  {t(s.title_ar, s.title_en)}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-[#525B6C]">
                  {t(s.description_ar, s.description_en)}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {t(s.deliverables_ar, s.deliverables_en)
                    .slice(0, 3)
                    .map((x) => (
                      <span
                        key={x}
                        className="rounded-md border border-[#E2E2DC] bg-[#F7F7F4] px-2.5 py-1 text-[11px] font-medium text-[#374151]"
                      >
                        {x}
                      </span>
                    ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
