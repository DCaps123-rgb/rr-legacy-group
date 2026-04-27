'use client';

import { motion } from 'framer-motion';
import { Scene3D } from '@/three/components/Scene3D';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-obsidian via-carbon to-obsidian">
      {/* 3D Background */}
      <div className="absolute inset-0 opacity-60">
        <Scene3D />
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-radial from-deep-emerald/10 via-transparent to-transparent opacity-50" />
      <div className="absolute inset-0 bg-gradient-radial from-muted-gold/5 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 py-32">
        <motion.div
          className="max-w-5xl mx-auto text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Main Headline */}
          <motion.h1
            className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 leading-[1.05]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <span className="bg-gradient-to-r from-soft-white via-soft-white to-cool-gray bg-clip-text text-transparent">
              Build the future.
            </span>
            <br />
            <span className="bg-gradient-to-r from-muted-gold via-electric-blue to-deep-emerald bg-clip-text text-transparent">
              Operate with precision.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="text-lg md:text-xl lg:text-2xl text-cool-gray max-w-3xl mx-auto mb-12 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            RR Legacy Group builds, operates, and scales advanced ventures,
            proprietary systems, and intelligent commercial infrastructure.
          </motion.p>

          {/* Supporting Line */}
          <motion.p
            className="text-base text-cool-gray/80 mb-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            A multi-sector enterprise focused on execution, innovation, and
            long-term asset creation.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            <button className="group relative px-8 py-4 bg-gradient-to-r from-muted-gold to-electric-blue rounded-full font-semibold text-obsidian overflow-hidden transition-transform hover:scale-105">
              <span className="relative z-10">Explore the Group</span>
              <div className="absolute inset-0 bg-gradient-to-r from-electric-blue to-deep-emerald opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>

            <button className="px-8 py-4 border border-cool-gray/30 rounded-full font-semibold text-soft-white hover:border-muted-gold/50 hover:bg-muted-gold/5 transition-all">
              View Capabilities
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 1.5,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
      >
        <div className="w-6 h-10 border-2 border-cool-gray/30 rounded-full p-1">
          <motion.div
            className="w-1.5 h-1.5 bg-muted-gold rounded-full mx-auto"
            animate={{ y: [0, 16, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}
