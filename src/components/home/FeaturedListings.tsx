'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { MapPin, Star, ArrowRight, Shield, Wifi, Droplets, Zap } from 'lucide-react';

type Category = 'university' | 'polytechnic' | 'college' | 'private';

const categories: { id: Category; label: string }[] = [
  { id: 'university', label: 'Universities' },
  { id: 'polytechnic', label: 'Polytechnics' },
  { id: 'college', label: 'Colleges of Education' },
  { id: 'private', label: 'Private Universities' },
];

type Listing = {
  id: string;
  title: string;
  school: string;
  distance: string;
  price: number;
  type: string;
  rating: number;
  reviews: number;
  amenities: string[];
  verified: boolean;
};

const listingsByCategory: Record<Category, Listing[]> = {
  university: [
    { id: 'u1', title: 'Furnished Self-Contain, Eziobudo', school: 'FUTO', distance: '0.8km from gate', price: 45000, type: 'Self-Contain', rating: 4.8, reviews: 14, amenities: ['wifi', 'water', 'light'], verified: true },
    { id: 'u2', title: '3-Bedroom Flat, Yaba', school: 'UNILAG', distance: '1.2km from gate', price: 85000, type: 'Flat', rating: 4.9, reviews: 22, amenities: ['wifi', 'water', 'light'], verified: true },
    { id: 'u3', title: 'Single Room, Bode Thomas', school: 'UI', distance: '0.5km from gate', price: 28000, type: 'Single Room', rating: 4.6, reviews: 9, amenities: ['water', 'light'], verified: true },
  ],
  polytechnic: [
    { id: 'p1', title: 'Mini Flat, Sango-Ota', school: 'Moshood Abiola Poly', distance: '0.6km from gate', price: 35000, type: 'Mini Flat', rating: 4.7, reviews: 11, amenities: ['water', 'light'], verified: true },
    { id: 'p2', title: 'Self-Contain, Rugipo', school: 'Federal Poly Owerri', distance: '0.9km from gate', price: 32000, type: 'Self-Contain', rating: 4.5, reviews: 8, amenities: ['wifi', 'water', 'light'], verified: true },
    { id: 'p3', title: 'Room & Parlour, Ikorodu', school: 'Yaba College of Tech', distance: '1.1km from gate', price: 55000, type: 'Room & Parlour', rating: 4.8, reviews: 17, amenities: ['wifi', 'water', 'light'], verified: true },
  ],
  college: [
    { id: 'c1', title: 'Single Room, Adeyemi', school: 'Adeyemi College of Ed.', distance: '0.4km from gate', price: 22000, type: 'Single Room', rating: 4.6, reviews: 6, amenities: ['water', 'light'], verified: true },
    { id: 'c2', title: 'Bunk Space, Kano', school: 'Sa\'adatu Rimi College', distance: '0.7km from gate', price: 18000, type: 'Bunk', rating: 4.4, reviews: 5, amenities: ['water'], verified: true },
    { id: 'c3', title: 'Self-Contain, Enugu', school: 'Enugu State COE', distance: '0.8km from gate', price: 25000, type: 'Self-Contain', rating: 4.7, reviews: 10, amenities: ['water', 'light'], verified: true },
  ],
  private: [
    { id: 'pr1', title: 'Modern Studio, Covenant', school: 'Covenant University', distance: '0.3km from gate', price: 120000, type: 'Studio', rating: 4.9, reviews: 31, amenities: ['wifi', 'water', 'light'], verified: true },
    { id: 'pr2', title: 'Shared Apartment, Afe', school: 'Afe Babalola Univ.', distance: '0.5km from gate', price: 95000, type: 'Shared Flat', rating: 4.8, reviews: 19, amenities: ['wifi', 'water', 'light'], verified: true },
    { id: 'pr3', title: 'Self-Contain, Pan-Atlantic', school: 'Pan-Atlantic University', distance: '0.7km from gate', price: 110000, type: 'Self-Contain', rating: 4.7, reviews: 15, amenities: ['wifi', 'water', 'light'], verified: true },
  ],
};

const amenityIcons: Record<string, typeof Wifi> = { wifi: Wifi, water: Droplets, light: Zap };
const amenityLabels: Record<string, string> = { wifi: 'WiFi', water: 'Water', light: 'Light' };

