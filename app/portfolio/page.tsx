"use client";

import { useMemo, useRef, useState } from "react";
import { Briefcase, ChevronLeft, ChevronRight, Layers, Monitor, Smartphone } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { INITIAL_PORTFOLIO } from "@/lib/data/initialData";
import { ProjectCard } from "@/components/common/ProjectCard";

const filterConfig = {
  all: { icon: Layers, label_ar: "كل المشاريع", label_en: "All Projects" },
  mobile: { icon: Smartphone, label_ar: "تطبيقات الجوال", label_en: "Mobile Apps" },
  platform: { icon: Monitor, label_ar: "المتاجر والمواقع", label_en: "Stores & Websites" },
  business: { icon: Briefcase, label_ar: "أنظمة ERP وPOS", label_en: "ERP & POS Systems" },
};

function getFilterData(id: string) {
  return filterConfig[id as keyof typeof filterConfig] || { icon: Layers, label_ar: id, label_en: id };
}

const ITEMS_PER_PAGE = 9;

export default function PortfolioPage() {
  const { dir, t } = useLanguage();
  const [filter, setFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const gridTopRef = useRef<HTMLDivElement | null>(null);

  const filters = ["all", "mobile", "platform", "business"] as const;

  const counts = useMemo(
    () => ({
      all: INITIAL_PORTFOLIO.length,
      mobile: INITIAL_PORTFOLIO.filter((p) => p.category === "mobile").length,
      platform: INITIAL_PORTFOLIO.filter((p) => p.category === "platform" || p.category === "web").length,
      business: INITIAL_PORTFOLIO.filter((p) => p.category === "business").length,
    }),
    []
  );

  const filteredProjects = useMemo(() => {
    if (filter === "all") return INITIAL_PORTFOLIO;
    if (filter === "platform") {
      return INITIAL_PORTFOLIO.filter((p) => p.category === "platform" || p.category === "web");
    }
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
    <div className="min-h-screen bg-[#F6F8FB]">
      <section className="hero-wash border-b border-[#E4EAF1] bg-white pt-12 pb-10 md:pt-16 md:pb-12">
        <div className="container-codely">
          <div className="max-w-3xl">
            <div className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
              {t("أعمال Codely", "Codely Portfolio")}
            </div>
            <h1 className="mt-3 text-balance text-3xl font-bold text-[#0E2346] sm:text-4xl md:text-5xl">
              {t("معرض مشاريع منظم في التطبيقات والويب وأنظمة الأعمال.", "Organized work across mobile apps, stores, and business systems.")}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#334155] md:text-base">
              {t(
                "أكثر من ٢٧ مشروعاً فعلياً بين تطبيقات منشورة على Google Play وApp Store، متاجر إلكترونية، ومواقع وأنظمة ERP وPOS في مصر والسعودية والكويت وعُمان.",
                "Over 27 shipped projects spanning live Google Play & App Store apps, custom e-commerce storefronts, and ERP/POS platforms across Egypt and the Gulf."
              )}
            </p>
          </div>

          <div className="scrollbar-none mt-6 flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible">
            {filters.map((id) => {
              const active = filter === id;
              const data = getFilterData(id);
              const Icon = data.icon;
              const count = counts[id];
              return (
                <button
                  type="button"
                  key={id}
                  onClick={() => handleFilterChange(id)}
                  className={`focus-ring inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-colors duration-150 ${
                    active
                      ? "border-[#0E2346] bg-[#0E2346] text-white"
                      : "border-[#D4DCE6] bg-white text-[#334155] hover:border-[#94A3B8] hover:text-[#0E2346]"
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${active ? "text-white" : "text-[#1D4ED8]"}`} />
                  <span>{t(data.label_ar, data.label_en)}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                      active ? "bg-white/15 text-white" : "bg-[#F1F5F9] text-[#475569]"
                    }`}
                  >
                    {count}
                  </span>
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
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4DCE6] bg-white text-[#334155] transition-colors hover:border-[#0E2346] hover:text-[#0E2346] disabled:pointer-events-none disabled:opacity-35"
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
                      ? "border-[#0E2346] bg-[#0E2346] text-white"
                      : "border-[#D4DCE6] bg-white text-[#334155] hover:border-[#0E2346] hover:text-[#0E2346]"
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
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4DCE6] bg-white text-[#334155] transition-colors hover:border-[#0E2346] hover:text-[#0E2346] disabled:pointer-events-none disabled:opacity-35"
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
