"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: ReactNode;
  reverse?: boolean;
  pauseOnHover?: boolean;
  repeat?: number;
  className?: string;
  duration?: string;
}

export function Marquee({
  children,
  reverse = false,
  pauseOnHover = true,
  repeat = 4,
  className,
  duration = "40s",
}: MarqueeProps) {
  const content = Array.from({ length: repeat }, () => children);

  return (
    <div
      className={cn(
        "group flex overflow-hidden",
        className
      )}
      style={{
        ["--marquee-duration" as string]: duration,
      }}
    >
      <div
        className={cn(
          "flex w-max gap-4",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
      >
        {content.map((item, i) => (
          <div key={i} className="flex gap-4 shrink-0">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
