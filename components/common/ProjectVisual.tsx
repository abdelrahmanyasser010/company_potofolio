"use client";

import Image from "next/image";
import { Layers } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import type { PortfolioItem } from "@/lib/data/initialData";

export function ProjectVisual({ project, compact = false }: { project: PortfolioItem; compact?: boolean }) {
  const { t } = useLanguage();
  const isDarkFrame = project.frameTone === "dark";

  if (project.coverImage) {
    return (
      <div
        className={`relative h-full w-full overflow-hidden ${
          compact ? "min-h-[210px]" : "min-h-[300px] sm:min-h-[360px]"
        } ${isDarkFrame ? "bg-[#0F172A]" : "bg-[#F3F6FA]"}`}
      >
        <Image
          src={project.coverImage}
          alt={project.title_en}
          fill
          sizes={compact ? "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" : "(max-width: 1024px) 100vw, 60vw"}
          className={isDarkFrame ? "object-contain p-2.5 sm:p-3" : "object-contain"}
          priority={!compact}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#F3F6FA] p-6 ${
        compact ? "min-h-[210px]" : "min-h-[300px] sm:min-h-[360px]"
      }`}
    >
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="grid h-12 w-12 place-items-center rounded-xl border border-[#DCE5F0] bg-white text-[#0E2346] shadow-sm">
          <Layers className="h-5 w-5" />
        </div>
        <div className="text-sm font-bold text-[#0E2346]">{t(project.title_ar, project.title_en)}</div>
      </div>
    </div>
  );
}
