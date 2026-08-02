"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeader } from "@/components/ui/section-header";
import { RevealText } from "@/components/ui/reveal-text";
import { TiltCard } from "@/components/ui/tilt-card";
import { Leaf, Heart, Globe, Shield, Sparkles, Users } from "lucide-react";

const pillars = [
  {
    icon: Heart,
    title: "Education & Skill Development",
    description:
      "We promote education and skill development to unlock the potential of every individual, especially in underserved communities across India.",
  },
  {
    icon: Globe,
    title: "Healthcare & Social Welfare",
    description:
      "We support healthcare initiatives and social welfare programs to ensure every person has access to medical care and a dignified life.",
  },
  {
    icon: Leaf,
    title: "Women & Youth Empowerment",
    description:
      "We empower women and youth through vocational training, leadership programs, and micro-finance to build self-reliant communities.",
  },
];

export function Mission() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const quoteInView = useInView(quoteRef, { once: true, margin: "-80px" });

  const { scrollYProgress } = useScroll({
    target: quoteRef,
    offset: ["start end", "end start"],
  });
  const decorY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <SectionWrapper id="mission" padding="lg">
      <div ref={sectionRef} className="w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-8 lg:px-10">
        <SectionHeader
          label="Our Vision & Mission"
          title="Building a compassionate, educated and empowered society"
          description="Through sustainable social initiatives and inclusive development, Triveni Sansthan works to create lasting change across India."
        />

        {/* Vision Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 md:mt-24 relative overflow-hidden rounded-3xl bg-forest p-10 md:p-14 lg:p-16"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-sand-light/70 mb-4">
              Our Vision
            </span>
            <p className="font-display text-xl md:text-2xl lg:text-3xl text-white font-medium leading-snug">
              To build a compassionate, educated, healthy and empowered society
              through sustainable social initiatives and inclusive development.
            </p>
          </div>
        </motion.div>

        {/* Mission Pillars */}
        <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.2 + i * 0.15,
                ease: [0.25, 0.4, 0.25, 1],
              }}
            >
              <TiltCard className="h-full">
                <div className="group relative h-full p-8 text-center md:p-10 rounded-3xl bg-white/60 border border-sand/30 hover:border-forest/20 transition-all duration-500 hover:shadow-[0_8px_40px_rgba(45,90,61,0.06)]">
                  <div className="w-12 h-12 mx-auto mb-7 rounded-2xl bg-forest/8 flex items-center justify-center group-hover:bg-forest group-hover:scale-110 transition-all duration-300">
                    <pillar.icon className="w-5.5 h-5.5 text-forest group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-charcoal mb-4">
                    {pillar.title}
                  </h3>
                  <p className="text-warm-gray text-sm leading-relaxed">
                    {pillar.description}
                  </p>
                  <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-forest/10 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Mission Goals */}
        <div className="mt-16 md:mt-24">
          <motion.h3
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center font-display text-2xl md:text-3xl font-semibold text-charcoal mb-12"
          >
            Our Mission
          </motion.h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Sparkles, text: "Promote education and skill development" },
              { icon: Heart, text: "Support healthcare and social welfare" },
              { icon: Users, text: "Empower women and youth" },
              { icon: Leaf, text: "Protect the environment" },
              { icon: Globe, text: "Preserve Indian culture and values" },
              { icon: Shield, text: "Serve underprivileged communities" },
            ].map((goal, i) => (
              <motion.div
                key={goal.text}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.08 }}
                className="flex items-center gap-4 p-5 rounded-2xl bg-white/60 border border-sand/30 hover:border-forest/20 hover:bg-white/80 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-forest/8 flex items-center justify-center shrink-0">
                  <goal.icon className="w-5 h-5 text-forest" />
                </div>
                <span className="text-sm font-medium text-charcoal">
                  {goal.text}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mission Statement Banner with Parallax Decor */}
        <div ref={quoteRef} className="relative mt-16 md:mt-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={quoteInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="relative overflow-hidden rounded-3xl bg-forest p-10 md:p-14 lg:p-20"
          >
            {/* Parallax decorative elements */}
            <motion.div
              style={{ y: decorY }}
              className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"
            />
            <motion.div
              style={{ y: useTransform(scrollYProgress, [0, 1], [-20, 20]) }}
              className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"
            />
            <motion.div
              style={{ y: useTransform(scrollYProgress, [0, 1], [30, -30]) }}
              className="absolute top-1/2 left-1/3 w-32 h-32 bg-white/3 rounded-full"
            />

            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <RevealText>
                <blockquote className="font-display text-2xl md:text-3xl lg:text-4xl text-white font-medium leading-snug">
                  &ldquo;The best way to find yourself is to lose yourself in the
                  service of others.&rdquo;
                </blockquote>
              </RevealText>
              <RevealText delay={0.1}>
                <p className="mt-6 text-sand-light/70 text-sm font-medium">
                  — Mahatma Gandhi
                </p>
              </RevealText>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
