import React from "react";

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "start",
}: {
  eyebrow: string;
  title: string;
  body?: string;
  align?: "start" | "center";
}) {
  const isCenter = align === "center";
  return (
    <div className={`${isCenter ? "mx-auto text-center" : ""} max-w-3xl`}>
      <div className={`eyebrow ${isCenter ? "justify-center" : ""}`}>
        <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
        {eyebrow}
      </div>
      <h2 className="mt-3 text-balance text-2xl font-bold text-[#0B0F17] sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {body && <p className="mt-3.5 text-sm leading-7 text-[#525B6C] md:text-base">{body}</p>}
    </div>
  );
}
