"use client";

import Image from "next/image";
import { BarChart3, BookOpen, Box, FileText, PackageCheck, Route, ScanLine, Truck, UserRound, WalletCards } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import type { PortfolioItem } from "@/lib/data/initialData";

const miniBars = [62, 88, 49, 74, 92, 66, 81];

export function ProjectVisual({ project, compact = false }: { project: PortfolioItem; compact?: boolean }) {
  const { t } = useLanguage();
  const common = "rounded-lg border border-white/10 bg-white/[0.04]";
  const frameSize = compact ? "h-full min-h-[240px] bg-[#0B0F17] text-white" : "h-full min-h-[380px] bg-[#0B0F17] text-white";
  const categoryLabel =
    project.category === "platform"
      ? t("منصة ويب", "Web Platform")
      : project.category === "business"
        ? t("نظام أعمال", "Business System")
        : t("تطبيق جوال", "Mobile App");

  if (project.coverImage) {
    return (
      <div className={`relative overflow-hidden ${frameSize}`}>
        <Image
          src={project.coverImage}
          alt={project.title_en}
          fill
          sizes={compact ? "(max-width: 1024px) 100vw, 33vw" : "(max-width: 1024px) 100vw, 55vw"}
          className="object-cover object-top"
          priority={!compact}
        />
        <div className="absolute top-3 end-3 rounded-md border border-white/15 bg-[#0B0F17]/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
          {categoryLabel}
        </div>
      </div>
    );
  }

  if (project.visual === "shipping") {
    return (
      <div className={`relative overflow-hidden ${frameSize}`}>
        <div className="absolute inset-x-5 top-6 rounded-xl border border-white/10 bg-[#111726] p-4">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
              <Truck className="h-4 w-4 text-slate-300" /> Operations
            </div>
            <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] text-slate-300">Live flow</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[["148", "Shipments"], ["23", "On route"], ["11", "Exceptions"]].map(([n, l]) => (
              <div key={l} className={`${common} p-3`}>
                <div className="text-xl font-bold text-white">{n}</div>
                <div className="mt-1 text-[9px] uppercase tracking-wider text-slate-400">{l}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 space-y-2">
            {[["#DL-2039", "Out for delivery"], ["#DL-2038", "Collected"], ["#DL-2037", "Partial delivery"]].map(([id, s], i) => (
              <div key={id} className={`${common} flex items-center justify-between px-3 py-2.5`}>
                <div className="flex items-center gap-2">
                  <span className="grid h-7 w-7 place-items-center rounded-md bg-white/10 text-slate-200">
                    {i === 2 ? <PackageCheck className="h-3.5 w-3.5" /> : <Route className="h-3.5 w-3.5" />}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-200">{id}</span>
                </div>
                <span className="text-[9px] text-slate-400">{s}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-5 end-4 w-28 rounded-2xl border border-white/15 bg-[#151D2F] p-2">
          <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-white/15" />
          <div className="rounded-xl bg-white/5 p-3">
            <ScanLine className="mb-8 h-5 w-5 text-slate-200" />
            <div className="h-1.5 w-full rounded bg-white/15" />
            <div className="mt-2 h-1.5 w-2/3 rounded bg-white/10" />
          </div>
        </div>
      </div>
    );
  }

  if (project.visual === "pos") {
    return (
      <div className={`relative overflow-hidden ${frameSize}`}>
        <div className="absolute inset-x-4 top-4 bottom-4 rounded-xl border border-white/10 bg-[#111726] p-3.5">
          <div className="flex h-full gap-3">
            <div className="w-[66%] rounded-lg border border-white/10 bg-white/[0.03] p-3">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold text-white">Point of Sale</span>
                <span className="text-[9px] text-slate-400">Shift open</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {["Espresso", "Latte", "Croissant", "Sandwich"].map((x, i) => (
                  <div key={x} className={`${common} p-2.5`}>
                    <div className="mb-3 grid h-6 w-6 place-items-center rounded bg-white/10 text-slate-200">
                      <Box className="h-3 w-3" />
                    </div>
                    <div className="text-[10px] font-semibold text-slate-200">{x}</div>
                    <div className="mt-0.5 text-[9px] text-slate-400">Item {i + 1}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 rounded-lg border border-white/10 bg-white/[0.03] p-3">
              <div className="text-[10px] font-semibold text-slate-200">Current sale</div>
              <div className="mt-3 space-y-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex justify-between border-b border-white/10 pb-1.5 text-[9px] text-slate-400">
                    <span>Item {i}</span>
                    <span>{(i * 32).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-md bg-white/10 p-2.5">
                <div className="text-[9px] text-slate-300">Total</div>
                <div className="mt-0.5 text-lg font-bold text-white">192.00</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.visual === "education") {
    return (
      <div className={`relative overflow-hidden ${frameSize}`}>
        <div className="absolute inset-x-5 top-6 rounded-xl border border-white/10 bg-[#111726] p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <BookOpen className="h-4 w-4 text-slate-300" /> School workspace
            </div>
            <span className="rounded bg-white/10 px-2 py-0.5 text-[9px] text-slate-300">Tenant isolated</span>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-2">
            {["Students", "Classes", "Staff", "Alerts"].map((x, i) => (
              <div className={`${common} p-2.5`} key={x}>
                <div className="text-base font-bold">{[824, 38, 71, 6][i]}</div>
                <div className="text-[8px] uppercase text-slate-400">{x}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-[1fr_.72fr] gap-3">
            <div className={`${common} p-3`}>
              <div className="mb-3 text-[9px] font-semibold text-slate-400">Activity</div>
              <div className="flex h-28 items-end gap-2">
                {miniBars.map((h, i) => (
                  <div key={i} className="flex-1 rounded-t bg-slate-400/50" style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
            <div className={`${common} p-3`}>
              <div className="text-[9px] font-semibold text-slate-400">API modules</div>
              <div className="mt-4 space-y-2">
                {["Auth", "Tenants", "Users", "Notifications"].map((x) => (
                  <div key={x} className="flex items-center justify-between rounded bg-white/[0.04] px-2 py-1.5 text-[9px]">
                    <span>{x}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.visual === "legal") {
    return (
      <div className={`relative overflow-hidden ${frameSize}`}>
        <div className="absolute start-6 top-6 w-[62%] rounded-xl border border-white/10 bg-[#111726] p-4">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <FileText className="h-4 w-4 text-slate-300" /> Contract workspace
          </div>
          <div className="mt-4 space-y-2">
            {["Client information", "Contract clauses", "Payment status", "Review & approval"].map((x, i) => (
              <div key={x} className={`${common} flex items-center gap-3 px-3 py-2.5 text-[10px] text-slate-300`}>
                <span className="grid h-5 w-5 place-items-center rounded-full bg-white/10 text-[9px] text-slate-200">{i + 1}</span>
                {x}
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-5 end-5 w-[44%] rounded-xl border border-white/15 bg-[#151D2F] p-4">
          <WalletCards className="h-5 w-5 text-slate-300" />
          <div className="mt-8 text-[9px] text-slate-400">Payment record</div>
          <div className="mt-1 text-base font-bold">Ready for review</div>
          <div className="mt-4 h-2 rounded-full bg-white/10">
            <div className="h-full w-3/4 rounded-full bg-slate-300" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${frameSize}`}>
      <div className="absolute inset-x-5 top-5 bottom-5 rounded-xl border border-white/10 bg-[#111726] p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <UserRound className="h-4 w-4 text-slate-300" /> App workspace
          </div>
          <span className="text-[9px] text-slate-400">Live build</span>
        </div>
        <div className="mt-4 grid h-[78%] grid-cols-[.72fr_1.28fr] gap-3">
          <div className={`${common} p-3`}>
            <div className="h-8 w-8 rounded-full bg-white/10" />
            <div className="mt-4 h-2 w-2/3 rounded bg-white/15" />
            <div className="mt-2 h-1.5 w-full rounded bg-white/10" />
            <div className="mt-1.5 h-1.5 w-5/6 rounded bg-white/10" />
          </div>
          <div className={`${common} p-4`}>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold">Operational Overview</span>
              <span className="rounded bg-white/10 px-2 py-0.5 text-[8px] text-slate-200">Active</span>
            </div>
            <div className="mt-5 space-y-2">
              {[100, 92, 96, 75].map((w, i) => (
                <div key={i} className="h-1.5 rounded bg-white/10" style={{ width: `${w}%` }} />
              ))}
            </div>
            <div className="mt-6 flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-slate-300" />
              <span className="text-[9px] text-slate-400">Real workflow metrics</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
