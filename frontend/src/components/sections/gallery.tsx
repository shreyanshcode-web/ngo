"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeader } from "@/components/ui/section-header";
import { Marquee } from "@/components/ui/marquee";

const row1Images = [
  {
    src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=80",
    alt: "Children receiving education supplies",
  },
  {
    src: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=600&q=80",
    alt: "Student reading with enthusiasm",
  },
  {
    src: "https://images.unsplash.com/photo-1594708767771-a7502209ff7e?w=600&q=80",
    alt: "Community health camp",
  },
  {
    src: "https://images.unsplash.com/photo-1564429238961-bf5a587e0fef?w=600&q=80",
    alt: "Volunteers building a school",
  },
  {
    src: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600&q=80",
    alt: "Children learning in classroom",
  },
  {
    src: "https://images.unsplash.com/photo-1578357078586-491adf1aa5ba?w=600&q=80",
    alt: "Clean water project",
  },
];

const row2Images = [
  {
    src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&q=80",
    alt: "Environmental restoration",
  },
  {
    src: "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=600&q=80",
    alt: "Women empowerment workshop",
  },
  {
    src: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=600&q=80",
    alt: "Donation drive event",
  },
  {
    src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&q=80",
    alt: "Youth leadership program",
  },
  {
    src: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=600&q=80",
    alt: "Community outreach",
  },
  {
    src: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=600&q=80",
    alt: "Team collaboration",
  },
];

function ImageMarqueeCard({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  return (
    <div className="relative w-64 md:w-72 h-44 md:h-52 shrink-0 rounded-2xl overflow-hidden group cursor-pointer border border-sand/20">
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-charcoal/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      {/* Label */}
      <div className="absolute inset-0 flex items-end justify-start p-4">
        <span className="text-xs font-medium text-white bg-white/15 backdrop-blur-md px-3 py-1.5 rounded-full translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          {alt}
        </span>
      </div>
      {/* Accent dot */}
      <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-white/0 group-hover:bg-forest transition-all duration-500 opacity-0 group-hover:opacity-100 scale-0 group-hover:scale-100" />
    </div>
  );
}

export function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <SectionWrapper id="gallery" padding="lg" className="bg-white/40">
      <div ref={sectionRef} className="w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-8 lg:px-10">
        <SectionHeader
          label="Gallery"
          title="Moments that define our mission"
          description="A glimpse into the communities we serve and the lives we touch every day."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mt-14 md:mt-20 flex flex-col items-center justify-center overflow-hidden"
        >
          {/* First Row — scrolling left */}
          <Marquee pauseOnHover repeat={3} duration="35s" className="[--gap:1rem]">
            {row1Images.map((img) => (
              <ImageMarqueeCard key={img.src} src={img.src} alt={img.alt} />
            ))}
          </Marquee>

          {/* Second Row — scrolling right (reversed) */}
          <Marquee reverse pauseOnHover repeat={3} duration="35s" className="[--gap:1rem] mt-4">
            {row2Images.map((img) => (
              <ImageMarqueeCard key={img.src} src={img.src} alt={img.alt} />
            ))}
          </Marquee>

          {/* Left fade */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-cream/40 to-transparent z-10" />
          {/* Right fade */}
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-cream/40 to-transparent z-10" />
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
