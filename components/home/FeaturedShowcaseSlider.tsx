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
  "drralbayan",
  "gear",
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

  const getExternalLinks = (item: (typeof items)[number]) => [
    ...(item.website
      ? [{ key: "website", href: item.website, label: t("الموقع", "Website"), Icon: ExternalLink }]
      : []),
    ...(item.playStore
      ? [{ key: "playStore", href: item.playStore, label: "Google Play", Icon: Smartphone }]
      : []),
    ...(item.playStoreCaptain
      ? [{ key: "playStoreCaptain", href: item.playStoreCaptain, label: t("تطبيق السائق", "Driver app"), Icon: Smartphone }]
      : []),
    ...(item.appStore
      ? [{ key: "appStore", href: item.appStore, label: "App Store", Icon: Smartphone }]
      : []),
  ];

  const PrevIcon = dir === "rtl" ? ChevronRight : ChevronLeft;
  const NextIcon = dir === "rtl" ? ChevronLeft : ChevronRight;

  const goTo = (nextIdx: number) => {
    const bounded = (nextIdx + items.length) % items.length;
    setIndex(bounded);
    scrollCardInTrack(trackRef.current, bounded, dir);
  };

  return (
    <section id="portfolio" data-reveal className="section-space scroll-reveal border-b border-[#D8E3ED] bg-[#F7F9FC]">
      <div className="container-codely">
        <div className="mb-6 flex flex-col items-start justify-between gap-4 md:mb-10 md:flex-row md:items-end">
          <div>
            <div className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1877B9]" />
              {t("نماذج مختارة من أعمالنا", "Selected case studies")}
            </div>
            <h2 className="mt-2 text-2xl font-bold text-[#0D2743] sm:text-3xl md:text-4xl">
              {t("مشروعات حقيقية، من التحدي إلى الحل.", "Real projects, from challenge to solution.")}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#52677F]">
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
              className="focus-ring grid h-9 w-9 place-items-center rounded-xl border border-[#D8E3ED] bg-white text-[#0D2743] transition-all hover:-translate-y-0.5 hover:border-[#1877B9] hover:bg-[#F0F6FB] hover:shadow-[0_3px_0_rgba(13,39,67,0.45)] active:translate-y-px md:h-10 md:w-10"
            >
              <PrevIcon className="h-4 w-4" />
            </button>
            <span dir="ltr" className="min-w-[46px] text-center font-mono text-xs font-bold text-[#3E5268]">
              {String(index + 1).padStart(2, "0")}/{String(items.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label={t("المشروع التالي", "Next showcase")}
              className="focus-ring grid h-9 w-9 place-items-center rounded-xl border border-[#D8E3ED] bg-white text-[#0D2743] transition-all hover:-translate-y-0.5 hover:border-[#1877B9] hover:bg-[#F0F6FB] hover:shadow-[0_3px_0_rgba(13,39,67,0.45)] active:translate-y-px md:h-10 md:w-10"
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
              data-reveal
              style={{ transitionDelay: `${Math.min(idx, 3) * 65}ms` }}
              className="scroll-reveal group flex w-full max-w-none shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#D8E3ED] bg-white shadow-[0_10px_28px_rgba(13,39,67,0.08)] transition-all duration-300 active:scale-[0.995]"
            >
              <Link href={`/portfolio/${item.slug}`} className="focus-ring relative aspect-[16/10] w-full overflow-hidden border-b border-[#D8E3ED]">
                <ProjectVisual project={item} compact />
                <span
                  dir="ltr"
                  className="pointer-events-none absolute top-3 start-3 rounded-lg bg-[#0D2743] px-2.5 py-1 font-mono text-[10px] font-bold text-white"
                >
                  {String(idx + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                  <span className="truncate text-[#1877B9]">{t(item.eyebrow_ar, item.eyebrow_en)}</span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-[#52677F]">
                    <MapPin className="h-3 w-3" />
                    {t(item.country_ar || "مصر والخليج", item.country_en || "Egypt & Gulf")}
                  </span>
                </div>

                <h3 className="mt-1.5 text-lg font-bold text-[#0D2743]">{t(item.title_ar, item.title_en)}</h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-[#3E5268]">
                  {t(item.summary_ar, item.summary_en)}
                </p>

                <div className="mt-3 space-y-2 border-t border-[#D8E3ED] pt-3">
                  <p className="line-clamp-2 text-[11px] leading-5 text-[#52677F]">
                    <span className="font-bold text-[#0D2743]">{t("التحدي: ", "Challenge: ")}</span>
                    {t(item.challenge_ar, item.challenge_en)}
                  </p>
                  <p className="line-clamp-2 text-[11px] leading-5 text-[#52677F]">
                    <span className="font-bold text-[#0D2743]">{t("الحل: ", "Solution: ")}</span>
                    {t(item.solution_ar, item.solution_en)}
                  </p>
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
                  <Link href={`/portfolio/${item.slug}`} className="button-primary h-9 flex-1 px-3 text-xs">
                    <span>{t("التفاصيل", "Details")}</span>
                    <DirectionalArrow className="h-3.5 w-3.5" />
                  </Link>
                  {getExternalLinks(item).map(({ key, href, label, Icon }) => (
                    <a
                      key={key}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className="button-secondary h-9 px-3 text-xs"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Desktop split editorial card */}
        <div className="hidden md:block">
          <article key={current.slug} className="animate-showcase-in overflow-hidden rounded-3xl border border-[#D8E3ED] bg-white p-8 shadow-[0_18px_42px_rgba(13,39,67,0.08)] lg:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-[1.08fr_.92fr] lg:gap-10">
              <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#D8E3ED]">
                <ProjectVisual project={current} />
              </div>

              <div className="flex flex-col">
                <div>
                  <div className="text-xs font-bold text-[#1877B9]">
                    {t(current.eyebrow_ar, current.eyebrow_en)}
                  </div>
                  <h3 className="mt-1.5 text-2xl font-bold text-[#0D2743] sm:text-3xl">
                    {t(current.title_ar, current.title_en)}
                  </h3>
                </div>

                <p className="mt-4 text-sm leading-7 text-[#3E5268] md:text-[15px]">
                  {t(current.summary_ar, current.summary_en)}
                </p>

                <div className="mt-4 grid gap-3 rounded-xl border border-[#D8E3ED] bg-[#F7FAFD] p-4 text-xs leading-6 text-[#52677F] sm:grid-cols-2">
                  <p>
                    <span className="font-bold text-[#0D2743]">{t("التحدي", "Challenge")}</span>
                    <br />
                    {t(current.challenge_ar, current.challenge_en)}
                  </p>
                  <p>
                    <span className="font-bold text-[#0D2743]">{t("ما بنيناه", "What we built")}</span>
                    <br />
                    {t(current.solution_ar, current.solution_en)}
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-[#D8E3ED] bg-[#F0F6FB] p-3.5 text-xs">
                  <div>
                    <div className="text-[11px] font-medium text-[#52677F]">{t("السوق / الدولة", "Market")}</div>
                    <div className="mt-1 inline-flex items-center gap-1 font-bold text-[#0D2743]">
                      <MapPin className="h-3.5 w-3.5 text-[#1877B9]" />
                      {t(current.country_ar || "مصر والخليج", current.country_en || "Egypt & Gulf")}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-[#52677F]">{t("نوع المشروع", "Category")}</div>
                    <div className="mt-1 font-bold text-[#0D2743]">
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
                      className="rounded-full border border-[#0D2743] bg-[#DFEAF3] px-2.5 py-1 text-[11px] font-bold text-[#0D2743]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#E5ECF2] pt-5">
                  <Link href={`/portfolio/${current.slug}`} className="button-primary group">
                    <span>{t("تفاصيل المشروع", "View case study")}</span>
                    <DirectionalArrow />
                  </Link>

                  {getExternalLinks(current).map(({ key, href, label, Icon }) => (
                    <a key={key} href={href} target="_blank" rel="noreferrer" className="button-secondary">
                      <Icon className="h-4 w-4" />
                      <span>{label}</span>
                    </a>
                  ))}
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
                className={`focus-ring shrink-0 rounded-lg border px-3.5 py-1.5 text-xs font-bold transition-all hover:-translate-y-0.5 hover:shadow-[0_3px_0_rgba(13,39,67,0.35)] active:translate-y-px ${
                  idx === index
                    ? "border-[#AFCDE3] bg-[#EAF3FA] text-[#0D2743]"
                    : "border-[#D8E3ED] bg-white text-[#52677F] hover:bg-[#F0F5F9]"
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
