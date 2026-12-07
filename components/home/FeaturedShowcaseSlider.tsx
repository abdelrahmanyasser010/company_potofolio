"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ExternalLink, MapPin, Smartphone } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { INITIAL_PORTFOLIO } from "@/lib/data/initialData";
import { ProjectVisual } from "@/components/common/ProjectVisual";
import { DirectionalArrow } from "@/components/common/DirectionalArrow";

const flagshipSlugs = [
  "tog-pos",
  "hogga",
  "deliver-it",
  "a2-store",
  "bub-book-your-beauty",
];

export function FeaturedShowcaseSlider() {
  const { dir, t } = useLanguage();
  const [index, setIndex] = useState(0);

  const items = flagshipSlugs
    .map((slug) => INITIAL_PORTFOLIO.find((item) => item.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const current = items[index] ?? items[0];
  if (!current) return null;

  const PrevIcon = dir === "rtl" ? ChevronRight : ChevronLeft;
  const NextIcon = dir === "rtl" ? ChevronLeft : ChevronRight;

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  return (
    <section className="section-space border-b border-[#E4EAF1] bg-white">
      <div className="container-codely">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
              {t("مشاريع نعتز بها", "Featured launches")}
            </div>
            <h2 className="mt-2.5 text-2xl font-bold text-[#0E2346] sm:text-3xl md:text-4xl">
              {t("منتجات حيّة تعمل في الأسواق العربية.", "Live apps and systems across Egypt & the Gulf.")}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label={t("المشروع السابق", "Previous showcase")}
              className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-[#D4DCE6] bg-white text-[#0E2346] transition-colors hover:border-[#94A3B8] hover:bg-[#F6F8FB]"
            >
              <PrevIcon className="h-4 w-4" />
            </button>
            <span dir="ltr" className="min-w-[48px] text-center font-mono text-xs font-bold text-[#334155]">
              {String(index + 1).padStart(2, "0")}/{String(items.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={next}
              aria-label={t("المشروع التالي", "Next showcase")}
              className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-[#D4DCE6] bg-white text-[#0E2346] transition-colors hover:border-[#94A3B8] hover:bg-[#F6F8FB]"
            >
              <NextIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        <article className="overflow-hidden rounded-3xl border border-[#DCE5F0] bg-white p-5 shadow-[0_12px_36px_rgba(15,23,42,0.05)] sm:p-8 lg:p-10">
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

        <div className="scrollbar-none mt-5 flex items-center justify-start gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center">
          {items.map((item, idx) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setIndex(idx)}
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
      </div>
    </section>
  );
}
