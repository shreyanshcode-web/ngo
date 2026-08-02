"use client";

import { ReactNode, useState, useRef, MouseEvent } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  href?: string;
  onClick?: () => void;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  href,
  onClick,
  icon,
  iconPosition = "right",
}: ButtonProps) {
  const [ripple, setRipple] = useState<{ x: number; y: number } | null>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const anchorRef = useRef<HTMLAnchorElement>(null);

  const baseStyles =
    "relative inline-flex items-center justify-center font-medium transition-all duration-300 rounded-full overflow-hidden cursor-pointer";

  const variants = {
    primary:
      "bg-forest text-white hover:bg-forest-dark hover:shadow-lg hover:shadow-forest/20",
    secondary:
      "bg-muted-orange text-white hover:bg-muted-orange-dark hover:shadow-lg hover:shadow-muted-orange/20",
    outline:
      "border-2 border-forest/30 text-forest hover:bg-forest hover:text-white hover:border-forest",
    ghost: "text-forest hover:bg-forest/5",
  };

  const sizes = {
    sm: "px-5 py-2.5 text-sm gap-2",
    md: "px-7 py-3.5 text-sm gap-2.5",
    lg: "px-9 py-4.5 text-base gap-3",
  };

  const handleRipple = (e: MouseEvent, element: HTMLElement | null) => {
    if (!element) return;
    const rect = element.getBoundingClientRect();
    setRipple({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setTimeout(() => setRipple(null), 600);
  };

  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2.5">
        {icon && iconPosition === "left" && icon}
        {children}
        {icon && iconPosition === "right" && icon}
      </span>
      {ripple && (
        <span
          className="absolute rounded-full bg-white/20 animate-ping"
          style={{
            left: ripple.x - 10,
            top: ripple.y - 10,
            width: 20,
            height: 20,
          }}
        />
      )}
    </>
  );

  const sharedClassName = cn(
    baseStyles,
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    return (
      <a
        href={href}
        className={sharedClassName}
        ref={anchorRef}
        onClick={(e) => {
          handleRipple(e, anchorRef.current);
          onClick?.();
        }}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={btnRef}
      className={sharedClassName}
      onClick={(e) => {
        handleRipple(e, btnRef.current);
        onClick?.();
      }}
    >
      {content}
    </button>
  );
}
