"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpLeft, Globe, Smartphone } from "lucide-react";
import type { PortfolioItem } from "@/lib/data/initialData";
import { useLanguage } from "@/lib/context/LanguageContext";
import { ProjectVisual } from "@/components/common/ProjectVisual";

interface ProjectCardProps {
  project: PortfolioItem;
  index?: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const { lang } = useLanguage();

  const categoryLabel =
    project.category === "mobile"
      ? lang === "ar"
        ? "تطبيق جوال"
        : "Mobile App"
      : project.category === "business"
        ? lang === "ar"
          ? "نظام أعمال"
          : "Business System"
        : lang === "ar"
          ? "موقع / متجر"
          : "Web Platform";

  const platformBadge = (() => {
    if (project.playStore && project.appStore) return "Google Play · App Store";
    if (project.playStore) return "Google Play";
    if (project.appStore) return "App Store";
    if (project.website) {
      try {
        return new URL(project.website).hostname.replace("www.", "");
      } catch {
        return lang === "ar" ? "موقع مباشر" : "Live Site";
      }
    }
    return lang === "ar" ? "إطلاق مكتمل" : "Production";
  })();

  return (
    <article
      data-reveal
      style={{ transitionDelay: `${Math.min(index ?? 0, 5) * 55}ms` }}
      className="scroll-reveal group flex flex-col overflow-hidden rounded-[20px] border border-slate-200/90 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#AFCDE3] hover:shadow-[0_8px_24px_rgba(13,39,67,0.12)]"
    >
      <Link
        href={`/portfolio/${project.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-[#F7FAFD]"
      >
        <ProjectVisual project={project} compact />

        {typeof index === "number" && (
          <span className="absolute top-2.5 start-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[10.5px] font-black text-[#0D2743] shadow-xs">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}

        <span
          aria-hidden="true"
          className="absolute top-2.5 end-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0D2743] text-white shadow-sm transition group-hover:bg-[#1877B9]"
        >
          <ArrowUpLeft className="h-4 w-4" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="truncate text-[16px] font-black text-[#0D2743] transition group-hover:text-[#1877B9] sm:text-[17px]">
            {lang === "ar" ? project.title_ar : project.title_en}
          </h3>
          <span className="shrink-0 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10.5px] font-bold text-[#52677F]">
            {categoryLabel}
          </span>
        </div>

        <p className="mt-1.5 line-clamp-2 flex-1 text-[12.5px] leading-[1.6] font-medium text-[#52677F] sm:text-[13px]">
          {lang === "ar" ? project.summary_ar : project.summary_en}
        </p>

        <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
          <span className="inline-flex min-w-0 items-center gap-1.5 truncate text-[11px] font-bold text-[#70849A]">
            {project.category === "mobile" ? (
              <Smartphone className="h-3.5 w-3.5 shrink-0 text-[#1877B9]" />
            ) : (
              <Globe className="h-3.5 w-3.5 shrink-0 text-[#1877B9]" />
            )}
            <span className="truncate">{platformBadge}</span>
          </span>

          <Link
            href={`/portfolio/${project.slug}`}
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F1F5F9] px-3.5 py-1.5 text-[11.5px] font-extrabold text-[#0D2743] transition group-hover:bg-[#1877B9] group-hover:text-white"
          >
            <span>{lang === "ar" ? "التفاصيل" : "View"}</span>
            <ArrowLeft className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </article>
  );
};
