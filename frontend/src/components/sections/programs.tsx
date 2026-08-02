"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeader } from "@/components/ui/section-header";
import { TiltCard } from "@/components/ui/tilt-card";
import {
  GraduationCap,
  Stethoscope,
  TreePine,
  Users,
  UtensilsCrossed,
  PawPrint,
  ArrowRight,
  X,
} from "lucide-react";

const programs = [
  {
    icon: GraduationCap,
    title: "Education & Literacy",
    shortDesc: "Quality learning for every child across India.",
    fullDesc:
      "From building schools in remote villages to providing digital learning tools in urban centers, our education program ensures no child is left behind. We've established schools across India, trained 800+ teachers, and provided scholarships to over 3,000 students.",
    color: "from-forest/8 to-forest/3",
    accent: "bg-forest",
    image:
      "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600&q=80",
    stats: "12,500 children educated",
  },
  {
    icon: Stethoscope,
    title: "Health & Family Welfare",
    shortDesc: "Bringing medical care to underserved communities.",
    fullDesc:
      "Our mobile health clinics travel to the most underserved regions, providing free checkups, vaccinations, maternal care, and HIV/AIDS awareness programs. We've partnered with hospitals and trained 200+ community health workers.",
    color: "from-muted-orange/8 to-muted-orange/3",
    accent: "bg-muted-orange",
    image:
      "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600&q=80",
    stats: "28,000+ health checkups",
  },
  {
    icon: TreePine,
    title: "Agriculture & Environment",
    shortDesc: "Sustainable farming and environmental restoration.",
    fullDesc:
      "Through sustainable agriculture training, reforestation drives, clean water projects, and renewable energy initiatives, we help farming communities protect their natural resources while building livelihoods across India.",
    color: "from-earth/8 to-earth/3",
    accent: "bg-earth",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&q=80",
    stats: "45,000+ trees planted",
  },
  {
    icon: Users,
    title: "Women's Empowerment",
    shortDesc: "When you empower a woman, you empower a community.",
    fullDesc:
      "Through vocational training, micro-finance (SHGs), and leadership programs, we help women become economically independent. Our women-led cooperatives have transformed thousands of families.",
    color: "from-sand/30 to-sand/10",
    accent: "bg-sand-dark",
    image:
      "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=600&q=80",
    stats: "5,000+ women empowered",
  },
  {
    icon: UtensilsCrossed,
    title: "Food & Nutrition",
    shortDesc: "Nourishing communities, one meal at a time.",
    fullDesc:
      "From school meal programs to community kitchens and nutrition awareness drives, we fight hunger at its roots. Our programs serve meals daily across community centers in rural and urban India.",
    color: "from-muted-orange/6 to-muted-orange/2",
    accent: "bg-muted-orange",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=80",
    stats: "850,000+ meals served",
  },
  {
    icon: PawPrint,
    title: "Animal Husbandry & Welfare",
    shortDesc: "Supporting livestock and animal welfare in rural India.",
    fullDesc:
      "Our animal husbandry program provides veterinary care, dairying support, and training for rural communities dependent on livestock. We also work in fisheries and sustainable animal welfare practices.",
    color: "from-forest/6 to-forest/2",
    accent: "bg-forest-light",
    image:
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&q=80",
    stats: "2,000+ families supported",
  },
];

export function Programs() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [selectedProgram, setSelectedProgram] = useState<number | null>(null);

  return (
    <SectionWrapper id="programs" padding="lg">
      <div ref={sectionRef} className="w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-8 lg:px-10">
        <SectionHeader
          label="Our Programs"
          title="Programs that drive real change"
          description="Working across agriculture, education, health, and more — each program is designed to be self-sustaining, community-led, and deeply impactful across India."
        />

        <div className="mt-16 md:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {programs.map((program, i) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.1 + i * 0.08,
                ease: [0.25, 0.4, 0.25, 1],
              }}
            >
              <TiltCard className="h-full">
                <div
                  onClick={() => setSelectedProgram(i)}
                  className="group relative cursor-pointer rounded-3xl overflow-hidden bg-white/60 border border-sand/30 hover:border-forest/20 transition-all duration-500 hover:shadow-[0_12px_48px_rgba(45,90,61,0.08)] h-full"
                >
                  {/* Image */}
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <div
                        className={`w-10 h-10 rounded-xl ${program.accent} flex items-center justify-center`}
                      >
                        <program.icon className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="text-[11px] font-medium text-white/70 tracking-wide">
                        {program.stats}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 text-center md:p-8">
                    <h3 className="font-display text-lg font-semibold text-charcoal mb-3 group-hover:text-forest transition-colors duration-300">
                      {program.title}
                    </h3>
                    <p className="text-sm text-warm-gray leading-relaxed">
                      {program.shortDesc}
                    </p>
                    <div className="mt-4 flex items-center justify-center gap-1.5 text-xs font-medium text-forest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Learn more
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProgram !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/40 backdrop-blur-sm"
            onClick={() => setSelectedProgram(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white rounded-3xl max-w-lg w-full p-8 md:p-10 shadow-2xl"
            >
              <button
                onClick={() => setSelectedProgram(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-cream flex items-center justify-center hover:bg-sand transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4 text-charcoal" />
              </button>

              <div className="w-14 h-14 rounded-2xl bg-forest/8 flex items-center justify-center mb-5">
                {(() => {
                  const Icon = programs[selectedProgram].icon;
                  return <Icon className="w-6 h-6 text-forest" />;
                })()}
              </div>
              <h3 className="font-display text-2xl font-semibold text-charcoal mb-3">
                {programs[selectedProgram].title}
              </h3>
              <p className="text-warm-gray leading-relaxed text-sm">
                {programs[selectedProgram].fullDesc}
              </p>
              <div className="mt-6 flex items-center gap-3 text-sm font-medium text-forest">
                <div className="w-2 h-2 rounded-full bg-forest" />
                {programs[selectedProgram].stats}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
