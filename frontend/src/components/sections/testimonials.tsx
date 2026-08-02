"use client";

import { useCallback, useRef } from "react";
import { motion, useInView } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeader } from "@/components/ui/section-header";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

type TestimonialType = "beneficiary" | "volunteer" | "partner";

interface Testimonial {
  name: string;
  role: string;
  text: string;
  type: TestimonialType;
  stars: number;
}

const testimonials: Testimonial[] = [
  {
    name: "Amina Hassan",
    role: "Parent, Nairobi",
    text: "Triveni Sansthan gave my daughter something I never could — an education. She's now the first in our family to attend university. They didn't just change her life; they changed our entire family's future.",
    type: "beneficiary",
    stars: 5,
  },
  {
    name: "David Chen",
    role: "Volunteer, Singapore",
    text: "I came for a two-week assignment and stayed for six months. The impact you can see with your own eyes, the communities that welcome you — it transforms you as much as you help them.",
    type: "volunteer",
    stars: 5,
  },
  {
    name: "Dr. Sarah Okonkwo",
    role: "Partner, WHO",
    text: "In my 20 years of public health work, I've rarely seen an organization this effective. Their community health model is replicable, scalable, and genuinely saves lives.",
    type: "partner",
    stars: 5,
  },
  {
    name: "Rajesh Kumar",
    role: "Teacher, Jaipur",
    text: "When Triveni Sansthan built our school, they didn't just give us walls. They trained us, equipped us, and trusted us to lead. Today, 400 children learn here every day.",
    type: "beneficiary",
    stars: 5,
  },
  {
    name: "Maria Santos",
    role: "Volunteer, Brazil",
    text: "The transparency here is unreal. You know exactly where your time and money go. I've never felt more confident supporting an organization.",
    type: "volunteer",
    stars: 5,
  },
  {
    name: "James Whitfield",
    role: "Corporate Partner, Stripe",
    text: "We've partnered with dozens of nonprofits. Triveni Sansthan stands apart for their accountability, innovation, and the measurable results they deliver quarter after quarter.",
    type: "partner",
    stars: 5,
  },
];

const typeLabels = {
  beneficiary: "Beneficiary",
  volunteer: "Volunteer",
  partner: "Partner",
};

const typeColors = {
  beneficiary: "bg-forest/10 text-forest",
  volunteer: "bg-muted-orange/10 text-muted-orange",
  partner: "bg-earth/10 text-earth",
};

export function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      slidesToScroll: 1,
      containScroll: "trimSnaps",
    },
    [Autoplay({ delay: 5000, stopOnInteraction: true })]
  );

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <SectionWrapper id="testimonials" padding="lg">
      <div ref={sectionRef} className="w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-8 lg:px-10">
        <div className="flex flex-col items-center mb-12 md:mb-20 text-center">
          <SectionHeader
            label="Testimonials"
            title="Stories from the people we serve"
            description="Real voices. Real impact. Real gratitude."
            align="left"
          />
          {/* Navigation */}
          <div className="flex gap-2 mt-6">
            <button
              onClick={scrollPrev}
              className="w-10 h-10 rounded-full border border-sand/50 flex items-center justify-center hover:bg-forest hover:text-white hover:border-forest transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={scrollNext}
              className="w-10 h-10 rounded-full border border-sand/50 flex items-center justify-center hover:bg-forest hover:text-white hover:border-forest transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6 md:gap-8">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="flex-none w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                >
                  <div className="h-full p-7 text-center md:p-8 rounded-3xl bg-white/60 border border-sand/30 hover:border-forest/15 transition-all duration-500 hover:shadow-[0_8px_40px_rgba(45,90,61,0.05)]">
                    {/* Stars */}
                    <div className="flex justify-center gap-0.5 mb-4">
                      {Array.from({ length: testimonial.stars }).map((_, j) => (
                        <Star
                          key={j}
                          className="w-3.5 h-3.5 text-muted-orange"
                          fill="currentColor"
                        />
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-sm text-charcoal-light leading-relaxed mb-6">
                      &ldquo;{testimonial.text}&rdquo;
                    </p>

                    {/* Author */}
                    <div className="flex items-center justify-center gap-3 pt-4 border-t border-sand/20">
                      <div className="w-10 h-10 rounded-full bg-forest/10 flex items-center justify-center text-sm font-bold text-forest">
                        {testimonial.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-charcoal">
                          {testimonial.name}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-warm-gray">
                            {testimonial.role}
                          </span>
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${typeColors[testimonial.type]}`}
                          >
                            {typeLabels[testimonial.type]}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
