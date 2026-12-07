"use client";

import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Smartphone } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import type { PortfolioItem } from "@/lib/data/initialData";
import { ProjectVisual } from "@/components/common/ProjectVisual";
import { DirectionalArrow } from "@/components/common/DirectionalArrow";

export function ProjectCard({ project }: { project: PortfolioItem }) {
  const { t } = useLanguage();
  const categoryLabel =
    project.category === "platform"
      ? t("منصة ويب", "Web Platform")
      : project.category === "business"
        ? t("نظام أعمال", "Business System")
        : t("تطبيق جوال", "Mobile App");

  const hasStores = Boolean(project.playStore || project.playStoreCaptain || project.appStore);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E2E2DC] bg-white transition-colors duration-150 hover:border-[#B6B6AE]">
      <Link href={`/portfolio/${project.slug}`} className="focus-ring flex flex-1 flex-col">
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E5E5DF] bg-[#0B0F17]">
          {project.coverImage ? (
            <Image
              src={project.coverImage}
              alt={project.title_en}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover object-top"
            />
          ) : (
            <ProjectVisual project={project} compact />
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#525B6C]">
            <span className="shrink-0">{categoryLabel}</span>
            <span className="truncate text-[#6E7787]">{t(project.eyebrow_ar, project.eyebrow_en)}</span>
          </div>

          <h3 className="mt-2 text-lg font-bold text-[#0B0F17] transition-colors group-hover:text-[#1D4ED8]">
            {t(project.title_ar, project.title_en)}
          </h3>

          <p className="mt-2 line-clamp-2 text-xs leading-6 text-[#525B6C]">
            {t(project.summary_ar, project.summary_en)}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#E2E2DC] bg-[#F7F7F4] px-2 py-0.5 text-[11px] font-medium text-[#374151]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-[#EFEFE9] pt-4 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 text-[#0B0F17] group-hover:text-[#1D4ED8]">
              <span>{t("دراسة الحالة", "Case study")}</span>
              <DirectionalArrow className="h-3.5 w-3.5" />
            </span>

            <div className="flex items-center gap-2.5 text-[11px] text-[#6E7787]">
              {project.website && (
                <span className="inline-flex items-center gap-1">
                  <ExternalLink className="h-3 w-3" />
                  {t("مباشر", "Live")}
                </span>
              )}
              {hasStores && (
                <span className="inline-flex items-center gap-1">
                  <Smartphone className="h-3 w-3" />
                  {t("تطبيق", "App")}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
