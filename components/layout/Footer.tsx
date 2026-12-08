"use client";

import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { COMPANY_INFO } from "@/lib/data/initialData";
import { BrandLogo } from "@/components/common/BrandLogo";
import { DirectionalArrow } from "@/components/common/DirectionalArrow";

export function Footer() {
  const { dir, t } = useLanguage();
  const bannerMessages = [
    ["من الفكرة لأول نسخة شغالة", "From idea to a working first release"],
    ["تطبيقات ومواقع وأنظمة تخدم شغلك", "Apps, websites and systems for your business"],
    ["شغل واضح من أول خطوة", "Clear progress from the first step"],
  ] as const;

  return (
    <footer className="bg-[#F4EEFF] pb-16 text-[#211A2E] md:pb-0">
      <div className="marquee-wrapper overflow-hidden border-y-2 border-[#211A2E] bg-[#D7FF59] py-3.5">
        <div
          dir="ltr"
          aria-hidden="true"
          className={`footer-marquee-track marquee-track-${dir === "rtl" ? "rtl" : "ltr"} gap-5 whitespace-nowrap`}
        >
          {[...bannerMessages, ...bannerMessages].map(([ar, en], index) => (
            <span key={`${en}-${index}`} className="inline-flex items-center gap-3 text-sm font-black text-[#211A2E] sm:text-base">
              <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-[#211A2E] bg-[#FFD5E9] text-xs shadow-[2px_2px_0_#211a2e]">
                ✦
              </span>
              {t(ar, en)}
            </span>
          ))}
        </div>
      </div>

      <div className="container-codely py-10 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.25fr_.75fr_.85fr] lg:gap-10">
          <div className="max-w-xl">
            <div className="mb-4">
              <BrandLogo tone="dark" />
            </div>
            <p className="max-w-lg text-xs leading-6 text-[#5E576E] md:text-sm md:leading-7">
              {t(
                "استوديو هندسة برمجيات يبني المتاجر الإلكترونية، مواقع الشركات، المنصات التعليمية، تطبيقات الجوال، وأنظمة ERP وPOS المخصصة للشركات.",
                "A software engineering studio building e-commerce stores, company websites, learning platforms, mobile apps, and custom ERP & POS systems."
              )}
            </p>
            <div className="mt-4 text-xs font-bold tracking-wide text-[#5E576E]">
              {t("مصر · السعودية · الكويت · عُمان · الأردن", "Egypt · Saudi Arabia · Kuwait · Oman · Jordan")}
            </div>
          </div>

          <div className="grid grid-cols-[.72fr_1.28fr] gap-5 lg:contents">
            <div>
              <h3 className="mb-3 text-xs font-black uppercase tracking-[0.14em] text-[#7651ED] md:mb-4">
                {t("استكشف", "Explore")}
              </h3>
              <div className="space-y-2 text-xs font-semibold text-[#5E576E] md:space-y-2.5 md:text-sm">
                <Link className="block transition-colors hover:text-[#7651ED]" href="/services">
                  {t("خدماتنا", "Services")}
                </Link>
                <Link className="block transition-colors hover:text-[#7651ED]" href="/portfolio">
                  {t("أعمالنا", "Portfolio")}
                </Link>
                <Link className="block transition-colors hover:text-[#7651ED]" href="/about">
                  {t("من نحن", "About Us")}
                </Link>
                <Link className="block transition-colors hover:text-[#7651ED]" href="/contact">
                  {t("ابدأ مشروعك", "Start a project")}
                </Link>
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-xs font-black uppercase tracking-[0.14em] text-[#7651ED] md:mb-4">
                {t("تواصل", "Contact")}
              </h3>
              <div className="space-y-2.5 text-xs md:space-y-3 md:text-sm">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center gap-2 font-bold text-[#211A2E] transition-colors hover:text-[#7651ED]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#7651ED]" />
                  <span dir="ltr" className="truncate text-[11px] sm:text-xs md:text-sm">
                    {COMPANY_INFO.email}
                  </span>
                </a>

                {COMPANY_INFO.phoneDisplay && (
                  <a
                    href={`tel:${COMPANY_INFO.phoneDisplay.replace(/\s/g, "")}`}
                    className="flex items-center gap-2 font-bold text-[#211A2E] transition-colors hover:text-[#7651ED]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#7651ED]" />
                    <span dir="ltr">{COMPANY_INFO.phoneDisplay}</span>
                  </a>
                )}

                {COMPANY_INFO.whatsapp && (
                  <a
                    href={`https://wa.me/${COMPANY_INFO.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 font-bold text-[#211A2E] transition-colors hover:text-[#7651ED]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-emerald-700" />
                    <span>{t("واتساب", "WhatsApp")}</span>
                  </a>
                )}

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-1.5 pt-1 text-xs font-bold text-[#7651ED] transition-colors hover:text-[#211A2E]"
                >
                  <span>{t("احكِ لنا عن مشروعك", "Send a brief")}</span>
                  <DirectionalArrow className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t-2 border-[#211A2E]/20 pt-5 text-xs text-[#777087] sm:flex-row sm:items-center md:mt-12 md:pt-6">
          <div>
            © {new Date().getFullYear()} {COMPANY_INFO.name}.
          </div>
          <div dir="ltr" className="font-mono font-black text-[#211A2E]">
            {COMPANY_INFO.tagline}
          </div>
        </div>
      </div>
    </footer>
  );
}
