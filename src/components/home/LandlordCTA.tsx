'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { TrendingUp, Users, Bell, ArrowRight, BadgeCheck } from 'lucide-react';

const perks = [
  { icon: TrendingUp, title: 'Free to List', desc: 'Post at zero cost. We only earn when you earn — 70% goes directly to you.' },
  { icon: Users, title: '12,000+ Students', desc: 'Fresh students each semester searching exactly what you have.' },
  { icon: Bell, title: 'Smart Reminders', desc: 'Automated SMS nudges so you never miss a booking opportunity.' },
  { icon: BadgeCheck, title: 'Verified Badge', desc: 'One-time document upload earns a badge students trust 3× more.' },
];

export default function LandlordCTA() {
  return (
    <section className="py-16 sm:py-20 relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-15 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-[#0e0e0e] border border-[rgba(170,255,0,0.12)] rounded-3xl overflow-hidden gradient-border">
          <div className="grid grid-cols-1 lg:grid-cols-2">

            {/* LEFT — Image */}
            <div className="relative min-h-[300px] lg:min-h-[480px]">
              {/* CSS fallback (behind real image) */}
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #1a2a0a 0%, #0c1808 40%, #080808 100%)' }}
              >
                <div className="text-center px-6">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-[rgba(170,255,0,0.08)] border border-[rgba(170,255,0,0.2)] flex items-center justify-center mb-4"
                    style={{ boxShadow: '0 0 40px rgba(170,255,0,0.08)' }}>
                    <TrendingUp size={32} className="text-[#AAFF00]" style={{ filter: 'drop-shadow(0 0 12px rgba(170,255,0,0.5))' }} />
                  </div>
                  <p className="text-[#AAFF00] font-heading font-bold text-3xl">₦280,000</p>
                  <p className="text-[#555] text-sm font-mono mt-1">avg. monthly earnings</p>
                </div>

                {/* Floating earning card */}
                <div className="absolute bottom-6 left-5 right-5 glass rounded-xl p-4 gradient-border">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[#AAFF00] text-xs font-mono">This month</p>
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#AAFF00] animate-pulse" />
                      <p className="text-[#AAFF00] text-[10px] font-mono">3 active bookings</p>
                    </div>
                  </div>
                  <div className="flex items-end gap-1">
                    <p className="text-[#EFEFEF] font-heading font-bold text-2xl">₦196,000</p>
                    <p className="text-[#AAFF00] text-xs font-mono mb-1">earned (70%)</p>
                  </div>
                  <div className="w-full bg-[rgba(255,255,255,0.04)] rounded-full h-1.5 mt-3">
                    <div className="h-1.5 rounded-full bg-[#AAFF00]" style={{ width: '70%' }} />
                  </div>
                </div>
              </div>

              <Image
                src="/images/sections/landlord-cta.jpg"
                alt="Landlord listing property on WeAccommodate"
                fill
                className="object-cover object-center z-10"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
            </div>

            {/* RIGHT — Text */}
            <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-[#AAFF00] text-xs font-mono font-medium tracking-widest uppercase">
                  For Landlords & Agents
                </span>
                <h2 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-[#EFEFEF] mt-3 mb-4 leading-tight">
                  Turn Empty Rooms Into{' '}
                  <span className="text-[#AAFF00] text-glow">Guaranteed Income</span>
                </h2>
                <p className="text-[#555] text-sm sm:text-base leading-relaxed mb-7">
                  List for free. Students near your property are searching right now. Get verified, get discovered, get paid.
                </p>

                {/* 2-column perks grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {perks.map((perk, i) => {
                    const Icon = perk.icon;
                    return (
                      <motion.div
                        key={perk.title}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.07 }}
                        className="flex gap-3 p-3 rounded-xl bg-[rgba(170,255,0,0.03)] border border-[rgba(170,255,0,0.07)]"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[rgba(170,255,0,0.07)] border border-[rgba(170,255,0,0.12)] flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Icon size={14} className="text-[#AAFF00]" />
                        </div>
                        <div>
                          <h4 className="font-heading font-semibold text-[#EFEFEF] text-sm mb-0.5">{perk.title}</h4>
                          <p className="text-[#555] text-[11px] leading-relaxed">{perk.desc}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                <Link
                  href="/dashboard/landlord/new"
                  className="inline-flex items-center gap-2 bg-[#AAFF00] text-black font-heading font-semibold px-6 py-3 rounded-xl text-base hover:bg-[#88CC00] transition-all duration-200 btn-primary group w-full sm:w-auto justify-center sm:justify-start"
                >
                  List Your First Space Free
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
