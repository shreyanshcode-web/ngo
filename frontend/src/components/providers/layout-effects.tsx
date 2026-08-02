"use client";

import { Preloader } from "@/components/ui/preloader";
import { ScrollProgress } from "@/components/ui/scroll-progress";

export function LayoutEffects() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
    </>
  );
}
