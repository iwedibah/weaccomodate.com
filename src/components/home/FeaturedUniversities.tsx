'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const universities = [
  {
    name: 'FUTO',
    fullName: 'Federal Univ. of Technology, Owerri',
    state: 'Imo',
    listings: 148,
    image: '/images/universities/futo-campus.jpg',
    slug: 'futo',
  },
  {
    name: 'UNILAG',
    fullName: 'University of Lagos',
    state: 'Lagos',
    listings: 312,
    image: '/images/universities/unilag-gate.jpg',
    slug: 'unilag',
  },
  {
    name: 'UI',
    fullName: 'University of Ibadan',
    state: 'Oyo',
    listings: 189,
    image: '/images/universities/ui-gate.jpg',
    slug: 'ui',
  },
  {
    name: 'UniAbuja',
    fullName: 'University of Abuja',
    state: 'FCT',
    listings: 203,
    image: '/images/universities/uniabuja-gate.jpg',
    slug: 'uniabuja',
  },
  {
    name: 'OAU',
    fullName: 'Obafemi Awolowo University',
    state: 'Osun',
    listings: 167,
    image: '/images/universities/oau-gate.jpg',
    slug: 'oau',
  },
  {
    name: 'UNIBEN',
    fullName: 'University of Benin',
    state: 'Edo',
    listings: 142,
    image: '/images/universities/uniben-gate.jpg',
    slug: 'uniben',
  },
];

// Duplicate for seamless infinite loop
const looped = [...universities, ...universities];

function GatePlaceholder({ name }: { name: string }) {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center gap-3 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #0d1a0a 0%, #080e05 50%, #080808 100%)' }}
    >
      <div className="relative flex items-end justify-center w-full px-6">
        <div className="w-6 h-20 bg-[rgba(170,255,0,0.08)] border border-[rgba(170,255,0,0.15)] rounded-t-sm mr-0.5" />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-10 border-t-2 border-l-2 border-r-2 border-[rgba(170,255,0,0.25)] rounded-t-full"
          style={{ boxShadow: '0 -4px 20px rgba(170,255,0,0.08)' }}
        />
        <div className="w-6 h-20 bg-[rgba(170,255,0,0.08)] border border-[rgba(170,255,0,0.15)] rounded-t-sm ml-0.5" />
      </div>
      <span
        className="text-[#AAFF00] font-heading font-bold text-xl tracking-wide"
        style={{ textShadow: '0 0 16px rgba(170,255,0,0.4)' }}
      >
        {name}
      </span>
      <div
        className="absolute bottom-0 left-0 right-0 h-10"
        style={{ background: 'linear-gradient(to top, rgba(170,255,0,0.06), transparent)' }}
      />
    </div>
  );
}

const CARD_WIDTH = 300;
const CARD_GAP = 20;
const STEP = CARD_WIDTH + CARD_GAP;
const SCROLL_SPEED = 0.6; // px per frame

export default function FeaturedUniversities() {
  const trackRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const rafRef = useRef<number>(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    const half = universities.length * STEP;

    const tick = () => {
      if (!pausedRef.current && trackRef.current) {
        posRef.current += SCROLL_SPEED;
        if (posRef.current >= half) posRef.current -= half;
        trackRef.current.style.transform = `translateX(-${posRef.current}px)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <section className="py-20 sm:py-28 relative">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(170,255,0,0.15), transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-10 sm:mb-14 flex-wrap gap-4"
        >
          <div>
            <span className="text-[#AAFF00] text-xs font-mono font-medium tracking-widest uppercase">
              Supported Schools
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#EFEFEF] mt-4">
              Your University Is Here
            </h2>
            <p className="text-[#555] text-base mt-3">
              Federal, state, private universities · Polytechnics · Colleges of Education
            </p>
          </div>
          <Link
            href="/universities"
            className="inline-flex items-center gap-2 text-[#AAFF00] text-sm font-medium hover:gap-3 transition-all group"
          >
            View all 47+ schools
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>

      {/* Carousel — full bleed with edge fades */}
      <div
        className="relative overflow-hidden"
        onMouseEnter={() => { pausedRef.current = true; }}
        onMouseLeave={() => { pausedRef.current = false; }}
      >
        {/* Left fade */}
        <div
          className="absolute inset-y-0 left-0 w-24 sm:w-40 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, var(--bg-primary) 0%, transparent 100%)' }}
        />
        {/* Right fade */}
        <div
          className="absolute inset-y-0 right-0 w-24 sm:w-40 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, var(--bg-primary) 0%, transparent 100%)' }}
        />

        {/* Scrolling track */}
        <div
          ref={trackRef}
          className="flex will-change-transform"
          style={{ gap: CARD_GAP, paddingLeft: 40, paddingRight: 40, paddingTop: 8, paddingBottom: 16 }}
        >
          {looped.map((uni, i) => (
            <Link
              key={`${uni.slug}-${i}`}
              href={`/search?university=${uni.slug}`}
              className="group flex-shrink-0 bg-[#111] border border-[rgba(170,255,0,0.08)] rounded-2xl overflow-hidden hover:border-[rgba(170,255,0,0.3)] transition-all duration-300 hover:-translate-y-1 gradient-border"
              style={{ width: CARD_WIDTH, boxShadow: 'none' }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(170,255,0,0.07)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
              }}
            >
              <div className="relative w-full h-44 overflow-hidden">
                <div className="absolute inset-0">
                  <GatePlaceholder name={uni.name} />
                </div>
                <Image
                  src={uni.image}
                  alt={`${uni.name} front gate`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105 z-10"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent z-20" />
                <div className="absolute top-3 right-3 glass px-2.5 py-1 rounded-full z-30">
                  <span className="text-[#AAFF00] text-[10px] font-mono">{uni.state}</span>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="font-heading font-bold text-2xl text-[#EFEFEF] group-hover:text-[#AAFF00] transition-colors">
                      {uni.name}
                    </p>
                    <p className="text-[#555] text-xs font-mono mt-0.5 leading-snug">{uni.fullName}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[#AAFF00] text-sm font-mono font-medium">{uni.listings}</p>
                    <p className="text-[#444] text-[10px] font-mono">listings</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
