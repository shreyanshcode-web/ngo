"use client";

import { useRef, useState, MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface InteractiveHoverButtonProps {
  text?: string;
  children?: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "orange";
  size?: "sm" | "md" | "lg";
  icon?: ReactNode;
  iconPosition?: "left" | "right";
}

export function InteractiveHoverButton({
  text,
  children,
  className,
  href,
  onClick,
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "right",
}: InteractiveHoverButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const [circlePosition, setCirclePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    setCirclePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const baseStyles =
    "relative inline-flex items-center justify-center font-medium rounded-full overflow-hidden cursor-pointer transition-all duration-300";

  const variants = {
    primary:
      "bg-forest text-white hover:shadow-lg hover:shadow-forest/25",
    secondary:
      "bg-muted-orange text-white hover:shadow-lg hover:shadow-muted-orange/25",
    outline:
      "border-2 border-forest/30 text-forest hover:border-forest/60",
    ghost: "text-forest hover:bg-forest/5",
    orange:
      "bg-muted-orange text-white hover:shadow-lg hover:shadow-muted-orange/25",
  };

  const sizes = {
    sm: "px-5 py-2.5 text-sm gap-2",
    md: "px-7 py-3.5 text-sm gap-2.5",
    lg: "px-9 py-4.5 text-base gap-3",
  };

  const content = (
    <span className="relative z-10 flex items-center gap-2.5">
      {icon && iconPosition === "left" && icon}
      {children || text}
      {icon && iconPosition === "right" && icon}
    </span>
  );

  const sharedClassName = cn(
    baseStyles,
    variants[variant],
    sizes[size],
    className
  );

  const handleEnter = () => setIsHovered(true);
  const handleLeave = () => setIsHovered(false);

  if (href) {
    return (
      <a
        ref={buttonRef as React.Ref<HTMLAnchorElement>}
        href={href}
        className={sharedClassName}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        onClick={onClick}
      >
        {/* Hover circle fill */}
        <span
          className={cn(
            "absolute rounded-full bg-white/20 transition-transform duration-500 ease-out pointer-events-none",
            isHovered ? "scale-100" : "scale-0"
          )}
          style={{
            left: circlePosition.x - 100,
            top: circlePosition.y - 100,
            width: 200,
            height: 200,
          }}
        />
        {content}
      </a>
    );
  }

  return (
    <button
      ref={buttonRef as React.Ref<HTMLButtonElement>}
      className={sharedClassName}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={onClick}
    >
      {/* Hover circle fill */}
      <span
        className={cn(
          "absolute rounded-full bg-white/20 transition-transform duration-500 ease-out pointer-events-none",
          isHovered ? "scale-100" : "scale-0"
        )}
        style={{
          left: circlePosition.x - 100,
          top: circlePosition.y - 100,
          width: 200,
          height: 200,
        }}
      />
      {content}
    </button>
  );
}
