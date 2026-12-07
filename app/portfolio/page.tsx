"use client";

import { useState, useMemo, useRef } from "react";
import { Monitor, Smartphone, Briefcase, Layers, ChevronRight, ChevronLeft } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { INITIAL_PORTFOLIO } from "@/lib/data/initialData";
import { ProjectCard } from "@/components/common/ProjectCard";

const filterConfig = {
  all: { icon: Layers, label_ar: "الكل", label_en: "All" },
  platform: { icon: Monitor, label_ar: "منصات", label_en: "Platforms" },
  business: { icon: Briefcase, label_ar: "أنظمة أعمال", label_en: "Business systems" },
  mobile: { icon: Smartphone, label_ar: "تطبيقات الجوال", label_en: "Mobile apps" },
};

function getFilterData(id: string) {
  return filterConfig[id as keyof typeof filterConfig] || { icon: Layers, label_ar: id, label_en: id };
}

const ITEMS_PER_PAGE = 6;

export default function PortfolioPage() {
  const { dir, t } = useLanguage();
  const [filter, setFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const gridTopRef = useRef<HTMLDivElement | null>(null);

  const filters = ["all", "platform", "business", "mobile"];

  const filteredProjects = useMemo(() => {
    if (filter === "all") return INITIAL_PORTFOLIO;
    return INITIAL_PORTFOLIO.filter((p) => p.category === filter);
  }, [filter]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / ITEMS_PER_PAGE));

  const paginatedProjects = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProjects.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredProjects, currentPage]);

  const handleFilterChange = (newFilter: string) => {
    setFilter(newFilter);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    if (gridTopRef.current) {
      gridTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F4]">
      <section className="border-b border-[#E2E2DC] bg-white pt-12 pb-10 md:pt-16 md:pb-12">
        <div className="container-codely">
          <div className="max-w-3xl">
            <div className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
              {t("أعمال Codely", "Codely work")}
            </div>
            <h1 className="mt-3 text-balance text-3xl font-bold text-[#0B0F17] sm:text-4xl md:text-5xl">
              {t("منتجات حقيقية، بتفاصيل تشغيل واقعية.", "Real products built around real workflows.")}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#525B6C] md:text-base">
              {t(
                "كل مشروع يعكس تحديًا تشغيليًا محددًا — من أنظمة نقاط البيع واللوجستيات إلى تطبيقات الحجوزات والتجارة والتعليم.",
                "Every project reflects a specific operational workflow — from POS and logistics to booking, commerce, and education."
              )}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            {filters.map((id) => {
              const active = filter === id;
              const data = getFilterData(id);
              const Icon = data.icon;
              return (
                <button
                  type="button"
                  key={id}
                  onClick={() => handleFilterChange(id)}
                  className={`focus-ring inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
                    active
                      ? "border-[#0B0F17] bg-[#0B0F17] text-white"
                      : "border-[#D4D4CC] bg-[#F7F7F4] text-[#374151] hover:border-[#9CA3AF] hover:text-[#0B0F17]"
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${active ? "text-white" : "text-[#525B6C]"}`} />
                  <span>{t(data.label_ar, data.label_en)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section ref={gridTopRef} className="section-space">
        <div className="container-codely">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {paginatedProjects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label={t("الصفحة السابقة", "Previous Page")}
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4D4CC] bg-white text-[#374151] transition-colors hover:border-[#0B0F17] hover:text-[#0B0F17] disabled:pointer-events-none disabled:opacity-35"
              >
                {dir === "rtl" ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  type="button"
                  key={pageNum}
                  onClick={() => handlePageChange(pageNum)}
                  className={`focus-ring flex h-10 w-10 items-center justify-center rounded-lg border text-xs font-bold transition-colors ${
                    currentPage === pageNum
                      ? "border-[#0B0F17] bg-[#0B0F17] text-white"
                      : "border-[#D4D4CC] bg-white text-[#374151] hover:border-[#0B0F17] hover:text-[#0B0F17]"
                  }`}
                >
                  {pageNum}
                </button>
              ))}

              <button
                type="button"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label={t("الصفحة التالية", "Next Page")}
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4D4CC] bg-white text-[#374151] transition-colors hover:border-[#0B0F17] hover:text-[#0B0F17] disabled:pointer-events-none disabled:opacity-35"
              >
                {dir === "rtl" ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
