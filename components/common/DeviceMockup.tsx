"use client";

import Image from "next/image";

interface DeviceMockupProps {
  desktopSrc: string;
  mobileSrc: string;
  alt: string;
  domain: string;
  mobileImageClassName?: string;
  priority?: boolean;
}

export function DeviceMockup({
  desktopSrc,
  mobileSrc,
  alt,
  domain,
  mobileImageClassName = "object-cover object-top",
  priority = false,
}: DeviceMockupProps) {
  return (
    <div className="relative px-3 pb-5 pt-3 sm:px-4 sm:pb-6 sm:pt-4">
      <div className="overflow-hidden rounded-lg border border-white/15 bg-[#131926] shadow-2xl">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#1A2130] px-3 py-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </div>
          <div
            dir="ltr"
            className="max-w-[70%] truncate rounded bg-[#0B0F17]/75 px-2.5 py-0.5 font-mono text-[10px] text-slate-300"
          >
            {domain}
          </div>
          <div className="w-8" aria-hidden="true" />
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E131D]">
          <Image
            src={desktopSrc}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 1024px) 100vw, 540px"
            className="object-cover object-top"
          />
        </div>
      </div>

      <div className="absolute bottom-1 end-1.5 w-[27%] min-w-[84px] max-w-[136px] sm:bottom-2 sm:end-2.5">
        <div className="overflow-hidden rounded-[18px] border-[3px] border-[#263042] bg-[#0B0F17] p-1 shadow-[0_20px_40px_rgba(0,0,0,0.65)]">
          <div className="mx-auto mb-1 h-1 w-7 rounded-full bg-white/20" aria-hidden="true" />
          <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[12px] bg-[#121826]">
            <Image
              src={mobileSrc}
              alt={`${alt} mobile view`}
              fill
              priority={priority}
              sizes="150px"
              className={mobileImageClassName}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
