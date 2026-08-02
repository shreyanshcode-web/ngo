import { ReactNode } from "react";

/**
 * Keeps a single layout boundary for page content.
 *
 * Native scrolling is intentionally used here: it is reliable on every input
 * device and cannot prevent the page from reaching sections below the viewport.
 * Smooth anchor movement is provided by `html { scroll-behavior: smooth; }`.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
