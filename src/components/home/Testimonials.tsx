'use client';

import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "I came to FUTO for registration without knowing a single soul. WeAccommodate showed me verified rooms in Eziobudo within minutes. I paid online and moved in the same day.",
    name: "Chukwuemeka O.",
    school: "FUTO · 200 Level, Engineering",
    initials: "CO",
  },
  {
    quote: "As a landlord in Yaba, I had three empty rooms every semester. After listing on WeAccommodate, they fill up before the new semester even starts. The 30% commission is fair — they do all the work.",
    name: "Mrs. Adeyemi B.",
    school: "Landlord · Yaba, Lagos",
    initials: "AB",
  },
  {
    quote: "My daughter was resuming UNIBEN and I was worried about her getting a safe place. The verification process gave me confidence. She's in a verified self-contain and I can see the property details from anywhere.",
    name: "Mr. Oghenekevwe T.",
    school: "Parent · Delta State",
    initials: "OT",
  },
];

export default function Testimonials() {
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
          className="text-center mb-16"
        >
          <span className="text-[#AAFF00] text-xs font-mono font-medium tracking-widest uppercase">
            Real Stories
          </span>
          <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#EFEFEF] mt-4">
            Students & Landlords Trust Us
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#111] border border-[rgba(170,255,0,0.08)] rounded-2xl p-7 flex flex-col gap-6 hover:border-[rgba(170,255,0,0.2)] transition-all duration-300 gradient-border"
            >
              <Quote size={24} className="text-[rgba(170,255,0,0.3)]" />
              <p className="text-[#888] text-sm leading-relaxed flex-1 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[rgba(170,255,0,0.12)] border border-[rgba(170,255,0,0.2)] flex items-center justify-center flex-shrink-0">
                  <span className="text-[#AAFF00] text-xs font-mono font-bold">{t.initials}</span>
                </div>
                <div>
                  <p className="text-[#EFEFEF] text-sm font-heading font-semibold">{t.name}</p>
                  <p className="text-[#555] text-xs font-mono">{t.school}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
