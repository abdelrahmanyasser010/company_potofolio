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
    <footer className="border-t border-[#1A335C] bg-[#0E2346] pb-16 text-white md:pb-0">
      <div className="container-codely py-14 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_.75fr_.85fr]">
          <div className="max-w-xl">
            <div className="mb-5">
              <BrandLogo tone="light" />
            </div>
            <p className="max-w-lg text-sm leading-7 text-slate-300">
              {t(
                "استوديو هندسة برمجيات يبني المتاجر الإلكترونية، مواقع الشركات، المنصات التعليمية، تطبيقات الجوال، وأنظمة ERP وPOS المخصصة للشركات.",
                "A software engineering studio building e-commerce stores, company websites, learning platforms, mobile apps, and custom ERP & POS systems."
              )}
            </p>
            <div className="mt-5 text-xs font-semibold tracking-wide text-slate-300">
              {t("مصر · السعودية · الكويت · عُمان · الأردن", "Egypt · Saudi Arabia · Kuwait · Oman · Jordan")}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-slate-300">
              {t("استكشف", "Explore")}
            </h3>
            <div className="space-y-2.5 text-sm text-slate-200">
              <Link className="block transition-colors hover:text-white" href="/services">
                {t("خدماتنا", "Services")}
              </Link>
              <Link className="block transition-colors hover:text-white" href="/portfolio">
                {t("أعمالنا", "Portfolio")}
              </Link>
              <Link className="block transition-colors hover:text-white" href="/about">
                {t("من نحن", "About Us")}
              </Link>
              <Link className="block transition-colors hover:text-white" href="/contact">
                {t("ابدأ مشروعك", "Start a project")}
              </Link>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-slate-300">
              {t("تواصل", "Contact")}
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2.5 font-semibold text-white transition-colors hover:text-slate-200"
              >
                <Mail className="h-4 w-4 shrink-0 text-slate-300" />
                <span dir="ltr" className="break-all">
                  {COMPANY_INFO.email}
                </span>
              </a>

              {COMPANY_INFO.phoneDisplay && (
                <a
                  href={`tel:${COMPANY_INFO.phoneDisplay.replace(/\s/g, "")}`}
                  className="flex items-center gap-2.5 font-semibold text-slate-200 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-slate-300" />
                  <span dir="ltr">{COMPANY_INFO.phoneDisplay}</span>
                </a>
              )}

              {COMPANY_INFO.whatsapp && (
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 font-semibold text-slate-200 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{t("واتساب", "WhatsApp")}</span>
                </a>
              )}

              <Link
                href="/contact"
                className="group mt-4 inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-slate-200"
              >
                <span>{t("احكِ لنا عن مشروعك", "Tell us about your project")}</span>
                <DirectionalArrow />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <span dir="ltr">© {new Date().getFullYear()} Codely.</span>
          <span dir="ltr" className="font-semibold tracking-[0.16em] text-slate-300">
            {COMPANY_INFO.tagline}
          </span>
        </div>
      </div>
    </footer>
  );
}
