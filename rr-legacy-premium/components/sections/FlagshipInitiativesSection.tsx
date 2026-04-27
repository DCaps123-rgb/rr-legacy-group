'use client';

import { motion } from 'framer-motion';

const initiatives = [
  {
    title: 'HyperFlow AI',
    category: 'Trading Intelligence',
    description:
      'Advanced trading intelligence and execution architecture designed for precision and speed in financial markets.',
    status: 'In Active Development',
    color: 'from-electric-blue to-deep-emerald',
  },
  {
    title: 'AutoIntel',
    category: 'Smart Living',
    description:
      'AI-integrated residential automation and intelligent living systems that adapt to modern lifestyle needs.',
    status: 'Flagship Initiative',
    color: 'from-deep-emerald to-muted-gold',
  },
  {
    title: 'Operational Frameworks',
    category: 'Systems Development',
    description:
      'Proprietary structures for coordination, growth, and systemization across venture operations.',
    status: 'Strategic Program',
    color: 'from-muted-gold to-electric-blue',
  },
];

export function FlagshipInitiativesSection() {
  return (
    <section id="ventures" className="relative py-32 bg-gradient-to-b from-obsidian to-carbon">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          className="max-w-4xl mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-soft-white to-cool-gray bg-clip-text text-transparent">
              Built for ownership.
            </span>
            <br />
            <span className="bg-gradient-to-r from-muted-gold to-electric-blue bg-clip-text text-transparent">
              Designed for scale.
            </span>
          </h2>
          <p className="text-lg text-cool-gray leading-relaxed">
            RR Legacy develops ventures and systems intended to function as
            enduring strategic assets — not disposable projects, temporary
            campaigns, or shallow experiments.
          </p>
        </motion.div>

        {/* Initiatives Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {initiatives.map((initiative, index) => (
            <motion.div
              key={initiative.title}
              className="group relative p-10 bg-gradient-to-br from-slate-steel/30 to-carbon/50 border border-cool-gray/10 rounded-3xl overflow-hidden hover:border-muted-gold/20 transition-all duration-500"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -12 }}
            >
              {/* Animated Background Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${initiative.color} opacity-0 group-hover:opacity-10 transition-opacity duration-700`} />

              {/* Status Badge */}
              <motion.div
                className="inline-block px-4 py-1.5 bg-muted-gold/10 border border-muted-gold/20 rounded-full mb-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
              >
                <span className="text-xs font-semibold text-muted-gold uppercase tracking-wider">
                  {initiative.status}
                </span>
              </motion.div>

              {/* Category */}
              <div className="text-sm text-cool-gray/60 uppercase tracking-wider font-medium mb-3">
                {initiative.category}
              </div>

              {/* Title */}
              <h3 className="text-3xl md:text-4xl font-bold text-soft-white mb-4 group-hover:bg-gradient-to-r group-hover:from-muted-gold group-hover:to-electric-blue group-hover:bg-clip-text group-hover:text-transparent transition-all duration-500">
                {initiative.title}
              </h3>

              {/* Description */}
              <p className="text-cool-gray/90 leading-relaxed mb-6">
                {initiative.description}
              </p>

              {/* Learn More Link */}
              <div className="flex items-center gap-2 text-muted-gold group-hover:gap-4 transition-all duration-300">
                <span className="text-sm font-medium">Explore Initiative</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
