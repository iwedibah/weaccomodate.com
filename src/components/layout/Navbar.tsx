'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from '@/context/ThemeContext';

const navLinks = [
  { label: 'Browse Listings', href: '/search' },
  { label: 'Universities', href: '/universities' },
  { label: 'For Landlords', href: '/landlords' },
  { label: 'How It Works', href: '/#how-it-works' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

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
        <Link href="/" className="flex items-center group">
          <Image
            src="/images/logo.png"
            alt="WeAccommodate"
            width={240}
            height={64}
            className="h-12 sm:h-14 w-auto object-contain"
            style={{ mixBlendMode: 'screen' }}
            priority
          />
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

        {/* CTA buttons + theme toggle */}
        <div className="hidden md:flex items-center gap-3">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-lg flex items-center justify-center border border-[rgba(170,255,0,0.2)] text-[#777] hover:text-[#AAFF00] hover:border-[rgba(170,255,0,0.5)] transition-all duration-200"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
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

        {/* Mobile: theme + menu */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-lg flex items-center justify-center border border-[rgba(170,255,0,0.2)] text-[#777]"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            className="text-[#EFEFEF] p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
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
