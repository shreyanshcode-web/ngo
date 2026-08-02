"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { TiltCard } from "@/components/ui/tilt-card";
import {
  GraduationCap,
  Home,
  UtensilsCrossed,
  TreePine,
  Stethoscope,
  Users,
} from "lucide-react";

const impactStats = [
  {
    icon: GraduationCap,
    value: 12500,
    suffix: "+",
    label: "Children Educated",
    description: "Quality education across India",
  },
  {
    icon: Home,
    value: 3200,
    suffix: "+",
    label: "Families Supported",
    description: "Sustainable livelihoods and housing",
  },
  {
    icon: UtensilsCrossed,
    value: 850000,
    suffix: "+",
    label: "Meals Served",
    description: "Nutrition programs for communities",
  },
  {
    icon: TreePine,
    value: 45000,
    suffix: "+",
    label: "Trees Planted",
    description: "Environmental restoration across India",
  },
  {
    icon: Stethoscope,
    value: 28000,
    suffix: "+",
    label: "Health Checkups",
    description: "Free medical care in rural areas",
  },
  {
    icon: Users,
    value: 2500,
    suffix: "+",
    label: "Active Volunteers",
    description: "Passionate people driving change",
  },
];

export function Impact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <SectionWrapper id="impact" padding="lg">
      <div ref={sectionRef} className="w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-8 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-muted-orange mb-4"
          >
            Our Impact
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-charcoal leading-[1.15] tracking-tight"
          >
            Numbers that tell <br className="hidden sm:block" />
            our story of impact
          </motion.h2>
        </div>

        {/* Stats Grid with Tilt Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {impactStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.15 + i * 0.1,
                ease: [0.25, 0.4, 0.25, 1],
              }}
            >
              <TiltCard className="h-full">
                <div className="group relative h-full p-8 text-center rounded-3xl bg-white/50 border border-sand/30 hover:border-forest/20 hover:bg-white/80 transition-all duration-500 hover:shadow-[0_8px_40px_rgba(45,90,61,0.06)]">
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-forest/8 flex items-center justify-center shrink-0 group-hover:bg-forest group-hover:scale-110 transition-all duration-300">
                      <stat.icon className="w-5 h-5 text-forest group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <div className="font-display text-3xl md:text-4xl font-bold text-charcoal">
                        <AnimatedCounter
                          end={stat.value}
                          suffix={stat.suffix}
                          duration={2}
                        />
                      </div>
                      <div className="mt-1 font-medium text-charcoal text-sm">
                        {stat.label}
                      </div>
                      <div className="mt-1 text-warm-gray text-xs">
                        {stat.description}
                      </div>
                    </div>
                  </div>
                  {/* Hover accent line */}
                  <div className="absolute bottom-0 left-7 right-7 h-px bg-gradient-to-r from-transparent via-forest/15 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
