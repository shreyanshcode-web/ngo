"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";

interface FilterOption {
  label: string;
  value: string;
}

interface FilterChipsProps {
  options: FilterOption[];
  selected: string;
  onChange: (value: string) => void;
  label?: string;
}

export function FilterChips({
  options,
  selected,
  onChange,
}: FilterChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
            selected === option.value
              ? "bg-forest text-white shadow-md shadow-forest/15"
              : "bg-white/60 text-charcoal border border-sand/30 hover:border-forest/30 hover:bg-white/80"
          }`}
        >
          {option.label}
          {selected === option.value && (
            <motion.span
              layoutId="activeFilter"
              className="absolute inset-0 rounded-xl bg-forest -z-10"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
        </button>
      ))}

      {selected !== "all" && (
        <button
          onClick={() => onChange("all")}
          className="px-3 py-2 rounded-xl text-sm text-warm-gray hover:text-charcoal hover:bg-white/60 transition-all flex items-center gap-1"
        >
          <X className="w-3 h-3" /> Clear
        </button>
      )}
    </div>
  );
}
