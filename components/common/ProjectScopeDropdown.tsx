"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Layers } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";
import { PROJECT_SCOPE_OPTIONS } from "@/lib/data/projectScopes";

export function ProjectScopeDropdown({
  value,
  onChange,
  variant = "default",
}: {
  value: string;
  onChange: (nextValue: string) => void;
  variant?: "default" | "compact";
}) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const selected = PROJECT_SCOPE_OPTIONS.find((x) => x.id === value) ?? PROJECT_SCOPE_OPTIONS[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`focus-ring flex w-full items-center justify-between gap-2 rounded-xl border border-[#D4DCE6] bg-white px-3.5 text-start font-semibold text-[#0D2743] transition-colors hover:border-[#94A3B8] ${
          variant === "compact" ? "h-11 text-xs sm:text-sm" : "h-11 text-sm"
        }`}
      >
        <span className="flex min-w-0 items-center gap-2">
          <Layers className="h-4 w-4 shrink-0 text-[#1877B9]" />
          <span className="truncate">{t(selected.ar, selected.en)}</span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#52677F] transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute inset-x-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-xl border border-[#DCE3ED] bg-white py-1.5 shadow-[0_14px_34px_rgba(14,35,70,0.12)]"
        >
          {PROJECT_SCOPE_OPTIONS.map((option) => {
            const active = option.id === selected.id;
            return (
              <li key={option.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    onChange(option.id);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-start text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? "bg-[#EFF6FF] text-[#1877B9]"
                      : "text-[#0D2743] hover:bg-[#F6F8FB]"
                  }`}
                >
                  <span>{t(option.ar, option.en)}</span>
                  {active && <Check className="h-3.5 w-3.5 shrink-0 text-[#1877B9]" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