const bgGradients = [
  'linear-gradient(135deg, #1a2a0a, #0d180a, #080808)',
  'linear-gradient(135deg, #0a1a2a, #080d18, #080808)',
  'linear-gradient(135deg, #1a1a0a, #18150a, #080808)',
];

function ListingCard({ listing, index }: { listing: Listing; index: number }) {
  return (
    <Link
      href={`/listings/${listing.id}`}
      className="block group bg-[#111] border border-[rgba(170,255,0,0.08)] rounded-2xl overflow-hidden hover:border-[rgba(170,255,0,0.25)] transition-all duration-300 hover:-translate-y-1 gradient-border"
      style={{ boxShadow: 'none' }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 40px rgba(170,255,0,0.07)'; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
    >
      {/* Image placeholder */}
      <div className="w-full h-44 relative flex items-center justify-center" style={{ background: bgGradients[index % 3] }}>
        <div className="w-28 h-20 bg-[rgba(170,255,0,0.04)] border border-[rgba(170,255,0,0.12)] rounded-lg flex items-center justify-center">
          <div className="grid grid-cols-3 gap-1.5 p-3">
            {Array.from({ length: 6 }).map((_, j) => (
              <div key={j} className="h-2.5 rounded-sm"
                style={{ background: j === 1 ? 'rgba(170,255,0,0.5)' : 'rgba(255,255,255,0.05)' }} />
            ))}
          </div>
        </div>
        <div className="absolute top-3 left-3 glass px-2.5 py-1 rounded-full">
          <span className="text-[#AAFF00] text-[10px] font-mono">{listing.type}</span>
        </div>
        {listing.verified && (
          <div className="absolute top-3 right-3 glass px-2.5 py-1 rounded-full flex items-center gap-1">
            <Shield size={9} className="text-[#AAFF00]" />
            <span className="text-[#AAFF00] text-[10px] font-mono">Verified</span>
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-heading font-semibold text-[#EFEFEF] text-sm leading-snug group-hover:text-[#AAFF00] transition-colors">
            {listing.title}
          </h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star size={10} className="text-[#AAFF00] fill-[#AAFF00]" />
            <span className="text-[#AAFF00] text-[10px] font-mono">{listing.rating}</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 mb-4">
          <MapPin size={10} className="text-[#444]" />
          <span className="text-[#444] text-[10px] font-mono">{listing.school} · {listing.distance}</span>
        </div>
        <div className="flex items-center gap-1.5 mb-4 flex-wrap">
          {listing.amenities.map((a) => {
            const Icon = amenityIcons[a];
            return (
              <div key={a} className="flex items-center gap-1 bg-[rgba(170,255,0,0.04)] border border-[rgba(170,255,0,0.08)] rounded-full px-2 py-0.5">
                <Icon size={8} className="text-[#AAFF00]" />
                <span className="text-[#555] text-[9px] font-mono">{amenityLabels[a]}</span>
              </div>
            );
          })}
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[#AAFF00] font-heading font-bold text-lg">₦{listing.price.toLocaleString()}</span>
            <span className="text-[#444] text-[10px] font-mono ml-1">/month</span>
          </div>
          <span className="text-[10px] text-[#444] font-mono">{listing.reviews} reviews</span>
        </div>
      </div>
    </Link>
  );
}

export default function FeaturedListings() {
  const [active, setActive] = useState<Category>('university');

  return (
    <section className="py-28 relative">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(170,255,0,0.15), transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-10 flex-wrap gap-4"
        >
          <div>
            <span className="text-[#AAFF00] text-xs font-mono font-medium tracking-widest uppercase">
              Verified Spaces
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#EFEFEF] mt-4">
              Ready Now, Near You
            </h2>
          </div>
          <Link
            href="/search"
            className="inline-flex items-center gap-2 text-[#AAFF00] text-sm font-medium hover:gap-3 transition-all group"
          >
            View all listings <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-2 mb-10 overflow-x-auto pb-1 scrollbar-hide flex-wrap"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                active === cat.id
                  ? 'bg-[#AAFF00] text-black font-semibold'
                  : 'bg-[#111] border border-[rgba(170,255,0,0.12)] text-[#666] hover:text-[#AAFF00] hover:border-[rgba(170,255,0,0.3)]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Listings grid with animated swap */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {listingsByCategory[active].map((listing, i) => (
              <ListingCard key={listing.id} listing={listing} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
