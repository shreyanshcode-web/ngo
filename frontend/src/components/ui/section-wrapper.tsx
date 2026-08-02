"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "section" | "div" | "article";
  padding?: "none" | "sm" | "md" | "lg" | "xl";
}

const paddingMap = {
  none: "",
  sm: "py-16 md:py-20 lg:py-24",
  md: "py-20 md:py-28 lg:py-36",
  lg: "py-24 md:py-36 lg:py-44",
  xl: "py-28 md:py-44 lg:py-56",
};

export function SectionWrapper({
  children,
  className,
  id,
  as: Tag = "section",
  padding = "lg",
}: SectionWrapperProps) {
  return (
    <Tag
      id={id}
      className={cn("w-full overflow-x-clip", paddingMap[padding], className)}
    >
      {children}
    </Tag>
  );
}
