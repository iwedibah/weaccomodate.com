'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, MapPin, Shield, Zap, Star } from 'lucide-react';

const universities = ['FUTO', 'UNILAG', 'UniAbuja', 'UI Ibadan', 'UNIBEN', 'OAU Ife', 'ABU Zaria', 'UNIPORT'];

export default function HeroSection() {
  const [uniIndex, setUniIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setUniIndex((i) => (i + 1) % universities.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Dot grid overlay */}
      <div className="absolute inset-0 dot-grid opacity-25 pointer-events-none" />

      {/* Green radial glow top-right */}
      <div
        className="absolute top-0 right-0 w-[700px] h-[500px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at top right, rgba(170,255,0,0.10) 0%, transparent 65%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[300px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at bottom left, rgba(170,255,0,0.05) 0%, transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">

        {/* RIGHT — Hero Image (appears second in DOM = right column on desktop) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="relative order-2"
        >
          <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: '4/3' }}>
            {/* Hero image — replace src with generated image */}
            <div className="absolute inset-0 bg-[#111] flex items-center justify-center">
              {/* CSS fallback illustration (behind real image) */}
              <div
                className="absolute inset-0 flex items-end"
                style={{
                  background: 'linear-gradient(135deg, #1a2a0a 0%, #0d1a08 40%, #080808 100%)',
                }}
              >
                {/* Building illustration */}
                <div className="w-full h-full relative flex items-center justify-center overflow-hidden">
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-56 h-44 bg-[#111] rounded-t-xl border border-[rgba(170,255,0,0.15)] shadow-lg">
                    <div className="grid grid-cols-3 gap-3 p-4 pt-5">
                      {Array.from({ length: 9 }).map((_, i) => (
                        <div key={i} className="h-5 rounded-sm"
                          style={{
                            background: i % 3 === 1 ? 'rgba(170,255,0,0.45)' : i % 5 === 0 ? 'rgba(170,255,0,0.18)' : 'rgba(255,255,255,0.04)',
                            boxShadow: i % 3 === 1 ? '0 0 8px rgba(170,255,0,0.3)' : 'none',
                          }} />
                      ))}
                    </div>
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-9 h-12 bg-[#AAFF00] opacity-75 rounded-t-md" />
                  </div>
                  <div className="absolute bottom-0 left-10 w-24 h-28 bg-[#0d0d0d] rounded-t-lg border border-[rgba(255,255,255,0.04)]">
                    <div className="grid grid-cols-2 gap-2 p-3 pt-3">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="h-3.5 rounded-sm bg-[rgba(255,255,255,0.04)]" />
                      ))}
                    </div>
                  </div>
                  <div className="absolute bottom-0 right-10 w-20 h-32 bg-[#0e0e0e] rounded-t-lg border border-[rgba(255,255,255,0.04)]" />
                  <div className="absolute bottom-0 left-0 right-0 h-6"
                    style={{ background: 'linear-gradient(to top, rgba(170,255,0,0.07), transparent)' }} />
                </div>
              </div>
              <Image
                src="/images/hero/hero-main.jpg"
                alt="Modern student accommodation in Nigeria"
                fill
                className="object-cover z-10"
                priority
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>

            {/* Gradient overlay on right edge to blend into bg */}
            <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#080808] to-transparent pointer-events-none" />
          </div>

          {/* Floating listing card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="absolute -bottom-6 -right-4 glass rounded-xl p-4 gradient-border max-w-[220px]"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#AAFF00] animate-pulse" />
              <p className="text-[#AAFF00] text-[10px] font-mono">FUTO Area · Available Now</p>
            </div>
            <p className="text-[#EFEFEF] font-heading font-semibold text-sm leading-snug mb-2">3-Bedroom Flat, Eziobudo</p>
            <div className="flex items-center justify-between">
              <p className="text-[#AAFF00] font-heading font-bold text-base">₦45,000<span className="text-[#444] text-[10px] font-mono">/mo</span></p>
              <div className="flex items-center gap-1">
                <Star size={10} className="fill-[#AAFF00] text-[#AAFF00]" />
                <span className="text-[#AAFF00] text-[10px] font-mono">4.9</span>
              </div>
            </div>
          </motion.div>

          {/* Floating verified badge */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.0 }}
            className="absolute -top-4 -left-4 glass rounded-xl px-3 py-2 gradient-border flex items-center gap-2"
          >
            <Shield size={13} className="text-[#AAFF00]" />
            <span className="text-[#EFEFEF] text-xs font-mono">Landlord Verified</span>
          </motion.div>
        </motion.div>

        {/* LEFT — Text content (appears first in DOM = left column on desktop) */}
        <div className="order-1">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-[rgba(170,255,0,0.07)] border border-[rgba(170,255,0,0.2)] rounded-full px-4 py-1.5 mb-8"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-[#AAFF00] animate-pulse" />
            <span className="text-[#AAFF00] text-xs font-mono font-medium tracking-wide">
              Nigeria&apos;s #1 Student Accommodation Platform
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl sm:text-6xl lg:text-[4.2rem] font-heading font-bold leading-[1.05] tracking-tight mb-6"
          >
            Find Your Space.{' '}
            <br />
            <span className="text-[#AAFF00] text-glow">Start School Right.</span>
          </motion.h1>

          {/* Animated university tag */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-3 mb-6"
          >
            <MapPin size={15} className="text-[#AAFF00] flex-shrink-0" />
            <span className="text-[#777] text-base">Verified rooms near</span>
            <div className="relative h-7 w-32 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={uniIndex}
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -18, opacity: 0 }}
                  transition={{ duration: 0.32 }}
                  className="absolute inset-0 text-base font-heading font-semibold text-[#AAFF00]"
                >
                  {universities[uniIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-[#666] text-lg leading-relaxed max-w-lg mb-10"
          >
            No more trekking strange communities on registration day. Browse verified self-contains, flats, and bunk spaces — booked and paid safely online before you arrive. Open to Nigerian and international students.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 mb-10"
          >
            <Link
              href="/search"
              className="inline-flex items-center justify-center gap-2 bg-[#AAFF00] text-black font-heading font-semibold px-7 py-3.5 rounded-xl text-base hover:bg-[#88CC00] transition-all duration-200 btn-primary group"
            >
              Browse Listings
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/dashboard/landlord/new"
              className="inline-flex items-center justify-center gap-2 bg-transparent text-[#EFEFEF] font-heading font-semibold px-7 py-3.5 rounded-xl text-base border border-[rgba(170,255,0,0.2)] hover:border-[#AAFF00] hover:text-[#AAFF00] transition-all duration-200"
            >
              List Your Space
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex items-center gap-6 flex-wrap"
          >
            {[
              { icon: Shield, text: 'Verified landlords' },
              { icon: Zap, text: 'Instant booking' },
              { icon: Star, text: '4.9 avg rating' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-[#555] text-sm">
                <Icon size={13} className="text-[#AAFF00]" />
                <span>{text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-[rgba(170,255,0,0.08)] bg-[rgba(8,8,8,0.6)] backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-[rgba(170,255,0,0.06)]">
          {[
            { value: '2,400+', label: 'Verified Listings' },
            { value: '47+', label: 'Universities Covered' },
            { value: '12,000+', label: 'Students Housed' },
            { value: '98%', label: 'Satisfaction Rate' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.08 }}
              className="text-center px-6 py-2"
            >
              <p className="font-heading font-bold text-2xl text-[#AAFF00]">{stat.value}</p>
              <p className="text-[#444] text-xs font-mono mt-1 tracking-wide">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
