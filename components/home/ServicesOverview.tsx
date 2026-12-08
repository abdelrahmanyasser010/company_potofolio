"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpLeft, Globe, Smartphone } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { INITIAL_PORTFOLIO } from "@/lib/data/initialData";
import { ProjectVisual } from "@/components/common/ProjectVisual";
import { scrollCardInTrack } from "@/lib/utils/scrollCard";

type HomeTab = "all" | "mobile" | "web" | "business";

export const ServicesOverview: React.FC = () => {
  const { lang, dir } = useLanguage();
  const items = INITIAL_PORTFOLIO;
  const [activeTab, setActiveTab] = useState<HomeTab>("all");
  const [activeSlide, setActiveSlide] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const tabs: { id: HomeTab; labelAr: string; labelEn: string }[] = [
    { id: "all", labelAr: "الكل", labelEn: "All" },
    { id: "mobile", labelAr: "تطبيقات الجوال", labelEn: "Mobile Apps" },
    { id: "web", labelAr: "المتاجر والمواقع", labelEn: "Web & Stores" },
    { id: "business", labelAr: "أنظمة الأعمال", labelEn: "Systems" },
  ];

  const featuredProjects = useMemo(() => {
    if (activeTab === "mobile") return items.filter((p) => p.category === "mobile");
    if (activeTab === "web") return items.filter((p) => p.category === "web" || p.category === "platform");
    if (activeTab === "business") return items.filter((p) => p.category === "business");
    return items;
  }, [activeTab, items]);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || featuredProjects.length === 0) return;
    const cardW = el.firstElementChild?.getBoundingClientRect().width || 300;
    const raw = Math.abs(el.scrollLeft) / (cardW + 14);
    setActiveSlide(Math.min(featuredProjects.length - 1, Math.max(0, Math.round(raw))));
  };

  const selectTab = (id: HomeTab) => {
    setActiveTab(id);
    setActiveSlide(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  const getCategoryTag = (cat: string) => {
    if (cat === "mobile") return lang === "ar" ? "تطبيق جوال" : "Mobile App";
    if (cat === "business") return lang === "ar" ? "نظام أعمال" : "System";
    return lang === "ar" ? "موقع / متجر" : "Web Platform";
  };

  const getMetaBadge = (project: (typeof items)[number]) => {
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
    return lang === "ar" ? "إطلاق مكتمل" : "Production Ready";
  };

  const progressPct =
    featuredProjects.length > 0 ? ((activeSlide + 1) / featuredProjects.length) * 100 : 100;

  return (
    <section id="portfolio" className="overflow-x-clip border-t border-slate-100 bg-white py-9 sm:py-16">
      <div className="container-codely">
        {/* Compact Header + Clean Category Tabs (No numeric totals) */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-[24px] leading-tight font-black tracking-[-0.02em] text-[#0D2743] sm:text-[32px]">
              {lang === "ar" ? "أعمالنا المنفذة" : "Shipped Work"}
            </h2>
            <p className="mt-1 text-[13.5px] font-medium text-[#52677F] sm:text-[15px]">
              {lang === "ar"
                ? "مشاريع حقيقية منشورة على المتاجر والويب."
                : "Verified products live on App Store, Google Play & the web."}
            </p>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => selectTab(tab.id)}
                  className={`inline-flex shrink-0 items-center rounded-full px-4 py-1.5 text-[12.5px] font-bold transition ${
                    active
                      ? "bg-[#0D2743] text-white shadow-xs"
                      : "border border-slate-200 bg-[#F8FAFC] text-[#52677F] hover:border-slate-300 hover:text-[#0D2743]"
                  }`}
                >
                  {lang === "ar" ? tab.labelAr : tab.labelEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile: DigitFans-style Horizontal Visual Showcase Carousel */}
        <div className="mt-5 md:hidden">
          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="-mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 no-scrollbar"
          >
            {featuredProjects.map((project, idx) => (
              <article
                key={project.slug}
                className="flex w-[83vw] max-w-[330px] shrink-0 snap-center flex-col overflow-hidden rounded-[20px] border border-slate-200/90 bg-white shadow-sm"
              >
                <Link href={`/portfolio/${project.slug}`} className="relative block aspect-[16/10] bg-[#F7FAFD]">
                  <ProjectVisual project={project} compact />
                  <span className="absolute top-2.5 start-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[10.5px] font-black text-[#0D2743] shadow-xs">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute top-2.5 end-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0D2743] text-white shadow-sm"
                  >
                    <ArrowUpLeft className="h-4 w-4" />
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate text-[16px] font-black text-[#0D2743]">
                      {lang === "ar" ? project.title_ar : project.title_en}
                    </h3>
                    <span className="shrink-0 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10.5px] font-bold text-[#52677F]">
                      {getCategoryTag(project.category)}
                    </span>
                  </div>

                  <p className="mt-1.5 line-clamp-1 text-[12.5px] font-medium text-[#52677F]">
                    {lang === "ar" ? project.summary_ar : project.summary_en}
                  </p>

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
                    <span className="inline-flex min-w-0 items-center gap-1 truncate text-[11px] font-bold text-[#70849A]">
                      {project.category === "mobile" ? (
                        <Smartphone className="h-3.5 w-3.5 shrink-0 text-[#1877B9]" />
                      ) : (
                        <Globe className="h-3.5 w-3.5 shrink-0 text-[#1877B9]" />
                      )}
                      <span className="truncate">{getMetaBadge(project)}</span>
                    </span>

                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#1877B9] px-3.5 py-1.5 text-[11.5px] font-bold text-white"
                    >
                      <span>{lang === "ar" ? "التفاصيل" : "View"}</span>
                      <ArrowLeft className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Smooth Progress Bar + Open Gallery Link */}
          <div className="mt-3 flex items-center justify-between gap-4">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-[#1877B9] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <button
              type="button"
              onClick={() => {
                const next = (activeSlide + 1) % featuredProjects.length;
                setActiveSlide(next);
                scrollCardInTrack(trackRef.current, next, dir);
              }}
              className="shrink-0 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-extrabold text-[#0D2743]"
            >
              {lang === "ar" ? "التالي" : "Next"}
            </button>

            <Link
              href="/portfolio"
              className="shrink-0 text-[12px] font-extrabold text-[#1877B9]"
            >
              {lang === "ar" ? "معرض الأعمال" : "Full Gallery"}
            </Link>
          </div>
        </div>

        {/* Desktop: Balanced 3-Column Visual Grid (9 rich cards per view) */}
        <div className="mt-7 hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.slice(0, 9).map((project, idx) => (
            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden rounded-[20px] border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#AFCDE3] hover:shadow-[0_8px_24px_rgba(13,39,67,0.12)]"
            >
              <Link href={`/portfolio/${project.slug}`} className="relative block aspect-[16/10] bg-[#F7FAFD]">
                <ProjectVisual project={project} compact />
                <span className="absolute top-3 start-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-black text-[#0D2743] shadow-xs">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="absolute top-3 end-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0D2743] text-white transition group-hover:bg-[#1877B9]">
                  <ArrowUpLeft className="h-4 w-4" />
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="truncate text-[17px] font-black text-[#0D2743] transition group-hover:text-[#1877B9]">
                    {lang === "ar" ? project.title_ar : project.title_en}
                  </h3>
                  <span className="shrink-0 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-bold text-[#52677F]">
                    {getCategoryTag(project.category)}
                  </span>
                </div>

                <p className="mt-1.5 line-clamp-1 text-[13px] font-medium text-[#52677F]">
                  {lang === "ar" ? project.summary_ar : project.summary_en}
                </p>

                <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <span className="inline-flex min-w-0 items-center gap-1.5 truncate text-[11.5px] font-bold text-[#70849A]">
                    {project.category === "mobile" ? (
                      <Smartphone className="h-3.5 w-3.5 shrink-0 text-[#1877B9]" />
                    ) : (
                      <Globe className="h-3.5 w-3.5 shrink-0 text-[#1877B9]" />
                    )}
                    <span className="truncate">{getMetaBadge(project)}</span>
                  </span>

                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F1F5F9] px-3.5 py-1.5 text-[12px] font-extrabold text-[#0D2743] transition group-hover:bg-[#1877B9] group-hover:text-white"
                  >
                    <span>{lang === "ar" ? "التفاصيل" : "View"}</span>
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-7 hidden justify-center md:flex">
          <Link href="/portfolio" className="button-secondary">
            <span>{lang === "ar" ? "استعرض المزيد في معرض الأعمال" : "Explore Full Portfolio"}</span>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
