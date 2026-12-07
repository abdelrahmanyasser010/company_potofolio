"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { INITIAL_PORTFOLIO } from "@/lib/data/initialData";
import { ProjectCard } from "@/components/common/ProjectCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { DirectionalArrow } from "@/components/common/DirectionalArrow";
import { scrollCardInTrack } from "@/lib/utils/scrollCard";

type HomeTab = "all" | "mobile" | "web" | "business";

const TAB_SLUGS: Record<HomeTab, string[]> = {
  all: ["muthamin", "roadik", "fix365-kuwait", "aksaty", "medskai", "drralbayan"],
  mobile: ["hogga", "muthamin", "bub-book-your-beauty", "zone-services", "my-fanni", "roadik"],
  web: ["a2-store", "drralbayan", "dion-derma", "fix365-kuwait", "hiring-cnc", "innobridge"],
  business: ["tog-pos", "deliver-it", "aksaty", "jahez-erp", "factory-hr", "fatoora-lite"],
};

export function ServicesOverview() {
  const { dir, t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<HomeTab>("all");
  const [mobileIdx, setMobileIdx] = useState(0);

  const tabs: { id: HomeTab; label: string }[] = [
    { id: "all", label: t("مختارات متنوعة", "Highlights") },
    { id: "mobile", label: t("تطبيقات الجوال", "Mobile Apps") },
    { id: "web", label: t("المتاجر والمواقع", "Stores & Web") },
    { id: "business", label: t("أنظمة ERP وPOS", "ERP & POS") },
  ];

  const projects = useMemo(
    () =>
      TAB_SLUGS[activeTab]
        .map((slug) => INITIAL_PORTFOLIO.find((item) => item.slug === slug))
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [activeTab]
  );

  const selectTab = (tab: HomeTab) => {
    setActiveTab(tab);
    setMobileIdx(0);
    if (trackRef.current) trackRef.current.scrollLeft = 0;
  };

  const slideMobile = (next: number) => {
    const bounded = (next + projects.length) % projects.length;
    setMobileIdx(bounded);
    scrollCardInTrack(trackRef.current, bounded, dir);
  };

  const PrevIcon = dir === "rtl" ? ChevronRight : ChevronLeft;
  const NextIcon = dir === "rtl" ? ChevronLeft : ChevronRight;

  return (
    <section className="section-space border-b border-[#E4EAF1] bg-[#F6F8FB]">
      <div className="container-codely">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={t("أعمالنا حسب التخصص", "Work by category")}
            title={t("معرض مشاريع منظم لكل قطاع.", "Organized portfolio across mobile, web, and enterprise.")}
            body={t(
              "اختر القسم الأقرب لمشروعك لمشاهدة تطبيقات الجوال المنشورة على المتاجر، المتاجر الإلكترونية، وأنظمة الإدارة.",
              "Filter by product track to explore our live store apps, e-commerce websites, and cloud operations platforms."
            )}
          />

          <Link href="/portfolio" className="button-secondary group shrink-0">
            <span>{t(`كل الأعمال (${INITIAL_PORTFOLIO.length})`, `All projects (${INITIAL_PORTFOLIO.length})`)}</span>
            <DirectionalArrow />
          </Link>
        </div>

        {/* Clean category tabs + mobile arrows */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
          <div className="scrollbar-none flex items-center gap-2 overflow-x-auto pb-1">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => selectTab(tab.id)}
                  className={`focus-ring shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                    active
                      ? "bg-[#0E2346] text-white shadow-sm"
                      : "border border-[#D4DCE6] bg-white text-[#334155] hover:border-[#94A3B8] hover:text-[#0E2346]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 md:hidden">
            <button
              type="button"
              onClick={() => slideMobile(mobileIdx - 1)}
              aria-label={t("المشروع السابق", "Previous project")}
              className="focus-ring grid h-9 w-9 place-items-center rounded-lg border border-[#D4DCE6] bg-white text-[#0E2346]"
            >
              <PrevIcon className="h-4 w-4" />
            </button>
            <span dir="ltr" className="min-w-[42px] text-center font-mono text-xs font-bold text-[#334155]">
              {String(mobileIdx + 1).padStart(2, "0")}/{String(projects.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => slideMobile(mobileIdx + 1)}
              aria-label={t("المشروع التالي", "Next project")}
              className="focus-ring grid h-9 w-9 place-items-center rounded-lg border border-[#D4DCE6] bg-white text-[#0E2346]"
            >
              <NextIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile horizontal swipe slider */}
        <div
          ref={trackRef}
          onScroll={() => {
            const track = trackRef.current;
            const first = track?.firstElementChild as HTMLElement | null;
            if (!track || !first) return;
            const step = first.offsetWidth + 16;
            const idx = Math.min(projects.length - 1, Math.max(0, Math.round(Math.abs(track.scrollLeft) / step)));
            if (idx !== mobileIdx) setMobileIdx(idx);
          }}
          className="scrollbar-none mt-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 md:hidden"
        >
          {projects.map((p) => (
            <div key={p.slug} className="w-[78vw] max-w-[300px] shrink-0 snap-start">
              <ProjectCard project={p} />
            </div>
          ))}
        </div>

        {/* Desktop & tablet balanced 3x2 grid */}
        <div className="mt-8 hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
