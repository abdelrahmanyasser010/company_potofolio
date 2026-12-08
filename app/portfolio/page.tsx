"use client";

import React, { useMemo, useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { INITIAL_PORTFOLIO } from "@/lib/data/initialData";
import { useQuickContact } from "@/lib/context/QuickContactContext";
import { ProjectCard } from "@/components/common/ProjectCard";

type PortfolioFilter = "all" | "mobile" | "web" | "business";
const ITEMS_PER_PAGE = 9;

export default function PortfolioPage() {
  const { lang } = useLanguage();
  const items = INITIAL_PORTFOLIO;
  const { openModal } = useQuickContact();
  const [filter, setFilter] = useState<PortfolioFilter>("all");
  const [currentPage, setCurrentPage] = useState(1);

  const filterTabs: { id: PortfolioFilter; labelAr: string; labelEn: string }[] = [
    { id: "all", labelAr: "كل الأعمال", labelEn: "All Work" },
    { id: "mobile", labelAr: "تطبيقات الجوال", labelEn: "Mobile Apps" },
    { id: "web", labelAr: "المتاجر والمواقع", labelEn: "Web & Stores" },
    { id: "business", labelAr: "أنظمة الأعمال", labelEn: "Business Systems" },
  ];

  const filteredItems = useMemo(() => {
    if (filter === "all") return items;
    if (filter === "web") {
      return items.filter((p) => p.category === "web" || p.category === "platform");
    }
    return items.filter((p) => p.category === filter);
  }, [items, filter]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const visibleItems = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredItems.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredItems, safePage]);

  const handleFilterChange = (newFilter: PortfolioFilter) => {
    setFilter(newFilter);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 180, behavior: "smooth" });
    }
  };

  return (
    <div className="bg-white pb-14 pt-6 sm:pb-24 sm:pt-12">
      <div className="container-codely">
        <div data-reveal className="scroll-reveal max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11.5px] font-bold text-[#1877B9]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              {lang === "ar"
                ? "مشاريع حقيقية منشورة في السعودية والخليج ومصر"
                : "Live Products Shipped Across Saudi, Gulf & Egypt"}
            </span>
          </div>

          <h1 className="mt-3 text-[26px] font-black tracking-[-0.02em] text-[#0D2743] sm:text-[40px]">
            {lang === "ar" ? "معرض الأعمال" : "Our Portfolio"}
          </h1>
          <p className="mt-1.5 text-[14px] font-medium text-[#52677F] sm:text-[16px]">
            {lang === "ar"
              ? "مشاريع فعلية مكتملة ومنشورة على المتاجر والويب — بدون أي نماذج تجريبية."
              : "Completed, live apps, websites, and enterprise systems shipped for real clients."}
          </p>
        </div>

        {/* Category Tabs */}
        <div className="animate-content-in mt-5 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3.5 sm:mt-7">
          {filterTabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleFilterChange(tab.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[12.5px] font-bold transition-all hover:-translate-y-0.5 active:translate-y-px ${
                  active
                    ? "bg-[#0D2743] text-white shadow-xs"
                    : "border border-slate-200 bg-[#F8FAFC] text-[#52677F] hover:border-slate-300 hover:text-[#0D2743]"
                }`}
              >
                <span>{lang === "ar" ? tab.labelAr : tab.labelEn}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="mt-5 grid gap-4 sm:mt-7 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={(safePage - 1) * ITEMS_PER_PAGE + idx}
            />
          ))}
        </div>

        {/* Clean Pagination Controls */}
        {totalPages > 1 && (
          <div className="mt-9 flex items-center justify-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => handlePageChange(safePage - 1)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0D2743] transition hover:border-[#1877B9] disabled:opacity-40"
              aria-label="Previous"
            >
              {lang === "ar" ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>

            {Array.from({ length: totalPages }).map((_, i) => {
              const page = i + 1;
              const isCurrent = page === safePage;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => handlePageChange(page)}
                  className={`inline-flex h-9 min-w-[36px] items-center justify-center rounded-xl px-3 text-[13px] font-extrabold transition ${
                    isCurrent
                      ? "bg-[#1877B9] text-white"
                      : "border border-slate-200 bg-white text-[#52677F] hover:border-[#1877B9]"
                  }`}
                >
                  {page}
                </button>
              );
            })}

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => handlePageChange(safePage + 1)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0D2743] transition hover:border-[#1877B9] disabled:opacity-40"
              aria-label="Next"
            >
              {lang === "ar" ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </button>
          </div>
        )}

        {/* Bottom CTA Strip */}
        <div data-reveal className="scroll-reveal mt-10 flex flex-col items-start justify-between gap-4 rounded-[20px] border border-blue-200/80 bg-[#F8FAFC] p-5 sm:mt-14 sm:flex-row sm:items-center sm:p-7">
          <div>
            <h2 className="text-[18px] font-black text-[#0D2743] sm:text-[22px]">
              {lang === "ar" ? "تريد إطلاق مشروع مشابه؟" : "Want to launch something similar?"}
            </h2>
            <p className="mt-1 text-[13px] font-medium text-[#52677F] sm:text-[14.5px]">
              {lang === "ar"
                ? "أرسل فكرتك الآن وسنجهز لك خطة التنفيذ والتسعير خلال 24 ساعة."
                : "Share your brief and receive a clear roadmap and fixed quote within 24 hours."}
            </p>
          </div>

          <button
            type="button"
            onClick={() => openModal("app")}
            className="button-primary w-full justify-center py-3 sm:w-auto sm:px-6"
          >
            <span>{lang === "ar" ? "احصل على استشارة مجانية" : "Get Free Consultation"}</span>
            <ArrowLeft className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
