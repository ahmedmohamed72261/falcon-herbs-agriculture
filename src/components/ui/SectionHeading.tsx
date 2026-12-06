import type { ReactNode } from "react";

interface SectionHeadingProps {
  subTitle: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  rightSlot?: ReactNode;
}

export function SectionHeading({
  subTitle,
  title,
  description,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "text-left"}>
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] ${
          light
            ? "border-gold/35 bg-gold/15 text-gold"
            : "border-gold/40 bg-gold/15 text-[#6f5121]"
        }`}
      >
        {subTitle}
      </span>
      <h2
        className={`mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-[42px] ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {centered && (
        <div className="mx-auto mt-4 flex items-center justify-center gap-1.5">
          <span className="h-0.5 w-8 rounded-full bg-brand" />
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          <span className="h-0.5 w-8 rounded-full bg-brand" />
        </div>
      )}
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            light ? "text-white/75" : "text-body"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
