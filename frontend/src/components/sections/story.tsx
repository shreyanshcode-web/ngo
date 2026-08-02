"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Quote } from "lucide-react";

const timeline = [
  {
    year: "2012",
    title: "A Small Beginning",
    description:
      "Triveni Sansthan started with a vision to serve underserved communities across India. No funding. No plan. Just purpose.",
  },
  {
    year: "2015",
    title: "First Programs Launch",
    description:
      "Launched education and healthcare programs across rural India, reaching hundreds of families in need.",
  },
  {
    year: "2018",
    title: "Expanding Reach",
    description:
      "Expanded operations across multiple states in India. Reached 10,000+ families through agriculture, education, and health initiatives.",
  },
  {
    year: "2021",
    title: "Healthcare Initiative",
    description:
      "Launched mobile health clinics and nutrition programs serving 50,000+ patients annually across India.",
  },
  {
    year: "2024",
    title: "Today & Beyond",
    description:
      "50,000+ lives touched. Communities transformed across India. And we're just getting started.",
  },
];

export function Story() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <SectionWrapper id="stories" padding="lg" className="bg-white/40">
      <div ref={sectionRef} className="w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-8 lg:px-10">
        {/* Top: Story + Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20 md:mb-28">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 0.4, 0.25, 1] }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=800&q=80"
                alt="A young student reading a book with joy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
            </div>
            {/* Floating accent card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="absolute -bottom-6 -right-4 md:right-6 bg-white rounded-2xl p-5 shadow-[0_8px_40px_rgba(0,0,0,0.08)]"
            >
              <div className="text-3xl font-display font-bold text-forest">
                12+
              </div>
              <div className="text-xs text-warm-gray font-medium">
                Years of Impact
              </div>
            </motion.div>
          </motion.div>

          {/* Text */}
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-muted-orange mb-4"
            >
              Our Story
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
              animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-charcoal leading-[1.15] tracking-tight"
            >
              It started with a vision to serve India
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-6 text-warm-gray leading-relaxed"
            >
              Triveni Sansthan was born from the need to serve underserved
              communities across India. We saw children without access to
              education, women with no healthcare, and farming families struggling
              to make ends meet. Instead of looking away, we rolled up our sleeves.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-6 text-warm-gray leading-relaxed"
            >
              What started as grassroots service grew into a nationwide movement.
              Today, Triveni Sansthan operates across India — working in
              agriculture, education, health, and sustainable development.
            </motion.p>

            {/* Quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-10 p-6 md:p-8 rounded-2xl bg-cream border border-sand/40 relative"
            >
              <Quote className="absolute top-5 left-5 md:top-6 md:left-6 w-5 h-5 text-forest/20" />
              <p className="text-sm italic text-charcoal-light leading-relaxed pl-5">
                &ldquo;I came to Triveni Sansthan as a volunteer. I stayed because
                I saw a little girl read her first word and light up like the
                world had opened its door.&rdquo;
              </p>
              <div className="mt-4 pl-5 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-forest/10 flex items-center justify-center text-xs font-bold text-forest">
                  PM
                </div>
                <div>
                  <div className="text-xs font-semibold text-charcoal">
                    Priya Mehta
                  </div>
                  <div className="text-[11px] text-warm-gray">
                    Volunteer since 2016
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Timeline */}
        <div>
          <motion.h3
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center font-display text-2xl md:text-3xl font-semibold text-charcoal mb-16"
          >
            Our Journey
          </motion.h3>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-sand/50" />

            <div className="space-y-12 md:space-y-16">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: 0.4 + i * 0.12,
                    ease: [0.25, 0.4, 0.25, 1],
                  }}
                  className={`relative flex flex-col md:flex-row items-start gap-6 md:gap-0 ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-forest border-4 border-cream z-10" />

                  {/* Content */}
                  <div
                    className={`ml-10 md:ml-0 md:w-1/2 ${
                      i % 2 === 0 ? "md:pr-16" : "md:pl-16"
                    }`}
                  >
                    <span className="inline-block text-xs font-bold tracking-wider text-muted-orange mb-2">
                      {item.year}
                    </span>
                    <h4 className="font-display text-lg font-semibold text-charcoal">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm text-warm-gray leading-relaxed">
                      {item.description}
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
