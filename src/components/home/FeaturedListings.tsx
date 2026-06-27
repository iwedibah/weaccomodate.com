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
    { id: 'c2', title: 'Bunk Space, Kano', school: "Sa'adatu Rimi College", distance: '0.7km from gate', price: 18000, type: 'Bunk', rating: 4.4, reviews: 5, amenities: ['water'], verified: true },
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

/* ── Room-type floor-plan illustrations ── */
function RoomIllustration({ type }: { type: string }) {
  const g = '#AAFF00';
  const gd = 'rgba(170,255,0,0.28)';
  const gf = 'rgba(170,255,0,0.055)';
  const gm = 'rgba(170,255,0,0.14)';

  const plan: Record<string, React.ReactNode> = {
    'Self-Contain': (
      <>
        {/* Main room */}
        <rect x="12" y="12" width="108" height="116" fill={gf} stroke={g} strokeWidth="1.5" />
        {/* En-suite */}
        <rect x="120" y="12" width="68" height="62" fill={gf} stroke={g} strokeWidth="1.5" />
        {/* Kitchen strip */}
        <rect x="120" y="74" width="68" height="54" fill={gf} stroke={gd} strokeWidth="1" />
        {/* Bed */}
        <rect x="22" y="62" width="52" height="52" rx="3" fill={gf} stroke={gd} strokeWidth="1" />
        <rect x="25" y="65" width="46" height="12" rx="2" fill={gm} />
        {/* Window main room */}
        <line x1="44" y1="12" x2="80" y2="12" stroke={g} strokeWidth="3" />
        {/* Bathroom toilet */}
        <ellipse cx="150" cy="58" rx="9" ry="11" fill="none" stroke={gd} strokeWidth="1" />
        {/* Bathroom basin */}
        <rect x="124" y="18" width="14" height="10" rx="2" fill="none" stroke={gd} strokeWidth="1" />
        {/* Kitchen counter */}
        <rect x="124" y="80" width="58" height="9" rx="1" fill={gm} stroke={gd} strokeWidth="1" />
        {/* Door arc */}
        <line x1="12" y1="42" x2="12" y2="62" stroke={g} strokeWidth="1.5" />
        <path d="M12,62 Q32,62 32,42" fill="none" stroke={gd} strokeWidth="0.8" strokeDasharray="3,2" />
        {/* Door between rooms */}
        <line x1="120" y1="74" x2="140" y2="74" stroke={gd} strokeWidth="1" strokeDasharray="3,2" />
      </>
    ),

    'Flat': (
      <>
        {/* 3 bedrooms */}
        <rect x="8" y="8" width="57" height="76" fill={gf} stroke={g} strokeWidth="1.5" />
        <rect x="65" y="8" width="57" height="76" fill={gf} stroke={g} strokeWidth="1.5" />
        <rect x="122" y="8" width="70" height="76" fill={gf} stroke={g} strokeWidth="1.5" />
        {/* Living / corridor */}
        <rect x="8" y="84" width="184" height="44" fill={gf} stroke={gd} strokeWidth="1" />
        {/* Beds */}
        <rect x="16" y="38" width="38" height="36" rx="2" fill={gf} stroke={gd} strokeWidth="1" />
        <rect x="19" y="41" width="32" height="9" rx="1" fill={gm} />
        <rect x="73" y="38" width="38" height="36" rx="2" fill={gf} stroke={gd} strokeWidth="1" />
        <rect x="76" y="41" width="32" height="9" rx="1" fill={gm} />
        <rect x="130" y="38" width="38" height="36" rx="2" fill={gf} stroke={gd} strokeWidth="1" />
        <rect x="133" y="41" width="32" height="9" rx="1" fill={gm} />
        {/* Windows */}
        <line x1="18" y1="8" x2="54" y2="8" stroke={g} strokeWidth="2.5" />
        <line x1="75" y1="8" x2="111" y2="8" stroke={g} strokeWidth="2.5" />
        <line x1="132" y1="8" x2="168" y2="8" stroke={g} strokeWidth="2.5" />
        {/* Sofa in living */}
        <rect x="50" y="92" width="96" height="20" rx="4" fill={gm} stroke={gd} strokeWidth="1" />
        <line x1="98" y1="92" x2="98" y2="112" stroke={gd} strokeWidth="0.8" />
      </>
    ),

    'Single Room': (
      <>
        {/* Room */}
        <rect x="30" y="16" width="140" height="108" fill={gf} stroke={g} strokeWidth="1.5" />
        {/* Bed */}
        <rect x="40" y="52" width="64" height="58" rx="3" fill={gf} stroke={gd} strokeWidth="1" />
        <rect x="43" y="55" width="58" height="13" rx="2" fill={gm} />
        {/* Window */}
        <line x1="74" y1="16" x2="116" y2="16" stroke={g} strokeWidth="3" />
        {/* Desk */}
        <rect x="118" y="40" width="40" height="22" rx="2" fill={gf} stroke={gd} strokeWidth="1" />
        <rect x="132" y="28" width="12" height="12" rx="1" fill={gm} stroke={gd} strokeWidth="0.8" />
        {/* Wardrobe */}
        <rect x="118" y="68" width="40" height="44" rx="1" fill={gf} stroke={gd} strokeWidth="1" />
        <line x1="138" y1="68" x2="138" y2="112" stroke={gd} strokeWidth="0.8" />
        <circle cx="137" cy="90" r="2" fill={gd} />
        <circle cx="139" cy="90" r="2" fill={gd} />
        {/* Door */}
        <line x1="30" y1="78" x2="30" y2="98" stroke={g} strokeWidth="1.5" />
        <path d="M30,98 Q50,98 50,78" fill="none" stroke={gd} strokeWidth="0.8" strokeDasharray="3,2" />
      </>
    ),

    'Mini Flat': (
      <>
        {/* Main room */}
        <rect x="8" y="8" width="114" height="124" fill={gf} stroke={g} strokeWidth="1.5" />
        {/* Kitchen */}
        <rect x="122" y="8" width="70" height="56" fill={gf} stroke={gd} strokeWidth="1.5" />
        {/* Bathroom */}
        <rect x="122" y="64" width="70" height="68" fill={gf} stroke={g} strokeWidth="1.5" />
        {/* Bed */}
        <rect x="18" y="68" width="56" height="54" rx="3" fill={gf} stroke={gd} strokeWidth="1" />
        <rect x="21" y="71" width="50" height="13" rx="2" fill={gm} />
        {/* Sofa */}
        <rect x="18" y="24" width="94" height="24" rx="4" fill={gm} stroke={gd} strokeWidth="1" />
        {/* Kitchen counter */}
        <rect x="126" y="14" width="60" height="10" rx="1" fill={gm} stroke={gd} strokeWidth="1" />
        <rect x="126" y="14" width="10" height="46" rx="1" fill={gm} stroke={gd} strokeWidth="1" />
        {/* Bathroom toilet */}
        <ellipse cx="154" cy="108" rx="9" ry="11" fill="none" stroke={gd} strokeWidth="1" />
        {/* Bathroom basin */}
        <rect x="126" y="70" width="14" height="10" rx="2" fill="none" stroke={gd} strokeWidth="1" />
        {/* Window */}
        <line x1="38" y1="8" x2="80" y2="8" stroke={g} strokeWidth="3" />
      </>
    ),

    'Bunk': (
      <>
        {/* Room outline */}
        <rect x="20" y="12" width="160" height="116" fill={gf} stroke={g} strokeWidth="1.5" />
        {/* Bunk frame */}
        <rect x="34" y="24" width="88" height="78" rx="3" fill={gf} stroke={g} strokeWidth="2" />
        {/* Divider between bunks */}
        <line x1="34" y1="63" x2="122" y2="63" stroke={g} strokeWidth="2" />
        {/* Top mattress */}
        <rect x="38" y="27" width="80" height="32" rx="2" fill={gm} stroke={gd} strokeWidth="1" />
        {/* Bottom mattress */}
        <rect x="38" y="66" width="80" height="32" rx="2" fill={gm} stroke={gd} strokeWidth="1" />
        {/* Pillows */}
        <rect x="41" y="30" width="22" height="9" rx="2" fill="rgba(170,255,0,0.22)" />
        <rect x="41" y="69" width="22" height="9" rx="2" fill="rgba(170,255,0,0.22)" />
        {/* Ladder */}
        <line x1="128" y1="24" x2="128" y2="102" stroke={gd} strokeWidth="2" />
        <line x1="128" y1="40" x2="142" y2="40" stroke={gd} strokeWidth="1.5" />
        <line x1="128" y1="54" x2="142" y2="54" stroke={gd} strokeWidth="1.5" />
        <line x1="128" y1="68" x2="142" y2="68" stroke={gd} strokeWidth="1.5" />
        <line x1="128" y1="82" x2="142" y2="82" stroke={gd} strokeWidth="1.5" />
        {/* Window */}
        <line x1="72" y1="12" x2="110" y2="12" stroke={g} strokeWidth="3" />
        {/* Study area */}
        <rect x="148" y="36" width="24" height="36" rx="2" fill={gf} stroke={gd} strokeWidth="1" />
      </>
    ),

    'Studio': (
      <>
        {/* Open plan outline */}
        <rect x="8" y="8" width="184" height="124" fill={gf} stroke={g} strokeWidth="1.5" />
        {/* Dotted kitchen zone divider */}
        <line x1="128" y1="8" x2="128" y2="72" stroke={gd} strokeWidth="1" strokeDasharray="4,3" />
        {/* Kitchen L-counter */}
        <rect x="132" y="12" width="54" height="10" rx="1" fill={gm} stroke={gd} strokeWidth="1" />
        <rect x="176" y="12" width="10" height="52" rx="1" fill={gm} stroke={gd} strokeWidth="1" />
        {/* Dotted bathroom zone */}
        <rect x="128" y="72" width="64" height="60" fill={gf} stroke={g} strokeWidth="1.5" />
        <ellipse cx="158" cy="108" rx="9" ry="11" fill="none" stroke={gd} strokeWidth="1" />
        <rect x="132" y="78" width="14" height="10" rx="2" fill="none" stroke={gd} strokeWidth="1" />
        {/* Sleeping zone */}
        <rect x="16" y="72" width="64" height="52" rx="3" fill={gf} stroke={gd} strokeWidth="1" />
        <rect x="19" y="75" width="58" height="13" rx="2" fill={gm} />
        {/* Living zone — sofa */}
        <rect x="16" y="18" width="102" height="28" rx="4" fill={gm} stroke={gd} strokeWidth="1" />
        <line x1="67" y1="18" x2="67" y2="46" stroke={gd} strokeWidth="0.8" />
        {/* Coffee table */}
        <rect x="36" y="52" width="44" height="18" rx="2" fill={gf} stroke={gd} strokeWidth="0.8" />
        {/* Large windows — studio vibe */}
        <line x1="24" y1="8" x2="100" y2="8" stroke={g} strokeWidth="3" />
        <line x1="8" y1="24" x2="8" y2="64" stroke={g} strokeWidth="3" />
      </>
    ),

    'Shared Flat': (
      <>
        {/* Room A top-left */}
        <rect x="8" y="8" width="64" height="64" fill={gf} stroke={g} strokeWidth="1.5" />
        {/* Room B top-right */}
        <rect x="128" y="8" width="64" height="64" fill={gf} stroke={g} strokeWidth="1.5" />
        {/* Common area center */}
        <rect x="72" y="8" width="56" height="124" fill={gf} stroke={gd} strokeWidth="1" strokeDasharray="4,3" />
        {/* Room C bottom-left */}
        <rect x="8" y="72" width="64" height="60" fill={gf} stroke={g} strokeWidth="1.5" />
        {/* Room D bottom-right */}
        <rect x="128" y="72" width="64" height="60" fill={gf} stroke={g} strokeWidth="1.5" />
        {/* Beds in rooms */}
        <rect x="16" y="28" width="38" height="34" rx="2" fill={gf} stroke={gd} strokeWidth="1" />
        <rect x="19" y="31" width="32" height="9" rx="1" fill={gm} />
        <rect x="136" y="28" width="38" height="34" rx="2" fill={gf} stroke={gd} strokeWidth="1" />
        <rect x="139" y="31" width="32" height="9" rx="1" fill={gm} />
        <rect x="16" y="90" width="38" height="34" rx="2" fill={gf} stroke={gd} strokeWidth="1" />
        <rect x="19" y="93" width="32" height="9" rx="1" fill={gm} />
        <rect x="136" y="90" width="38" height="34" rx="2" fill={gf} stroke={gd} strokeWidth="1" />
        <rect x="139" y="93" width="32" height="9" rx="1" fill={gm} />
        {/* Sofa in common area */}
        <rect x="78" y="42" width="44" height="18" rx="3" fill={gm} stroke={gd} strokeWidth="1" />
        {/* Windows */}
        <line x1="18" y1="8" x2="50" y2="8" stroke={g} strokeWidth="2.5" />
        <line x1="138" y1="8" x2="170" y2="8" stroke={g} strokeWidth="2.5" />
      </>
    ),

    'Room & Parlour': (
      <>
        {/* Bedroom */}
        <rect x="8" y="8" width="104" height="124" fill={gf} stroke={g} strokeWidth="1.5" />
        {/* Parlour */}
        <rect x="112" y="8" width="80" height="124" fill={gf} stroke={g} strokeWidth="1.5" />
        {/* Bed */}
        <rect x="18" y="52" width="60" height="60" rx="3" fill={gf} stroke={gd} strokeWidth="1" />
        <rect x="21" y="55" width="54" height="13" rx="2" fill={gm} />
        {/* Sofa in parlour */}
        <rect x="120" y="36" width="64" height="24" rx="4" fill={gm} stroke={gd} strokeWidth="1" />
        <line x1="152" y1="36" x2="152" y2="60" stroke={gd} strokeWidth="0.8" />
        {/* TV wall */}
        <rect x="120" y="12" width="64" height="10" rx="1" fill={gm} stroke={gd} strokeWidth="1" />
        {/* Wardrobe */}
        <rect x="18" y="16" width="50" height="28" rx="1" fill={gf} stroke={gd} strokeWidth="1" />
        <line x1="43" y1="16" x2="43" y2="44" stroke={gd} strokeWidth="0.8" />
        {/* Door between rooms */}
        <line x1="112" y1="64" x2="112" y2="84" stroke={g} strokeWidth="1.5" />
        <path d="M112,84 Q132,84 132,64" fill="none" stroke={gd} strokeWidth="0.8" strokeDasharray="3,2" />
        {/* Windows */}
        <line x1="28" y1="8" x2="70" y2="8" stroke={g} strokeWidth="2.5" />
        <line x1="124" y1="8" x2="160" y2="8" stroke={g} strokeWidth="2.5" />
      </>
    ),
  };

  const svg = plan[type] ?? plan['Single Room'];

  return (
    <svg
      viewBox="0 0 200 140"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      style={{ maxHeight: '140px' }}
    >
      {svg}
    </svg>
  );
}

