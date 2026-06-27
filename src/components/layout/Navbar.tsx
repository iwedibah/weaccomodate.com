'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Browse Listings', href: '/search' },
  { label: 'Universities', href: '/universities' },
  { label: 'For Landlords', href: '/landlords' },
  { label: 'How It Works', href: '/#how-it-works' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'glass border-b border-[rgba(170,255,0,0.12)] py-3'
          : 'bg-transparent py-5'
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-[#AAFF00] flex items-center justify-center group-hover:glow-accent transition-all">
            <span className="text-black font-bold text-sm font-mono">W</span>
          </div>
          <span className="font-heading font-semibold text-[#EFEFEF] text-lg tracking-tight">
            We<span className="text-[#AAFF00]">Accommodate</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm text-[#777] hover:text-[#EFEFEF] transition-colors duration-200 font-medium"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/auth/login"
            className="text-sm text-[#EFEFEF] hover:text-[#AAFF00] transition-colors font-medium px-4 py-2"
          >
            Sign In
          </Link>
          <Link
            href="/auth/signup"
            className="text-sm font-semibold bg-[#AAFF00] text-black px-5 py-2 rounded-lg hover:bg-[#88CC00] transition-all duration-200 btn-primary"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-[#EFEFEF] p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden glass border-t border-[rgba(170,255,0,0.08)] mt-1">
          <ul className="flex flex-col px-4 py-4 gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-[#EFEFEF] hover:text-[#AAFF00] transition-colors font-medium block py-1"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="border-t border-[rgba(170,255,0,0.08)] pt-4 flex flex-col gap-3">
              <Link href="/auth/login" className="text-sm text-[#777] font-medium">
                Sign In
              </Link>
              <Link
                href="/auth/signup"
                className="text-sm font-semibold bg-[#AAFF00] text-black px-5 py-2 rounded-lg text-center"
                onClick={() => setOpen(false)}
              >
                Get Started
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
