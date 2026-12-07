"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { INITIAL_PORTFOLIO } from "@/lib/data/initialData";
import { ProjectCard } from "@/components/common/ProjectCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { DirectionalArrow } from "@/components/common/DirectionalArrow";
import { scrollCardInTrack } from "@/lib/utils/scrollCard";

const featuredSlugs = [
  "tog-pos",
  "deliver-it",
  "gear",
  "bub-book-your-beauty",
  "drralbayan",
  "edubridge",
];

export function ServicesOverview() {
  const { dir, t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const [mobileIdx, setMobileIdx] = useState(0);

  const projects = featuredSlugs
    .map((slug) => INITIAL_PORTFOLIO.find((item) => item.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const slideMobile = (next: number) => {
    const bounded = (next + projects.length) % projects.length;
    setMobileIdx(bounded);
    scrollCardInTrack(trackRef.current, bounded, dir);
  };

  const PrevIcon = dir === "rtl" ? ChevronRight : ChevronLeft;
  const NextIcon = dir === "rtl" ? ChevronLeft : ChevronRight;

  return (
    <section className="section-space border-b border-[#E2E2DC] bg-[#F7F7F4]">
      <div className="container-codely">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={t("أعمال مختارة", "Selected work")}
            title={t("منتجات حقيقية تعمل في قطاعات مختلفة.", "Real products built for day-to-day operations.")}
            body={t(
              "بدل عرض صور دعائية، كل بطاقة توضح الغرض التشغيلي للمشروع وروابطه الحية ودراسة الحالة الكاملة.",
              "Every card highlights the operational workflow behind the product, with live links and full case studies."
            )}
          />

          <div className="flex items-center justify-between gap-3 md:justify-end">
            <div className="flex items-center gap-1.5 md:hidden">
              <button
                type="button"
                onClick={() => slideMobile(mobileIdx - 1)}
                aria-label={t("المشروع السابق", "Previous project")}
                className="focus-ring grid h-9 w-9 place-items-center rounded-lg border border-[#D4D4CC] bg-white text-[#0B0F17]"
              >
                <PrevIcon className="h-4 w-4" />
              </button>
              <span dir="ltr" className="min-w-[42px] text-center font-mono text-xs font-semibold text-[#525B6C]">
                {String(mobileIdx + 1).padStart(2, "0")}/{String(projects.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => slideMobile(mobileIdx + 1)}
                aria-label={t("المشروع التالي", "Next project")}
                className="focus-ring grid h-9 w-9 place-items-center rounded-lg border border-[#D4D4CC] bg-white text-[#0B0F17]"
              >
                <NextIcon className="h-4 w-4" />
              </button>
            </div>

            <Link href="/portfolio" className="button-secondary group shrink-0">
              <span>{t(`كل الأعمال (${INITIAL_PORTFOLIO.length})`, `All work (${INITIAL_PORTFOLIO.length})`)}</span>
              <DirectionalArrow />
            </Link>
          </div>
        </div>

        {/* Mobile horizontal swipe slider to prevent long vertical wall */}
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
          className="scrollbar-none mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:hidden"
        >
          {projects.map((p) => (
            <div key={p.slug} className="w-[84vw] max-w-[340px] shrink-0 snap-start">
              <ProjectCard project={p} />
            </div>
          ))}
        </div>

        {/* Desktop & tablet balanced grid */}
        <div className="mt-10 hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
