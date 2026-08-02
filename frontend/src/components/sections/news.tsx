"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeader } from "@/components/ui/section-header";
import { Clock, ArrowRight, Tag } from "lucide-react";

const articles = [
  {
    title: "New School Opens in Rural Tanzania",
    excerpt:
      "Our latest school in Arusha will serve 300 students and include a community library, science lab, and sports facilities.",
    category: "Education",
    date: "Jan 15, 2025",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600&q=80",
  },
  {
    title: "Annual Impact Report 2024 Released",
    excerpt:
      "Our most transparent report yet. See exactly how every dollar was spent, every life touched, and every goal met.",
    category: "Transparency",
    date: "Jan 8, 2025",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80",
  },
  {
    title: "Mobile Health Clinics Reach 50K Patients",
    excerpt:
      "A milestone for our healthcare initiative — 50,000 patients have received free medical care through our mobile clinics.",
    category: "Healthcare",
    date: "Dec 20, 2024",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600&q=80",
  },
];

export function News() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <SectionWrapper id="news" padding="lg" className="bg-white/40">
      <div ref={sectionRef} className="w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-8 lg:px-10">
        <SectionHeader
          label="Latest News"
          title="Stories from the field"
          description="Stay updated on our latest initiatives, milestones, and the communities we serve."
        />

        <div className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {articles.map((article, i) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.2 + i * 0.12,
                ease: [0.25, 0.4, 0.25, 1],
              }}
              className="group cursor-pointer text-center"
            >
              {/* Image */}
              <div className="relative rounded-2xl overflow-hidden aspect-[16/10] mb-6">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-semibold text-charcoal">
                    <Tag className="w-3 h-3" />
                    {article.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div>
                <div className="flex items-center justify-center gap-3 text-xs text-warm-gray mb-2">
                  <span>{article.date}</span>
                  <span className="w-1 h-1 rounded-full bg-sand" />
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-charcoal group-hover:text-forest transition-colors duration-300 mb-3 leading-snug">
                  {article.title}
                </h3>
                <p className="text-sm text-warm-gray leading-relaxed mb-3">
                  {article.excerpt}
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-forest opacity-0 group-hover:opacity-100 transition-all duration-300">
                  Read more
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
