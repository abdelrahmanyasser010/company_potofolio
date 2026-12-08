"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { BrandLogo } from "@/components/common/BrandLogo";

export function Navbar() {
  const { lang, toggleLanguage, t } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        setScrolled(window.scrollY > 8);
        const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = pageHeight > 0 ? (window.scrollY / pageHeight) * 100 : 0;
        setScrollProgress(Math.min(100, Math.max(0, progress)));
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  const links = [
    ["/", t("الرئيسية", "Home")],
    ["/services", t("خدماتنا", "Services")],
    ["/portfolio", t("أعمالنا", "Portfolio")],
    ["/about", t("من نحن", "About Us")],
  ] as const;

  return (
    <header
      className={`sticky top-0 z-50 border-b border-[#E3EAF1] transition-colors duration-200 ${
        scrolled
          ? "bg-white/95 shadow-[0_8px_24px_rgba(13,39,67,0.07)] backdrop-blur-xl"
          : "bg-white/90 backdrop-blur-md"
      }`}
    >
      <div className="container-codely mx-auto flex h-[66px] w-full max-w-7xl items-center justify-between gap-3 sm:h-[72px]">
        <Link href="/" className="focus-ring rounded-xl" aria-label="Codely home">
          <BrandLogo tone="dark" />
        </Link>

        <nav aria-label={lang === "ar" ? "التنقل الرئيسي" : "Main navigation"} className="hidden items-center gap-6 lg:flex">
          {links.map(([href, label]) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`focus-ring relative py-2 text-sm font-semibold transition-colors duration-150 ${
                  active ? "text-[#0D2743]" : "text-[#52677F] hover:text-[#126EB5]"
                }`}
              >
                {label}
                {active && <span className="absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-[#1877B9]" />}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={toggleLanguage}
            className="focus-ring inline-flex h-9 items-center justify-center rounded-lg border border-[#D8E3ED] bg-white px-3.5 text-xs font-bold text-[#0D2743] transition-all hover:-translate-y-0.5 hover:border-[#1877B9] hover:bg-[#F0F6FB] hover:shadow-[0_3px_0_rgba(13,39,67,0.4)] active:translate-y-px"
          >
            {lang === "ar" ? "EN" : "عربي"}
          </button>
          <Link href="/contact" className="button-primary h-10 px-5 text-xs">
            {t("ابدأ مشروعك", "Start a project")}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleLanguage}
            className="focus-ring h-9 rounded-lg border border-[#D8E3ED] bg-white px-3 text-xs font-bold text-[#0D2743] transition-all hover:-translate-y-0.5 hover:border-[#1877B9] hover:shadow-[0_3px_0_rgba(13,39,67,0.4)] active:translate-y-px"
          >
            {lang === "ar" ? "EN" : "AR"}
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="focus-ring grid h-10 w-10 place-items-center rounded-xl border border-[#D8E3ED] bg-white text-[#0D2743] transition-all hover:-translate-y-0.5 hover:border-[#1877B9] hover:bg-[#F0F6FB] hover:shadow-[0_3px_0_rgba(13,39,67,0.4)] active:translate-y-px"
            aria-label={lang === "ar" ? "القائمة" : "Menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        role="progressbar"
        aria-label={t("تقدم القراءة", "Page reading progress")}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress)}
        className="h-[3px] w-full overflow-hidden bg-[#EAF0F5]"
      >
        <div className="reading-progress-fill h-full" style={{ width: `${scrollProgress}%` }} />
      </div>

      {open && (
        <div className="animate-menu-in container-codely mx-auto pb-3 lg:hidden">
          <nav
            aria-label={lang === "ar" ? "قائمة الموقع" : "Site menu"}
            className="flex flex-col gap-1 rounded-2xl border border-[#D8E3ED] bg-white p-2 shadow-[0_12px_28px_rgba(13,39,67,0.1)]"
          >
            {links.map(([href, label]) => {
              const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-xl border px-4 py-3 text-sm font-bold transition-colors ${
                    active
                      ? "border-[#C8DDED] bg-[#F0F6FB] text-[#0D2743]"
                      : "border-transparent text-[#52677F] hover:border-[#D8E3ED] hover:bg-[#F7FAFD] hover:text-[#126EB5]"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
            <Link href="/contact" onClick={() => setOpen(false)} className="button-primary mt-1 w-full">
              {t("ابدأ مشروعك", "Start a project")}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
