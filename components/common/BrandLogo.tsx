interface BrandLogoProps {
  tone?: "dark" | "light";
  compact?: boolean;
}

export function BrandLogo({ tone = "dark", compact = false }: BrandLogoProps) {
  const isLight = tone === "light";
  return (
    <span className="inline-flex items-center gap-2.5 select-none" dir="ltr">
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 shrink-0"
        aria-hidden="true"
      >
        <rect
          width="36"
          height="36"
          rx="10"
          fill={isLight ? "#FFFFFF" : "#0E2346"}
        />
        <path
          d="M15.2 12.2L10 18L15.2 23.8"
          stroke={isLight ? "#0E2346" : "#FFFFFF"}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21 12.2L26 18L21 23.8"
          stroke={isLight ? "#1D4ED8" : "#60A5FA"}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19.3 10.8L16.7 25.2"
          stroke={isLight ? "#0E2346" : "#FFFFFF"}
          strokeOpacity="0.65"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-en text-lg font-extrabold tracking-tight ${
            isLight ? "text-white" : "text-[#0E2346]"
          }`}
        >
          Codely
        </span>
        {!compact && (
          <span
            className={`font-en text-[9px] font-semibold uppercase tracking-[0.18em] ${
              isLight ? "text-slate-300" : "text-[#5B6B85]"
            }`}
          >
            SOFTWARE STUDIO
          </span>
        )}
      </span>
    </span>
  );
}
