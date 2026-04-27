'use client';

import { motion } from 'framer-motion';

const pillars = [
  {
    title: 'Ventures',
    description: 'Building and scaling commercially viable business units.',
    icon: '🚀',
  },
  {
    title: 'Systems',
    description: 'Designing proprietary tools, frameworks, and operating structures.',
    icon: '⚙️',
  },
  {
    title: 'AI & Automation',
    description: 'Developing intelligent workflows and adaptive digital environments.',
    icon: '🤖',
  },
  {
    title: 'Infrastructure',
    description: 'Creating the technical backbone for modern operational growth.',
    icon: '🏗️',
  },
  {
    title: 'Execution',
    description: 'Turning concepts into functioning, revenue-capable realities.',
    icon: '⚡',
  },
];

export function OperatingModelSection() {
  return (
    <section id="about" className="relative py-32 bg-carbon">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          className="max-w-4xl mx-auto text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-soft-white to-cool-gray bg-clip-text text-transparent">
              A venture-building platform,
            </span>
            <br />
            <span className="bg-gradient-to-r from-muted-gold to-electric-blue bg-clip-text text-transparent">
              not a single-purpose company.
            </span>
          </h2>
          <p className="text-lg text-cool-gray leading-relaxed">
            RR Legacy Group is structured to identify, develop, and scale
            high-value opportunities across advanced technology, automation,
            digital infrastructure, and strategic commercial operations. Rather
            than functioning as a conventional service provider, the group
            operates as an execution-led platform designed to build long-term
            enterprise value through ownership, systems, and operational
            leverage.
          </p>
        </motion.div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              className="group relative p-8 bg-gradient-to-br from-slate-steel/40 to-obsidian/60 border border-cool-gray/10 rounded-2xl hover:border-muted-gold/30 transition-all duration-500"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-muted-gold/5 to-electric-blue/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Content */}
              <div className="relative z-10">
                <div className="text-4xl mb-4">{pillar.icon}</div>
                <h3 className="text-xl font-semibold text-soft-white mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-cool-gray/80 leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              {/* Connection Line (animated) */}
              <motion.div
                className="absolute top-1/2 -right-3 w-6 h-px bg-gradient-to-r from-muted-gold/50 to-transparent hidden lg:block"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
