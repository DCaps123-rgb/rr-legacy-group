'use client';

import { motion } from 'framer-motion';

const principles = [
  'Build for longevity',
  'Execute with precision',
  'Design for leverage',
  'Own what matters',
  'Turn innovation into operational reality',
];

export function PhilosophySection() {
  return (
    <section id="philosophy" className="relative py-40 bg-carbon">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-5xl mx-auto">
          {/* Main Statement */}
          <motion.div
            className="text-center mb-24"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-12">
              <span className="block bg-gradient-to-r from-soft-white to-cool-gray bg-clip-text text-transparent mb-4">
                Execution over noise.
              </span>
              <span className="block bg-gradient-to-r from-muted-gold to-electric-blue bg-clip-text text-transparent mb-4">
                Systems over chaos.
              </span>
              <span className="block bg-gradient-to-r from-deep-emerald to-soft-white bg-clip-text text-transparent">
                Long-term value over short-term optics.
              </span>
            </h2>
          </motion.div>

          {/* Body Copy */}
          <motion.div
            className="mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <p className="text-xl md:text-2xl text-cool-gray leading-relaxed text-center">
              RR Legacy Group was established to build real business value
              through intelligent systems, disciplined execution, and
              future-facing commercial development. We believe the strongest
              companies of the next era will not be defined by isolated
              services, but by their ability to create aligned systems, scalable
              infrastructure, and strategically owned assets.
            </p>
          </motion.div>

          {/* Principles Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {principles.map((principle, index) => (
              <motion.div
                key={principle}
                className="p-6 bg-slate-steel/20 border border-cool-gray/10 rounded-xl hover:border-muted-gold/20 transition-colors duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              >
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-muted-gold mt-2 flex-shrink-0" />
                  <p className="text-soft-white font-medium leading-relaxed">
                    {principle}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
