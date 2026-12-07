"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe2, Menu, X } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { useQuickContact } from "@/lib/context/QuickContactContext";
import { DirectionalArrow } from "@/components/common/DirectionalArrow";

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
    ["/services", t("القدرات", "Capabilities")],
    ["/portfolio", t("الأعمال", "Work")],
    ["/about", t("عن Codely", "About")],
  ] as const;

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-150 ${
        scrolled
          ? "border-[#DFDFD8] bg-[#F7F7F4]/95 backdrop-blur-md"
          : "border-[#E5E5DE] bg-[#F7F7F4]/90 backdrop-blur-sm"
      }`}
    >
      <div className="container-codely flex h-[72px] items-center justify-between gap-5">
        <Link
          href="/"
          className="focus-ring inline-flex items-center rounded-lg bg-[#0B0F17] px-3 py-1.5"
          aria-label="Codely home"
        >
          <Image
            src="/codely-wordmark-transparent.png"
            alt="Codely"
            width={1125}
            height={390}
            priority
            className="h-[30px] w-auto object-contain sm:h-[32px]"
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map(([href, label]) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`focus-ring rounded-lg px-3.5 py-2 text-[13px] font-semibold transition-colors duration-150 ${
                  active
                    ? "bg-[#E8E8E1] text-[#0B0F17]"
                    : "text-[#525B6C] hover:bg-[#EFEFE9] hover:text-[#0B0F17]"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={toggleLanguage}
            className="focus-ring inline-flex h-10 items-center gap-2 rounded-lg border border-[#D4D4CC] bg-white px-3.5 text-xs font-semibold text-[#0B0F17] transition-colors hover:border-[#9CA3AF] hover:bg-[#EFEFE9]"
          >
            <Globe2 className="h-3.5 w-3.5 text-[#525B6C]" />
            {lang === "ar" ? "EN" : "عربي"}
          </button>
          <button
            type="button"
            onClick={() => openModal()}
            className="focus-ring group inline-flex h-10 items-center gap-2 rounded-lg bg-[#0B0F17] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#1D2638]"
          >
            <span>{t("استشارة سريعة", "Quick consult")}</span>
            <DirectionalArrow className="h-3.5 w-3.5" animate={false} />
          </button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleLanguage}
            className="focus-ring h-9 rounded-lg border border-[#D4D4CC] bg-white px-3 text-xs font-semibold text-[#0B0F17]"
          >
            {lang === "ar" ? "EN" : "AR"}
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="focus-ring grid h-9 w-9 place-items-center rounded-lg border border-[#D4D4CC] bg-white text-[#0B0F17] transition-colors hover:bg-[#EFEFE9]"
            aria-label="Menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#E2E2DC] bg-[#F7F7F4] px-5 py-4 lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1.5">
            {links.map(([href, label]) => {
              const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`rounded-lg border px-4 py-3 text-sm font-semibold transition-colors ${
                    active
                      ? "border-[#C9C9C1] bg-white text-[#0B0F17]"
                      : "border-transparent text-[#525B6C] hover:bg-white/70 hover:text-[#0B0F17]"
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
              className="mt-2 rounded-lg bg-[#0B0F17] px-4 py-3 text-center text-sm font-semibold text-white"
            >
              {t("استشارة سريعة", "Quick consult")}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
