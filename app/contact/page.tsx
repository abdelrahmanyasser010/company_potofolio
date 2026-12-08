"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { Check, Copy, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { COMPANY_INFO } from "@/lib/data/initialData";
import { PROJECT_MARKET_OPTIONS } from "@/lib/data/companyProfile";
import { normalizeProjectScope, PROJECT_SCOPE_OPTIONS, type ProjectScopeId } from "@/lib/data/projectScopes";
import { ProjectScopeDropdown } from "@/components/common/ProjectScopeDropdown";

const stages = [
  ["idea", "فكرة", "Idea"],
  ["design", "يوجد تصميم", "Design ready"],
  ["development", "قيد التطوير", "In development"],
  ["live", "موجود ويعمل", "Already live"],
  ["stuck", "محتاج إصلاح", "Needs rescue"],
] as const;

export default function ContactPage() {
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<{
    name: string;
    company: string;
    email: string;
    phone: string;
    type: ProjectScopeId;
    market: string;
    budget: string;
    stage: string;
    message: string;
  }>({
    name: "",
    company: "",
    email: "",
    phone: "",
    type: "not-sure",
    market: "",
    budget: "",
    stage: "idea",
    message: "",
  });

  useEffect(() => {
    const paramType = new URLSearchParams(window.location.search).get("type");
    if (paramType) {
      setForm((prev) => ({ ...prev, type: normalizeProjectScope(paramType) }));
    }
  }, []);

  const message = useMemo(() => {
    const type = PROJECT_SCOPE_OPTIONS.find((x) => x.id === form.type);
    const stage = stages.find((x) => x[0] === form.stage);
    const typeLabel = type ? (lang === "ar" ? type.ar : type.en) : form.type;
    const stageLabel = stage ? stage[lang === "ar" ? 1 : 2] : form.stage;
    const market = PROJECT_MARKET_OPTIONS.find((option) => option.id === form.market);
    const marketLabel = market ? (lang === "ar" ? market.ar : market.en) : "-";
    return `Codely Project Inquiry\n\nName: ${form.name}\nCompany: ${form.company || "-"}\nEmail: ${form.email}\nPhone / WhatsApp: ${form.phone}\nProject type: ${typeLabel}\nProject market: ${marketLabel}\nApproximate budget: ${form.budget || "-"}\nCurrent stage: ${stageLabel}\n\nProject details:\n${form.message}`;
  }, [form, lang]);

  const submitEmail = (e?: FormEvent) => {
    e?.preventDefault();
    const subject = encodeURIComponent(`Codely project inquiry — ${form.name || "New project"}`);
    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${encodeURIComponent(message)}`;
  };

  const submitWhatsApp = () => {
    if (!COMPANY_INFO.whatsapp) return;
    window.open(`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(COMPANY_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const valid = Boolean(form.name.trim() && form.email.trim() && form.phone.trim() && form.message.trim());

  return (
    <div className="bg-[#F4EEFF]">
      <section data-reveal className="scroll-reveal border-b-2 border-[#211A2E] bg-[#F4EEFF]">
        <div className="container-codely py-14 md:py-20">
          <div className="max-w-3xl">
            <div className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
              {t("ابدأ مشروعك", "Start a project")}
            </div>
            <h1 className="mt-4 text-balance text-3xl font-black text-[#211A2E] sm:text-4xl md:text-5xl">
              {t(
                "شاركنا متطلبات مشروعك، وسنحدد معك النطاق وخطة التنفيذ.",
                "Share your project requirements, and we will outline the scope and execution plan."
              )}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#5E576E] md:text-base">
              {t(
                "لا يتطلب الأمر تفاصيل مكتملة فورًا؛ يمكنك إرسال ملخص الفكرة أو النظام الحالي وسنراجعه معك بوضوح.",
                "You do not need finalized specs upfront. Share an idea brief or existing system context and we will review it directly."
              )}
            </p>
          </div>
        </div>
      </section>

      <section data-reveal className="scroll-reveal section-space bg-[#F4EEFF]">
        <div className="container-codely grid gap-8 lg:grid-cols-[1.15fr_.85fr]">
          <form onSubmit={submitEmail} data-reveal className="scroll-reveal rounded-[24px] border-2 border-[#211A2E] bg-white p-6 shadow-[8px_8px_0_#211a2e] md:p-8">
            <div className="mb-7">
              <span className="mb-2 inline-flex rounded-full border-2 border-[#211A2E] bg-[#D7FF59] px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-[#211A2E] shadow-[2px_2px_0_#211a2e]">
                {t("خطوتك الأولى", "Your first step")}
              </span>
              <h2 className="text-xl font-black text-[#211A2E] sm:text-2xl">
                {t("تفاصيل التواصل والمشروع", "Contact & project details")}
              </h2>
              <p className="mt-1.5 text-sm text-[#5E576E]">
                {t(
                  "أدخل البيانات الأساسية لإرسال ملخص الطلب عبر واتساب أو البريد.",
                  "Fill in the essentials to send your project brief via WhatsApp or email."
                )}
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="form-label">
                <span>{t("الاسم", "Name")}</span>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="form-field"
                  placeholder={t("اسمك", "Your name")}
                />
              </label>
              <label className="form-label">
                <span>{t("الشركة / النشاط", "Company / business")}</span>
                <input
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="form-field"
                  placeholder={t("اختياري", "Optional")}
                />
              </label>
              <label className="form-label">
                <span>{t("البريد الإلكتروني", "Email")}</span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="form-field"
                  placeholder="name@company.com"
                  dir="ltr"
                />
              </label>
              <label className="form-label">
                <span>{t("رقم الهاتف / WhatsApp", "Phone / WhatsApp")}</span>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="form-field"
                  placeholder={t("مثال: +20 102 381 7658", "Example: +20 102 381 7658")}
                  dir="ltr"
                />
              </label>
              <label className="form-label">
                <span>{t("سوق المشروع (اختياري)", "Project market (optional)")}</span>
                <select
                  value={form.market}
                  onChange={(e) => setForm({ ...form, market: e.target.value })}
                  className="form-field"
                >
                  <option value="">{t("اختار الدولة لو محددة", "Select a country if known")}</option>
                  {PROJECT_MARKET_OPTIONS.map((option) => (
                    <option key={option.id} value={option.id}>
                      {t(option.ar, option.en)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="form-label">
                <span>{t("ميزانية تقريبية والعملة (اختياري)", "Approximate budget and currency (optional)")}</span>
                <input
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  className="form-field"
                  placeholder={t("مثال: ٥٠٬٠٠٠ جنيه", "Example: EGP 50,000")}
                />
              </label>
            </div>

            <fieldset className="mt-7">
              <legend className="form-label mb-3">{t("نوع المشروع", "Project type")}</legend>
              <div className="md:hidden">
                <ProjectScopeDropdown
                  value={form.type}
                  onChange={(next) => setForm({ ...form, type: next as ProjectScopeId })}
                />
              </div>
              <div className="choice-grid hidden md:grid">
                {PROJECT_SCOPE_OPTIONS.map((opt) => (
                  <button
                    type="button"
                    key={opt.id}
                    onClick={() => setForm({ ...form, type: opt.id })}
                    className={`choice-button ${form.type === opt.id ? "choice-button-active" : ""}`}
                  >
                    {t(opt.ar, opt.en)}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-7">
              <legend className="form-label mb-3">{t("المرحلة الحالية", "Current stage")}</legend>
              <div className="choice-grid choice-grid-small">
                {stages.map(([value, ar, en]) => (
                  <button
                    type="button"
                    key={value}
                    onClick={() => setForm({ ...form, stage: value })}
                    className={`choice-button ${form.stage === value ? "choice-button-active" : ""}`}
                  >
                    {t(ar, en)}
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="form-label mt-7 block">
              <span>{t("احكِ لنا عن المشروع", "Tell us about the project")}</span>
              <textarea
                required
                rows={6}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="form-field resize-none"
                placeholder={t(
                  "ما الذي تريد بناءه؟ من سيستخدمه؟ وما أهم مشكلة تريد حلها؟",
                  "What are you building? Who will use it? What is the main problem you want solved?"
                )}
              />
            </label>

            <div className="mt-7 flex flex-wrap gap-3">
              {COMPANY_INFO.whatsapp && (
                <button
                  disabled={!valid}
                  type="button"
                  onClick={submitWhatsApp}
                  className="button-whatsapp disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t("إرسال عبر WhatsApp", "Send via WhatsApp")}
                </button>
              )}
              <button
                disabled={!valid}
                type="submit"
                className="button-primary disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
                {t("إرسال بالبريد", "Send by email")}
              </button>
            </div>
          </form>

          <aside className="space-y-5">
            <div data-reveal="right" className="scroll-reveal rounded-[24px] border-2 border-[#211A2E] bg-[#EEE5FF] p-6 shadow-[6px_6px_0_#211a2e] md:p-7">
              <div className="grid h-11 w-11 place-items-center rounded-xl border-2 border-[#211A2E] bg-white text-[#7651ED] shadow-[3px_3px_0_#211a2e]">
                <Mail className="h-4 w-4" />
              </div>
              <h2 className="mt-5 text-xl font-black text-[#211A2E]">{t("تواصل مباشر", "Direct contact")}</h2>
              <p className="mt-2.5 text-sm leading-6 text-[#5E576E]">
                {t(
                  "لو لديك ملفات، لقطات شاشة أو روابط، أرسلها مباشرة وسنبدأ منها.",
                  "If you already have files, screenshots, or links, send them directly."
                )}
              </p>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="mt-5 block break-all text-base font-black text-[#211A2E] transition-colors hover:text-[#7651ED]"
                dir="ltr"
              >
                {COMPANY_INFO.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="focus-ring mt-3 inline-flex items-center gap-2 rounded-full border-2 border-[#211A2E] bg-white px-3.5 py-2 text-xs font-bold text-[#211A2E] shadow-[0_2px_0_#211a2e] transition-all hover:-translate-y-0.5 hover:bg-[#D7FF59]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? t("تم النسخ", "Copied") : t("نسخ البريد", "Copy email")}
              </button>

              {COMPANY_INFO.phoneDisplay && (
                <a
                  href={`tel:${COMPANY_INFO.phoneDisplay.replace(/\s/g, "")}`}
                  className="mt-5 flex items-center gap-3 rounded-xl border-2 border-[#211A2E] bg-white p-3.5 text-sm font-bold text-[#211A2E] shadow-[0_2px_0_#211a2e] transition-all hover:-translate-y-0.5"
                  dir="ltr"
                >
                  <Phone className="h-4 w-4 text-[#7651ED]" />
                  {COMPANY_INFO.phoneDisplay}
                </a>
              )}

              {COMPANY_INFO.whatsapp && (
                <button
                  type="button"
                  onClick={submitWhatsApp}
                  className="button-whatsapp mt-3 w-full justify-center"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t("افتح WhatsApp", "Open WhatsApp")}
                </button>
              )}
            </div>

            <div data-reveal="right" className="scroll-reveal rounded-[24px] border-2 border-[#211A2E] bg-[#D7FF59] p-6 shadow-[6px_6px_0_#211a2e] md:p-7">
              <div className="text-xs font-black uppercase tracking-[0.14em] text-[#211A2E]">
                {t("يفيدنا أن تذكر", "Helpful context")}
              </div>
              <div className="mt-4 space-y-3">
                {[
                  t("الهدف من المنتج", "Product goal"),
                  t("المستخدمون أو الأدوار", "Users and roles"),
                  t("ما الموجود حاليًا", "What already exists"),
                  t("أهم مشكلة أو أولوية", "Main problem or priority"),
                  t("موعد إطلاق مهم إن وجد", "Important launch date, if any"),
                ].map((x) => (
                  <div key={x} className="flex items-center gap-2.5 text-xs font-bold text-[#211A2E]">
                    <span className="h-2 w-2 rounded-full border border-[#211A2E] bg-white" />
                    {x}
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
