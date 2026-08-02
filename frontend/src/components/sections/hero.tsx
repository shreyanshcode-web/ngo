"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, Heart, Users } from "lucide-react";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { MagneticWrapper } from "@/components/ui/magnetic-wrapper";
import { AnimatedCounter } from "@/components/ui/animated-counter";

const stats = [
  { label: "Lives Changed", value: 50000, suffix: "+" },
  { label: "Districts Covered", value: 75, suffix: "+" },
  { label: "Active Volunteers", value: 2500, suffix: "+" },
];

// Staggered word reveal component
function AnimatedWords({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.3em]">
          <motion.span
            initial={{ y: "110%", filter: "blur(8px)" }}
            animate={{ y: "0%", filter: "blur(0px)" }}
            transition={{
              duration: 0.8,
              delay: delay + i * 0.08,
              ease: [0.25, 0.4, 0.25, 1],
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.8], [1, 0.95]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-20"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/40 to-charcoal/70 z-10" />
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.5, delay: 2.2, ease: [0.25, 0.4, 0.25, 1] }}
          src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1920&q=80"
          alt="Children in a classroom learning together"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Grain overlay */}
      <div className="absolute inset-0 z-10 opacity-[0.04] pointer-events-none bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/%3E%3C/svg%3E')]" />

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity, scale }}
        className="relative z-20 w-full max-w-6xl mx-auto px-5 sm:px-6 md:px-8 lg:px-10 text-center pt-28 md:pt-32 pb-20"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 mb-8"
        >
          <Heart className="w-3.5 h-3.5 text-muted-orange" fill="currentColor" />
          <span className="text-xs font-medium text-white/90 tracking-wide uppercase">
            Empowering Communities Across India
          </span>
        </motion.div>

        {/* Main Headline — Word-by-word reveal */}
        <h3 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-white leading-[0.95] tracking-tight">
          <AnimatedWords text="Empowering Lives." delay={2.7} />
          <br />
          <AnimatedWords
            text="Uplifting Communities."
            className="text-sand-light"
            delay={3.1}
          />
        </h3>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.5 }}
          className="mt-6 md:mt-8 text-base md:text-lg lg:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed font-light"
        >
          We believe every person deserves access to education, healthcare, and
          opportunity. Working across communities in India, we
          transform lives through agriculture, education, health, and
          sustainable development.
        </motion.p>

        {/* CTAs with magnetic effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.7 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MagneticWrapper strength={0.12}>
            <InteractiveHoverButton
              variant="orange"
              size="lg"
              href="#donate"
              className="min-w-[200px]"
            >
              Donate Now
            </InteractiveHoverButton>
          </MagneticWrapper>
          <MagneticWrapper strength={0.12}>
            <InteractiveHoverButton
              variant="outline"
              size="lg"
              href="#volunteer"
              className="!border-white/30 !text-white hover:!bg-white/10 hover:!border-white/50 min-w-[200px]"
              icon={<Users className="w-4 h-4" />}
            >
              Become a Volunteer
            </InteractiveHoverButton>
          </MagneticWrapper>
        </motion.div>

        {/* Animated Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.9 }}
          className="mt-16 md:mt-24 flex flex-col sm:flex-row items-center justify-center gap-10 sm:gap-0 sm:divide-x sm:divide-white/10"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center sm:px-8 lg:px-12 first:pr-8 sm:first:pr-8 last:pl-8">
              <div className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white">
                <AnimatedCounter
                  end={stat.value}
                  suffix={stat.suffix}
                  duration={2.5}
                />
              </div>
              <div className="mt-1 text-xs md:text-sm text-white/50 font-medium tracking-wide uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 4.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-medium text-white/40 tracking-[0.2em] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-white/40" />
        </motion.div>
      </motion.div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream to-transparent z-20" />
    </section>
  );
}
