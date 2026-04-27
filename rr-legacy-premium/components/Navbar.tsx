'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-obsidian/90 backdrop-blur-md border-b border-white/5'
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="container mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-gradient-to-br from-muted-gold to-electric-blue rounded-lg flex items-center justify-center transition-transform group-hover:scale-105">
            <span className="text-obsidian font-bold text-lg">RR</span>
          </div>
          <div className="hidden sm:block">
            <div className="font-semibold text-soft-white text-sm tracking-tight">
              RR Legacy Group
            </div>
            <div className="text-cool-gray text-xs -mt-0.5">
              Build with precision
            </div>
          </div>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {['About', 'Ventures', 'Systems', 'Philosophy'].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-cool-gray hover:text-soft-white transition-colors text-sm font-medium tracking-wide"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <motion.button
          className="relative px-6 py-2.5 bg-gradient-to-r from-muted-gold/20 to-electric-blue/20 border border-muted-gold/30 rounded-full text-soft-white text-sm font-medium overflow-hidden group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="relative z-10">Get Started</span>
          <div className="absolute inset-0 bg-gradient-to-r from-muted-gold to-electric-blue opacity-0 group-hover:opacity-20 transition-opacity" />
        </motion.button>
      </nav>
    </motion.header>
  );
}
