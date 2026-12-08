import Image from "next/image";

interface BrandLogoProps {
  tone?: "dark" | "light";
  compact?: boolean;
}

export function BrandLogo({ tone = "dark", compact = false }: BrandLogoProps) {
  const plateClass = tone === "light" ? "bg-[#0D2743]" : "bg-[#071B32]";

  return (
    <span
      className={`inline-flex select-none flex-col items-center justify-center rounded-xl px-2 py-1 ${plateClass}`}
      dir="ltr"
    >
      <Image
        src="/codely-wordmark-transparent.png"
        alt="Codely"
        width={180}
        height={56}
        priority
        className="h-8 w-auto object-contain sm:h-9"
      />
      {!compact && (
        <span className="font-en text-[7px] font-semibold leading-none tracking-[0.24em] text-slate-300 sm:text-[8px]">
          SOFTWARE STUDIO
        </span>
      )}
    </span>
  );
}
