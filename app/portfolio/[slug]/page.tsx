"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, ExternalLink, Maximize2, Smartphone, X } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { INITIAL_PORTFOLIO } from "@/lib/data/initialData";
import { ProjectVisual } from "@/components/common/ProjectVisual";
import { DirectionalArrow } from "@/components/common/DirectionalArrow";

export default function ProjectCaseStudyPage() {
  const params = useParams<{ slug: string }>();
  const { dir, t } = useLanguage();
  const project = INITIAL_PORTFOLIO.find((item) => item.slug === params.slug);

  const [activeImage, setActiveImage] = useState<{
    src: string;
    title_ar: string;
    title_en: string;
    caption_ar: string;
    caption_en: string;
  } | null>(null);

  useEffect(() => {
    if (!activeImage) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveImage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeImage]);

  if (!project) notFound();

  const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;

  return (
    <div className="bg-[#F6F8FB]">
      {activeImage && (
        <div
          onClick={() => setActiveImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm md:p-10"
        >
          <button
            type="button"
            onClick={() => setActiveImage(null)}
            className="focus-ring absolute end-6 top-6 z-50 grid h-11 w-11 place-items-center rounded-lg border border-white/20 bg-[#0D2743] text-white transition-colors hover:bg-[#17305A]"
            aria-label="Close preview"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-6xl overflow-hidden rounded-xl border border-[#1E3A6A] bg-[#0D2743] text-white shadow-2xl"
          >
            <div className="relative aspect-[16/9] max-h-[72vh] w-full bg-black">
              <Image
                src={activeImage.src}
                alt={t(activeImage.title_ar, activeImage.title_en)}
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="border-t border-white/10 p-5 md:p-7">
              <h3 className="text-lg font-bold text-white">
                {t(activeImage.title_ar, activeImage.title_en)}
              </h3>
              <p className="mt-1.5 text-sm leading-6 text-slate-300">
                {t(activeImage.caption_ar, activeImage.caption_en)}
              </p>
            </div>
          </div>
        </div>
      )}

      <section data-reveal className="scroll-reveal border-b border-[#E4EAF1] bg-white">
        <div className="container-codely py-12 md:py-16 lg:py-20">
          <Link
            href="/portfolio"
            className="focus-ring inline-flex items-center gap-2 text-xs font-semibold text-[#4E5D78] transition-colors hover:text-[#0D2743]"
          >
            <BackIcon className="h-4 w-4" />
            {t("كل المشاريع", "All work")}
          </Link>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
            <div className="hero-content">
              <div className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1877B9]" />
                {t(project.eyebrow_ar, project.eyebrow_en)}
              </div>
              <h1 className="mt-4 text-3xl font-bold text-[#0D2743] sm:text-4xl md:text-5xl">
                {t(project.title_ar, project.title_en)}
              </h1>
              <p className="mt-5 text-sm leading-7 text-[#4E5D78] md:text-base">
                {t(project.summary_ar, project.summary_en)}
              </p>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {project.technologies.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[#E4EAF1] bg-[#F6F8FB] px-2.5 py-1 text-[11px] font-medium text-[#374151]"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {project.website && (
                  <a
                    href={project.website}
                    target="_blank"
                    rel="noreferrer"
                    className="button-primary"
                  >
                    <ExternalLink className="h-4 w-4" />
                    {t("زيارة الموقع الرسمي", "Visit official website")}
                  </a>
                )}

                {project.playStore && (
                  <a
                    href={project.playStore}
                    target="_blank"
                    rel="noreferrer"
                    className="button-secondary"
                  >
                    <Smartphone className="h-4 w-4" />
                    {project.playStoreCaptain
                      ? t("تطبيق الراكب (Google Play)", "Rider App (Google Play)")
                      : t("تحميل التطبيق (Google Play)", "Download App (Google Play)")}
                  </a>
                )}

                {project.playStoreCaptain && (
                  <a
                    href={project.playStoreCaptain}
                    target="_blank"
                    rel="noreferrer"
                    className="button-secondary"
                  >
                    <Smartphone className="h-4 w-4" />
                    {t("تطبيق الكابتن (Google Play)", "Captain App (Google Play)")}
                  </a>
                )}

                {project.appStore && (
                  <a
                    href={project.appStore}
                    target="_blank"
                    rel="noreferrer"
                    className="button-secondary"
                  >
                    <Smartphone className="h-4 w-4" />
                    {t("تحميل من App Store", "Download on App Store")}
                  </a>
                )}
              </div>
            </div>

            <div
              className={`overflow-hidden rounded-xl border border-[#DCE5F0] ${
                project.frameTone === "dark" ? "bg-[#0F172A]" : "bg-[#F7FAFD]"
              }`}
            >
              <ProjectVisual project={project} />
            </div>
          </div>
        </div>
      </section>

      <section data-reveal="right" className="scroll-reveal section-space border-b border-[#E4EAF1] bg-[#F6F8FB]">
        <div className="container-codely grid gap-8 lg:grid-cols-[.42fr_1fr]">
          <div className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#4E5D78]">
            01 / {t("التحدي", "The challenge")}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[#0D2743] sm:text-3xl">
              {t("ما الذي كان يحتاج حلًا؟", "What needed to be solved?")}
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[#4E5D78] md:text-base">
              {t(project.challenge_ar, project.challenge_en)}
            </p>
          </div>
        </div>
      </section>

      <section data-reveal="left" className="scroll-reveal section-space border-b border-[#E4EAF1] bg-white">
        <div className="container-codely grid gap-8 lg:grid-cols-[.42fr_1fr]">
          <div className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#4E5D78]">
            02 / {t("الحل", "The approach")}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[#0D2743] sm:text-3xl">
              {t("كيف تم تنفيذ المنتج؟", "How was the product built?")}
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[#4E5D78] md:text-base">
              {t(project.solution_ar, project.solution_en)}
            </p>
            <div className="mt-8 grid gap-3 md:grid-cols-2">
              {t(project.highlights_ar, project.highlights_en).map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-lg border border-[#E4EAF1] bg-[#F6F8FB] px-4 py-3 text-xs font-semibold text-[#0D2743]"
                >
                  <Check className="h-4 w-4 shrink-0 text-[#1877B9]" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {project.gallery?.length ? (
        <section data-reveal className="scroll-reveal section-space border-b border-[#E4EAF1] bg-[#F6F8FB]">
          <div className="container-codely">
            <div className="grid gap-8 lg:grid-cols-[.42fr_1fr]">
              <div className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#4E5D78]">
                03 / {t("داخل المنتج", "Inside the product")}
              </div>
              <div>
                <h2 className="max-w-3xl text-2xl font-bold text-[#0D2743] sm:text-3xl">
                  {t(project.galleryTitle_ar ?? "لقطات من المنتج", project.galleryTitle_en ?? "Product views")}
                </h2>
                {(project.galleryIntro_ar || project.galleryIntro_en) && (
                  <p className="mt-4 max-w-3xl text-sm leading-7 text-[#4E5D78] md:text-base">
                    {t(project.galleryIntro_ar ?? "", project.galleryIntro_en ?? "")}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {project.gallery.map((item, index) => (
                <figure
                  key={item.src}
                  data-reveal
                  style={{ transitionDelay: `${Math.min(index, 5) * 65}ms` }}
                  className={`scroll-reveal group overflow-hidden rounded-xl border border-[#E4EAF1] bg-white transition-all hover:-translate-y-0.5 hover:border-[#BCC8DA] hover:shadow-[0_6px_20px_rgba(13,39,67,0.1)] ${
                    index === 0 || index === 6 ? "md:col-span-2" : ""
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveImage(item)}
                    aria-label={`${t(item.title_ar, item.title_en)} — ${t("انقر للتكبير والتفاصيل", "Click to enlarge")}`}
                    className={`focus-ring relative block w-full overflow-hidden ${
                      project.frameTone === "dark" ? "bg-[#0F172A]" : "bg-[#F7FAFD]"
                    } ${
                      index === 0 || index === 6 ? "aspect-[16/8.5]" : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={t(item.title_ar, item.title_en)}
                      fill
                      sizes={
                        index === 0 || index === 6
                          ? "(max-width: 768px) 100vw, 85vw"
                          : "(max-width: 768px) 100vw, 43vw"
                      }
                      className="object-contain p-2 sm:p-3"
                    />
                    <span className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 rounded-md border border-[#DCE5F0] bg-white/95 px-3 py-1.5 text-[11px] font-bold text-[#0D2743] shadow-sm">
                      <Maximize2 className="h-3 w-3" />
                      {t("تكبير", "Enlarge")}
                    </span>
                  </button>
                  <figcaption className="grid gap-2 border-t border-[#E4EAF1] p-5 md:grid-cols-[.45fr_1fr] md:gap-6">
                    <div className="text-sm font-bold text-[#0D2743]">
                      {t(item.title_ar, item.title_en)}
                    </div>
                    <p className="text-xs leading-6 text-[#4E5D78]">
                      {t(item.caption_ar, item.caption_en)}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section data-reveal className="scroll-reveal section-space bg-[#F6F8FB]">
        <div className="container-codely">
          <div className="rounded-2xl border border-[#1B355F] bg-[#0D2743] p-8 text-white md:p-12">
            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
              {t("مشروع مشابه؟", "Building something similar?")}
            </div>
            <div className="mt-3 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h2 className="max-w-2xl text-2xl font-bold text-white sm:text-3xl">
                {t(
                  "احكِ لنا عن التشغيل والمشكلة، ونرتب جلسة لتحديد النطاق.",
                  "Tell us about your workflow and goals, and we will scope the first milestone."
                )}
              </h2>
              <Link
                href="/contact"
                className="focus-ring group inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-[#0D2743] transition-colors hover:bg-slate-200"
              >
                <span>{t("ابدأ مشروعًا", "Start a project")}</span>
                <DirectionalArrow />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
