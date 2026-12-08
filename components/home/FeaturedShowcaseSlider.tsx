"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ExternalLink, MapPin, Smartphone } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { INITIAL_PORTFOLIO } from "@/lib/data/initialData";
import { ProjectVisual } from "@/components/common/ProjectVisual";
import { DirectionalArrow } from "@/components/common/DirectionalArrow";
import { scrollCardInTrack } from "@/lib/utils/scrollCard";

const flagshipSlugs = [
  "tog-pos",
  "hogga",
  "deliver-it",
  "a2-store",
  "bub-book-your-beauty",
];

export function FeaturedShowcaseSlider() {
  const { dir, t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const items = flagshipSlugs
    .map((slug) => INITIAL_PORTFOLIO.find((item) => item.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const current = items[index] ?? items[0];
  if (!current) return null;

  const PrevIcon = dir === "rtl" ? ChevronRight : ChevronLeft;
  const NextIcon = dir === "rtl" ? ChevronLeft : ChevronRight;

  const goTo = (nextIdx: number) => {
    const bounded = (nextIdx + items.length) % items.length;
    setIndex(bounded);
    scrollCardInTrack(trackRef.current, bounded, dir);
  };

  return (
    <section id="portfolio" className="section-space border-b border-[#E4EAF1] bg-white">
      <div className="container-codely">
        <div className="mb-6 flex flex-col items-start justify-between gap-4 md:mb-10 md:flex-row md:items-end">
          <div>
            <div className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
              {t("نماذج مختارة من أعمالنا", "Selected case studies")}
            </div>
            <h2 className="mt-2 text-2xl font-bold text-[#0E2346] sm:text-3xl md:text-4xl">
              {t("مشروعات حقيقية، من التحدي إلى الحل.", "Real projects, from challenge to solution.")}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#526074]">
              {t(
                "دي عينة مختارة من دراسات الحالة. تقدر تشوف باقي المشروعات المعروضة في ملف الأعمال.",
                "A selection of case studies. Browse the full portfolio to see all projects currently showcased."
              )}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label={t("المشروع السابق", "Previous showcase")}
              className="focus-ring grid h-9 w-9 place-items-center rounded-full border border-[#D4DCE6] bg-white text-[#0E2346] transition-colors hover:border-[#94A3B8] hover:bg-[#F6F8FB] md:h-10 md:w-10"
            >
              <PrevIcon className="h-4 w-4" />
            </button>
            <span dir="ltr" className="min-w-[46px] text-center font-mono text-xs font-bold text-[#334155]">
              {String(index + 1).padStart(2, "0")}/{String(items.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label={t("المشروع التالي", "Next showcase")}
              className="focus-ring grid h-9 w-9 place-items-center rounded-full border border-[#D4DCE6] bg-white text-[#0E2346] transition-colors hover:border-[#94A3B8] hover:bg-[#F6F8FB] md:h-10 md:w-10"
            >
              <NextIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile horizontal case study slider */}
        <div
          ref={trackRef}
          onScroll={() => {
            const track = trackRef.current;
            const first = track?.firstElementChild as HTMLElement | null;
            if (!track || !first) return;
            const step = first.offsetWidth + 14;
            const idx = Math.min(items.length - 1, Math.max(0, Math.round(Math.abs(track.scrollLeft) / step)));
            if (idx !== index) setIndex(idx);
          }}
          className="scrollbar-none flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 md:hidden"
        >
          {items.map((item, idx) => (
            <article
              key={item.slug}
              className="flex w-[84vw] max-w-[325px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#DCE5F0] bg-white shadow-[0_6px_20px_rgba(15,23,42,0.05)]"
            >
              <Link href={`/portfolio/${item.slug}`} className="focus-ring relative aspect-[16/10] w-full overflow-hidden border-b border-[#E6EBF2]">
                <ProjectVisual project={item} compact />
                <span
                  dir="ltr"
                  className="pointer-events-none absolute top-3 start-3 rounded-full bg-[#0E2346]/85 px-2.5 py-0.5 font-mono text-[10px] font-bold text-white"
                >
                  {String(idx + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                  <span className="truncate text-[#1D4ED8]">{t(item.eyebrow_ar, item.eyebrow_en)}</span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-[#475569]">
                    <MapPin className="h-3 w-3" />
                    {t(item.country_ar || "مصر والخليج", item.country_en || "Egypt & Gulf")}
                  </span>
                </div>

                <h3 className="mt-1.5 text-lg font-bold text-[#0E2346]">{t(item.title_ar, item.title_en)}</h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-[#334155]">
                  {t(item.summary_ar, item.summary_en)}
                </p>

                <div className="mt-3 space-y-2 border-t border-[#EEF2F7] pt-3">
                  <p className="line-clamp-2 text-[11px] leading-5 text-[#475569]">
                    <span className="font-bold text-[#0E2346]">{t("التحدي: ", "Challenge: ")}</span>
                    {t(item.challenge_ar, item.challenge_en)}
                  </p>
                  <p className="line-clamp-2 text-[11px] leading-5 text-[#475569]">
                    <span className="font-bold text-[#0E2346]">{t("الحل: ", "Solution: ")}</span>
                    {t(item.solution_ar, item.solution_en)}
                  </p>
                </div>

                <div className="mt-auto flex items-center gap-2 pt-4">
                  <Link href={`/portfolio/${item.slug}`} className="button-primary h-9 flex-1 px-3 text-xs">
                    <span>{t("التفاصيل", "Details")}</span>
                    <DirectionalArrow className="h-3.5 w-3.5" />
                  </Link>

                  {item.website && (
                    <a
                      href={item.website}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={t("زيارة الموقع", "Visit site")}
                      className="button-secondary h-9 px-3 text-xs"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>{t("الموقع", "Site")}</span>
                    </a>
                  )}

                  {(item.playStore || item.appStore) && !item.website && (
                    <a
                      href={item.playStore || item.appStore}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={t("المتجر", "Store")}
                      className="button-secondary h-9 px-3 text-xs"
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                      <span>{t("المتجر", "Store")}</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Desktop split editorial card */}
        <div className="hidden md:block">
          <article className="overflow-hidden rounded-3xl border border-[#DCE5F0] bg-white p-8 shadow-[0_12px_36px_rgba(15,23,42,0.05)] lg:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-[1.08fr_.92fr] lg:gap-10">
              <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#E4EAF1]">
                <ProjectVisual project={current} />
              </div>

              <div className="flex flex-col">
                <div>
                  <div className="text-xs font-bold text-[#1D4ED8]">
                    {t(current.eyebrow_ar, current.eyebrow_en)}
                  </div>
                  <h3 className="mt-1.5 text-2xl font-bold text-[#0E2346] sm:text-3xl">
                    {t(current.title_ar, current.title_en)}
                  </h3>
                </div>

                <p className="mt-4 text-sm leading-7 text-[#334155] md:text-[15px]">
                  {t(current.summary_ar, current.summary_en)}
                </p>

                <div className="mt-4 grid gap-3 rounded-xl border border-[#E4EAF1] bg-[#F8FAFC] p-4 text-xs leading-6 text-[#475569] sm:grid-cols-2">
                  <p>
                    <span className="font-bold text-[#0E2346]">{t("التحدي", "Challenge")}</span>
                    <br />
                    {t(current.challenge_ar, current.challenge_en)}
                  </p>
                  <p>
                    <span className="font-bold text-[#0E2346]">{t("ما بنيناه", "What we built")}</span>
                    <br />
                    {t(current.solution_ar, current.solution_en)}
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-[#E4EAF1] bg-[#F8FAFC] p-3.5 text-xs">
                  <div>
                    <div className="text-[11px] font-medium text-[#475569]">{t("السوق / الدولة", "Market")}</div>
                    <div className="mt-1 inline-flex items-center gap-1 font-bold text-[#0E2346]">
                      <MapPin className="h-3.5 w-3.5 text-[#1D4ED8]" />
                      {t(current.country_ar || "مصر والخليج", current.country_en || "Egypt & Gulf")}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-[#475569]">{t("نوع المشروع", "Category")}</div>
                    <div className="mt-1 font-bold text-[#0E2346]">
                      {current.category === "business"
                        ? t("نظام أعمال وإدارة", "Business System")
                        : current.category === "mobile"
                          ? t("تطبيق جوال", "Mobile App")
                          : t("متجر / منصة ويب", "Web & Storefront")}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {current.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#E4EAF1] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#334155]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#EEF2F7] pt-5">
                  <Link href={`/portfolio/${current.slug}`} className="button-primary group">
                    <span>{t("تفاصيل المشروع", "View case study")}</span>
                    <DirectionalArrow />
                  </Link>

                  {current.website && (
                    <a href={current.website} target="_blank" rel="noreferrer" className="button-secondary">
                      <ExternalLink className="h-4 w-4" />
                      <span>{t("زيارة الموقع", "Live site")}</span>
                    </a>
                  )}

                  {current.playStore && (
                    <a href={current.playStore} target="_blank" rel="noreferrer" className="button-secondary">
                      <Smartphone className="h-4 w-4" />
                      <span>Google Play</span>
                    </a>
                  )}

                  {current.appStore && (
                    <a href={current.appStore} target="_blank" rel="noreferrer" className="button-secondary">
                      <Smartphone className="h-4 w-4" />
                      <span>App Store</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {items.map((item, idx) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => goTo(idx)}
                className={`focus-ring shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  idx === index
                    ? "bg-[#0E2346] text-white"
                    : "border border-[#DCE3ED] bg-white text-[#334155] hover:border-[#94A3B8] hover:text-[#0E2346]"
                }`}
              >
                {t(item.title_ar, item.title_en)}
              </button>
            ))}
          </div>
          <div className="mt-5 text-center">
            <Link href="/portfolio" className="button-secondary">
              <span>
                {t(
                  `اعرض كل المشروعات المعروضة (${INITIAL_PORTFOLIO.length})`,
                  `Browse all ${INITIAL_PORTFOLIO.length} showcased projects`
                )}
              </span>
              <DirectionalArrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
