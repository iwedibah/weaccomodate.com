'use client';

import { motion } from 'framer-motion';
import { Search, CheckCircle, CreditCard, Home } from 'lucide-react';

const steps = [
  {
    icon: Search,
    step: '01',
    title: 'Choose Your University',
    description: 'Select your school from our directory of 47+ universities, polytechnics, and colleges. Filter by radius, price range, and room type.',
  },
  {
    icon: CheckCircle,
    step: '02',
    title: 'Browse Verified Listings',
    description: 'Every landlord is document-verified by our team. See photos, amenities, and exact proximity to your campus gate.',
  },
  {
    icon: CreditCard,
    step: '03',
    title: 'Book & Pay Safely',
    description: 'Send a booking request. When the landlord accepts, pay securely via Paystack. Your money is held safely until you move in.',
  },
  {
    icon: Home,
    step: '04',
    title: 'Move In Confidently',
    description: 'After 24 hours of confirmed move-in, payment releases to the landlord. Leave a review to help the next fresher.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-20"
        >
          <span className="text-[#AAFF00] text-xs font-mono font-medium tracking-widest uppercase">
            The Process
          </span>
          <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#EFEFEF] mt-4 mb-6">
            How WeAccommodate Works
          </h2>
          <p className="text-[#777] text-lg max-w-xl mx-auto leading-relaxed">
            From first day nerves to settled-in comfort — we close the gap between registration and a place to sleep.
          </p>
        </motion.div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="relative group"
              >
                <div className="bg-[#111] border border-[rgba(170,255,0,0.08)] rounded-2xl p-6 h-full hover:border-[rgba(170,255,0,0.25)] hover:glow-accent-sm transition-all duration-300 gradient-border">
                  {/* Step number */}
                  <span className="text-[#1e1e1e] font-heading font-bold text-6xl absolute top-4 right-5 select-none pointer-events-none group-hover:text-[#252505] transition-colors">
                    {step.step}
                  </span>

                  {/* Icon */}
                  <div className="w-11 h-11 rounded-xl bg-[rgba(170,255,0,0.08)] border border-[rgba(170,255,0,0.15)] flex items-center justify-center mb-5 group-hover:bg-[rgba(170,255,0,0.15)] transition-all">
                    <Icon size={20} className="text-[#AAFF00]" />
                  </div>

                  <h3 className="font-heading font-semibold text-[#EFEFEF] text-lg mb-3">
                    {step.title}
                  </h3>
                  <p className="text-[#666] text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Connector line (not last) */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-[rgba(170,255,0,0.2)] z-10" />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
