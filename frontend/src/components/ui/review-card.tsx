"use client";

import { cn } from "@/lib/utils";

interface ReviewCardProps {
  img: string;
  name: string;
  username: string;
  body: string;
  className?: string;
}

export function ReviewCard({
  img,
  name,
  username,
  body,
  className,
}: ReviewCardProps) {
  return (
    <div
      className={cn(
        "relative w-72 shrink-0 rounded-2xl border border-sand/30 bg-white/70 backdrop-blur-sm p-5 transition-all duration-300 hover:shadow-[0_8px_40px_rgba(45,90,61,0.08)] hover:border-forest/20",
        className
      )}
    >
      <div className="flex items-center gap-3 mb-3">
        <img
          src={img}
          alt={name}
          className="w-10 h-10 rounded-full object-cover ring-2 ring-sand/30"
        />
        <div className="min-w-0">
          <p className="text-sm font-semibold text-charcoal truncate">{name}</p>
          <p className="text-xs text-warm-gray truncate">{username}</p>
        </div>
      </div>
      <p className="text-sm text-charcoal-light leading-relaxed">{body}</p>
    </div>
  );
}
