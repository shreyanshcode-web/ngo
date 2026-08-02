"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import {
  FileText,
  MessageCircle,
  GraduationCap,
  Rocket,
} from "lucide-react";

const steps = [
  {
    icon: FileText,
    title: "Apply",
    description:
      "Fill out a simple application. Tell us about yourself, your passion, and how you'd like to contribute.",
  },
  {
    icon: MessageCircle,
    title: "Interview",
    description:
      "A friendly 30-minute conversation to understand your goals and match you with the right program.",
  },
  {
    icon: GraduationCap,
    title: "Training",
    description:
      "Comprehensive onboarding that prepares you with skills, context, and confidence to make an impact.",
  },
  {
    icon: Rocket,
    title: "Start Helping",
    description:
      "Join a team, pick a project, and begin creating real change in communities that need you most.",
  },
];

export function Volunteer() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <SectionWrapper id="volunteer" padding="lg" className="bg-white/40">
      <div ref={sectionRef} className="w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left: Text */}
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6 }}
              className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-muted-orange mb-4"
            >
              Join Us
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
              animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-charcoal leading-[1.15] tracking-tight"
            >
              Your journey to{" "}
              <span className="text-forest">making a difference</span> starts
              here
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-5 text-warm-gray leading-relaxed"
            >
              Whether you have an hour a week or a year to give, there&apos;s a
              place for you. Our volunteer programs are designed to be flexible,
              rewarding, and deeply meaningful.
            </motion.p>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-10 flex gap-10"
            >
              <div>
                <div className="font-display text-2xl font-bold text-charcoal">
                  94%
                </div>
                <div className="text-xs text-warm-gray">Volunteer satisfaction</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-charcoal">
                  2,500+
                </div>
                <div className="text-xs text-warm-gray">Active volunteers</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-charcoal">
                  20+
                </div>
                <div className="text-xs text-warm-gray">States in India</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-8"
            >
              <InteractiveHoverButton variant="primary" size="lg" href="/volunteer">
                Start Your Journey
              </InteractiveHoverButton>
            </motion.div>
          </div>

          {/* Right: Steps */}
          <div className="relative">
            {/* Animated progress line */}
            <div className="absolute left-6 top-8 bottom-8 w-px">
              <motion.div
                initial={{ scaleY: 0 }}
                animate={isInView ? { scaleY: 1 } : {}}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                className="w-full h-full bg-gradient-to-b from-forest/30 via-forest/20 to-sand/30 origin-top"
              />
            </div>

            <div className="space-y-10">
              {steps.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: 0.5 + i * 0.15,
                    ease: [0.25, 0.4, 0.25, 1],
                  }}
                  className="relative flex gap-5 pl-0"
                >
                  {/* Step number */}
                  <div className="relative z-10 shrink-0 w-12 h-12 rounded-2xl bg-white border border-sand/40 flex items-center justify-center shadow-sm">
                    <step.icon className="w-5 h-5 text-forest" />
                  </div>

                  <div className="pt-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold text-muted-orange tracking-wider">
                        STEP {i + 1}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-charcoal">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-warm-gray leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
