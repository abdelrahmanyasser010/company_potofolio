"use client";

import Link from "next/link";
import { ExternalLink, MapPin, Smartphone } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import type { PortfolioItem } from "@/lib/data/initialData";
import { ProjectVisual } from "@/components/common/ProjectVisual";
import { DirectionalArrow } from "@/components/common/DirectionalArrow";

export function ProjectCard({ project }: { project: PortfolioItem }) {
  const { t } = useLanguage();
  const categoryLabel =
    project.category === "platform" || project.category === "web"
      ? t("متاجر ومواقع", "Web & E-Commerce")
      : project.category === "business"
        ? t("أنظمة أعمال ERP/POS", "Business System")
        : t("تطبيق جوال", "Mobile App");

  const hasStores = Boolean(project.playStore || project.playStoreCaptain || project.appStore);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE5F0] bg-white shadow-[0_4px_16px_rgba(15,23,42,0.035)] transition-all duration-150 hover:border-[#B6C5D9] hover:shadow-[0_12px_28px_rgba(15,23,42,0.075)]">
      <Link href={`/portfolio/${project.slug}`} className="focus-ring flex flex-1 flex-col">
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E6EBF2]">
          <ProjectVisual project={project} compact />
        </div>

        <div className="flex flex-1 flex-col p-4 md:p-5">
          <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
            <span className="shrink-0 rounded-md bg-[#EFF6FF] px-2 py-0.5 text-[#1D4ED8]">
              {categoryLabel}
            </span>
            {project.country_ar ? (
              <span className="inline-flex items-center gap-1 truncate text-[#475569]">
                <MapPin className="h-3 w-3 shrink-0 text-[#64748B]" />
                {t(project.country_ar, project.country_en || "")}
              </span>
            ) : (
              <span className="truncate text-[#475569]">{t(project.eyebrow_ar, project.eyebrow_en)}</span>
            )}
          </div>

          <h3 className="mt-2.5 text-base font-bold text-[#0E2346] transition-colors group-hover:text-[#1D4ED8] md:mt-3 md:text-lg">
            {t(project.title_ar, project.title_en)}
          </h3>

          <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-[#334155] md:mt-2 md:text-[13px] md:leading-6">
            {t(project.summary_ar, project.summary_en)}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5 md:mt-4">
            {project.technologies.slice(0, 3).map((tech, idx) => (
              <span
                key={tech}
                className={`rounded-md border border-[#E4EAF1] bg-[#F8FAFC] px-2 py-0.5 text-[10px] font-medium text-[#334155] md:text-[11px] ${
                  idx > 1 ? "hidden sm:inline-flex" : ""
                }`}
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-[#EEF2F7] pt-3 text-xs font-bold md:pt-4">
            <span className="inline-flex items-center gap-1.5 text-[#0E2346] group-hover:text-[#1D4ED8]">
              <span>{t("تفاصيل المشروع", "Case study")}</span>
              <DirectionalArrow className="h-3.5 w-3.5" />
            </span>

            <div className="flex items-center gap-2.5 text-[11px] font-semibold text-[#475569]">
              {project.website && (
                <span className="inline-flex items-center gap-1">
                  <ExternalLink className="h-3 w-3" />
                  {t("مباشر", "Live")}
                </span>
              )}
              {hasStores && (
                <span className="inline-flex items-center gap-1 text-[#0E2346]">
                  <Smartphone className="h-3 w-3 text-[#1D4ED8]" />
                  {t("على المتاجر", "On Stores")}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
