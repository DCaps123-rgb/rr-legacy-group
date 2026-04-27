'use client';

import { motion } from 'framer-motion';

export function ClosingCTASection() {
  return (
    <section className="relative py-40 bg-gradient-to-b from-obsidian to-carbon overflow-hidden">
      {/* Subtle Background Effect */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-muted-gold/20 via-transparent to-transparent blur-3xl" />
      </div>

      <div className="relative container mx-auto px-6 lg:px-12">
        <div className="max-w-5xl mx-auto text-center">
          {/* Main Headline */}
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="block text-soft-white mb-3">
              The next era of business will be built by those
            </span>
            <span className="block bg-gradient-to-r from-muted-gold via-electric-blue to-deep-emerald bg-clip-text text-transparent">
              who can think structurally and execute decisively.
            </span>
          </motion.h2>

          {/* Subheadline */}
          <motion.p
            className="text-xl md:text-2xl text-cool-gray mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            RR Legacy Group exists to build that future.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <button className="group relative px-10 py-5 bg-gradient-to-r from-muted-gold to-electric-blue rounded-full font-semibold text-lg text-obsidian overflow-hidden transition-transform hover:scale-105">
              <span className="relative z-10">Start a Conversation</span>
              <div className="absolute inset-0 bg-gradient-to-r from-electric-blue to-deep-emerald opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>

            <button className="px-10 py-5 border border-cool-gray/30 rounded-full font-semibold text-lg text-soft-white hover:border-muted-gold/50 hover:bg-muted-gold/5 transition-all">
              Explore the Group
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
