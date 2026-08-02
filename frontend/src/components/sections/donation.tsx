"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import {
  Heart,
  Shield,
  Repeat,
  CreditCard,
  Lock,
  TrendingUp,
  GraduationCap,
  UtensilsCrossed,
} from "lucide-react";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";

const amounts = [25, 50, 100, 250, 500];

const impactItems = [
  {
    amount: "$25",
    impact: "Provides school supplies for one child for a year",
    icon: GraduationCap,
  },
  {
    amount: "$50",
    impact: "Feeds a family of four for one month",
    icon: UtensilsCrossed,
  },
  {
    amount: "$100",
    impact: "Funds a complete health checkup for a family",
    icon: Heart,
  },
  {
    amount: "$250",
    impact: "Builds a clean water well for a village",
    icon: TrendingUp,
  },
];

export function Donation() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [selectedAmount, setSelectedAmount] = useState(100);
  const [customAmount, setCustomAmount] = useState("");
  const [isRecurring, setIsRecurring] = useState(false);

  return (
    <SectionWrapper id="donate" padding="lg" className="relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-forest/3 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-muted-orange/3 rounded-full blur-3xl" />
      </div>

      <div ref={sectionRef} className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-8 lg:px-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-muted-orange mb-4"
          >
            Make a Difference
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-charcoal leading-[1.15] tracking-tight"
          >
            Every rupee builds <br className="hidden sm:block" />
            <span className="text-forest">a bridge to change</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-5 text-warm-gray leading-relaxed max-w-xl mx-auto"
          >
            100% of your donation goes directly to our programs. Our operational
            costs are covered by foundation grants, so every cent you give
            creates impact.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 md:gap-10">
          {/* Donation Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-3 bg-white rounded-[2rem] p-8 md:p-10 shadow-[0_8px_60px_rgba(0,0,0,0.06)] border border-sand/20"
          >
            {/* Recurring Toggle */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-cream mb-7">
              <div className="flex items-center gap-2.5">
                <Repeat className="w-4 h-4 text-forest" />
                <span className="text-sm font-medium text-charcoal">
                  Monthly Donation
                </span>
              </div>
              <button
                onClick={() => setIsRecurring(!isRecurring)}
                className={`relative w-12 h-7 rounded-full transition-colors duration-300 ${
                  isRecurring ? "bg-forest" : "bg-sand"
                }`}
                aria-label="Toggle monthly donation"
              >
                <motion.div
                  animate={{ x: isRecurring ? 22 : 2 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-1 w-5 h-5 rounded-full bg-white shadow-sm"
                />
              </button>
            </div>

            {/* Amount Selection */}
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3.5 mb-7">
              {amounts.map((amount) => (
                <button
                  key={amount}
                  onClick={() => {
                    setSelectedAmount(amount);
                    setCustomAmount("");
                  }}
                  className={`py-4 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    selectedAmount === amount && !customAmount
                      ? "bg-forest text-white shadow-lg shadow-forest/15"
                      : "bg-cream text-charcoal hover:bg-sand-light border border-sand/30"
                  }`}
                >
                  ${amount}
                </button>
              ))}
            </div>

            {/* Custom Amount */}
            <div className="relative mb-8">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-warm-gray font-medium">
                $
              </span>
              <input
                type="number"
                placeholder="Custom amount"
                value={customAmount}
                onChange={(e) => {
                  setCustomAmount(e.target.value);
                  setSelectedAmount(0);
                }}
                className="w-full pl-8 pr-4 py-3.5 rounded-xl bg-cream border border-sand/30 text-charcoal placeholder:text-warm-gray/60 focus:outline-none focus:border-forest/30 focus:ring-2 focus:ring-forest/10 transition-all duration-300 text-sm"
              />
            </div>

            {/* Donate Button */}
            <InteractiveHoverButton
              variant="primary"
              size="lg"
              className="w-full !text-base !py-5"
              icon={<Heart className="w-4.5 h-4.5" />}
            >
              Donate ${customAmount || selectedAmount || "..."}
              {isRecurring ? " / month" : ""}
            </InteractiveHoverButton>

            {/* Trust Badges */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-[11px] text-warm-gray">
              <span className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5" />
                256-bit SSL Encrypted
              </span>
              <span className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" />
                PCI DSS Compliant
              </span>
              <span className="flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5" />
                Stripe Secured
              </span>
            </div>
          </motion.div>

          {/* Right: Impact + Transparency */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Where Your Money Goes */}
            <div className="bg-white rounded-[2rem] p-8 border border-sand/20 shadow-[0_4px_30px_rgba(0,0,0,0.03)]">
              <h3 className="font-display text-lg font-semibold text-charcoal mb-5">
                Where your money goes
              </h3>
              <div className="space-y-4">
                {[
                  { label: "Direct Programs", pct: 82, color: "bg-forest" },
                  { label: "Community Grants", pct: 12, color: "bg-muted-orange" },
                  { label: "Research & Monitoring", pct: 6, color: "bg-earth" },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="font-medium text-charcoal">{item.label}</span>
                      <span className="font-semibold text-charcoal">{item.pct}%</span>
                    </div>
                    <div className="h-2 bg-cream rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${item.pct}%` } : {}}
                        transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
                        className={`h-full rounded-full ${item.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Impact Items */}
            <div className="bg-white rounded-[2rem] p-8 border border-sand/20 shadow-[0_4px_30px_rgba(0,0,0,0.03)]">
              <h3 className="font-display text-lg font-semibold text-charcoal mb-5">
                Your impact
              </h3>
              <div className="space-y-4">
                {impactItems.map((item) => (
                  <div
                    key={item.amount}
                    className="flex items-start gap-3.5 p-3.5 rounded-xl hover:bg-cream/60 transition-colors duration-200"
                  >
                    <div className="w-8 h-8 rounded-lg bg-forest/8 flex items-center justify-center shrink-0">
                      <item.icon className="w-4 h-4 text-forest" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-forest">
                        {item.amount}
                      </span>
                      <p className="text-xs text-warm-gray leading-relaxed">
                        {item.impact}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