/* ── Card gradient per type ── */
const typeGradient: Record<string, string> = {
  'Self-Contain':  'linear-gradient(135deg, #0e1f0a 0%, #091408 50%, #080808 100%)',
  'Flat':          'linear-gradient(135deg, #0a1224 0%, #060c18 50%, #080808 100%)',
  'Single Room':   'linear-gradient(135deg, #1a1408 0%, #110e05 50%, #080808 100%)',
  'Mini Flat':     'linear-gradient(135deg, #0e160a 0%, #090f06 50%, #080808 100%)',
  'Bunk':          'linear-gradient(135deg, #160a14 0%, #0e0610 50%, #080808 100%)',
  'Studio':        'linear-gradient(135deg, #0a1618 0%, #060e10 50%, #080808 100%)',
  'Shared Flat':   'linear-gradient(135deg, #0a0e1a 0%, #060810 50%, #080808 100%)',
  'Room & Parlour':'linear-gradient(135deg, #161008 0%, #100b05 50%, #080808 100%)',
};

function ListingCard({ listing }: { listing: Listing }) {
  const bg = typeGradient[listing.type] ?? typeGradient['Single Room'];

  return (
    <Link
      href={`/listings/${listing.id}`}
      className="block group bg-[#0e0e0e] border border-[rgba(170,255,0,0.08)] rounded-2xl overflow-hidden hover:border-[rgba(170,255,0,0.25)] transition-all duration-300 hover:-translate-y-1 gradient-border"
      style={{ boxShadow: 'none' }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 40px rgba(170,255,0,0.07)'; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
    >
      {/* Illustration area */}
      <div className="w-full h-44 relative flex items-center justify-center p-4" style={{ background: bg }}>
        {/* Type label — top-left */}
        <div className="absolute top-3 left-3 glass px-2.5 py-1 rounded-full z-10">
          <span className="text-[#AAFF00] text-[10px] font-mono">{listing.type}</span>
        </div>
        {listing.verified && (
          <div className="absolute top-3 right-3 glass px-2.5 py-1 rounded-full flex items-center gap-1 z-10">
            <Shield size={9} className="text-[#AAFF00]" />
            <span className="text-[#AAFF00] text-[10px] font-mono">Verified</span>
          </div>
        )}
        {/* Floor-plan SVG */}
        <div className="w-full h-full flex items-center justify-center">
          <RoomIllustration type={listing.type} />
        </div>
        {/* Subtle bottom glow */}
        <div className="absolute bottom-0 left-0 right-0 h-8 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(170,255,0,0.04), transparent)' }} />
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
    <section className="py-20 sm:py-28 relative">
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
          className="flex items-end justify-between mb-8 sm:mb-10 flex-wrap gap-4"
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
          className="flex items-center gap-2 mb-8 sm:mb-10 overflow-x-auto pb-2 scrollbar-hide"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`flex-shrink-0 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                active === cat.id
                  ? 'bg-[#AAFF00] text-black font-semibold'
                  : 'bg-[#111] border border-[rgba(170,255,0,0.12)] text-[#666] hover:text-[#AAFF00] hover:border-[rgba(170,255,0,0.3)]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Listings grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          >
            {listingsByCategory[active].map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
