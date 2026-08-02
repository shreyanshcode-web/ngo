"use client";

import { RevealText } from "./reveal-text";

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeader({
  label,
  title,
  description,
  align = "center",
  light = false,
}: SectionHeaderProps) {
  return (
    <div
      className={`max-w-3xl mx-auto text-center ${align === "left" ? "md:text-center" : ""}`}
    >
      {label && (
        <RevealText>
          <span
            className={`inline-block text-xs font-semibold tracking-[0.2em] uppercase mb-4 ${light ? "text-sand" : "text-muted-orange"}`}
          >
            {label}
          </span>
        </RevealText>
      )}
      <RevealText delay={0.1}>
        <h2
          className={`font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] tracking-tight ${light ? "text-white" : "text-charcoal"}`}
        >
          {title}
        </h2>
      </RevealText>
      {description && (
        <RevealText delay={0.2}>
          <p
            className={`mt-5 text-base md:text-lg leading-relaxed ${light ? "text-sand-light/80" : "text-warm-gray"}`}
          >
            {description}
          </p>
        </RevealText>
      )}
    </div>
  );
}
