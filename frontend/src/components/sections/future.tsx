"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { MagneticWrapper } from "@/components/ui/magnetic-wrapper";
import {
  Target,
  Zap,
  Globe,
  ArrowRight,
} from "lucide-react";

const goals = [
  {
    icon: Target,
    title: "100 Communities by 2030",
    description:
      "We're on track to transform 100 communities across 25 countries with integrated education, healthcare, and economic programs.",
  },
  {
    icon: Zap,
    title: "Zero Hunger Initiative",
    description:
      "Our goal is to eliminate food insecurity in every community we serve by 2028 through sustainable agriculture and community kitchens.",
  },
  {
    icon: Globe,
    title: "Climate Action Network",
    description:
      "Building a global network of 1 million climate volunteers to restore ecosystems and promote sustainable living practices.",
  },
];

export function Future() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const orbY1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const orbY2 = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <SectionWrapper id="future" padding="lg">
      <div ref={sectionRef} className="w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-8 lg:px-10">
        <div className="relative rounded-[2.5rem] overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-forest-dark via-forest to-forest-dark" />

          {/* Parallax decorative orbs */}
          <div className="absolute inset-0 opacity-10 overflow-hidden">
            <motion.div
              style={{ y: orbY1 }}
              className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3"
            />
            <motion.div
              style={{ y: orbY2 }}
              className="absolute bottom-0 left-0 w-72 h-72 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/4"
            />
            <motion.div
              style={{ y: useTransform(scrollYProgress, [0, 1], [20, -20]) }}
              className="absolute top-1/3 left-1/2 w-48 h-48 bg-white/5 rounded-full"
            />
          </div>

          {/* Grain texture */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/%3E%3C/svg%3E')]" />

          <div className="relative z-10 p-10 md:p-14 lg:p-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Left: Content */}
              <div>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.6 }}
                  className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-sand-light/70 mb-4"
                >
                  Looking Ahead
                </motion.span>
                <motion.h2
                  initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
                  animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-[1.15] tracking-tight"
                >
                  The future we&apos;re{" "}
                  <span className="text-sand-light">building together</span>
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="mt-5 text-sand-light/70 leading-relaxed"
                >
                  Every year, we set ambitious goals that push us to do more, go
                  further, and reach deeper. Here&apos;s what&apos;s next on our
                  roadmap to a better world.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.3 }}
                  className="mt-8"
                >
                  <MagneticWrapper strength={0.12}>
                    <InteractiveHoverButton
                      variant="outline"
                      size="lg"
                      href="#donate"
                      className="!border-white/30 !text-white hover:!bg-white/10 hover:!border-white/50"
                      icon={<ArrowRight className="w-4 h-4" />}
                    >
                      Support Our Vision
                    </InteractiveHoverButton>
                  </MagneticWrapper>
                </motion.div>
              </div>

              {/* Right: Goals */}
              <div className="space-y-6">
                {goals.map((goal, i) => (
                  <motion.div
                    key={goal.title}
                    initial={{ opacity: 0, x: 30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{
                      duration: 0.6,
                      delay: 0.3 + i * 0.12,
                      ease: [0.25, 0.4, 0.25, 1],
                    }}
                    className="group p-7 rounded-2xl bg-white/8 border border-white/10 hover:bg-white/12 hover:border-white/20 transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-sand-light/20 transition-colors duration-300">
                        <goal.icon className="w-5 h-5 text-sand-light" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-semibold text-white mb-2">
                          {goal.title}
                        </h3>
                        <p className="text-sm text-sand-light/60 leading-relaxed">
                          {goal.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
