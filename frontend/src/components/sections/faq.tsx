"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeader } from "@/components/ui/section-header";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How is my donation used?",
    answer:
      "100% of public donations go directly to our programs. Our operational costs — staff salaries, office expenses, and administration — are covered entirely by foundation grants and corporate partnerships. This means every dollar you give feeds a child, builds a school, or provides healthcare.",
  },
  {
    question: "Is Triveni Sansthan a registered nonprofit?",
    answer:
      "Yes. Triveni Sansthan is a registered nonprofit organization under the Indian Trusts Act. All donations are eligible for tax benefits under Section 80G of the Income Tax Act. We publish annual financial audits conducted by independent auditors.",
  },
  {
    question: "How can I volunteer?",
    answer:
      "Visit our Volunteer section and fill out the application form. We have both on-ground and remote volunteer opportunities. On-ground volunteers typically commit to a minimum of two weeks, while remote volunteers can contribute as little as 5 hours per week. All volunteers receive comprehensive training.",
  },
  {
    question: "Can I visit the communities you work with?",
    answer:
      "Absolutely. We organize quarterly field visits for donors and supporters. These visits let you see our work firsthand, meet the communities we serve, and understand the impact of your contribution. Contact our partnerships team to learn about upcoming trips.",
  },
  {
    question: "How do you ensure transparency and accountability?",
    answer:
      "We publish quarterly financial reports, maintain an open-door policy for audits, and use blockchain technology to track donations. Every major donor receives a detailed impact report showing exactly how their funds were allocated. We also hold monthly town halls open to all stakeholders.",
  },
  {
    question: "Can I make a corporate partnership?",
    answer:
      "Yes. We offer flexible partnership models including sponsorship, employee giving programs, cause marketing, and skills-based volunteering. Our partnerships team will work with you to design a program that aligns with your company's values and CSR goals.",
  },
];

export function FAQ() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <SectionWrapper id="faq" padding="lg">
      <div ref={sectionRef} className="w-full max-w-3xl mx-auto px-5 sm:px-6 md:px-8 lg:px-10">
        <SectionHeader
          label="FAQ"
          title="Frequently asked questions"
          description="We believe in complete transparency. If you don't find your answer here, reach out anytime."
        />

        <div className="mt-14 md:mt-20 space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: 0.1 + i * 0.06,
                ease: [0.25, 0.4, 0.25, 1],
              }}
              className="rounded-2xl bg-white/60 border border-sand/30 overflow-hidden"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === i ? null : i)
                }
                className="w-full flex items-center justify-between p-7 text-center md:p-8"
                aria-expanded={openIndex === i}
              >
                <span className="font-display text-base md:text-lg font-medium text-charcoal pr-4">
                  {faq.question}
                </span>
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${
                    openIndex === i
                      ? "bg-forest text-white"
                      : "bg-cream text-charcoal"
                  }`}
                >
                  {openIndex === i ? (
                    <Minus className="w-4 h-4" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                </div>
              </button>
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
                  >
                    <div className="px-7 md:px-8 pb-7 md:pb-8">
                      <p className="text-sm text-warm-gray leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
