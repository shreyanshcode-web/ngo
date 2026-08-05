"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Send,
  Check,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";

const footerLinks = {
  Programs: [
    { label: "Education", href: "/#programs" },
    { label: "Healthcare", href: "/#programs" },
    { label: "Environment", href: "/#programs" },
    { label: "Women Empowerment", href: "/#programs" },
    { label: "Food Security", href: "/#programs" },
  ],
  "Get Involved": [
    { label: "Donate", href: "/#donate" },
    { label: "Volunteer", href: "/volunteer" },
    { label: "Corporate Partners", href: "#" },
    { label: "Fundraise", href: "#" },
    { label: "Events", href: "#" },
  ],
  Resources: [
    { label: "Gallery", href: "/gallery" },
    { label: "Annual Reports", href: "#" },
    { label: "Financial Transparency", href: "#" },
    { label: "Impact Dashboard", href: "#" },
    { label: "Press Kit", href: "#" },
    { label: "Blog", href: "/#news" },
  ],
};

const socialLinks = [
  { name: "Twitter/X", href: "#", icon: "𝕏" },
  { name: "Instagram", href: "#", icon: "IG" },
  { name: "LinkedIn", href: "#", icon: "in" },
  { name: "YouTube", href: "#", icon: "▶" },
];

export function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(footerRef, { once: true, margin: "-50px" });
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email && !subscribed) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer ref={footerRef} className="bg-charcoal text-white/80">
      {/* Pre-footer CTA */}
      <div className="border-b border-white/8">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-semibold text-white">
                Ready to make a difference?
              </h3>
              <p className="mt-2 text-white/50 text-sm max-w-md">
                Join thousands of volunteers and donors who are building
                a better tomorrow every day.
              </p>
            </div>
            <div className="flex gap-3">
              <InteractiveHoverButton
                variant="orange"
                size="lg"
                href="/#donate"
              >
                Donate Now
              </InteractiveHoverButton>
              <InteractiveHoverButton
                variant="outline"
                size="lg"
                href="/volunteer"
                className="!border-white/20 !text-white hover:!bg-white/10"
              >
                Volunteer
              </InteractiveHoverButton>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 md:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5" aria-label="Triveni Sansthan home">
              <Image
                src="/images/logo/logopng.png"
                alt="Triveni Sansthan"
                width={36}
                height={36}
                className="w-9 h-9 object-contain rounded-full"
              />
            </Link>
            <p className="text-sm text-white/40 leading-relaxed max-w-sm mb-6">
              Empowering communities through education, healthcare, and
              sustainable development. Because every person deserves a chance to
              thrive.
            </p>

            {/* Contact */}
            <div className="space-y-3">
              <a
                href="mailto:hello@trivenisansthan.org"
                className="flex items-center gap-2.5 text-sm text-white/50 hover:text-white/80 transition-colors"
              >
                <Mail className="w-4 h-4" />
                
              </a>
              <a
                href="tel:+919415817300"
                className="flex items-center gap-2.5 text-sm text-white/50 hover:text-white/80 transition-colors"
              >
                <Phone className="w-4 h-4" />
                +91 9415817300
              </a>
              <div className="flex items-start gap-2.5 text-sm text-white/50">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>
                  Triveni Sansthan
                  <br />
                  India
                </span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs text-white/40 hover:bg-forest hover:text-white hover:border-forest transition-all duration-300 hover:scale-110"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-semibold tracking-[0.15em] uppercase text-white/70 mb-5">
                {category}
              </h4>
              <ul className="space-y-3.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/40 hover:text-white/80 transition-colors duration-200 flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-16 pt-12 border-t border-white/8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h4 className="text-sm font-semibold text-white mb-2">
                Stay in the loop
              </h4>
              <p className="text-xs text-white/40">
                Monthly updates on our impact, stories, and ways to help.
              </p>
            </div>
            <div className="flex w-full sm:w-auto">
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 sm:w-64 px-4 py-2.5 rounded-l-xl bg-white/5 border border-white/10 border-r-0 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/20 focus:bg-white/10 transition-all duration-300"
              />
              <button
                onClick={handleSubscribe}
                className="px-5 py-2.5 rounded-r-xl bg-forest hover:bg-forest-dark text-white text-sm font-medium transition-all duration-300 flex items-center gap-2"
              >
                {subscribed ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Subscribed
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    Subscribe
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    
      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/30">
              &copy; {new Date().getFullYear()} Triveni Sansthan. All rights
              reserved.
            </p>
            <div className="flex items-center gap-5 text-xs text-white/30">
              <a href="#" className="hover:text-white/60 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white/60 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-white/60 transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
