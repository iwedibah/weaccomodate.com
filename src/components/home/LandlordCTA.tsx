'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { TrendingUp, Users, Bell, ArrowRight, BadgeCheck } from 'lucide-react';

const perks = [
  { icon: TrendingUp, title: 'Free to List', desc: 'Post your space at zero cost. We only earn when you earn — 70% of every booking goes directly to you.' },
  { icon: Users, title: 'Reach 12,000+ Students', desc: 'Fresh students arrive every semester searching for exactly what you have. Your listing stays visible all year.' },
  { icon: Bell, title: 'Smart Reminders', desc: 'We remind you to update availability so you never lose a booking opportunity to an outdated listing.' },
  { icon: BadgeCheck, title: 'Verified Badge', desc: 'Upload your documents once. Our team verifies you and you earn the Verified Landlord badge — students trust verified listings 3× more.' },
];

export default function LandlordCTA() {
  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-15 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-[#0e0e0e] border border-[rgba(170,255,0,0.12)] rounded-3xl overflow-hidden gradient-border">
          <div className="grid grid-cols-1 lg:grid-cols-2">

            {/* LEFT — Image */}
            <div className="relative min-h-[420px] lg:min-h-0">
              {/* Replace with generated image */}
              <Image
                src="/images/sections/landlord-cta.jpg"
                alt="Landlord listing property on WeAccommodate"
                fill
                className="object-cover"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
              {/* CSS fallback */}
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #1a2a0a 0%, #0c1808 40%, #080808 100%)',
                }}
              >
                <div className="text-center">
                  {/* Stylised keys icon / door */}
                  <div className="w-24 h-24 mx-auto rounded-2xl bg-[rgba(170,255,0,0.08)] border border-[rgba(170,255,0,0.2)] flex items-center justify-center mb-4"
                    style={{ boxShadow: '0 0 40px rgba(170,255,0,0.08)' }}>
                    <TrendingUp size={36} className="text-[#AAFF00]" style={{ filter: 'drop-shadow(0 0 12px rgba(170,255,0,0.5))' }} />
                  </div>
                  <p className="text-[#AAFF00] font-heading font-bold text-3xl">₦280,000</p>
                  <p className="text-[#555] text-sm font-mono mt-1">avg. monthly earnings</p>
                </div>

                {/* Floating earning card */}
                <div className="absolute bottom-8 left-6 right-6 glass rounded-xl p-4 gradient-border">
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
            </div>

            {/* RIGHT — Text */}
            <div className="p-10 md:p-14 flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-[#AAFF00] text-xs font-mono font-medium tracking-widest uppercase">
                  For Landlords & Agents
                </span>
                <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#EFEFEF] mt-4 mb-6 leading-tight">
                  Turn Empty Rooms Into{' '}
                  <span className="text-[#AAFF00] text-glow">Guaranteed Income</span>
                </h2>
                <p className="text-[#555] text-base leading-relaxed mb-10">
                  List your space for free. Students near your property are searching right now. Get verified, get discovered, get paid — all in one place.
                </p>

                <div className="flex flex-col gap-6 mb-10">
                  {perks.map((perk, i) => {
                    const Icon = perk.icon;
                    return (
                      <motion.div
                        key={perk.title}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08 }}
                        className="flex gap-4"
                      >
                        <div className="w-9 h-9 rounded-lg bg-[rgba(170,255,0,0.07)] border border-[rgba(170,255,0,0.12)] flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Icon size={15} className="text-[#AAFF00]" />
                        </div>
                        <div>
                          <h4 className="font-heading font-semibold text-[#EFEFEF] text-sm mb-0.5">{perk.title}</h4>
                          <p className="text-[#555] text-xs leading-relaxed">{perk.desc}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                <Link
                  href="/dashboard/landlord/new"
                  className="inline-flex items-center gap-2 bg-[#AAFF00] text-black font-heading font-semibold px-7 py-3.5 rounded-xl text-base hover:bg-[#88CC00] transition-all duration-200 btn-primary group"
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
