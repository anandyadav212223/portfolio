'use client';

import { Code, Database, TerminalSquare, GitBranch } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { software } from '@/lib/data';

const icons: Record<string, React.ElementType> = {
  code: Code,
  database: Database,
  'terminal-square': TerminalSquare,
  'git-branch': GitBranch,
};

export function Software() {
  return (
    <section className="relative section-pad">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading eyebrow="Toolset" title="Tools & Technologies" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {software.map((sw, i) => {
            const Icon = icons[sw.icon];
            return (
              <motion.div
                key={sw.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="glass rounded-2xl p-8 text-center group transition-shadow duration-500 hover:border-blue-soft/40"
              >
                <div className="w-14 h-14 mx-auto rounded-2xl glass-strong flex items-center justify-center mb-5 text-blue-soft group-hover:shadow-[0_0_30px_rgba(61,139,255,0.35)] transition-shadow">
                  <Icon size={24} strokeWidth={1.6} />
                </div>
                <p className="font-display text-lg">{sw.name}</p>
                <p className="text-xs text-ink-dimmer font-mono mt-1">{sw.tag}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
