"use client";

import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { COMPANY_INFO } from "@/lib/data/initialData";
import { BrandLogo } from "@/components/common/BrandLogo";
import { DirectionalArrow } from "@/components/common/DirectionalArrow";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[#D8E3ED] bg-[#F4F7FA] pb-24 text-[#0D2743] md:pb-0">
      <div className="container-codely py-10 md:py-14">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr_.9fr] lg:gap-12">
          <div className="max-w-xl">
            <div className="mb-4 inline-flex">
              <BrandLogo tone="dark" />
            </div>
            <p className="max-w-lg text-xs leading-6 text-[#52677F] md:text-sm md:leading-7">
              {t(
                "استوديو هندسة برمجيات يبني المتاجر الإلكترونية ومواقع الشركات والمنصات التعليمية وتطبيقات الجوال وأنظمة ERP وPOS المخصصة للشركات.",
                "A software engineering studio building e-commerce, company websites, learning platforms, mobile apps, and custom ERP and POS systems."
              )}
            </p>
            <div className="mt-4 text-xs font-semibold tracking-wide text-[#70849A]">
              {t("مصر · السعودية · الكويت · عُمان · الأردن", "Egypt · Saudi Arabia · Kuwait · Oman · Jordan")}
            </div>
          </div>

          <div className="grid grid-cols-[.72fr_1.28fr] gap-5 lg:contents">
            <div>
              <h3 className="mb-3 text-xs font-black uppercase tracking-[0.14em] text-[#1877B9] md:mb-4">
                {t("استكشف", "Explore")}
              </h3>
              <div className="space-y-2 text-xs font-semibold text-[#52677F] md:space-y-2.5 md:text-sm">
                <Link className="block transition-colors hover:text-[#126EB5]" href="/services">{t("خدماتنا", "Services")}</Link>
                <Link className="block transition-colors hover:text-[#126EB5]" href="/portfolio">{t("أعمالنا", "Portfolio")}</Link>
                <Link className="block transition-colors hover:text-[#126EB5]" href="/about">{t("من نحن", "About Us")}</Link>
                <Link className="block transition-colors hover:text-[#126EB5]" href="/contact">{t("ابدأ مشروعك", "Start a project")}</Link>
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-xs font-black uppercase tracking-[0.14em] text-[#1877B9] md:mb-4">
                {t("تواصل", "Contact")}
              </h3>
              <div className="space-y-2.5 text-xs md:space-y-3 md:text-sm">
                <a href={`mailto:${COMPANY_INFO.email}`} className="flex items-center gap-2 font-bold text-[#0D2743] transition-colors hover:text-[#126EB5]">
                  <Mail className="h-4 w-4 shrink-0 text-[#1877B9]" />
                  <span dir="ltr" className="truncate text-[11px] sm:text-xs md:text-sm">{COMPANY_INFO.email}</span>
                </a>
                {COMPANY_INFO.phoneDisplay && (
                  <a href={`tel:${COMPANY_INFO.phoneDisplay.replace(/\s/g, "")}`} className="flex items-center gap-2 font-bold text-[#0D2743] transition-colors hover:text-[#126EB5]">
                    <Phone className="h-4 w-4 shrink-0 text-[#1877B9]" />
                    <span dir="ltr">{COMPANY_INFO.phoneDisplay}</span>
                  </a>
                )}
                {COMPANY_INFO.whatsapp && (
                  <a href={`https://wa.me/${COMPANY_INFO.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-bold text-[#0D2743] transition-colors hover:text-[#126EB5]">
                    <MessageCircle className="h-4 w-4 shrink-0 text-emerald-700" />
                    <span>{t("واتساب", "WhatsApp")}</span>
                  </a>
                )}
                <Link href="/contact" className="group inline-flex items-center gap-1.5 pt-1 text-xs font-bold text-[#1877B9] transition-colors hover:text-[#0D2743]">
                  <span>{t("احكِ لنا عن مشروعك", "Send a brief")}</span>
                  <DirectionalArrow className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#D8E3ED] pt-5 text-xs text-[#70849A] sm:flex-row sm:items-center md:mt-12 md:pt-6">
          <div>© {new Date().getFullYear()} {COMPANY_INFO.name}.</div>
          <div dir="ltr" className="font-mono font-bold text-[#0D2743]">{COMPANY_INFO.tagline}</div>
        </div>
      </div>
    </footer>
  );
}
