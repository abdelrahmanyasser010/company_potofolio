"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { useQuickContact } from "@/lib/context/QuickContactContext";
import { BrandLogo } from "@/components/common/BrandLogo";

export function Navbar() {
  const { lang, toggleLanguage, t } = useLanguage();
  const { openModal } = useQuickContact();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const links = [
    ["/", t("الرئيسية", "Home")],
    ["/services", t("خدماتنا", "Services")],
    ["/portfolio", t("أعمالنا", "Portfolio")],
    ["/about", t("من نحن", "About Us")],
  ] as const;

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-150 ${
        scrolled
          ? "border-[#E4EAF1] bg-white/95 backdrop-blur-md"
          : "border-[#EEF2F7] bg-white/90 backdrop-blur-sm"
      }`}
    >
      <div className="container-codely flex h-[70px] items-center justify-between gap-4">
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

        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={toggleLanguage}
            className="focus-ring inline-flex h-9 items-center justify-center rounded-full border border-[#DCE3ED] bg-white px-3.5 text-xs font-semibold text-[#0E2346] transition-colors hover:border-[#94A3B8] hover:bg-[#F6F8FB]"
          >
            {lang === "ar" ? "EN" : "عربي"}
          </button>
          <button
            type="button"
            onClick={() => openModal()}
            className="focus-ring inline-flex h-10 items-center justify-center rounded-full bg-[#0E2346] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#163466]"
          >
            {t("احصل على استشارة", "Get consultation")}
          </button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleLanguage}
            className="focus-ring h-9 rounded-lg border border-[#DCE3ED] bg-white px-3 text-xs font-semibold text-[#0E2346]"
          >
            {lang === "ar" ? "EN" : "AR"}
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="focus-ring grid h-9 w-9 place-items-center rounded-lg border border-[#DCE3ED] bg-white text-[#0E2346] transition-colors hover:bg-[#F6F8FB]"
            aria-label="Menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#E4EAF1] bg-white px-5 py-4 lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1.5">
            {links.map(([href, label]) => {
              const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-[#F1F5F9] text-[#0E2346]"
                      : "text-[#4E5D78] hover:bg-[#F6F8FB] hover:text-[#0E2346]"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openModal();
              }}
              className="mt-2 rounded-lg bg-[#0E2346] px-4 py-3 text-center text-sm font-semibold text-white"
            >
              {t("احصل على استشارة", "Get consultation")}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
