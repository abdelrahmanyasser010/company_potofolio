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
      className={`sticky top-0 z-50 px-3 pb-1 pt-2 transition-colors duration-200 ${
        scrolled ? "bg-white/85 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className={`mx-auto flex h-[62px] w-full max-w-7xl items-center justify-between gap-4 rounded-full border-2 border-[#211A2E] bg-white px-4 shadow-[0_4px_0_#211a2e] transition-shadow sm:px-6 ${scrolled ? "shadow-[0_4px_0_#211a2e,0_12px_22px_rgba(33,26,46,0.08)]" : ""}`}>
        <Link href="/" className="focus-ring rounded-lg py-1" aria-label="Codely home">
          <BrandLogo tone="dark" />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map(([href, label]) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`focus-ring relative py-1 text-sm font-semibold transition-colors duration-150 ${
                  active ? "text-[#0E2346]" : "text-[#5B6B85] hover:text-[#0E2346]"
                }`}
              >
                {label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-[#1D4ED8]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={toggleLanguage}
            className="focus-ring inline-flex h-9 items-center justify-center rounded-full border-2 border-[#211A2E] bg-white px-3.5 text-xs font-bold text-[#211A2E] shadow-[0_2px_0_#211a2e] transition-all hover:-translate-y-0.5 hover:bg-[#D7FF59] hover:shadow-[0_3px_0_#211a2e]"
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
            className="focus-ring h-9 rounded-full border-2 border-[#211A2E] bg-white px-3 text-xs font-bold text-[#211A2E] shadow-[0_2px_0_#211a2e]"
          >
            {lang === "ar" ? "EN" : "AR"}
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="focus-ring grid h-9 w-9 place-items-center rounded-full border-2 border-[#211A2E] bg-[#EEE5FF] text-[#211A2E] shadow-[0_2px_0_#211a2e] transition-all hover:-translate-y-0.5 hover:bg-[#D7FF59]"
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div
        role="progressbar"
        aria-label={t("تقدم القراءة", "Page reading progress")}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress)}
        className="mx-auto mt-2 h-[5px] w-full max-w-7xl overflow-hidden rounded-full border border-[#211A2E] bg-[#EEE5FF]"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#7651ED] via-[#D58AFF] to-[#D7FF59] transition-[width] duration-75 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {open && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl border-2 border-[#211A2E] bg-white p-3 shadow-[5px_5px_0_#211a2e] lg:hidden">
          <nav className="flex flex-col gap-2">
            {links.map(([href, label]) => {
              const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`rounded-xl border-2 px-4 py-3 text-sm font-bold transition-colors ${
                    active
                      ? "border-[#211A2E] bg-[#D7FF59] text-[#211A2E]"
                      : "border-transparent text-[#5E576E] hover:border-[#211A2E] hover:bg-[#EEE5FF] hover:text-[#211A2E]"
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
